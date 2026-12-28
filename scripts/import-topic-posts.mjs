#!/usr/bin/env node
/**
 * 首批专题深读与语录字段导入（幂等）。
 * 通过 emdash 官方 SchemaRegistry / ContentRepository 写库；publish 使用 promoteRevision=false，
 * 避免旧 live_revision 快照字段回写覆盖刚 update 的主表列（emdash 1.8.0 行为已核对源码）。
 *
 * 用法：
 *   node scripts/import-topic-posts.mjs --app-dir /opt/emdash --db /opt/emdash/data.db
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { TOPIC_POSTS, QUOTE_BACKFILL } from "./topic-posts-data.mjs";

function argVal(name, fallback = "") {
	const i = process.argv.indexOf(name);
	return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

async function loadDeps(appDir) {
	const require = createRequire(path.join(path.resolve(appDir), "package.json"));
	const imp = async (spec) => import(pathToFileURL(require.resolve(spec)).href);
	const em = await imp("emdash");
	const sq = await imp("emdash/db/sqlite");
	const ky = await imp("kysely");
	// 与本脚本同仓库的转换工具（支持目录整体拷贝到 staging 后独立运行）
	const relPm = new URL("../src/utils/portable-markdown.ts", import.meta.url);
	const appPm = pathToFileURL(path.join(path.resolve(appDir), "src/utils/portable-markdown.ts"));
	const pmUrl = fs.existsSync(relPm) ? relPm : appPm;
	const pm = await import(pmUrl.href);
	return {
		ContentRepository: em.ContentRepository,
		createDialect: sq.createDialect,
		Kysely: ky.Kysely,
		normalizePortableMarkdown: pm.normalizePortableMarkdown,
	};
}

/** Markdown → 规范 PortableText（复用渲染期同一套 inline/围栏代码转换） */
export function markdownToPortableText(md, normalize) {
	const lines = String(md).replace(/\r\n/g, "\n").split("\n");
	const plain = [];
	let seq = 0;
	let runSeq = 0;
	let activeList = null;
	for (const raw of lines) {
		const s = raw.trimEnd();
		if (!s.trim()) { activeList = null; continue; }
		const key = `kb${++seq}`;
		const mk = (style, text, extra = {}) => ({
			_type: "block",
			_key: key,
			style,
			markDefs: [],
			children: [{ _type: "span", _key: `${key}s`, text, marks: [] }],
			...extra,
		});
		const ul = /^[-*]\s+(.+)$/.exec(s.trim());
		const ol = /^(\d+)\.\s+(.+)$/.exec(s.trim());
		if (ul) {
			if (!activeList || activeList.type !== "bullet") activeList = { type: "bullet", id: `lst${++runSeq}` };
			plain.push(mk("normal", ul[1].trim(), { listItem: "bullet", level: 1, listId: activeList.id }));
		} else if (ol) {
			if (!activeList || activeList.type !== "number") activeList = { type: "number", id: `lst${++runSeq}` };
			plain.push(mk("normal", ol[2].trim(), { listItem: "number", level: 1, listId: activeList.id }));
		} else {
			activeList = null;
			if (s.startsWith("### ")) plain.push(mk("h3", s.slice(4).trim()));
			else if (s.startsWith("## ")) plain.push(mk("h2", s.slice(3).trim()));
			else if (s.startsWith("> ")) plain.push(mk("blockquote", s.slice(2).trim()));
			else plain.push(mk("normal", s.trim()));
		}
	}
	return normalize(plain);
}

async function findActiveRow(db, collection, slug) {
	return db
		.selectFrom(`ec_${collection}`)
		.select(["id", "published_at", "title"])
		.where("slug", "=", slug)
		.where("locale", "=", "zh-CN")
		.where("deleted_at", "is", null)
		.executeTakeFirst();
}

export async function importTopicPosts({ appDir, dbPath, dryRun = false, onlySlug = "" }) {
	const { ContentRepository, createDialect, Kysely, normalizePortableMarkdown } = await loadDeps(appDir);
	const db = new Kysely({ dialect: createDialect({ url: `file:${path.resolve(dbPath)}` }) });
	const repo = new ContentRepository(db);
	const results = [];
	const items = onlySlug ? TOPIC_POSTS.filter((x) => x.slug === onlySlug) : TOPIC_POSTS;
	if (onlySlug && items.length === 0 && onlySlug !== QUOTE_BACKFILL.slug) throw new Error(`未知文章 slug：${onlySlug}`);
	try {
		for (const item of items) {
			const data = {
				title: item.title,
				excerpt: item.excerpt,
				content: markdownToPortableText(item.body, normalizePortableMarkdown),
				source_date: item.source_date,
				author: item.author,
				...item.fields,
			};
			const existing = await findActiveRow(db, item.collection, item.slug);
			if (dryRun) {
				results.push(`${item.slug}: ${existing ? "would-update" : "would-create"} blocks=${data.content.length}`);
				continue;
			}
			let id;
			if (existing) {
				id = existing.id;
				await repo.update(item.collection, id, { data, status: "published", publishedAt: item.publishedAt });
			} else {
				const created = await repo.create({
					type: item.collection,
					slug: item.slug,
					data,
					status: "draft",
					locale: "zh-CN",
					publishedAt: item.publishedAt,
				});
				id = created.id;
			}
			// requireDue=false, promoteRevision=false（不回写旧 revision 快照字段）
			await repo.publish(item.collection, id, item.publishedAt, false, undefined, false);
			const after = await findActiveRow(db, item.collection, item.slug);
			if (!after) throw new Error(`发布后未找到文章：${item.slug}`);
			results.push(`${item.slug}: ${existing ? "updated" : "created"} id=${id}`);
		}

		// 语录字段回填（不动正文/标题/原发布日期）；--only 指定其它文章时跳过
		if (onlySlug && onlySlug !== QUOTE_BACKFILL.slug) return results;
		const qRow = await findActiveRow(db, QUOTE_BACKFILL.collection, QUOTE_BACKFILL.slug);
		if (!qRow) throw new Error("未找到语录文章 liang-wenfeng-quotes（zh-CN）");
		if (!dryRun) {
			await repo.update(QUOTE_BACKFILL.collection, qRow.id, { data: QUOTE_BACKFILL.fields });
			await repo.publish(QUOTE_BACKFILL.collection, qRow.id, qRow.published_at || undefined, false, undefined, false);
			const verify = await db
				.selectFrom("ec_blog_posts")
				.select(["column", "evidence_level", "source_items"])
				.where("id", "=", qRow.id)
				.executeTakeFirst();
			if (verify?.column !== "archive" || !String(verify?.source_items || "").includes("21jingji.com")) {
				throw new Error("语录字段回读校验失败：字段未持久化或被覆盖");
			}
			results.push(`liang-wenfeng-quotes: backfilled id=${qRow.id}`);
		} else {
			results.push(`liang-wenfeng-quotes: would-backfill id=${qRow.id}`);
		}
	} finally {
		await db.destroy();
	}
	return results;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
	const appDir = path.resolve(argVal("--app-dir", process.cwd()));
	const dbPath = path.resolve(appDir, argVal("--db", process.env.EMDASH_DB_PATH || "data.db"));
	const dryRun = process.argv.includes("--dry-run");
	const onlySlug = argVal("--only", "");
	const out = await importTopicPosts({ appDir, dbPath, dryRun, onlySlug });
	console.log(out.join("\n"));
}
