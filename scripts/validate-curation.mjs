#!/usr/bin/env node
/** 精选池校验（任一失败 → exit 1，阻断 build / 发布）。
 *  用法：node scripts/validate-curation.mjs   （Node ≥22.18 直接加载 .ts；不新增依赖）
 *  规则见 deliverables/strategy/09-plugin-page-prd.md §6.5 + 11-开工前审查与修订 §1。
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import {
	CURATED,
	CANDIDATES,
	CURATION,
	EXCLUDED,
	SCENE_PACKS,
	WEEKLY_BATCHES,
} from "../src/data/curation.ts";
import { SCENES, SCENE_BY_SLUG, NAV_SCENES, CATEGORY_TO_SCENE, BANNED_SCENE_WORDS } from "../src/data/scenes.ts";

const root = process.cwd();
const dbFile = process.env.EMDASH_DB_PATH || path.join(root, "data.db");
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const len = (s) => [...String(s || "")].length;

// 硬规定 12：只做信息整理，不做选型顾问（禁用人群标签 / 推荐结论 / 评价词）
const BANNED_COPY = /(最|第一|唯一|全网独家|使用人数|下载量|评分|收藏|付费|官方|适合谁|不适合谁|适合|不适合|推荐|首选|最佳|建议|值得|替代|必装|别装|闭眼|神器|放心|划算|新手|老手|小白|重度用户|轻量用户)/;
const FORBIDDEN_FIELDS = ["fitForZh", "notFitForZh", "role"];
const LIMITS = { oneLinerZh: [4, 24], maxCostZh: [4, 24] };

// ── 1. 场景定义 ──
const navCount = NAV_SCENES.length;
const platformCount = SCENES.filter((s) => s.isPlatform).length;
if (platformCount !== 1) err(`平台层场景应恰 1 条，实际 ${platformCount}`);
if (SCENES.length !== navCount + platformCount) err(`SCENES 应等于 NAV_SCENES + 平台层，实际 ${SCENES.length} / ${navCount} + ${platformCount}`);
if (navCount < 10) err(`NAV_SCENES 应 ≥ 10，实际 ${navCount}`);
const seenSlug = new Set();
const seenId = new Set();
for (const s of SCENES) {
	if (seenSlug.has(s.slug)) err(`场景 slug 重复：${s.slug}`);
	seenSlug.add(s.slug);
	if (seenId.has(s.id)) err(`场景 id 重复：${s.id}`);
	seenId.add(s.id);
	for (const w of BANNED_SCENE_WORDS) {
		if (s.nameZh.includes(w)) err(`场景名「${s.nameZh}」含禁用词「${w}」`);
		if (s.taglineZh.includes(w)) err(`场景一句话「${s.taglineZh}」含禁用词「${w}」`);
	}
	if (!/^#[0-9a-f]{6}$/i.test(s.color)) err(`场景 ${s.slug} color 非法：${s.color}`);
}
for (const c of Object.keys(CATEGORY_TO_SCENE)) {
	if (!(c in CATEGORY_TO_SCENE)) continue;
	const t = CATEGORY_TO_SCENE[c];
	if (t && !SCENE_BY_SLUG[t]) err(`CATEGORY_TO_SCENE.${c} 指向未知场景 ${t}`);
}

// ── 2. 记录字段 ──
const all = [...CURATED, ...CANDIDATES];
const seen = new Set();
for (const it of all) {
	if (seen.has(it.slug)) err(`slug 重复：${it.slug}`);
	seen.add(it.slug);
	if (!SCENE_BY_SLUG[it.primaryScene]) err(`${it.slug}: primaryScene 非法 ${it.primaryScene}`);
	if ((it.secondaryScenes || []).length > 1) err(`${it.slug}: secondaryScenes 最多 1 个`);
	if ((it.secondaryScenes || []).includes(it.primaryScene)) err(`${it.slug}: secondaryScenes 不能等于 primaryScene`);
	for (const f of FORBIDDEN_FIELDS) {
		if (Object.prototype.hasOwnProperty.call(it, f)) err(`${it.slug}: 出现已废止字段 ${f}（硬规定 12）`);
	}
	if (it.status === "curated") {
		if (it.batch !== "p0") err(`${it.slug}: curated 必须标 batch=p0`);
		if (!Number.isInteger(it.weight) || it.weight < 1) err(`${it.slug}: weight 必须为正整数`);
		for (const [field, [lo, hi]] of Object.entries(LIMITS)) {
			const v = it[field];
			if (!v) { err(`${it.slug}: 缺 ${field}`); continue; }
			const n = len(v);
			if (n < lo || n > hi) err(`${it.slug}: ${field} 长度 ${n} 超出 ${lo}–${hi}（${v}）`);
			const hit = String(v).match(BANNED_COPY);
			if (hit) err(`${it.slug}: ${field} 含禁用词「${hit[1]}」（${v}）`);
		}
		if (/^[的是个本该]/.test(String(it.oneLinerZh || ""))) err(`${it.slug}: oneLinerZh 不应以「的/是/一个/本/该」开头`);
		if (!it.curatedAt) err(`${it.slug}: 缺 curatedAt`);
		if (!it.curatedBy) err(`${it.slug}: 缺 curatedBy`);
		if (!it.nominatedBy) err(`${it.slug}: 缺 nominatedBy`);
	} else if (it.status === "candidate") {
		if (it.batch !== "p1") err(`${it.slug}: candidate 必须标 batch=p1`);
		if (!it.note) warn(`${it.slug}: candidate 建议写 note（待复核原因）`);
	} else if (it.status === "excluded") {
		if (!it.excludedReason) err(`${it.slug}: excluded 缺 excludedReason`);
	}
}

// ── 3. 黑名单不得进池 ──
for (const e of EXCLUDED) {
	if (seen.has(e.slug)) err(`黑名单 ${e.slug} 出现在 curation 中`);
}
for (const it of CURATED) {
	if (/purge|jailbreak|spicy/i.test(it.slug)) err(`${it.slug}: 命中破甲/越狱类黑名单模式`);
}

// ── 4. 分组计数 / weight ──
const sceneCards = {};
for (const s of SCENES) sceneCards[s.slug] = CURATED.filter((c) => c.primaryScene === s.slug);
for (const s of SCENES) {
	const list = sceneCards[s.slug];
	const min = s.isPlatform ? 5 : 5;
	const max = 10;
	if (list.length < min || list.length > max) err(`场景 ${s.slug} curated 数 ${list.length} 不在 [${min},${max}]`);
	const weights = new Set();
	for (const c of list) {
		if (weights.has(c.weight)) err(`场景 ${s.slug} weight 重复：${c.weight}（${c.slug}）`);
		weights.add(c.weight);
	}
	if (s.verdicts !== undefined) err(`场景 ${s.slug}: verdicts 已废止（硬规定 12：不写场景判断）`);
}

// ── 5. flags 对应（newStar 6 / scenePack 17 卡 5 包；mustHave 已废止） ──
const newStars = all.filter((c) => c.flags?.newStar);
if (newStars.length !== 6) err(`newStar 应 6 张，实际 ${newStars.length}`);
for (const c of all) if (c.flags?.mustHave) err(`${c.slug}: flags.mustHave 已废止（硬规定 12）`);
const packCounts = {};
for (const c of all) if (c.flags?.scenePack) packCounts[c.flags.scenePack] = (packCounts[c.flags.scenePack] || 0) + 1;
const expectedPacks = { writing: 4, design: 3, memory: 3, automation: 3, remote: 4 };
for (const [k, n] of Object.entries(expectedPacks)) {
	if (packCounts[k] !== n) err(`scenePack ${k} 应 ${n} 张，实际 ${packCounts[k] || 0}`);
}
for (const k of Object.keys(packCounts)) if (!(k in expectedPacks)) err(`未知 scenePack key：${k}`);
if (!newStars.length) err("newStar 不应为空");

// ── 6. 本周值班 ──
for (const b of WEEKLY_BATCHES) {
	if (b.slugs.length < 6 || b.slugs.length > 8) err(`WEEKLY_BATCHES ${b.id} 应 6–8 个，实际 ${b.slugs.length}`);
	for (const s of b.slugs) {
		const c = CURATED.find((x) => x.slug === s);
		if (!c) err(`WEEKLY_BATCHES ${b.id} 含未发布 slug：${s}`);
	}
}
if (WEEKLY_BATCHES.length < 2) warn("WEEKLY_BATCHES 少于 2 批，「下一批」无法切换");

// ── 7. 数据库核验（只读） ──
let db = null;
try {
	if (!fs.existsSync(dbFile)) {
		err(`找不到数据库：${dbFile}`);
	} else {
		db = new DatabaseSync(dbFile, { readOnly: true });
		const getP = db.prepare("SELECT slug, stars, license, status, deleted_at FROM ec_plugins WHERE slug = ? AND locale = 'zh-CN' LIMIT 1");
		const getL0 = db.prepare("SELECT final_verdict FROM ec_l0_results WHERE plugin_ref = ? LIMIT 1");
		for (const it of CURATED) {
			const row = getP.get(it.slug);
			if (!row) { err(`${it.slug}: 不在库（zh-CN）`); continue; }
			if (row.status !== "published" || row.deleted_at) err(`${it.slug}: 状态 ${row.status} / deleted ${row.deleted_at}`);
			if (Number(row.stars) < 100) err(`${it.slug}: star ${row.stars} < 100`);
			if (!row.license) warn(`${it.slug}: license 为空`);
			const l0 = getL0.get(it.slug);
			const v = l0?.final_verdict;
			if (v !== "pass" && v !== "warn") err(`${it.slug}: L0 终判 ${v || "缺失"} 不可入选`);
		}
		// L1 10 条全部 curated
		let evalRefs = [];
		try {
			evalRefs = db.prepare("SELECT plugin_ref FROM ec_eval_reports WHERE status='published' AND is_demo=0 AND deleted_at IS NULL").all().map((r) => r.plugin_ref).filter(Boolean);
		} catch {
			warn("ec_eval_reports 不可读，跳过 L1 覆盖检查");
		}
		for (const ref of evalRefs) {
			const c = CURATED.find((x) => x.slug === ref);
			if (!c) err(`L1 已评插件 ${ref} 不在 curated 池`);
		}
		const l1InPool = CURATED.filter((c) => evalRefs.includes(c.slug)).length;
		var l1Count = l1InPool;
		var evalTotal = evalRefs.length;
	}
} catch (e) {
	err(`数据库校验异常：${e?.message || e}`);
} finally {
	try { if (db) db.close(); } catch {}
}

// ── 8. 汇总 ──
const totalCurated = CURATED.length;
if (totalCurated > 150) err(`池子 ${totalCurated} 超过上限 150`);
const byScene = Object.fromEntries(SCENES.map((s) => [s.slug, sceneCards[s.slug].length]));
const report = {
	curated: totalCurated,
	candidates: CANDIDATES.length,
	excluded: EXCLUDED.length,
	byScene,
	flags: { newStar: newStars.length, scenePack: packCounts },
	weeklyBatches: WEEKLY_BATCHES.map((b) => `${b.id}:${b.slugs.length}`),
	l1: typeof l1Count !== "undefined" ? `${l1Count}/${evalTotal}` : "n/a",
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
console.log("\nOK · validate:curation passed");
