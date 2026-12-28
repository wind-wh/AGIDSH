/** 同二级类目稳定窗口邻居（P1-B）：5 分钟进程内 memo，按 primaryL2Slug 分组。
 *  排序与 /plugins/all/ 的 stars 默认顺序一致（stars DESC, slug ASC），跨请求稳定；
 *  缺表/异常一律降级空数组，不 500。 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { primaryL2Slug, TAXONOMY_FALLBACK } from "../data/taxonomy";

export interface NeighborItem {
	slug: string;
	title: string;
}

interface CacheEntry {
	at: number;
	byL2: Map<string, NeighborItem[]>;
	index: Map<string, { l2: string; pos: number }>;
}

const TTL_MS = 5 * 60 * 1000;
const WINDOW = 4;

function dbPath(): string {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function buildCache(): CacheEntry {
	const byL2 = new Map<string, NeighborItem[]>();
	const index = new Map<string, { l2: string; pos: number }>();
	const db = new DatabaseSync(dbPath(), { readOnly: true });
	try {
		const rows = db
			.prepare(
				`SELECT slug, title, categories FROM ec_plugins
				 WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL
				 ORDER BY COALESCE(stars, 0) DESC, slug ASC`,
			)
			.all() as any[];
		for (const r of rows) {
			let cats: string[] = [];
			try {
				const p = JSON.parse(String(r.categories || "[]"));
				if (Array.isArray(p)) cats = p.map(String);
			} catch {}
			const l2 = primaryL2Slug(cats);
			if (l2 === TAXONOMY_FALLBACK.slug) continue;
			const list = byL2.get(l2) ?? [];
			list.push({ slug: String(r.slug || ""), title: String(r.title || r.slug || "") });
			byL2.set(l2, list);
		}
		for (const [l2, list] of byL2) {
			list.forEach((item, pos) => index.set(item.slug, { l2, pos }));
		}
	} finally {
		try {
			db.close();
		} catch {}
	}
	return { at: Date.now(), byL2, index };
}

/** 循环取窗口 (i-4 ... i+4) 内除自身外的 8 个邻居；不足时按序补足，结果始终稳定。 */
export function getCategoryNeighbors(slug: string, limit = 8): NeighborItem[] {
	try {
		const cache = memo && Date.now() - memo.at < TTL_MS ? memo : (memo = buildCache());
		const at = cache.index.get(slug);
		if (!at) return [];
		const list = cache.byL2.get(at.l2) ?? [];
		const total = list.length;
		if (total < 2) return [];
		const out: NeighborItem[] = [];
		const seen = new Set<string>([slug]);
		const start = at.pos - WINDOW;
		for (let k = 0; k < total - 1 && out.length < limit; k++) {
			const idx = (((start + k) % total) + total) % total;
			const item = list[idx];
			if (!item.slug || seen.has(item.slug)) continue;
			seen.add(item.slug);
			out.push(item);
		}
		return out;
	} catch {
		return [];
	}
}

let memo: CacheEntry | null = null;
