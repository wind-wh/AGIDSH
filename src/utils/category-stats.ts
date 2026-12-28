/** 二级类目落地页真实统计（只读 DB + 5 分钟进程内缓存）。
 *  口径与 /plugins/all/ 的 listDirectory({ cat }) 完全一致：p.categories LIKE '%"<slug>"%'。
 *  分类为标签命中，同一插件可属多个类目，各项数字不相加；缺表/异常一律降级 0，不 500。 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { getGuidePluginSlugs } from "./guide-index";

export interface CategoryL1Report {
	code: string;
	name: string;
	url: string;
}

export interface CategoryFacts {
	slug: string;
	count: number;
	l0: { pass: number; warn: number; risk: number; unchecked: number };
	guideCount: number;
	l0plusCount: number;
	l1Reports: CategoryL1Report[];
	fromDb: boolean;
}

const TTL_MS = 5 * 60 * 1000;
let memo: Map<string, { at: number; data: CategoryFacts }> = new Map();

function dbPath(): string {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function emptyFacts(slug: string): CategoryFacts {
	return {
		slug,
		count: 0,
		l0: { pass: 0, warn: 0, risk: 0, unchecked: 0 },
		guideCount: 0,
		l0plusCount: 0,
		l1Reports: [],
		fromDb: false,
	};
}

export function getCategoryFacts(slug: string): CategoryFacts {
	const hit = memo.get(slug);
	if (hit && Date.now() - hit.at < TTL_MS) return hit.data;
	const facts = emptyFacts(slug);
	const pattern = `%"${slug.replace(/[\\%_]/g, (m) => `\\${m}`)}"%`;
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const base = "FROM ec_plugins p WHERE p.locale = 'zh-CN' AND p.status = 'published' AND p.deleted_at IS NULL AND p.categories LIKE ? ESCAPE '\\'";
		const rows = db
			.prepare(
				`SELECT p.slug AS slug, p.title AS title,
				        (SELECT l.final_verdict FROM ec_l0_results l WHERE l.plugin_ref = p.slug LIMIT 1) AS l0
				 ${base}`,
			)
			.all(pattern) as any[];
		if (rows.length) facts.fromDb = true;
		facts.count = rows.length;
		const guideSet = new Set(getGuidePluginSlugs());
		for (const r of rows) {
			const v = String(r.l0 || "unchecked");
			if (v === "pass" || v === "warn" || v === "risk") facts.l0[v]++;
			else facts.l0.unchecked++;
			if (guideSet.has(String(r.slug))) facts.guideCount++;
		}
		try {
			const lp = db
				.prepare(
					`SELECT COUNT(*) AS c FROM ec_l0plus_results r
					 JOIN ec_plugins p ON p.slug = r.plugin_ref
					 WHERE p.locale = 'zh-CN' AND p.status = 'published' AND p.deleted_at IS NULL
					   AND p.categories LIKE ? ESCAPE '\\'`,
				)
				.get(pattern) as any;
			facts.l0plusCount = Number(lp?.c || 0);
		} catch {}
		try {
			const ev = db
				.prepare(
					`SELECT r.eval_code AS code, r.plugin_name AS name FROM ec_eval_reports r
					 JOIN ec_plugins p ON p.slug = r.plugin_ref
					 WHERE p.locale = 'zh-CN' AND p.status = 'published' AND p.deleted_at IS NULL
					   AND p.categories LIKE ? ESCAPE '\\'
					   AND r.status = 'published' AND COALESCE(r.is_demo, 0) = 0 AND r.deleted_at IS NULL
					 ORDER BY r.published_at DESC, r.eval_code ASC`,
				)
				.all(pattern) as any[];
			facts.l1Reports = ev.map((x) => ({
				code: String(x.code || ""),
				name: String(x.name || ""),
				url: `/eval/${encodeURIComponent(String(x.code || ""))}/`,
			})).filter((x) => x.code);
		} catch {}
	} catch {
		const fallback = emptyFacts(slug);
		memo.set(slug, { at: Date.now(), data: fallback });
		return fallback;
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
	memo.set(slug, { at: Date.now(), data: facts });
	return facts;
}
