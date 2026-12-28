#!/usr/bin/env node
/**
 * StyleKit Neo-Brutalist Playful（showcase 规范）机检门禁
 * 依据：https://www.stylekit.top/styles/neo-brutalist-playful/showcase
 * 规则：
 *  1. theme-playful.css 中任何 rotate 绝对值不得超过 3deg（禁止旋转超过 3 度）
 *  2. theme-playful.css 中禁止非零模糊半径 box-shadow（只允许硬切阴影）
 *  3. 专题体系组件模板（去注释）禁止 emoji 与装饰性 Unicode 符号（→ ← ↗ ★ ✓ 等，须用 GeoIcon / SVG）
 *  4. 专题体系组件禁止圆角与非零 border-radius、禁止色彩渐变函数
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

// 1 & 2: theme-playful.css
const cssFile = path.join(root, "src/styles/theme-playful.css");
const css = fs.readFileSync(cssFile, "utf8");
css.split("\n").forEach((ln, i) => {
	if (ln.trim().startsWith("/*") || ln.trim().startsWith("*")) return;
	for (const m of ln.matchAll(/rotate\(\s*(-?\d+(?:\.\d+)?)deg\s*\)/g)) {
		if (Math.abs(parseFloat(m[1])) > 3) errors.push(`theme-playful.css:${i + 1} 旋转超过 3deg：${m[0]}`);
	}
	const bs = ln.match(/box-shadow:\s*([^;!]+)/);
	if (bs && !/none/.test(bs[1])) {
		for (const part of bs[1].split(",")) {
			const lens = part.trim().match(/-?\d+(?:\.\d+)?px/g) || [];
			if (lens.length >= 3 && parseFloat(lens[2]) !== 0) errors.push(`theme-playful.css:${i + 1} 存在模糊阴影：${part.trim()}`);
		}
	}
});

// 3 & 4: 专题组件（跳过注释行与块注释）
const compPaths = [
	"src/components/BlogPage.astro",
	"src/components/ReadingCorridorPage.astro",
	"src/components/TraceColumnSection.astro",
	"src/components/TopicDigestBlock.astro",
	"src/components/ArticleBlock.astro",
	"src/pages/topics/[slug].astro",
	"src/pages/trace/index.astro",
];
const SYMBOL_RE = /[\u2190-\u21FF\u25A0-\u25FF\u2600-\u27BF\u2700-\u27BF\u2726-\u277F\u{1F300}-\u{1FAFF}]/u;
for (const rel of compPaths) {
	const name = rel.split("/").pop();
	const raw = fs.readFileSync(path.join(root, rel), "utf8");
	const noBlock = raw.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " ")).replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
	noBlock.split("\n").forEach((ln, i) => {
		const t = ln.trim();
		if (t.startsWith("//")) return;
		if (SYMBOL_RE.test(ln)) errors.push(`${name}:${i + 1} 出现装饰性 Unicode/emoji 符号（请改用 GeoIcon / SVG）：${ln.trim().slice(0, 80)}`);
		if (/border-radius:\s*(?!0(px)?\b)[1-9]/.test(ln)) errors.push(`${name}:${i + 1} 出现非零圆角`);
		if (/linear-gradient|radial-gradient|conic-gradient/.test(ln)) errors.push(`${name}:${i + 1} 出现渐变函数`);
	});
}

if (errors.length) {
	console.error(`validate-playful-ui: ${errors.length} 处违规`);
	for (const e of errors.slice(0, 40)) console.error("  ✗ " + e);
	process.exit(1);
}
console.log("validate-playful-ui: 0 违规（旋转 ≤3deg、纯硬切阴影、专题组件零 Unicode 装饰符号/零圆角/零渐变）");
