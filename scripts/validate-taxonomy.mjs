#!/usr/bin/env node
/** 分类体系 v1.3 校验（taxonomy.ts 唯一 SSOT）。
 *  规则来源：deliverables/strategy/18-插件页分类体系-v1.md §6.4
 *  ① 22 个原标签 slug 100% 有去向；② 每个 L2 有且仅有一个 L1；③ primaryRank 为 1..21 排列；
 *  ④ 专区 slug 唯一、关联 L1 存在；⑤ 展示名不重复 / 不空 / 不含评价词。
 *  用法：node scripts/validate-taxonomy.mjs
 */
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const tax = await import(pathToFileURL(path.join(root, "src/data/taxonomy.ts")).href);
const {
	TAXONOMY_L1,
	TAXONOMY_L2,
	TAXONOMY_FALLBACK,
	ZONES,
	ZONE_CANDIDATES,
	LEGACY_SCENE_DISPOSITIONS,
	ZONE_OF_LEGACY_SCENE,
	LEGACY_TAG_SLUGS,
} = tax;

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/** 原 22 个标签 slug（1:1 双射基线） */
const LEGACY_22 = [
	"session-context", "dev-workflow", "preset-prompt", "client-launcher", "vision-media", "model-routing",
	"ui-theme", "notify-remote", "approval-security", "memory-knowledge", "productivity", "subagent-multi",
	"docs-writing", "search-web", "data-analysis", "usage-cost", "market-collection", "runtime-inject",
	"pet-fun", "migrate-compat", "learn-tutorial", "other",
];
/** 14 个旧入口（13 场景 + 平台层） */
const LEGACY_SCENES = [
	"writing", "visual", "coding", "office", "research", "automation", "memory",
	"model", "safety", "fun", "image", "learn", "radar", "entry",
];
/** 展示名禁用评价词（硬规定 12） */
const BANNED = /(最热|最强|第一|唯一|首选|最佳|推荐|必装|必选|神器|官方优选|TOP\s*\d)/i;

// ── ① 一级类目 ──
if (TAXONOMY_L1.length !== 9) err(`一级类目应 9 个，实际 ${TAXONOMY_L1.length}`);
const l1Codes = new Set();
const l1Slugs = new Set();
const l1Order = new Set();
const l1Zh = new Set();
for (const l of TAXONOMY_L1) {
	if (!/^D[1-9]$/.test(l.code)) err(`L1 code 非法：${l.code}`);
	if (l1Codes.has(l.code)) err(`L1 code 重复：${l.code}`);
	l1Codes.add(l.code);
	if (!/^[a-z][a-z0-9-]*$/.test(l.slug)) err(`L1 slug 非法：${l.slug}`);
	if (l1Slugs.has(l.slug)) err(`L1 slug 重复：${l.slug}`);
	l1Slugs.add(l.slug);
	if (l1Order.has(l.order)) err(`L1 order 重复：${l.order}`);
	l1Order.add(l.order);
	if (!l.zh || !l.en || !l.tagline) err(`L1 ${l.code} 展示名/副题不能为空`);
	if (l1Zh.has(l.zh)) err(`L1 中文名重复：${l.zh}`);
	l1Zh.add(l.zh);
	if (BANNED.test(`${l.zh} ${l.en} ${l.tagline}`)) err(`L1 ${l.code} 含禁用评价词`);
	if (l.order < 1 || l.order > 9) err(`L1 ${l.code} order 应为 1..9`);
}
if (l1Order.size !== 9) err("L1 order 未覆盖 1..9");
for (const l of TAXONOMY_L1) {
	if (!TAXONOMY_L2.some((x) => x.l1 === l.code)) err(`L1 ${l.code} 没有二级类目`);
}

// ── ② 二级类目 ──
const expectL2 = LEGACY_22.filter((s) => s !== "other").sort();
const gotL2 = TAXONOMY_L2.map((x) => x.slug).sort();
if (JSON.stringify(expectL2) !== JSON.stringify(gotL2)) {
	err(`二级类目 slug 应与原 21 个实体标签 1:1；缺：${expectL2.filter((s) => !gotL2.includes(s)).join(",") || "无"}；多：${gotL2.filter((s) => !expectL2.includes(s)).join(",") || "无"}`);
}
if (new Set(gotL2).size !== gotL2.length) err("二级类目 slug 重复");
for (const l of TAXONOMY_L2) {
	if (!l1Codes.has(l.l1)) err(`L2 ${l.slug}: 未知 L1 ${l.l1}`);
	if (!l.zh || !l.en) err(`L2 ${l.slug}: 展示名不能为空`);
	if (BANNED.test(`${l.zh} ${l.en}`)) err(`L2 ${l.slug}: 展示名含禁用评价词`);
	if (!Array.isArray(l.legacyZh)) err(`L2 ${l.slug}: legacyZh 应为数组`);
	if (!["keep", "unify-display", "rename-plain"].includes(l.change)) err(`L2 ${l.slug}: change 非法`);
}
const ranks = TAXONOMY_L2.map((l) => l.primaryRank).sort((a, b) => a - b);
if (ranks.length !== 21 || ranks.some((r, i) => r !== i + 1)) err(`primaryRank 应为 1..21 排列，实际 ${ranks.join(",")}`);
const l2Zh = new Map();
for (const l of TAXONOMY_L2) {
	if (l2Zh.has(l.zh)) err(`L2 展示名重复：${l.zh}（${l2Zh.get(l.zh)} / ${l.slug}）`);
	l2Zh.set(l.zh, l.slug);
}
if (TAXONOMY_FALLBACK.slug !== "other") err("兜底 slug 必须是 other");
if (TAXONOMY_FALLBACK.inNav !== false) err("兜底 other 不应进导航");
if (!TAXONOMY_FALLBACK.zh || !TAXONOMY_FALLBACK.en) err("兜底展示名不能为空");
if (!LEGACY_TAG_SLUGS.includes("other")) err("LEGACY_TAG_SLUGS 缺 other");
if (LEGACY_TAG_SLUGS.length !== 22) err(`LEGACY_TAG_SLUGS 应 22 个，实际 ${LEGACY_TAG_SLUGS.length}`);

// ── ③ 专区 ──
if (ZONES.length !== 7) err(`上线专区应 7 个，实际 ${ZONES.length}`);
const zoneSlugs = new Set();
const zoneOrders = new Set();
const zoneZh = new Set();
for (const z of ZONES) {
	if (zoneSlugs.has(z.slug)) err(`专区 slug 重复：${z.slug}`);
	zoneSlugs.add(z.slug);
	if (zoneOrders.has(z.order)) err(`专区 order 重复：${z.order}`);
	zoneOrders.add(z.order);
	if (!z.zh || !z.en || !z.tagline || !z.boundary) err(`专区 ${z.slug}: 展示名/副题/边界不能为空`);
	if (zoneZh.has(z.zh)) err(`专区中文名重复：${z.zh}`);
	zoneZh.add(z.zh);
	if (BANNED.test(`${z.zh} ${z.en} ${z.tagline} ${z.boundary}`)) err(`专区 ${z.slug} 含禁用评价词`);
	if (!/^#[0-9a-f]{6}$/i.test(z.color)) err(`专区 ${z.slug} color 非法：${z.color}`);
	if (!Array.isArray(z.l1) || z.l1.length === 0) err(`专区 ${z.slug}: 未关联 L1`);
	for (const code of z.l1 || []) if (!l1Codes.has(code)) err(`专区 ${z.slug}: 未知 L1 ${code}`);
	if (!Array.isArray(z.subScenes) || z.subScenes.length === 0) err(`专区 ${z.slug}: subScenes 为空`);
	if (!Array.isArray(z.searchTerms) || z.searchTerms.length === 0) err(`专区 ${z.slug}: searchTerms 为空`);
	if (z.secondary && z.flagship) err(`专区 ${z.slug}: 不能同时次要与旗舰`);
}
// 专区展示名与一级类目重名冲突（允许「内容与设计」vs「写东西·做内容」不重名）
for (const z of ZONES) if (l1Zh.has(z.zh)) err(`专区 ${z.slug} 与一级类目重名：${z.zh}`);

// 候选专区
if (ZONE_CANDIDATES.length !== 4) err(`候选专区应 4 个，实际 ${ZONE_CANDIDATES.length}`);
for (const c of ZONE_CANDIDATES) {
	if (zoneSlugs.has(c.slug)) err(`候选专区 slug 与上线专区冲突：${c.slug}`);
	if (!c.zh || !c.en || !c.boundary) err(`候选专区 ${c.slug} 字段缺失`);
	if (!(c.minCurated >= 1)) err(`候选专区 ${c.slug} minCurated 非法`);
	for (const code of c.l1 || []) if (!l1Codes.has(code)) err(`候选专区 ${c.slug}: 未知 L1 ${code}`);
}

// ── ④ 旧入口处置 ──
const dispKeys = Object.keys(LEGACY_SCENE_DISPOSITIONS).sort();
if (JSON.stringify(dispKeys) !== JSON.stringify([...LEGACY_SCENES].sort())) {
	err(`LEGACY_SCENE_DISPOSITIONS 应覆盖 14 个旧入口；缺：${LEGACY_SCENES.filter((s) => !(s in LEGACY_SCENE_DISPOSITIONS)).join(",")}；多：${dispKeys.filter((s) => !LEGACY_SCENES.includes(s)).join(",")}`);
}
const counts = { "keep-zone": 0, merge: 0, dissolve: 0 };
for (const [slug, d] of Object.entries(LEGACY_SCENE_DISPOSITIONS)) {
	counts[d.disposition]++;
	if (d.disposition === "keep-zone" || d.disposition === "merge") {
		if (d.target.kind !== "zone" || !zoneSlugs.has(d.target.slug)) err(`旧入口 ${slug}: 专区落点非法`);
		if (ZONE_OF_LEGACY_SCENE[slug] !== d.target.slug) err(`ZONE_OF_LEGACY_SCENE.${slug} 与处置表不一致`);
		if (d.disposition === "merge" && slug !== "image") warn(`旧入口 ${slug} 标记为 merge（非 image）`);
	} else if (d.disposition === "dissolve") {
		if (d.target.kind !== "l1" || !l1Codes.has(d.target.code)) err(`旧入口 ${slug}: L1 落点非法`);
		if (ZONE_OF_LEGACY_SCENE[slug] !== null) err(`撤并旧入口 ${slug} 不应有专区映射`);
	} else {
		err(`旧入口 ${slug}: disposition 非法 ${d.disposition}`);
	}
	if (!d.nameZh) err(`旧入口 ${slug}: 缺 nameZh`);
}
if (counts["keep-zone"] !== 6) err(`保留专区应 6 个，实际 ${counts["keep-zone"]}`);
if (counts.merge !== 1) err(`并入应 1 个（image），实际 ${counts.merge}`);
if (counts.dissolve !== 7) err(`撤并应 7 个，实际 ${counts.dissolve}`);
if (LEGACY_SCENE_DISPOSITIONS.image?.target?.slug !== "visual") err("image 必须并入 visual 专区");

// ── ⑤ 派生查询自检 ──
if (tax.primaryL1Code(["docs-writing", "vision-media"]) !== "D5") err("primaryL1Code 主分类判定错误（docs-writing 应先于 vision-media）");
if (tax.primaryL1Code(["other"]) !== "other") err("primaryL1Code(other) 应为 other");
if (tax.primaryL1Code([]) !== "other") err("primaryL1Code([]) 应为 other");
if (tax.primaryL1Code(["unknown-tag"]) !== "other") err("primaryL1Code(未知) 应为 other");
if (tax.normalizeTag("other") !== "other") err("normalizeTag(other) 错误");
if (tax.normalizeTag("nope") !== null) err("normalizeTag(未知) 应 null");
if (tax.l2SlugsOfL1("D1").length !== 3) err("D1 应有 3 个二级");
for (const s of LEGACY_22) {
	const go = s === "other" ? TAXONOMY_FALLBACK.slug : tax.L2_BY_SLUG[s]?.slug;
	if (go !== s) err(`原标签 ${s} 已映射检查失败`);
}

const report = {
	l1: TAXONOMY_L1.length,
	l2: TAXONOMY_L2.length,
	fallback: TAXONOMY_FALLBACK.slug,
	zones: ZONES.map((z) => z.slug),
	candidates: ZONE_CANDIDATES.map((c) => c.slug),
	legacyDisposition: counts,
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
console.log("\nOK · validate:taxonomy passed");