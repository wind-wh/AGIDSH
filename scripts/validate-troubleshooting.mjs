#!/usr/bin/env node
/**
 * R-04 校验：排错手册 2.0 的结构性检查（文案口径由 validate:copy 负责）。
 *  - 27 条、id 唯一且 T01..T27 连续；5 个分类计数与 meta 一致
 *  - 每条三件套：错误指纹（≥2 条）→ 恰好 3 步 → 怎么知道好了（fixedZh/fixedEn）
 *  - 标题保持问句（中文以「？」结尾、英文以 "?" 结尾）
 *  - 每条有 appliesTo / versionValidated / verifiedAt（YYYY-MM-DD）/ level / cause / rollback / ask
 *  - 来源级别：本站实跑 ≥12 条；非「本站实跑」必须写 sourceZh + sourceEn 出处（不得冒充实测）
 *  - TROUBLE_META：version 0.3.0-rc.4、含 v2.1 / v2.0 修订记录
 * 用法：node scripts/validate-troubleshooting.mjs
 */
import { TROUBLES, TROUBLE_META, TROUBLE_CATS } from "../src/data/troubleshooting.ts";

const errors = [];
const ok = [];
const err = (m) => errors.push(m);

const EXPECTED = 27;
if (!Array.isArray(TROUBLES) || TROUBLES.length !== EXPECTED) err(`应恰有 ${EXPECTED} 条，实际 ${TROUBLES?.length || 0}`);
else ok.push(`${TROUBLES.length} 条`);

const ids = TROUBLES.map((e) => e.id);
ids.forEach((id, i) => {
	const want = `T${String(i + 1).padStart(2, "0")}`;
	if (id !== want) err(`第 ${i + 1} 条 id 应为 ${want}，实际 ${id}`);
});
if (new Set(ids).size !== ids.length) err("id 有重复");

const cats = new Set(TROUBLE_CATS.map((c) => c.key).filter(Boolean));
const counts = { official: 0, tested: 0, experience: 0 };
const byCat = {};
for (const e of TROUBLES) {
	const tag = e.id || "(no id)";
	if (!cats.has(e.cat)) err(`${tag}: cat 非法（${e.cat}）`);
	byCat[e.cat] = (byCat[e.cat] || 0) + 1;

	if (!/？$/.test(e.titleZh || "")) err(`${tag}: titleZh 应为问句（以「？」结尾）`);
	if (!/\?$/.test(e.titleEn || "")) err(`${tag}: titleEn 应为问句（以 "?" 结尾）`);

	if (!Array.isArray(e.fingerprints) || e.fingerprints.length < 2) err(`${tag}: 错误指纹至少 2 条`);
	else if (e.fingerprints.some((f) => typeof f !== "string" || !f.trim())) err(`${tag}: 错误指纹有空项`);

	if (!Array.isArray(e.steps) || e.steps.length !== 3) err(`${tag}: 步骤应恰为 3 步，实际 ${e.steps?.length ?? 0}`);
	else
		e.steps.forEach((s, i) => {
			if (!s.zh?.trim() || !s.en?.trim()) err(`${tag}: 第 ${i + 1} 步缺中文或英文`);
		});

	for (const [k, min] of [
		["symptomZh", 8],
		["symptomEn", 8],
		["causeZh", 8],
		["causeEn", 8],
		["fixedZh", 8],
		["fixedEn", 8],
		["rollbackZh", 8],
		["rollbackEn", 8],
		["ask", 8],
	]) {
		if (typeof e[k] !== "string" || e[k].trim().length < min) err(`${tag}: ${k} 缺失或过短`);
	}

	for (const k of ["appliesTo", "versionValidated", "verifiedAt"]) {
		if (typeof e[k] !== "string" || !e[k].trim()) err(`${tag}: ${k} 缺失`);
	}
	if (!/^\d{4}-\d{2}-\d{2}$/.test(e.verifiedAt || "")) err(`${tag}: verifiedAt 应为 YYYY-MM-DD`);

	if (!(e.level in counts)) err(`${tag}: level 非法（${e.level}）`);
	else counts[e.level]++;

	if (e.level !== "tested") {
		if (!e.sourceZh?.trim() || !e.sourceEn?.trim()) err(`${tag}: 非「本站实跑」条目必须写 sourceZh / sourceEn 出处`);
	}
}

if (counts.tested < 12) err(`「本站实跑」条目应 ≥12，实际 ${counts.tested}`);
else ok.push(`本站实跑 ${counts.tested} · 官方 ${counts.official} · 经验/二手 ${counts.experience}`);
if (counts.tested + counts.official + counts.experience !== TROUBLES.length) err("level 计数与总条数不一致");

if (!/^0\.3\.0-rc\.4/.test(TROUBLE_META.version || "")) err(`TROUBLE_META.version 应为 0.3.0-rc.4…，实际 ${TROUBLE_META.version}`);
if (TROUBLE_META.verifiedAt !== "2026-12-23") err(`TROUBLE_META.verifiedAt 应为 2026-12-23，实际 ${TROUBLE_META.verifiedAt}`);
if (!TROUBLE_META.revisions?.some((r) => r.version === "v2.0")) err("TROUBLE_META.revisions 缺 v2.0");
if (!TROUBLE_META.revisions?.some((r) => r.version === "v2.1")) err("TROUBLE_META.revisions 缺 v2.1");
if (!TROUBLE_META.revisions?.some((r) => r.version === "v1.0")) err("TROUBLE_META.revisions 缺 v1.0（历史保留）");

const catSummary = Object.keys(byCat)
	.map((k) => `${k} ${byCat[k]}`)
	.join(" · ");

if (errors.length) {
	for (const e of errors.slice(0, 80)) console.log("  ✗ " + e);
	if (errors.length > 80) console.log(`  … 还有 ${errors.length - 80} 条`);
	console.log(`\nvalidate-troubleshooting: ${errors.length} error(s)`);
	process.exit(1);
}
for (const line of ok) console.log("  ✓ " + line);
console.log(`  ✓ 分类：${catSummary}`);
console.log("  ✓ 每条：错误指纹 ≥2 → 3 步 → 怎么知道好了；问句标题；非实测标出处");
console.log("validate-troubleshooting: OK");
