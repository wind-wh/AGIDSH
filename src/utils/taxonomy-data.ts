/**
 * 分类体系动态统计层（只读 DB + 60s 进程内缓存）。
 *  - 一级类目计数：任一标签命中该 L1 去重计 1（= 类目视图 / 全库目录 ?cat= 标签筛选的命中数；可重叠、不相加）。
 *  - 主分类分布另存（卡片徽标 / 面包屑只认主分类，每插件仅 1 个）。
 *  - 二级类目计数：原 22 标签任一命中数（可重叠、不相加）。
 *  - 99 星精选池（§8）：stars ≥ 99 且 published / zh-CN / 未删除 / 未归档；第三方桌面客户端不进「新增」池，
 *    现存编辑判断层（CURATED）原样保留 → 池 = CURATED ∪ (达线 ∧ 非 desktop-client)。
 *  - 缺表 / 库异常一律降级为 0，不 500。
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { CURATED } from "../data/curation.ts";
import {
	TAXONOMY_L1,
	TAXONOMY_L2,
	TAXONOMY_FALLBACK,
	l1CodesOf,
	primaryL1Code,
} from "../data/taxonomy.ts";

/** 99 星规则阈值（含 99）——validate:starpool 硬断言本值不变 */
export const STAR_POOL_MIN = 99;

export interface StarPoolStats {
	min: number;
	/** 达线（stars ≥ min，published zh-CN 未删除未归档） */
	qualifying: number;
	/** 达线里 platform 含 desktop-client 的条数（新增豁免对象） */
	desktopClientQualifying: number;
	/** 编辑判断层（curated）条数 */
	curatedTotal: number;
	/** 编辑判断层里属于 desktop-client 的历史条目（保留不豁免） */
	curatedDesktopClient: number;
	/** 达线新增入池 = qualifying − desktopClientQualifying − 非 desktop 的 curated */
	newPool: number;
	/** 入池总数 = curated ∪ 新增（可重复计 curated desktop-client） */
	pool: number;
	/** 入池在一级类目上的分布（任一命中，去重，可重叠） */
	poolByL1: Record<string, number>;
	/** 人工复核缓冲：达线、非 desktop-client、非 curated、plugin_kind=client */
	bufferClientKind: number;
}

export interface TaxonomyStats {
	plugins: number;
	/** 一级类目任一命中计数（D1..D9；与类目视图标签筛选同口径，可重叠） */
	l1Counts: Record<string, number>;
	/** 主分类分布（D1..D9 + other） */
	primaryL1Counts: Record<string, number>;
	/** 原 22 标签任一命中计数（含 other；可重叠） */
	l2Counts: Record<string, number>;
	/** 仅有 other（或未知）标签的插件数 */
	otherOnly: number;
	starPool: StarPoolStats;
	fromDb: boolean;
}

const TTL_MS = 60_000;
let memo: { at: number; data: TaxonomyStats } | null = null;

function dbPath(): string {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function emptyStats(): TaxonomyStats {
	const l1Counts: Record<string, number> = {};
	for (const l of TAXONOMY_L1) l1Counts[l.code] = 0;
	const primaryL1Counts: Record<string, number> = { ...l1Counts, other: 0 };
	const l2Counts: Record<string, number> = {};
	for (const l of TAXONOMY_L2) l2Counts[l.slug] = 0;
	l2Counts[TAXONOMY_FALLBACK.slug] = 0;
	const poolByL1: Record<string, number> = {};
	for (const l of TAXONOMY_L1) poolByL1[l.code] = 0;
	const curated = CURATED.filter((c) => c.status === "curated");
	return {
		plugins: 0,
		l1Counts,
		primaryL1Counts,
		l2Counts,
		otherOnly: 0,
		starPool: {
			min: STAR_POOL_MIN,
			qualifying: 0,
			desktopClientQualifying: 0,
			curatedTotal: curated.length,
			curatedDesktopClient: 0,
			newPool: 0,
			pool: 0,
			poolByL1,
			bufferClientKind: 0,
		},
		fromDb: false,
	};
}

function parseCats(raw: unknown): string[] {
	if (Array.isArray(raw)) return raw.map(String);
	if (typeof raw === "string" && raw) {
		try {
			const j = JSON.parse(raw);
			return Array.isArray(j) ? j.map(String) : [];
		} catch {
			return [];
		}
	}
	return [];
}

function platformHasDesktopClient(raw: unknown): boolean {
	if (Array.isArray(raw)) return raw.some((x) => String(x).includes("desktop-client"));
	if (typeof raw === "string") {
		try {
			const j = JSON.parse(raw);
			if (Array.isArray(j)) return j.some((x) => String(x).includes("desktop-client"));
		} catch {}
		return raw.includes("desktop-client");
	}
	return false;
}

export function getTaxonomyStats(): TaxonomyStats {
	const now = Date.now();
	if (memo && now - memo.at < TTL_MS) return memo.data;

	const stat = emptyStats();
	const curatedSet = new Set(CURATED.filter((c) => c.status === "curated").map((c) => c.slug));
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const rows = db
			.prepare(
				"SELECT slug, stars, categories, platform, plugin_kind, archived FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL",
			)
			.all() as any[];
		if (rows.length) {
			stat.fromDb = true;
			stat.plugins = rows.length;
			const poolSlugs = new Set<string>();
			const seenCurated = new Set<string>();
			for (const r of rows) {
				const slug = String(r.slug || "");
				const cats = parseCats(r.categories);
				const stars = Number(r.stars || 0);
				const archived = r.archived === true || Number(r.archived) === 1;
				const desktop = platformHasDesktopClient(r.platform);
				const kind = String(r.plugin_kind || "plugin");

				// 二级标签计数（同一条内去重）
				const catSet = new Set(cats.filter((c) => c in stat.l2Counts));
				for (const c of catSet) stat.l2Counts[c] = (stat.l2Counts[c] || 0) + 1;

				// 一级计数（任一命中，去重）
				const hits = l1CodesOf(cats);
				for (const code of hits) stat.l1Counts[code] = (stat.l1Counts[code] || 0) + 1;
				stat.primaryL1Counts[primaryL1Code(cats)] = (stat.primaryL1Counts[primaryL1Code(cats)] || 0) + 1;
				if (!hits.length) stat.otherOnly++;

				const isCurated = curatedSet.has(slug);
				if (isCurated) {
					seenCurated.add(slug);
					if (desktop) stat.starPool.curatedDesktopClient++;
				}
				const qualifying = stars >= STAR_POOL_MIN && !archived;
				if (qualifying) {
					stat.starPool.qualifying++;
					if (desktop) stat.starPool.desktopClientQualifying++;
					// 新增池：达线且非第三方桌面客户端（curated 一律保留）
					if (!desktop && !isCurated) {
						stat.starPool.newPool++;
						if (kind === "client") stat.starPool.bufferClientKind++;
					}
				}
				// 入池 = curated ∪ 新增达线非 desktop-client
				if (isCurated || (qualifying && !desktop)) {
					poolSlugs.add(slug);
					for (const code of hits) stat.starPool.poolByL1[code] = (stat.starPool.poolByL1[code] || 0) + 1;
				}
			}
			stat.starPool.curatedTotal = curatedSet.size;
			stat.starPool.pool = poolSlugs.size;
		}
	} catch {
		const fallback = emptyStats();
		memo = { at: now, data: fallback };
		return fallback;
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}

	memo = { at: now, data: stat };
	return stat;
}