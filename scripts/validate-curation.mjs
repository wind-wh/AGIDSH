#!/usr/bin/env node
/** 精选池校验（分类体系 v1.3；任一失败 → exit 1，阻断 build / 发布）。
 *  用法：node scripts/validate-curation.mjs   （Node ≥22.18 直接加载 .ts；不新增依赖）
 *  只校验「编辑判断层」：7 个上线专区归属 / 146 条池 / 周涨幅 Top10 / weight / flags / DB 事实。
 *  99 星池派生口径由 scripts/validate-starpool.mjs 校验；分类 SSOT 由 scripts/validate-taxonomy.mjs 校验。
 */
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import {
	CURATED,
	GROWTH_TOP10,
	ZONE_OVERRIDES,
	CANDIDATES,
	CURATION,
	EXCLUDED,
	SCENE_PACKS,
	WEEKLY_BATCHES,
	zonesOfCurationItem,
} from "../src/data/curation.ts";
import { SCENES, NAV_SCENES, SCENE_BY_SLUG, BANNED_SCENE_WORDS } from "../src/data/scenes.ts";
import {
	ZONES,
	LEGACY_SCENE_DISPOSITIONS,
	ZONE_OF_LEGACY_SCENE,
	isZoneSlug,
} from "../src/data/taxonomy.ts";

const root = process.cwd();
const dbFile = process.env.EMDASH_DB_PATH || path.join(root, "data.db");
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const len = (s) => [...String(s || "")].length;

// 硬规定 12：只做信息整理，不做选型顾问（禁用人群标签 / 推荐结论 / 评价词）
const BANNED_COPY = /(最|第一|唯一|全网独家|使用人数|下载量|评分|收藏|付费|官方|适合谁|不适合谁|适合|不适合|推荐|首选|最佳|建议|值得|替代|必装|别装|闭眼|神器|放心|划算|新手|老手|小白|重度用户|轻量用户)/;
const FORBIDDEN_FIELDS = ["fitForZh", "notFitForZh", "role", "mustHave"];
const LIMITS = { oneLinerZh: [4, 24], maxCostZh: [4, 24] };
const STAR_MIN = 99;

// ── 1. 专区定义（7 个上线专区） ──
if (SCENES.length !== 7) err(`SCENES 应为 7 个上线专区，实际 ${SCENES.length}`);
if (NAV_SCENES.length !== 7) err(`NAV_SCENES 应为 7，实际 ${NAV_SCENES.length}`);
const seenSlug = new Set();
const seenId = new Set();
for (const s of SCENES) {
	if (!isZoneSlug(s.slug)) err(`场景 slug 不在 taxonomy.ZONES：${s.slug}`);
	if (s.slug !== s.slug || ZONES.find((z) => z.slug === s.slug)?.slug !== s.slug) err(`场景 ${s.slug} 与 taxonomy.ZONES 不同源`);
	if (seenSlug.has(s.slug)) err(`场景 slug 重复：${s.slug}`);
	seenSlug.add(s.slug);
	if (seenId.has(s.id)) err(`场景 id 重复：${s.id}`);
	seenId.add(s.id);
	for (const w of BANNED_SCENE_WORDS) {
		if (s.nameZh.includes(w)) err(`场景名「${s.nameZh}」含禁用词「${w}」`);
		if (s.taglineZh.includes(w)) err(`场景一句话「${s.taglineZh}」含禁用词「${w}」`);
	}
	if (!/^#[0-9a-f]{6}$/i.test(s.color)) err(`场景 ${s.slug} color 非法：${s.color}`);
	if ("verdicts" in s) err(`场景 ${s.slug}: verdicts 已废止（硬规定 12：不写场景判断）`);
	if (s.isPlatform) err(`场景 ${s.slug}: 平台层已撤销（7 个上线专区都不是平台层）`);
}

// ── 2. 记录字段 ──
const all = [...CURATED, ...CANDIDATES];
const seen = new Set();
for (const it of all) {
	if (seen.has(it.slug)) err(`slug 重复：${it.slug}`);
	seen.add(it.slug);
	if (!(it.primaryScene in LEGACY_SCENE_DISPOSITIONS)) err(`${it.slug}: primaryScene 非合法旧场景 ${it.primaryScene}`);
	if ((it.secondaryScenes || []).length > 1) err(`${it.slug}: secondaryScenes 最多 1 个`);
	if ((it.secondaryScenes || []).includes(it.primaryScene)) err(`${it.slug}: secondaryScenes 不能等于 primaryScene`);
	for (const ss of it.secondaryScenes || []) if (!(ss in LEGACY_SCENE_DISPOSITIONS)) err(`${it.slug}: secondaryScenes 非法 ${ss}`);
	if (it.zones !== undefined) {
		if (!Array.isArray(it.zones)) err(`${it.slug}: zones 必须是数组`);
		else {
			const zs = new Set();
			for (const z of it.zones) {
				if (!isZoneSlug(z)) err(`${it.slug}: zones 含非法专区 ${z}`);
				if (zs.has(z)) err(`${it.slug}: zones 重复 ${z}`);
				zs.add(z);
			}
		}
	}
	if (it.opcSegment !== undefined) {
		if (![1, 2, 3, 4, 5].includes(it.opcSegment)) err(`${it.slug}: opcSegment 非法 ${it.opcSegment}`);
		if (!zonesOfCurationItem(it).includes("opc-one-person")) err(`${it.slug}: opcSegment 只在 OPC 专区条目上允许`);
	}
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

// ── 4. ZONE_OVERRIDES 合法性 ──
for (const [slug, ov] of Object.entries(ZONE_OVERRIDES)) {
	const it = CURATED.find((c) => c.slug === slug);
	if (!it) err(`ZONE_OVERRIDES.${slug}: 不在 CURATED 中`);
	if (!Array.isArray(ov.zones)) { err(`ZONE_OVERRIDES.${slug}: zones 必须为数组`); continue; }
	for (const z of ov.zones) if (!isZoneSlug(z)) err(`ZONE_OVERRIDES.${slug}: 非法专区 ${z}`);
	if (ov.opcSegment !== undefined && !ov.zones.includes("opc-one-person")) err(`ZONE_OVERRIDES.${slug}: opcSegment 未挂在 OPC 专区`);
}

// ── 5. 周涨幅 Top10（v1.3 §9） ──
const growth = GROWTH_TOP10 || [];
if (growth.length !== 10) err(`GROWTH_TOP10 应为 10 条，实际 ${growth.length}`);
const gw = new Set();
for (const g of growth) {
	if (!CURATED.some((c) => c.slug === g.slug)) err(`GROWTH_TOP10 ${g.slug}: 不在 CURATED`);
	if (g.opcSegment !== undefined) err(`GROWTH_TOP10 ${g.slug}: 不应写 opcSegment（zones=[] 只回一级类目池）`);
	if (zonesOfCurationItem(g).length !== 0) err(`GROWTH_TOP10 ${g.slug}: zones 应为 []（只回一级类目池）`);
	if (!Number.isInteger(g.weight) || g.weight < 1 || g.weight > 10) err(`GROWTH_TOP10 ${g.slug}: weight ${g.weight} 应在 1–10`);
	if (gw.has(g.weight)) err(`GROWTH_TOP10 weight 重复：${g.weight}`);
	gw.add(g.weight);
	if (!/^周涨幅 Top10 #\d+ · AGIDSH-E-2026-00(2[8-9]|3[0-7])$/.test(String(g.note || ""))) err(`GROWTH_TOP10 ${g.slug}: note 应指向 AGIDSH-E-2026-0028–0037（实际 ${g.note}）`);
	if (!g.oneLinerZh || !g.maxCostZh) err(`GROWTH_TOP10 ${g.slug}: 缺 oneLinerZh / maxCostZh`);
	if (g.batch !== "p0") err(`GROWTH_TOP10 ${g.slug}: batch 应为 p0`);
}

// ── 6. 专区计数 / OPC 五段 / 纯专区 weight ──
const zoneMembers = {};
for (const s of SCENES) zoneMembers[s.slug] = CURATED.filter((c) => zonesOfCurationItem(c).includes(s.slug));
for (const s of SCENES) {
	const list = zoneMembers[s.slug];
	let min = 8;
	let max = 12;
	if (s.slug === "opc-one-person") { min = 6; max = 8; }
	if (s.slug === "visual") { min = 10; max = 12; }
	if (list.length < min || list.length > max) err(`专区 ${s.slug} curated 数 ${list.length} 不在 [${min},${max}]`);
	const pure = ["writing", "research", "automation", "fun", "radar"].includes(s.slug);
	if (pure) {
		const weights = new Set();
		for (const c of list) {
			if (weights.has(c.weight)) err(`专区 ${s.slug} weight 重复：${c.weight}（${c.slug}）`);
			weights.add(c.weight);
		}
	}
}
// OPC：8 条必须全部带 opcSegment 1..5，且五段都有条目
const opcList = zoneMembers["opc-one-person"];
const segCount = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
for (const c of opcList) {
	if (!c.opcSegment) err(`OPC 条目 ${c.slug} 缺 opcSegment`);
	else segCount[c.opcSegment] = (segCount[c.opcSegment] || 0) + 1;
}
for (const n of [1, 2, 3, 4, 5]) if (!segCount[n]) err(`OPC 第 ${n} 段没有条目（opcSegment=${n}）`);
// 任一 curated 的 zones 归并结果必须合法
for (const c of CURATED) {
	for (const z of zonesOfCurationItem(c)) if (!isZoneSlug(z)) err(`${c.slug}: 归并专区非法 ${z}`);
}
// 撤并旧场景的默认归并必须是空（只回一级类目池）
for (const [legacy, d] of Object.entries(LEGACY_SCENE_DISPOSITIONS)) {
	if (d.disposition === "dissolve" && ZONE_OF_LEGACY_SCENE[legacy] !== null) err(`撤并旧场景 ${legacy} 的 ZONE_OF_LEGACY_SCENE 应为 null`);
}

// ── 7. flags 对应（newStar 6 / scenePack 5 包；mustHave 已废止） ──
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
for (const p of SCENE_PACKS) if (!(p.scene in LEGACY_SCENE_DISPOSITIONS)) err(`SCENE_PACKS ${p.key}: scene 非法 ${p.scene}`);

// ── 8. 本周值班 ──
for (const b of WEEKLY_BATCHES) {
	if (b.slugs.length < 6 || b.slugs.length > 8) err(`WEEKLY_BATCHES ${b.id} 应 6–8 个，实际 ${b.slugs.length}`);
	for (const s of b.slugs) {
		const c = CURATED.find((x) => x.slug === s);
		if (!c) err(`WEEKLY_BATCHES ${b.id} 含未发布 slug：${s}`);
	}
}
if (WEEKLY_BATCHES.length < 2) warn("WEEKLY_BATCHES 少于 2 批，「下一批」无法切换");

// ── 9. 数据库核验（只读） ──
let l1Count;
let evalTotal;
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
			if (Number(row.stars) < STAR_MIN) err(`${it.slug}: star ${row.stars} < ${STAR_MIN}`);
			if (!row.license) warn(`${it.slug}: license 为空`);
			const l0 = getL0.get(it.slug);
			const v = l0?.final_verdict;
			if (v !== "pass" && v !== "warn") err(`${it.slug}: L0 终判 ${v || "缺失"} 不可入选`);
		}
		// L1 已评全部在 curated 池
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
		l1Count = CURATED.filter((c) => evalRefs.includes(c.slug)).length;
		evalTotal = evalRefs.length;
	}
} catch (e) {
	err(`数据库校验异常：${e?.message || e}`);
} finally {
	try { if (db) db.close(); } catch {}
}

// ── 10. 汇总 ──
const totalCurated = CURATED.length;
if (totalCurated > 150) err(`池子 ${totalCurated} 超过上限 150`);
if (totalCurated !== 136 + growth.length) err(`CURATED 应 = 136 + GROWTH_TOP10(${growth.length}) 即 ${136 + growth.length}，实际 ${totalCurated}`);
const byZone = Object.fromEntries(SCENES.map((s) => [s.slug, zoneMembers[s.slug].length]));
const zoneLess = CURATED.filter((c) => zonesOfCurationItem(c).length === 0).length;
const report = {
	curated: totalCurated,
	growthTop10: growth.length,
	candidates: CANDIDATES.length,
	excluded: EXCLUDED.length,
	byZone,
	zoneLess,
	opcSegments: segCount,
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
	for (const e of errors.slice(0, 80)) console.error("  - " + e);
	if (errors.length > 80) console.error(`  … 还有 ${errors.length - 80} 条`);
	process.exit(1);
}
console.log("\nOK · validate:curation passed");