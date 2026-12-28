#!/usr/bin/env node
/**
 * 专题字段迁移（幂等）：通过 emdash 官方 SchemaRegistry 给 blog_posts 与 ai_news 增加 9 个字段，
 * 支持同步 seed/seed.json，保证全新环境从 seed 建库时自带同结构。
 *
 * 用法：
 *   node scripts/migrate-topic-fields.mjs --app-dir /opt/emdash --db /opt/emdash/data.db
 *   node scripts/migrate-topic-fields.mjs --app-dir . --sync-seed --seed-only
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

export const TOPIC_FIELDS = [
	{ slug: "column", label: "常驻栏目", type: "string", required: false },
	{ slug: "topic_slugs", label: "归属专题 slug（JSON 数组）", type: "text", required: false },
	{ slug: "evidence_level", label: "证据级别", type: "string", required: false },
	{ slug: "tested_version", label: "实测版本", type: "string", required: false },
	{ slug: "verified_at", label: "事实核对日期", type: "datetime", required: false },
	{ slug: "key_facts", label: "事实速览（每行一条）", type: "text", required: false },
	{ slug: "related_plugins", label: "关联插件 slug（JSON 数组）", type: "text", required: false },
	{ slug: "source_items", label: "出处列表（JSON 数组）", type: "text", required: false },
	{ slug: "featured_order", label: "专题排序权重（小者优先）", type: "integer", required: false },
];

export const TARGET_COLLECTIONS = ["blog_posts", "ai_news"];

function argVal(name, fallback = "") {
	const i = process.argv.indexOf(name);
	return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

async function loadEmDash(appDir) {
	const require = createRequire(path.join(path.resolve(appDir), "package.json"));
	const importResolved = async (spec) => import(pathToFileURL(require.resolve(spec)).href);
	const em = await importResolved("emdash");
	const sqliteMod = await importResolved("emdash/db/sqlite");
	const kyselyMod = await importResolved("kysely");
	return {
		SchemaRegistry: em.SchemaRegistry,
		createDialect: sqliteMod.createDialect,
		Kysely: kyselyMod.Kysely,
	};
}

export function syncSeedFile(seedPath) {
	if (!fs.existsSync(seedPath)) throw new Error(`seed 文件不存在：${seedPath}`);
	const seed = JSON.parse(fs.readFileSync(seedPath, "utf8"));
	let changed = 0;
	for (const slug of TARGET_COLLECTIONS) {
		const col = (seed.collections || []).find((c) => c.slug === slug);
		if (!col) continue;
		col.fields = Array.isArray(col.fields) ? col.fields : [];
		for (const f of TOPIC_FIELDS) {
			if (col.fields.some((x) => x.slug === f.slug)) continue;
			col.fields.push({ slug: f.slug, label: f.label, type: f.type, required: false, searchable: false });
			changed++;
		}
	}
	if (changed > 0) fs.writeFileSync(seedPath, JSON.stringify(seed, null, 2) + "\n", "utf8");
	return changed;
}

export async function migrateDbFields({ appDir, dbPath }) {
	const { SchemaRegistry, createDialect, Kysely } = await loadEmDash(appDir);
	const dialect = createDialect({ url: `file:${path.resolve(dbPath)}` });
	const db = new Kysely({ dialect });
	const registry = new SchemaRegistry(db);
	const report = [];
	try {
		for (const colSlug of TARGET_COLLECTIONS) {
			for (const f of TOPIC_FIELDS) {
				const existing = await registry.getField(colSlug, f.slug);
				if (existing) {
					report.push(`${colSlug}.${f.slug}: skip(exists)`);
					continue;
				}
				await registry.createField(colSlug, {
					slug: f.slug,
					label: f.label,
					type: f.type,
					required: false,
					searchable: false,
				});
				report.push(`${colSlug}.${f.slug}: created`);
			}
		}
	} finally {
		await db.destroy();
	}
	return report;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
	const appDir = path.resolve(argVal("--app-dir", process.cwd()));
	const dbPath = path.resolve(appDir, argVal("--db", process.env.EMDASH_DB_PATH || "data.db"));
	if (process.argv.includes("--seed-only")) {
		const n = syncSeedFile(path.join(appDir, "seed/seed.json"));
		console.log(`seed.json 同步完成：新增 ${n} 个字段定义`);
		process.exit(0);
	}
	const rep = await migrateDbFields({ appDir, dbPath });
	console.log(rep.join("\n"));
	if (process.argv.includes("--sync-seed")) {
		const n = syncSeedFile(path.join(appDir, "seed/seed.json"));
		console.log(`seed.json 同步：新增 ${n} 个字段定义`);
	}
}
