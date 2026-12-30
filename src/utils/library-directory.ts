/** 全库插件目录（/plugins/all/）只读查询：分页 + 关键词 + 分类 + L0 / 类型筛选 + 排序 + 作者头像联查。
 *  只返回基础事实字段（名称/仓库/作者/简介/星标/分类/L0 结论/更新时间/头像 URL），不返回任何选型结论。
 *  数据源 ec_plugins（locale=zh-CN, published, 未删除）+ ec_l0_results 结论 + ec_authors 头像；缺表/异常一律降级，不 500。 */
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
	authorSlug: string;
	avatarUrl: string;
	avatarFallback: string;
}

export interface DirQuery {
	q?: string;
	cat?: string;
	/** 一级类目 slug（任一标签命中，跨多个二级时 OR 匹配） */
	l1?: string;
	l0?: string;
	kind?: string;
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

const L0_VALUES = new Set(["pass", "warn", "risk", "unchecked"]);

function resolveL0(raw?: string): string {
	const v = String(raw ?? "").trim();
	return L0_VALUES.has(v) ? v : "";
}

function resolveKind(raw?: string): string {
	const v = String(raw ?? "").trim();
	return /^[a-z]{2,20}$/.test(v) ? v : "";
}

const ROW_SELECT = `SELECT p.slug, p.title, p.owner, p.repo, p.description, COALESCE(p.stars, 0) AS stars,
	p.categories, p.plugin_kind, p.last_push, p.language,
	(SELECT l.final_verdict FROM ec_l0_results l WHERE l.plugin_ref = p.slug LIMIT 1) AS l0
	FROM ec_plugins p`;

/** 批量补全当前页作者档案 slug 与头像 URL（ec_authors 异常时静默回退 GitHub 头像，不影响列表）。 */
function attachAuthorAvatars(db: DatabaseSync, rows: DirRow[]): void {
	if (!rows.length) return;
	const owners = Array.from(new Set(rows.map((r) => r.owner.trim()).filter(Boolean)));
	const byLowerOwner = new Map<string, { slug: string; avatar: unknown }>();
	try {
		for (let i = 0; i < owners.length; i += 200) {
			const chunk = owners.slice(i, i + 200);
			const placeholders = chunk.map(() => "?").join(",");
			const args = chunk.map((o) => o.toLowerCase());
			const found = db
				.prepare(
					`SELECT handle, slug, avatar FROM ec_authors
					 WHERE locale = 'zh-CN' AND deleted_at IS NULL AND LOWER(handle) IN (${placeholders})`,
				)
				.all(...args) as any[];
			for (const r of found) {
				const key = String(r.handle || "").toLowerCase();
				const prev = byLowerOwner.get(key);
				if (!prev || (!prev.avatar && r.avatar)) {
					byLowerOwner.set(key, { slug: String(r.slug || ""), avatar: r.avatar });
				}
			}
		}
	} catch {}
	for (const r of rows) {
		const owner = r.owner.trim();
		const gh = `https://avatars.githubusercontent.com/${encodeURIComponent(owner || "octocat")}?size=80`;
		r.avatarFallback = gh;
		r.avatarUrl = gh;
		const info = byLowerOwner.get(owner.toLowerCase());
		if (!info) continue;
		r.authorSlug = info.slug;
		try {
			const av = typeof info.avatar === "string" ? JSON.parse(info.avatar) : info.avatar;
			const skey = String(av?.meta?.storageKey || "");
			if (/^[A-Za-z0-9._-]+$/.test(skey)) {
				r.avatarUrl = `/_emdash/api/media/file/${encodeURIComponent(skey)}`;
			} else if (av?.provider === "external" && typeof av?.src === "string" && av.src.startsWith("https://")) {
				r.avatarUrl = av.src;
			}
		} catch {}
	}
}

function mapRows(db: DatabaseSync, raw: any[]): DirRow[] {
	const rows: DirRow[] = raw.map((r) => {
		let cats: string[] = [];
		try {
			const parsed = JSON.parse(String(r.categories || "[]"));
			if (Array.isArray(parsed)) cats = parsed.map((x) => String(x));
		} catch {}
		const owner = String(r.owner || "");
		const rawL0 = String(r.l0 || "");
		const l0Norm = rawL0 === "pass" || rawL0 === "warn" || rawL0 === "risk" ? rawL0 : "unchecked";
		return {
			slug: String(r.slug || ""),
			title: String(r.title || r.slug || ""),
			owner,
			repo: String(r.repo || ""),
			description: cleanText(r.description, 180),
			stars: Number(r.stars || 0),
			categories: cats,
			l0: l0Norm,
			kind: String(r.plugin_kind || "plugin"),
			lastPush: String(r.last_push || ""),
			language: String(r.language || ""),
			authorSlug: "",
			avatarUrl: `https://avatars.githubusercontent.com/${encodeURIComponent(owner || "octocat")}?size=80`,
			avatarFallback: `https://avatars.githubusercontent.com/${encodeURIComponent(owner || "octocat")}?size=80`,
		};
	});
	attachAuthorAvatars(db, rows);
	return rows;
}

/** 条目查询（页码越界时夹到最后一页；空库 pages=1） */
export function listDirectory(query: DirQuery = {}): DirResult {
	const pageSize = DIR_PAGE_SIZE;
	const sort = resolveSort(query.sort);
	const q = String(query.q ?? "").trim().slice(0, 80);
	const cat = String(query.cat ?? "").trim();
	const l0 = resolveL0(query.l0);
	const kind = resolveKind(query.kind);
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
	if (l0) {
		where.push(
			"COALESCE((SELECT l.final_verdict FROM ec_l0_results l WHERE l.plugin_ref = p.slug LIMIT 1), 'unchecked') = ?",
		);
		args.push(l0);
	}
	if (kind) {
		where.push("p.plugin_kind = ?");
		args.push(kind);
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
		if (!total) return { total: 0, page: 1, pages: 1, pageSize, sort, rows: [], fromDb: true };
		const pages = Math.max(1, Math.ceil(total / pageSize));
		const page = Math.min(wantPage, pages);
		const raw = db
			.prepare(`${ROW_SELECT} WHERE ${w} ORDER BY ${order} LIMIT ? OFFSET ?`)
			.all(...args, pageSize, (page - 1) * pageSize) as any[];
		return { total, page, pages, pageSize, sort, rows: mapRows(db, raw), fromDb: true };
	} catch {
		return empty();
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
}

/** Top 10 矩阵数据：给定二级类目 slug，各自按星标降序取前 perCat 条（字段口径与目录列表一致）。 */
export function listCategoryTop(slugs: string[], perCat = 10): Record<string, DirRow[]> {
	const out: Record<string, DirRow[]> = {};
	const n = Math.max(1, Math.min(50, Math.floor(perCat)));
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		for (const slug of slugs) {
			if (!slug) continue;
			const raw = db
				.prepare(
					`${ROW_SELECT} WHERE p.locale = 'zh-CN' AND p.status = 'published' AND p.deleted_at IS NULL AND p.categories LIKE ? ESCAPE '\\' ORDER BY COALESCE(p.stars, 0) DESC, p.slug ASC LIMIT ?`,
				)
				.all(`%"${escapeLike(slug)}"%`, n) as any[];
			out[slug] = mapRows(db, raw);
		}
	} catch {}
	finally {
		try {
			if (db) db.close();
		} catch {}
	}
	return out;
}
