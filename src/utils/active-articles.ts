/** 活跃文章 slug 判定（只读 DB + 60 秒进程内缓存）。
 *  供中间件 .html 入口活跃预检：仅当确有已发布未删除文章时 301 到目录形式，否则直接 404，
 *  避免把已删旧文送进 301→404 链，也避免 .html 经 decodeSlug 剥后缀产出 200 重复页。 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const TTL_MS = 60_000;
let memo: { at: number; set: Set<string> } | null = null;

function dbPath(): string {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean) as string[];
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

export function hasActiveArticle(collection: "blog_posts" | "ai_news", slug: string): boolean {
	try {
		const now = Date.now();
		if (!memo || now - memo.at < TTL_MS) {
			const db = new DatabaseSync(dbPath(), { readOnly: true });
			try {
				const rows = db
					.prepare(
						`SELECT 'blog_posts' AS collection, slug FROM ec_blog_posts
						 WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL
						 UNION ALL
						 SELECT 'ai_news' AS collection, slug FROM ec_ai_news
						 WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL`,
					)
					.all() as any[];
				memo = { at: now, set: new Set(rows.map((r) => `${r.collection}:${r.slug}`)) };
			} finally {
				try {
					db.close();
				} catch {}
			}
		}
		return memo.set.has(`${collection}:${slug}`);
	} catch {
		return false;
	}
}
