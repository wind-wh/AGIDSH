#!/usr/bin/env node
/**
 * validate:posts —— 直接扫描数据库里的活跃文章正文与专题字段（补上 validate:copy 只扫文件的缺口）。
 *
 * 用法：
 *   node scripts/validate-posts.mjs                     # 默认读 ./data.db（或 EMDASH_DB_PATH）
 *   node scripts/validate-posts.mjs --db /path/data.db  # 对指定 DB 只读校验（如生产快照）
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import { matchBannedWords } from "./copy-rules.mjs";

const root = process.cwd();
const args = process.argv.slice(2);
const dbIdx = args.indexOf("--db");
const dbPath = path.resolve(dbIdx >= 0 ? args[dbIdx + 1] : (process.env.EMDASH_DB_PATH || path.join(root, "data.db")));

const { isColumnSlug } = await import(pathToFileURL(path.join(root, "src/data/columns.ts")).href);
const { TOPICS, TOPIC_MAP } = await import(pathToFileURL(path.join(root, "src/data/topics.ts")).href);

if (!fs.existsSync(dbPath)) {
	console.error(`validate-posts: DB 不存在：${dbPath}`);
	process.exit(2);
}

const db = new DatabaseSync(dbPath, { readOnly: true });
const problems = [];
const add = (where, msg) => problems.push(`${where}: ${msg}`);

function parseJsonArray(v) {
	if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
	if (typeof v === "string" && v.trim()) {
		if (v.trim().startsWith("[")) {
			try {
				const p = JSON.parse(v);
				return Array.isArray(p) ? p.map((x) => String(x).trim()).filter(Boolean) : [];
			} catch {
				return null; // 非法 JSON 数组
			}
		}
		return v.split(",").map((x) => x.trim()).filter(Boolean);
	}
	return [];
}

function parseSourceItems(v) {
	if (typeof v !== "string" || !v.trim()) return null;
	try {
		const p = JSON.parse(v);
		return Array.isArray(p) ? p : null;
	} catch {
		return null;
	}
}

function blockPlain(block, includeQuotes = true) {
	if (!block || typeof block !== "object") return "";
	if (!includeQuotes) {
		if (block.style === "blockquote") return "";
		const raw = (Array.isArray(block.children) ? block.children : []).map((c) => c?.text ?? "").join("").trim();
		// 整段独立引文（「…」逐字引语）不参与编辑口径禁词拦截，避免篡改受访者原话
		if (/^「[^」]{1,600}」$/.test(raw)) return "";
	}
	if (block._type === "code" && typeof block.code === "string") return block.code;
	return (Array.isArray(block.children) ? block.children : []).map((c) => c?.text ?? "").join("");
}

const tableCols = (t) => new Set(db.prepare(`PRAGMA table_info("${t}")`).all().map((r) => r.name));
const pluginSlugs = new Set(
	db.prepare("SELECT DISTINCT slug FROM ec_plugins WHERE deleted_at IS NULL AND locale = 'zh-CN' AND status = 'published'").all().map((r) => r.slug),
);

const allActiveRows = [];
for (const [table, col, prefix] of [["ec_blog_posts", "blog_posts", "/blog/"], ["ec_ai_news", "ai_news", "/ai-news/"]]) {
	const cols = tableCols(table);
	const has = (name) => (cols.has(name) ? name : `NULL AS ${name}`);
	const rows = db
		.prepare(
			`SELECT id, slug, locale, status, title, excerpt, content, source_url, ${has("column")}, ${has("topic_slugs")}, ${has("evidence_level")}, ${has("tested_version")}, ${has("verified_at")}, ${has("key_facts")}, ${has("related_plugins")}, ${has("source_items")} FROM ${table} WHERE deleted_at IS NULL AND locale = 'zh-CN'`,
		)
		.all();

	for (const r of rows) {
		const where = `${col}/${r.slug}`;
		allActiveRows.push({ table: col, slug: r.slug, topics: parseJsonArray(r.topic_slugs) || [] });
		let textAll = [r.title, r.excerpt, r.key_facts].filter(Boolean).join("\n");
		let h2Count = 0;
		try {
			const blocks = JSON.parse(r.content || "[]");
			for (const b of Array.isArray(blocks) ? blocks : []) {
				textAll += "\n" + blockPlain(b, false);
				if (b && b._type === "block" && b.style === "h2") h2Count++;
			}
		} catch (e) {
			add(where, `content PortableText 解析失败：${e.message}`);
		}

		const hits = matchBannedWords(textAll, false);
		if (hits.length) add(where, `文案禁用短语/元话语标签命中：${hits.join("、")}`);

		if (!isColumnSlug(r.column)) add(where, `column 非法或为空：${String(r.column)}`);

		const topics = parseJsonArray(r.topic_slugs);
		if (!topics) add(where, "topic_slugs 不是合法 JSON 数组");
		else {
			if (topics.length > 2) add(where, `topic_slugs 超过 2 个（${topics.length}）`);
			for (const t of topics) if (!TOPIC_MAP[t]) add(where, `topic_slugs 含未注册专题：${t}`);
		}

		const level = r.evidence_level;
		if (!["official", "tested", "mixed", "compiled"].includes(level)) add(where, `evidence_level 非法：${String(level)}`);
		if (level === "tested" || level === "mixed") {
			if (!r.tested_version || !String(r.tested_version).trim()) add(where, `evidence_level=${level} 但未填 tested_version`);
		}
		if (!r.verified_at || !String(r.verified_at).trim()) add(where, "verified_at（核对日期）为空");

		const si = parseSourceItems(r.source_items);
		if (!si || si.length < 1 || si.length > 10) {
			add(where, "source_items 须为 1–10 条的 JSON 数组");
		} else {
			const selfUrls = [`https://www.agidsh.com${prefix}${r.slug}/`, `http://www.agidsh.com${prefix}${r.slug}/`];
			for (const it of si) {
				if (!it || typeof it.label !== "string" || !it.label.trim()) add(where, "source_items 存在空 label");
				const u = String(it?.url || "");
				let okUrl = false;
				try {
					const parsed = new URL(u);
					okUrl = parsed.protocol === "https:" || parsed.protocol === "http:";
				} catch {}
				if (!okUrl) add(where, `source_items URL 非法：${u}`);
				if (selfUrls.includes(u)) add(where, `source_items URL 指向文章自身：${u}`);
			}
		}

		if (r.related_plugins) {
			const rp = parseJsonArray(r.related_plugins);
			if (!rp) add(where, "related_plugins 不是合法 JSON 数组");
			else {
				if (rp.length > 6) add(where, `related_plugins 超过 6 个（${rp.length}）`);
				for (const slug of rp) if (!pluginSlugs.has(slug)) add(where, `related_plugins 在 ec_plugins 中不存在：${slug}`);
			}
		}

		if (col === "blog_posts" && h2Count < 2) add(where, `blog_posts 深读 h2 数量不足 2（当前 ${h2Count}）`);
		if (!r.content || r.content === "[]") add(where, "content 正文为空");
	}
}

// 专题开栏门槛：status === "live" 必须有 ≥4 个独立展示条目（策展非文章链接 + 归属文章 + 策展玩法），且归属专题的文章/玩法 ≥1
for (const t of TOPICS) {
	if (t.status !== "live") continue;
	const ownedItems = allActiveRows.filter((r) => r.topics.includes(t.slug)).length;
	const playOwned = (t.playSlugs || []).length;
	// evidenceLinks 里的文章 URL 若与 ownedItems 重复不另计，但证据卡本身也是独立可展示内容；为防灌水只计非 /blog/ 文章链接
	const evidenceCards = (t.evidenceLinks || []).filter((l) => !l.href.startsWith("/blog/")).length;
	const totalDisplay = evidenceCards + ownedItems + playOwned;
	if (ownedItems < 1) add(`topic/${t.slug}`, `live 专题缺少至少 1 篇本专题原创深读稿（当前 ${ownedItems}）`);
	if (totalDisplay < 4) add(`topic/${t.slug}`, `live 专题展示条目不足 4 个（当前 ${totalDisplay}）`);
	for (const rel of t.relatedTopics || []) {
		if (!TOPIC_MAP[rel]) add(`topic/${t.slug}`, `relatedTopics 未注册：${rel}`);
	}
}

db.close();

if (problems.length) {
	for (const p of problems) console.log("  ✗ " + p);
	console.log(`\nvalidate-posts: ${problems.length} 个问题（DB=${dbPath}）`);
	process.exit(1);
}
console.log(`  ✓ validate-posts: 0 问题（扫描活跃 zh 文章 ${allActiveRows.length} 篇，专题 ${TOPICS.filter((t) => t.status === "live").length} 个，DB=${path.basename(dbPath)}）`);
