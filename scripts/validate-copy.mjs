#!/usr/bin/env node
/**
 * 硬规定 12 防回流校验（只做信息整理，不做选型顾问）：全站公开文案扫描，命中即 exit 1。
 *  扫描对象：
 *   - seed/eval/*.json、seed/eval-en/*.json：字符串值（跳过 quote/label/task 原文证据）；并查废止字段
 *   - src/data/**\/*.ts：字符串字面量 + 废止字段名（fitForZh / notFitForZh / verdict / verdicts / role / mustHave）
 *   - src/components/**\/*.astro、src/pages/**\/*.astro、src/layouts/**\/*.astro：去 frontmatter / script / style / 注释后的可见文案
 *   - src/data/<volume>/*.md：正文（跳过围栏代码块）
 *  白名单（外部引用/生成物/死数据）：releases-fallback.json（官方 Release 原文）、corridor-cats.json（路径词）、
 *   eval-en.ts / guide-content.ts（生成物，源已受检）。
 * 用法：node scripts/validate-copy.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ZH = [
	"适合谁", "不适合谁", "适合", "不适合", "推荐", "首选", "最佳", "建议选择", "建议", "值得", "替代", "必装", "别装",
	"闭眼入", "看情况", "新手", "老手", "小白", "重度用户", "轻量用户", "放心", "神器", "不划算", "划算", "总的来说",
	"总之", "对口", "章法", "惊艳", "惊喜", "优秀", "出色", "漂亮", "好用", "顺手", "省心", "靠谱", "完美", "偏重",
	"偏贵", "性价比", "省事", "不错", "挺好", "很好", "够用", "太重", "太慢", "值得一试", "值得一看", "最值得",
];
const EN = [
	"suitable for", "who it's for", "who it is for", "good fit", "not a fit", "not for", "recommend", "top pick",
	"best for", "ideal for", "must-have", "worth it", "for teams", "beginners", "why it matters", "editor's pick",
	"editor's verdict", "we suggest", "you should know",
];
const LEGACY_KEYS = ["fitFor", "notFitFor", "advice", "alternatives", "conclusion", "verdict", "verdicts", "fitForZh", "notFitForZh", "mustHave", "verdictZh", "upgradeZh", "impacts"];
const SKIP_PATH = /\.(quote|label|task|evalCode|pluginRef|pluginName|repo|npm|author|license|versionEvaluated|commit|environment|evaluators|dshVersion|evaluatedAt|recheckDue|source|sourceZh|sourceEn|url|href|link|slug|primaryScene|secondaryScenes|key|code)$/;
const WHITELIST_FILES = new Set([
	"src/data/releases-fallback.json",
	"src/data/corridor-cats.json",
	"src/data/eval-en.ts",
	"src/data/guide-content.ts",
]);

const errors = [];
const add = (file, line, text, words) => errors.push(`${file}:${line} [${words.join("|")}] ${String(text).replace(/\s+/g, " ").slice(0, 120)}`);

function scanText(file, line, text, isEn = false) {
	const hits = [];
	// 允许的边界原文引述：SKILL.md 原文「Not for dashboards」属能力边界证据
	const clean = text.replace(/Not for dashboards/g, "");
	for (const w of ZH) if (clean.includes(w)) hits.push(w);
	if (isEn) {
		const low = clean.toLowerCase();
		for (const w of EN) if (low.includes(w)) hits.push(w);
	}
	if (hits.length) add(file, line, text, [...new Set(hits)].slice(0, 4));
	return hits.length > 0;
}

function walk(dir, out) {
	if (!fs.existsSync(dir)) return;
	for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
		if (e.name.includes(".bak")) continue;
		const p = path.join(dir, e.name);
		if (e.isDirectory()) walk(p, out);
		else out.push(p);
	}
}

// ---------- 1) JSON: seed/eval + seed/eval-en ----------
for (const folder of ["seed/eval", "seed/eval-en"]) {
	const dir = path.join(root, folder);
	if (!fs.existsSync(dir)) continue;
	const en = folder.endsWith("-en");
	for (const fn of fs.readdirSync(dir).filter((f) => /^AGIDSH-.*\.json$/.test(f)).sort()) {
		const file = `${folder}/${fn}`;
		const raw = fs.readFileSync(path.join(dir, fn), "utf8");
		let doc;
		try {
			doc = JSON.parse(raw);
		} catch (e) {
			errors.push(`${file}: JSON 解析失败 ${e.message}`);
			continue;
		}
		for (const k of LEGACY_KEYS) {
			if (Object.prototype.hasOwnProperty.call(doc, k) || (doc.facts && Object.prototype.hasOwnProperty.call(doc.facts, k))) add(file, 1, `废止字段 ${k}`, [k]);
		}
		const walkJson = (o, p) => {
			if (typeof o === "string") {
				if (SKIP_PATH.test(p)) return;
				scanText(file, 1, o, en);
			} else if (Array.isArray(o)) o.forEach((v, i) => walkJson(v, `${p}[${i}]`));
			else if (o && typeof o === "object") for (const k of Object.keys(o)) walkJson(o[k], `${p}.${k}`);
		};
		walkJson(doc, "$");
	}
}

// ---------- 2) src/data/*.ts 字符串字面量 + 废止字段 ----------
const dataFiles = [];
walk(path.join(root, "src/data"), dataFiles);
for (const abs of dataFiles.filter((f) => f.endsWith(".ts"))) {
	const rel = path.relative(root, abs).replace(/\\/g, "/");
	if (WHITELIST_FILES.has(rel)) continue;
	const raw = fs.readFileSync(abs, "utf8");
	// 废止字段名（按文件类型判断）
	const legacyForFile = {
		"src/data/curation.ts": ["fitForZh", "notFitForZh", "mustHave", "role:"],
		"src/data/scenes.ts": ["verdicts", "SceneVerdict"],
		"src/data/release-notes.ts": ["verdictZh", "verdictEn", "upgradeZh", "upgradeEn", "impacts", "tagsZh"],
	}[rel];
	if (legacyForFile) for (const k of legacyForFile) if (raw.includes(k)) add(rel, 1, `废止字段/标识符 ${k}`, [k]);
	// 去注释后抽字符串字面量
	const noComments = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
	const re = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;
	let m;
	while ((m = re.exec(noComments))) {
		const s = m[1] ?? m[2] ?? m[3] ?? "";
		if (!s) continue;
		// 函数体内的日志/正则/技术字符串也可能命中，逐条人工判断
		scanText(rel, 1, s);
	}
}

// ---------- 3) .astro 可见文案 ----------
const astroFiles = [];
for (const d of ["src/components", "src/pages", "src/layouts"]) walk(path.join(root, d), astroFiles);
for (const abs of astroFiles.filter((f) => f.endsWith(".astro"))) {
	const rel = path.relative(root, abs).replace(/\\/g, "/");
	let t = fs.readFileSync(abs, "utf8");
	// 去 frontmatter
	const fm = t.match(/^\s*---[\s\S]*?\n---\s*/);
	if (fm) t = t.slice(fm[0].length);
	t = t.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
	const lines = t.split("\n");
	lines.forEach((l, i) => {
		const plain = l.replace(/<[^>]*>/g, " ").replace(/\{[^{}]*\}/g, (x) => x); // 保留表达式内文字
		scanText(rel, i + 1, plain, true);
	});
}

// ---------- 4) 指南 md ----------
const mdFiles = [];
walk(path.join(root, "src/data"), mdFiles);
for (const abs of mdFiles.filter((f) => f.endsWith(".md"))) {
	const rel = path.relative(root, abs).replace(/\\/g, "/");
	const lines = fs.readFileSync(abs, "utf8").split("\n");
	let inCode = false;
	lines.forEach((l, i) => {
		if (/^\s*```/.test(l)) {
			inCode = !inCode;
			return;
		}
		if (inCode) return;
		scanText(rel, i + 1, l, true);
	});
}

if (errors.length) {
	for (const e of errors.slice(0, 120)) console.log("  ✗ " + e);
	if (errors.length > 120) console.log(`  … 还有 ${errors.length - 120} 条`);
	console.log(`\nvalidate-copy: ${errors.length} hit(s) — 硬规定 12：只做信息整理，不做选型顾问`);
	process.exit(1);
}
console.log("  ✓ validate-copy: 0 hits（全站公开文案无选型/人群/评价类禁用词；无废止字段）");
