/** 有 AI 导读的插件判定（只读，供 sitemap / 详情页 robots / 推送 / 自检共用）。
 *
 *  判定口径（与日更管线的导读范本一致）：
 *    · v2 五节式（插件说明范本）：一、项目定位 / 二、核心能力分层 / 三、安装方式 /
 *      四、兼容性与前置条件 / 五、已知限制
 *    · v1 三段式（存量）：它是干什么的 / 核心功能 / 怎么用它
 *    命中上述标题中 **≥2 个不同小节标题** 即算「有导读」。
 *      （单节命中可能是正文里恰好提到这四个字，不足以说明有完整导读。）
 *
 *  两套实现，口径必须完全一致：
 *    1) hasGuideContent(content) —— 解析单条 PortableText 正文，详情页用它判断
 *       是否可索引（零额外 IO，用的就是页面要渲染的那份正文）。
 *    2) getGuidePluginSlugs() —— 走 SQLite json_each 一次性取全站清单，
 *       sitemap / 推送脚本用它（避免把 1.6GB 正文读进 Node 逐条解析）。
 *    两者判据都是「style 以 h 开头的块里，标题文本命中集合且去重计数 ≥2」。
 *
 *  降级策略：DB 不可读 / 缺表 / JSON 异常一律返回空集合，绝不 500。
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

/** v2 五节式标题 */
const V2_HEADS = ["一、项目定位", "二、核心能力分层", "三、安装方式", "四、兼容性与前置条件", "五、已知限制"];
/** v1 三段式标题 */
const V1_HEADS = ["它是干什么的", "核心功能", "怎么用它"];

/** 计入导读判定的小节标题（v2 + v1 合并去重） */
export const GUIDE_HEADS: readonly string[] = Array.from(new Set([...V2_HEADS, ...V1_HEADS]));

/** 至少命中这么多个不同小节标题才算「有导读」 */
const MIN_HEADS = 2;

/**
 * 从 PortableText 正文数组里数出命中的小节标题（去重）。
 * 只看 style 以 "h" 开头的块 —— 正文段落 style 是 normal / block / listItem 等，
 * 不会把「正文里提到『核心功能』四个字」误判成小节标题。
 */
export function countGuideHeads(content: unknown): number {
	if (!Array.isArray(content)) return 0;
	const hit = new Set<string>();
	for (const block of content) {
		if (!block || typeof block !== "object") continue;
		const style = String((block as any).style ?? "");
		if (!style.startsWith("h")) continue;
		const children = (block as any).children;
		if (!Array.isArray(children)) continue;
		for (const child of children) {
			if (!child || typeof child !== "object") continue;
			const text = (child as any).text;
			if (typeof text !== "string") continue;
			if ((GUIDE_HEADS as readonly string[]).includes(text)) hit.add(text);
		}
	}
	return hit.size;
}

/** 单条插件正文是否有导读 */
export function hasGuideContent(content: unknown): boolean {
	return countGuideHeads(content) >= MIN_HEADS;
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

let memo: { at: number; slugs: string[] } | null = null;
const TTL_MS = 5 * 60 * 1000;

/**
 * 有导读的已发布中文插件 slug 清单（升序、去重）。
 * DB 异常时返回空数组。
 */
export function getGuidePluginSlugs(): string[] {
	const now = Date.now();
	if (memo && now - memo.at < TTL_MS) return memo.slugs;

	const placeholders = GUIDE_HEADS.map(() => "?").join(",");
	const sql = `
		SELECT p.slug AS slug
		FROM ec_plugins p
		JOIN json_each(p.content) b
		  ON json_extract(b.value, '$.style') LIKE 'h%'
		JOIN json_each(b.value, '$.children') ch
		  ON json_extract(ch.value, '$.text') IN (${placeholders})
		WHERE p.locale = 'zh-CN'
		  AND p.status = 'published'
		  AND p.deleted_at IS NULL
		  AND json_valid(p.content) = 1
		GROUP BY p.slug
		HAVING COUNT(DISTINCT json_extract(ch.value, '$.text')) >= ${MIN_HEADS}
		ORDER BY p.slug ASC`;

	let slugs: string[] = [];
	let db: DatabaseSync | null = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const rows = db.prepare(sql).all(...GUIDE_HEADS) as unknown as { slug: string }[];
		slugs = rows.map((r) => String(r.slug || "")).filter(Boolean);
	} catch {
		slugs = [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}

	memo = { at: now, slugs };
	return slugs;
}

/** 有导读的插件 slug 集合（便于 in 判断） */
export function getGuidePluginSlugSet(): Set<string> {
	return new Set(getGuidePluginSlugs());
}
