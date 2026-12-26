#!/usr/bin/env node
/** 99 星精选池校验（§8）：阈值 99、第三方桌面客户端不进「新增」池、现存编辑判断层保留、池 = curated ∪ 新增。
 *  与 validate:curation 分工：curation 只验编辑判断层（146）；本脚本只验星数派生池与豁免口径。
 *  用法：node scripts/validate-starpool.mjs
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const tax = await import(pathToFileURL(path.join(root, "src/data/taxonomy.ts")).href);
const { CURATED } = await import(pathToFileURL(path.join(root, "src/data/curation.ts")).href);
const data = await import(pathToFileURL(path.join(root, "src/utils/taxonomy-data.ts")).href);

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

if (data.STAR_POOL_MIN !== 99) err(`STAR_POOL_MIN 应为 99，实际 ${data.STAR_POOL_MIN}`);

const curated = CURATED.filter((c) => c.status === "curated");
const curatedSet = new Set(curated.map((c) => c.slug));
const stats = data.getTaxonomyStats();
if (!stats.fromDb) err("读不到 data.db（或表为空），无法校验 99 星池");

const dbFile = process.env.EMDASH_DB_PATH || path.join(root, "data.db");
if (!fs.existsSync(dbFile)) err(`找不到数据库：${dbFile}`);

if (stats.fromDb && fs.existsSync(dbFile)) {
	const db = new DatabaseSync(dbFile, { readOnly: true });
	try {
		const base = "locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL";
		const rows = db
			.prepare(`SELECT slug, stars, platform, plugin_kind, archived FROM ec_plugins WHERE ${base}`)
			.all();
		const isDesktop = (p) => String(p ?? "").includes("desktop-client");
		let qualifying = 0;
		let desktopQualifying = 0;
		let curatedDesktop = 0;
		let newPool = 0;
		let buffer = 0;
		const pool = new Set();
		for (const r of rows) {
			const slug = String(r.slug);
			const stars = Number(r.stars || 0);
			const archived = r.archived === true || Number(r.archived) === 1;
			const desktop = isDesktop(r.platform);
			const q = stars >= 99 && !archived;
			const isCur = curatedSet.has(slug);
			if (isCur && desktop) curatedDesktop++;
			if (q) {
				qualifying++;
				if (desktop) desktopQualifying++;
				else if (!isCur) {
					newPool++;
					if (String(r.plugin_kind || "") === "client") buffer++;
				}
			}
			if (isCur || (q && !desktop)) pool.add(slug);
			if (isCur && stars < 99) warn(`编辑判断层 ${slug} 星数 ${stars} < 99（已入编辑层不自动下架，走季度复核）`);
			if (!isCur && q && desktop && pool.has(slug)) err(`${slug}: 第三方桌面客户端不应进新增池`);
		}
		if (stats.starPool.qualifying !== qualifying) err(`qualifying 口径不一致：stats=${stats.starPool.qualifying} sql=${qualifying}`);
		if (stats.starPool.desktopClientQualifying !== desktopQualifying) err(`desktopClientQualifying 不一致：stats=${stats.starPool.desktopClientQualifying} sql=${desktopQualifying}`);
		if (stats.starPool.newPool !== newPool) err(`newPool 不一致：stats=${stats.starPool.newPool} sql=${newPool}`);
		if (stats.starPool.pool !== pool.size) err(`pool 不一致：stats=${stats.starPool.pool} sql=${pool.size}`);
		if (stats.starPool.curatedDesktopClient !== curatedDesktop) err(`curatedDesktopClient 不一致`);
		if (stats.starPool.bufferClientKind !== buffer) err(`bufferClientKind 不一致`);
		if (stats.starPool.pool !== curated.length + newPool) {
			// curated 中不在库的行会破坏等式；先提示
			const missing = curated.filter((c) => !rows.some((r) => String(r.slug) === c.slug)).map((c) => c.slug);
			if (missing.length) err(`编辑层有 ${missing.length} 条不在库：${missing.slice(0, 5).join(",")}`);
			else err(`入池等式不成立：pool=${stats.starPool.pool} ≠ curated(${curated.length}) + newPool(${newPool})`);
		}
		// 口径披露：文档 12-26 快照为 473（严口径 456）；线上实时库会随星数同步变化
		if (stats.starPool.pool !== 473 && stats.starPool.pool !== 456) {
			warn(`入池 ${stats.starPool.pool} 与 18 号方案 12-26 快照（473 / 严口径 456）不同——实时库口径，属正常漂移`);
		}
		const sumByL1 = Object.values(stats.starPool.poolByL1).reduce((a, b) => a + b, 0);
		if (sumByL1 < stats.starPool.pool) err(`poolByL1 合计 ${sumByL1} 小于入池数 ${stats.starPool.pool}（跨一级应 ≥）`);
		for (const code of Object.keys(stats.starPool.poolByL1)) {
			if (!tax.L1_BY_CODE[code]) err(`poolByL1 含未知 L1：${code}`);
		}
	} finally {
		db.close();
	}
}

const report = {
	min: data.STAR_POOL_MIN,
	plugins: stats.plugins,
	editorialLayer: curated.length,
	qualifying: stats.starPool.qualifying,
	desktopClientQualifying: stats.starPool.desktopClientQualifying,
	curatedLegacyDesktopClient: stats.starPool.curatedDesktopClient,
	newPool: stats.starPool.newPool,
	pool: stats.starPool.pool,
	bufferClientKind: stats.starPool.bufferClientKind,
	poolByL1: stats.starPool.poolByL1,
	errors: errors.length,
	warnings: warnings.length,
};
console.log(JSON.stringify(report, null, 1));
if (warnings.length) {
	console.log("\nWARN:");
	for (const w of warnings) console.log("  - " + w);
}
if (errors.length) {
	console.error(`\nFAIL (${errors.length}):`);
	for (const e of errors) console.error("  - " + e);
	process.exit(1);
}
console.log("\nOK · validate:starpool passed");