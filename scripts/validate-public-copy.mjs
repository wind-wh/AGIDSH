#!/usr/bin/env node
/**
 * 公开文案 · 施工过程词扫描（面向读者的页面不许出现编辑/施工过程说明）。
 * 扫描范围：src/components、src/pages、src/layouts 下的 .astro；src/data/guide 下的 registry/guide-ia/units。
 * 命中即 exit 1。注释（/* *\/ 与行首 //）不参与扫描；旧地址映射表 legacy-redirects.ts 不扫（仅离线审计，页面 410）。
 * 用法：node scripts/validate-public-copy.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const TARGETS = ["src/components", "src/pages", "src/layouts", "src/data/guide/units"];
const EXTRA_FILES = ["src/data/guide/registry.ts", "src/data/guide/guide-ia.ts"];

const BANNED = [
	"官方固定版本来源清单", "来源清单与核对方法", "事实来源入口", "速查手册与事实来源",
	"已上线新页面", "新页面目录", "个新 URL", "重排版", "不再设置跳转", "301 映射", "下线公告",
	"核对基线", "采信规则", "取材与核对", "取材规则", "写作口径", "编写口径", "离线审计", "校验器", "变异自检",
	"官方文件路径", "Git Blob SHA",
];
const PATS = BANNED.map((w) => new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))).concat([
	new RegExp("Wave\\s*[0-9]"),
	new RegExp("第\\s*[0-9]+\\s*波"),
]);

function walk(dir, out = []) {
	let items;
	try { items = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
	for (const it of items) {
		const p = path.join(dir, it.name);
		if (it.isDirectory()) walk(p, out);
		else if (it.name.endsWith(".astro")) out.push(p);
	}
	return out;
}

function stripComments(s) {
	return s
		.replace(/\/\*[\s\S]*?\*\//g, " ")
		.replace(/^\s*\/\/.*$/gm, " ")
		.replace(/<!--[\s\S]*?-->/g, " ");
}

const files = TARGETS.flatMap((d) => walk(path.join(root, d)));
for (const f of EXTRA_FILES) {
	const p = path.join(root, f);
	if (fs.existsSync(p)) files.push(p);
}

const hits = [];
for (const f of files) {
	let raw = fs.readFileSync(f, "utf8");
	if (f.endsWith(".astro")) raw = raw.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ");
	const text = stripComments(raw);
	const lines = text.split("\n");
	for (let i = 0; i < lines.length; i++) {
		for (const pat of PATS) {
			const m = pat.exec(lines[i]);
			if (m) hits.push(`${path.relative(root, f)}:${i + 1} → ${m[0]}`);
		}
	}
}

if (hits.length) {
	console.error(`validate-public-copy: ${hits.length} 处施工过程文案`);
	for (const h of hits.slice(0, 80)) console.error("  " + h);
	process.exit(1);
}
console.log(`validate-public-copy: 0 hits（扫描 ${files.length} 个文件，无施工过程文案）`);
