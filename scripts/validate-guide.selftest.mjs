#!/usr/bin/env node
/**
 * validate-guide.mjs 变异自检测试：对基线单元逐项注入缺陷，证明每条核心规则确实会拦截（不是摆设）。
 * 用法：node scripts/validate-guide.selftest.mjs
 */
import assert from "node:assert/strict";
import { validateGuideData, loadDefaultContext } from "./validate-guide.mjs";

const root = process.cwd();
const baseCtxTemplate = await loadDefaultContext(root);
const ctx = { base: baseCtxTemplate };

const clone = (o) => JSON.parse(JSON.stringify(o));
const baseRes = validateGuideData(ctx.base);
assert.deepEqual(baseRes.errors, [], "基线数据本身必须 0 错误，实际：" + baseRes.errors.join("\n"));

const cases = [
	["硬规定12禁词(建议选择)", "rule-12", (u) => { u.doc[0].steps[0] += "这里写建议选择。"; }],
	["去AI味禁词(热赛道)", "ai-phrase", (u) => { u.screens[0].summary += "这是热赛道。"; }],
	["整句加粗开场", "ai-bold-lead", (u) => { u.doc[0].conclusionZh = "**这是一句被加粗的开场结论句**"; }],
	["感叹号", "ai-exclaim", (u) => { u.facts[0].text += "务必注意！"; }],
	["破折号超密", "ai-dash", (u) => { u.doc[0].steps[0] += "——".repeat(80); }],
	["悬空 factRef", "fact-dangling", (u) => { u.screens[0].factRefs.push("F9999"); }],
	["Q1 factId 悬空", "fact-dangling", (u, all) => { const q = all.flatMap((x) => x.screens || []).find((s) => s.template === "Q1"); q.body.questions[0].factId = "F4040"; }],
	["Q1 correctIndex 越界", "q1-schema", (u, all) => { const q = all.flatMap((x) => x.screens || []).find((s) => s.template === "Q1"); q.body.questions[0].correctIndex = 99; }],
	["浮动 master 链接", "source-floating", (u) => { u.facts[0].sourceUrl = "https://github.com/deepseek-ai/deepseek-harness/blob/master/a.md"; }],
	["GitHub blob 非 commit", "source-not-commit", (u) => { u.facts[0].sourceUrl = "https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.5/apps/desktop/README.zh.md"; }],
	["verifiedAt 未来日期", "fact-date", (u) => { u.facts[0].verifiedAt = "2099-01-01"; }],
	["local-run 缺证据路径", "evidence-path", (u) => { const f = u.facts.find((x) => x.evidenceType === "local-run" || x.evidenceType === "screenshot") || u.facts[0]; f.evidenceType = "local-run"; f.evidencePath = undefined; f.imageKey = undefined; }],
	["SSOT ref 解析不到", "fact-ref", (u) => { u.facts[0].ref = "OFFICIAL_DESKTOP.notARealField"; }],
	["description 过短", "seo-desc-len", (u) => { u.meta.description = "太短了"; }],
	["meta.description 跨页重复", "seo-dup", (u, all) => { const c = JSON.parse(JSON.stringify(all[0])); c.meta.unitId = "install/desktop-uninstall"; c.meta.slug = "desktop-uninstall"; c.meta.canonical = "/dsharness-guide/install/desktop-uninstall/"; all.push(c); }],
	["slug 数字前缀", "slug-format", (u) => { u.meta.slug = "01-desktop"; }],
	["手抄索引条数", "stat-hardcode", (u) => { u.doc[0].steps[0] += "目前共 7,707 条。"; }],
	["未知统计令牌", "stat-token-unknown", (u) => { u.doc[0].steps[0] += "{{stat:notReal}}"; }],
	["内链含 /zh-CN/", "link-zhcn", (u) => { u.doc[0].relatedUrl = "/zh-CN/dsharness-guide/install/desktop-app/"; }],
	["内链指向未上线指南页", "link-offline-guide", (u) => { u.doc[0].relatedUrl = "/dsharness-guide/install/not-built-yet/"; }],
	["T1 死胡同状态", "t1-deadend", (u, all) => { const t1 = all.flatMap((x) => x.screens || []).find((s) => s.template === "T1"); t1.body.states.push({ id: "s-trap", label: "陷阱状态", desc: "无出边非终态" }); t1.body.actions.push({ id: "a-trap", label: "进入陷阱", from: t1.body.initialStateId, to: "s-trap" }); }],
	["T1 双 goal 真值源", "state-goal-dup", (u, all) => { const t1 = all.flatMap((x) => x.screens || []).find((s) => s.template === "T1"); t1.body.goal = ["x"]; }],
	["T2 级联孤儿子项", "t2-cascade", (u, all) => { const t2 = all.flatMap((x) => x.screens || []).find((s) => s.template === "T2" && s.body.controls?.some((c) => c.optionsByParent)); t2.body.controls.find((c) => c.optionsByParent).optionsByParent["INVALID_KEY"] = ["x"]; }],
	["docAnchor 不存在", "doc-anchor", (u) => { u.screens[0].docAnchor = "no-such-anchor"; }],
	["已激活 301 目标未上线", "redirect-inactive-target", (u, all, full) => { full.legacyRules[0].status = 301; full.legacyRules[0].active = true; full.legacyRules[0].target = "/dsharness-guide/arch/turn-lifecycle/"; full.units = []; }],
	["301 链式跳转", "redirect-chain", (u, all, full) => { const r0 = full.legacyRules[0]; r0.status = 301; r0.target = full.legacyRules[1].path; }],
	["导学 hub 薄页", "hub-thin", (u, all, full) => { full.sections[0].hubStatus = "online"; full.sections[0].hubRows = full.sections[0].hubRows.slice(0, 5); }],
	["301 目标不存在于规划 URL", "redirect-unknown-target", (u, all, full) => { const r = full.legacyRules[0]; r.status = 301; r.target = "/dsharness-guide/ghost-page/"; }],
	["sitemap 混入已激活 301 源", "sitemap-301", (u, all, full) => { full.legacyRules[0].status = 301; full.legacyRules[0].active = true; full.extraOnlineUrls = [full.legacyRules[0].path]; }],
	["historical 缺说明", "fact-historical-note", (u, all) => { const f = all.flatMap((x) => x.facts || []).find((x) => x.historical); f.historicalNote = ""; }],
	["官方事实未锁来源", "fact-unlocked", (u, all) => { const f = all.flatMap((x) => x.facts || []).find((x) => !x.historical && x.sourcePath && (x.evidenceType === "official-doc" || x.evidenceType === "official-source")); f.sourcePath = "docs/not-in-lock.md"; }],
	["官方事实提交过旧", "fact-stale-commit", (u, all) => { const f = all.flatMap((x) => x.facts || []).find((x) => !x.historical && /github\.com\/deepseek-ai\/deepseek-harness\/blob\/[0-9a-f]{40}\//.test(x.sourceUrl || "")); f.sourceUrl = f.sourceUrl.replace(/\/blob\/[0-9a-f]{40}\//, "/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/"); }],
	["官方事实 blob 不一致", "fact-stale-blob", (u, all) => { const f = all.flatMap((x) => x.facts || []).find((x) => !x.historical && x.evidenceType === "official-doc" && x.blobSha && /github\.com/.test(x.sourceUrl || "")); f.blobSha = "0000000000000000000000000000000000000000"; }],
	["官方事实版本过期", "fact-stale-version", (u, all) => { const f = all.flatMap((x) => x.facts || []).find((x) => !x.historical && x.evidenceType === "official-doc" && x.version === "0.4.1-alpha.1"); f.version = "0.3.0-rc.5"; }],
];

let passCount = 0;
for (const [name, expectedCode, mutate] of cases) {
	const baseCtx = clone(ctx.base);
	// legacyRules/sections 引用需深拷贝（clone 已处理）
	mutate(baseCtx.units[0], baseCtx.units, baseCtx);
	const res = validateGuideData(baseCtx);
	const codes = res.errors.map((e) => (e.match(/^\[([^\]]+)\]/) || [])[1]);
	assert.ok(codes.includes(expectedCode), `变异「${name}」未触发预期错误码 ${expectedCode}，实际错误码：${[...new Set(codes)].join(", ")}`);
	passCount++;
}
console.log(`✓ validate-guide 变异自检全部通过：${passCount}/${cases.length} 个缺陷样本均被对应规则拦截，基线 0 错误`);
