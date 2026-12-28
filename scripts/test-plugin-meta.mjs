#!/usr/bin/env node
/** P1-A 插件元标签单元测试：node --test scripts/test-plugin-meta.mjs */
import test from "node:test";
import assert from "node:assert/strict";
import { BANNED_COPY, cleanSourceDesc, buildPluginMeta } from "../src/utils/plugin-meta.ts";
import { ZH_PHRASES, META_LABELS, matchBannedWords } from "./copy-rules.mjs";
import { buildSeoTitle, BRAND_SUFFIX, vw, stripBrand } from "../src/utils/seo-title.ts";

const SITE_ORIGIN = "https://www.agidsh.com";
const SITE_TAGLINE = "面向中文用户的 DeepSeek Harness 指南与玩法社区。";
const DECOR = /[→←↗↘✓✔★☆]/;

test("copy-rules 短语表与 SSOT 逐条同步", () => {
	assert.deepEqual([...BANNED_COPY], [...ZH_PHRASES, ...META_LABELS]);
});

test("dsh-market：去掉重复尾句，保留功能事实", () => {
	const c = cleanSourceDesc("DeepSeek Harness 内置插件市场 — 浏览、搜索、一键安装 · DSH 可视化插件市场");
	assert.equal(c, "DeepSeek Harness 内置插件市场，浏览、搜索、一键安装");
	const m = buildPluginMeta({
		slug: "dsh-market-dsh-market",
		title: "dsh-market",
		description: "DeepSeek Harness 内置插件市场 — 浏览、搜索、一键安装 · DSH 可视化插件市场",
		repo: "dsh-market/dsh-market",
		catZh: "市场与合集",
		siteOrigin: SITE_ORIGIN,
	});
	assert.ok(m.title.startsWith("dsh-market："), m.title);
	assert.ok(m.description.includes("DeepSeek Harness 内置插件市场"), m.description);
	assert.ok(m.description.includes("dsh-market"), m.description);
	assert.ok(!m.description.includes("可视化插件市场"), "重复分句应被剔除");
	assert.ok([...m.description].length <= 105);
	assert.equal(matchBannedWords(m.title).length, 0);
	assert.equal(matchBannedWords(m.description).length, 0);
	assert.equal(DECOR.test(m.description), false);
});

test("modlens：剔极限词口号、防「粘贴图片」残句、保留 OCR 事实", () => {
	const raw = "DeepSeek Harness 首款视觉插件，也是所有纯文本编码智能体的视觉桥梁。粘贴图片，即可获取结构化 JSON 证据（OCR、版面、语义）。 | 全网最强 DeepSeek Harness 外挂视觉插件，为 DeepSeek、GLM 等纯文本模型外挂视觉能力，粘贴图片即得结构化 JSON 证据（OCR、版面、语义）。";
	const c = cleanSourceDesc(raw);
	assert.ok(!c.includes("全网最强") && !c.includes("最强"), c);
	assert.ok(c.includes("OCR、版面、语义"), c);
	assert.ok(!c.trim().endsWith("粘贴图片"), c);
	const m = buildPluginMeta({
		slug: "liustack-modlens",
		title: "modlens",
		description: raw,
		catZh: "视觉与多媒体",
		oneLinerZh: "让纯文本编码智能体读懂图片",
		siteOrigin: SITE_ORIGIN,
	});
	assert.ok([...m.description].length >= 55 && [...m.description].length <= 105, m.description);
	assert.equal(matchBannedWords(m.title).length, 0);
	assert.equal(matchBannedWords(m.description).length, 0);
});

test("空简介与无类目降级链：绝不回落全站口号", () => {
	for (const [desc, catZh] of [["", "记忆与知识库"], ["全网最强神器", ""], [null, null]]) {
		const m = buildPluginMeta({ slug: "dsh-project-memory", title: "dsh-project-memory", description: desc, catZh, hasL1: true, siteOrigin: SITE_ORIGIN });
		assert.notEqual(m.description, SITE_TAGLINE);
		assert.ok(m.description.includes("dsh-project-memory"), m.description);
		assert.ok(m.description.includes("真机评测报告"), m.description);
		assert.ok([...m.description].length <= 105);
		assert.equal(matchBannedWords(m.description).length, 0);
	}
});

test("输出确定性、OG 图绝对 URL、长包名不被截断", () => {
	const input = {
		slug: "@michengai/dsh-archive-manager",
		title: "@michengai/dsh-archive-manager",
		description: "把对话产出的文档存成本地文件再改，支持按会话归档与检索。",
		catZh: "记忆与知识库",
		previewStorageKey: "01M9CWWW7V96BF595RN8138CD4.png",
		siteOrigin: SITE_ORIGIN,
	};
	const a = buildPluginMeta(input);
	const b = buildPluginMeta(input);
	assert.deepEqual(a, b);
	assert.equal(a.ogImage, "https://www.agidsh.com/_emdash/api/media/file/01M9CWWW7V96BF595RN8138CD4.png");
	assert.ok(a.title.includes("@michengai/dsh-archive-manager"), a.title);
	assert.ok(!a.title.includes("…"), a.title);
});

test("Base 标题公式：单品牌后缀、中文视觉宽度、半包名保护", () => {
	const siteTitle = "AGI DSH · 探索者";
	const cases = [
		["TRACE五维测评：五维 20 项给插件做全身体检 | AGIDSH", undefined, "TRACE五维测评：五维 20 项给插件做全身体检 — AGIDSH"],
		["官方桌面客户端安装、界面与后台运行 | AGIDSH", undefined, "官方桌面客户端安装、界面与后台运行 — AGIDSH"],
		["评测过程记实：AGIDSH-E-2026-0032 · @michengai/dsh-archive-manager", "0032 dsh-archive-manager", "评测过程记实：AGIDSH-E-2026-0032 — AGIDSH"],
		["dsh-project-memory", undefined, "dsh-project-memory — AGIDSH"],
		["超长没有冒号的中文标题句子它一直在延续而且中间没有任何标点符号可以断句怎么办啊这种情况", "短功能标题", "短功能标题 — AGIDSH"],
		[undefined, undefined, "DSH 插件库与 DeepSeek Harness 中文指南 — AGIDSH"],
	];
	for (const [input, short, expected] of cases) {
		const out = buildSeoTitle({ title: input, siteTitle, shortTitle: short });
		assert.equal(out, expected);
		assert.equal(out.split(BRAND_SUFFIX).length - 1, 1);
		assert.ok([...out].length <= 60);
		assert.ok(vw(out.slice(0, -BRAND_SUFFIX.length)) <= 24.5);
		assert.equal(matchBannedWords(out).length, 0);
	}
	assert.equal(stripBrand("dsh-market | AGIDSH"), "dsh-market");
	assert.equal(buildSeoTitle({ title: "自定义完整标题", exactTitle: true }), "自定义完整标题");
});
