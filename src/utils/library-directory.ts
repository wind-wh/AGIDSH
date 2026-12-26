/** 全库插件目录（/plugins/all/）只读查询：分页 + 关键词 + 分类 + 排序。
 *  只返回基础事实字段（名称/仓库/简介/星标/分类/L0 结论/更新时间），不返回任何选型结论。
 *  数据源 ec_plugins（locale=zh-CN, published, 未删除）+ ec_l0_results 结论；缺表/异常一律降级空结果，不 500。 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { L1_BY_SLUG, TAXONOMY_L2 } from "../data/taxonomy";

export const DIR_PAGE_SIZE = 48;

export type DirSort = "stars" | "updated" | "name";

export interface DirRow {
	slug: string;
	title: string;
	owner: string;
	repo: string;
	description: string;
	stars: number;
	categories: string[];
	l0: string;
	kind: string;
	lastPush: string;
	language: string;
}

export interface DirQuery {
	q?: string;
	cat?: string;
	/** 一级类目 slug（任一标签命中，跨多个二级时 OR 匹配） */
	l1?: string;
	sort?: string;
	page?: number;
}

export interface DirResult {
	total: number;
	page: number;
	pages: number;
	pageSize: number;
	sort: DirSort;
	rows: DirRow[];
	fromDb: boolean;
}

function dbPath(): string {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function escapeLike(s: string): string {
	return s.replace(/[\\%_]/g, (m) => `\\${m}`);
}

function cleanText(s: unknown, max: number): string {
	const t = String(s ?? "").replace(/\s+/g, " ").trim();
	return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}

function resolveSort(raw?: string): DirSort {
	return raw === "updated" || raw === "name" ? raw : "stars";
}

/** 条目查询（页码越界时夹到最后一页；空库 pages=1） */
export function listDirectory(query: DirQuery = {}): DirResult {
	const pageSize = DIR_PAGE_SIZE;
	const sort = resolveSort(query.sort);
	const q = String(query.q ?? "").trim().slice(0, 80);
	const cat = String(query.cat ?? "").trim();
	const wantPage = Math.max(1, Math.floor(Number(query.page) || 1));
	const empty = (): DirResult => ({ total: 0, page: 1, pages: 1, pageSize, sort, rows: [], fromDb: false });

	const where: string[] = ["p.locale = 'zh-CN'", "p.status = 'published'", "p.deleted_at IS NULL"];
	const args: (string | number)[] = [];
	if (q) {
		const like = `%${escapeLike(q)}%`;
		where.push(
			"(p.title LIKE ? ESCAPE '\\' OR p.slug LIKE ? ESCAPE '\\' OR p.repo LIKE ? ESCAPE '\\' OR p.owner LIKE ? ESCAPE '\\' OR p.description LIKE ? ESCAPE '\\')",
		);
		args.push(like, like, like, like, like);
	}
	if (cat) {
		where.push("p.categories LIKE ? ESCAPE '\\'");
		args.push(`%"${escapeLike(cat)}"%`);
	}
	const l1def = query.l1 ? L1_BY_SLUG[String(query.l1)] : null;
	if (l1def) {
		const tags = TAXONOMY_L2.filter((l) => l.l1 === l1def.code).map((l) => l.slug);
		if (tags.length) {
			where.push("(" + tags.map(() => "p.categories LIKE ? ESCAPE '\\'").join(" OR ") + ")");
			args.push(...tags.map((t) => `%"${escapeLike(t)}"%`));
		}
	}
	const order =
		sort === "updated"
			? "COALESCE(p.last_push, '') DESC, COALESCE(p.stars, 0) DESC, p.slug ASC"
			: sort === "name"
				? "p.title COLLATE NOCASE ASC, p.slug ASC"
				: "COALESCE(p.stars, 0) DESC, p.slug ASC";

	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const w = where.join(" AND ");
		const total = Number((db.prepare(`SELECT COUNT(*) AS c FROM ec_plugins p WHERE ${w}`).get(...args) as any)?.c || 0);
		if (!total) return empty();
		const pages = Math.max(1, Math.ceil(total / pageSize));
		const page = Math.min(wantPage, pages);
		const raw = db
			.prepare(
				`SELECT p.slug, p.title, p.owner, p.repo, p.description, COALESCE(p.stars, 0) AS stars,
				        p.categories, p.plugin_kind, p.last_push, p.language,
				        (SELECT l.final_verdict FROM ec_l0_results l WHERE l.plugin_ref = p.slug LIMIT 1) AS l0
				 FROM ec_plugins p
				 WHERE ${w}
				 ORDER BY ${order}
				 LIMIT ? OFFSET ?`,
			)
			.all(...args, pageSize, (page - 1) * pageSize) as any[];
		const rows: DirRow[] = raw.map((r) => {
			let cats: string[] = [];
			try {
				const parsed = JSON.parse(String(r.categories || "[]"));
				if (Array.isArray(parsed)) cats = parsed.map((x) => String(x));
			} catch {}
			return {
				slug: String(r.slug || ""),
				title: String(r.title || r.slug || ""),
				owner: String(r.owner || ""),
				repo: String(r.repo || ""),
				description: cleanText(r.description, 180),
				stars: Number(r.stars || 0),
				categories: cats,
				l0: String(r.l0 || "unchecked"),
				kind: String(r.plugin_kind || "plugin"),
				lastPush: String(r.last_push || ""),
				language: String(r.language || ""),
			};
		});
		return { total, page, pages, pageSize, sort, rows, fromDb: true };
	} catch {
		return empty();
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
}
