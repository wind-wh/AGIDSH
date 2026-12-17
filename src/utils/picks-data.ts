/** 精选榜数据组装：按编辑配置的 slug 批量取插件 + 现算评测徽章。无数据/异常一律返回空，页面不渲染空盒。 */
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
import { getLatestForRefs } from "../lib/eval/repo";

export interface PickConfigItem {
	slug: string;
	noteZh: string;
	noteEn: string;
}

export interface PickCard {
	slug: string;
	title: string;
	repo: string;
	owner: string;
	stars: number;
	description: string;
	noteZh: string;
	noteEn: string;
	badge: { state: "score" | "nomination"; total?: number; stars?: number };
}

function dbPath() {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

export function getPickCards(items: PickConfigItem[]): PickCard[] {
	const list = (items || []).filter((x) => x && x.slug);
	if (!list.length) return [];
	let rows: any[] = [];
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const ph = list.map(() => "?").join(",");
		rows = db
			.prepare(
				`SELECT slug, title, repo, owner, stars, description
				 FROM ec_plugins
				 WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL AND slug IN (${ph})`,
			)
			.all(...list.map((x) => x.slug));
	} catch {
		rows = [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
	if (!rows.length) return [];
	const bySlug = new Map(rows.map((r) => [r.slug, r]));
	let badges = new Map<string, { total: number; stars: number }>();
	try {
		badges = getLatestForRefs(list.map((x) => x.slug)) as any;
	} catch {
		badges = new Map();
	}
	const out: PickCard[] = [];
	for (const it of list) {
		const r = bySlug.get(it.slug);
		if (!r) continue; // 查不到就不显示，不留死链
		const b = badges.get(it.slug);
		out.push({
			slug: r.slug,
			title: r.title || r.slug,
			repo: r.repo || "",
			owner: r.owner || "",
			stars: Number(r.stars ?? 0),
			description: r.description || "",
			noteZh: it.noteZh || "",
			noteEn: it.noteEn || "",
			badge: b && b.total != null && b.stars != null ? { state: "score", total: b.total, stars: b.stars } : { state: "nomination" },
		});
	}
	return out;
}
