/**
 * 站点统计（数据库实时口径 + 60 秒进程内缓存 + 兜底常量）。
 * 首页 STATS、列表页/侧栏的插件·作者计数、分诊文案里的总数都走这里，
 * 源头是 ec_plugins / ec_authors，采集涨了页面自动跟，不再靠手改数字。
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { CATEGORY_LABELS, PLUGIN_CATEGORIES, PLUGIN_TOTAL, AUTHOR_TOTAL, STAR_TOTAL } from "./categories";

export interface SiteStats {
	plugins: number;
	kinds: number;
	categories: number;
	stars: number;
	authors: number;
	/** 各分类 slug -> 命中条目数（categories 为 JSON 数组，一条可属多个分类） */
	catCounts: Record<string, number>;
	/** true=本次来自数据库；false=兜底常量 */
	fromDb: boolean;
}

const TTL_MS = 60_000;
let memo: { at: number; data: SiteStats } | null = null;

function dbPath() {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function fallbackStats(): SiteStats {
	return {
		plugins: PLUGIN_TOTAL,
		kinds: 6,
		categories: Object.keys(CATEGORY_LABELS).length,
		stars: STAR_TOTAL,
		authors: AUTHOR_TOTAL,
		catCounts: Object.fromEntries(PLUGIN_CATEGORIES.map((c) => [c.slug, c.count])),
		fromDb: false,
	};
}

export function getSiteStats(): SiteStats {
	const now = Date.now();
	if (memo && now - memo.at < TTL_MS) return memo.data;

	let data: SiteStats | null = null;
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const base = "FROM ec_plugins WHERE status = 'published' AND deleted_at IS NULL AND locale = 'zh-CN'";
		const one = db
			.prepare(`SELECT COUNT(*) AS c, COALESCE(SUM(stars), 0) AS s, COUNT(DISTINCT plugin_kind) AS k ${base}`)
			.get() as any;
		const plugins = Number(one?.c) || 0;
		if (plugins > 0) {
			const catCounts: Record<string, number> = {};
			for (const row of db.prepare(`SELECT categories ${base}`).all() as any[]) {
				let arr: unknown;
				try {
					arr = JSON.parse(row.categories || "[]");
				} catch {
					arr = [];
				}
				if (!Array.isArray(arr)) continue;
				for (const raw of arr) {
					const tag = String(raw);
					if (tag in CATEGORY_LABELS) catCounts[tag] = (catCounts[tag] || 0) + 1;
				}
			}
			let authors = AUTHOR_TOTAL;
			try {
				const a = db
					.prepare("SELECT COUNT(*) AS c FROM ec_authors WHERE status = 'published' AND deleted_at IS NULL AND locale = 'zh-CN'")
					.get() as any;
				if (a && Number.isFinite(Number(a.c)) && Number(a.c) > 0) authors = Number(a.c);
			} catch {}
			data = {
				plugins,
				kinds: Number(one?.k) || 6,
				categories: Object.keys(CATEGORY_LABELS).length,
				stars: Number(one?.s) || 0,
				authors,
				catCounts,
				fromDb: true,
			};
		}
	} catch {
		data = null;
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}

	const result = data ?? fallbackStats();
	memo = { at: now, data: result };
	return result;
}
