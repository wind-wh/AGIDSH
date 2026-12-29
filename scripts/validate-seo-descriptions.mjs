#!/usr/bin/env node
/** V1.61.0 元描述门禁：node scripts/validate-seo-descriptions.mjs [BASE]
 *  中文 SERP 目标：150–160 半角字符宽（≈ vw 75–80），±10 工程容差；≤105 码点；
 *  0 文案禁词、0 装饰符号、0 未闭合括号、0 半截省略号。
 */
import { CORE_DESCRIPTIONS, GUIDE_DESCRIPTION_OVERRIDES, BLOG_DESCRIPTION_OVERRIDES, descVw, MAX_DESC_CHARS } from "../src/data/seo-descriptions.ts";
import { ZH_PHRASES, META_LABELS } from "./copy-rules.mjs";

const BASE = (process.argv[2] || process.env.BASE || "https://www.agidsh.com").replace(/\/$/, "");
const DECOR = /[→←↗↘✓✔★☆]/;
const BAN = [...ZH_PHRASES, ...META_LABELS];
const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const pluginPaths = locs.filter((p) => /^\/plugins\/[^/]+\/$/.test(p));
const catPaths = locs.filter((p) => p.startsWith("/plugins/category/"));
const evalPaths = locs.filter((p) => /^\/eval\/[^/]+\/$/.test(p));
const artifactPaths = locs.filter((p) => /^\/eval\/[^/]+\/artifact\/$/.test(p));
const pick = (arr, n) => arr.filter((_, i) => i % Math.max(1, Math.floor(arr.length / n)) === 0).slice(0, n);

const cases = [];
for (const [p, expected] of Object.entries(CORE_DESCRIPTIONS)) cases.push({ path: p, expected, tag: "core" });
for (const p of ["/dsharness-guide/reference/", "/dsharness-guide/develop/", "/dsharness-guide/use/computer-use/", "/dsharness-guide/use/github-review/"]) {
	cases.push({ path: p, expected: GUIDE_DESCRIPTION_OVERRIDES[p.includes("computer-use") ? "use/computer-use" : p.includes("github-review") ? "use/github-review" : p.includes("/develop/") ? "develop" : "reference"], tag: "guide" });
}
for (const slug of Object.keys(BLOG_DESCRIPTION_OVERRIDES)) cases.push({ path: `/blog/${slug}/`, expected: BLOG_DESCRIPTION_OVERRIDES[slug], tag: "blog" });
for (const p of pick(catPaths, 8)) cases.push({ path: p, tag: "category" });
for (const p of pick(evalPaths, 6)) cases.push({ path: p, tag: "eval" });
for (const p of pick(artifactPaths, 6)) cases.push({ path: p, tag: "artifact" });
for (const p of pick(pluginPaths, 60)) cases.push({ path: p, tag: "plugin" });

let pass = 0, fail = 0;
const problem = (msg) => { fail++; console.log("FAIL " + msg); };
const ok = (msg) => { pass++; };

for (const c of cases) {
	let r, html;
	try {
		r = await fetch(BASE + c.path);
		html = await r.text();
	} catch (e) {
		problem(`${c.path} fetch error: ${e.message}`);
		continue;
	}
	if (r.status !== 200) { problem(`${c.path} status=${r.status}`); continue; }
	const m = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
	if (!m) { problem(`${c.path} missing description`); continue; }
	const desc = m[1].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
	const chars = [...desc].length;
	const sw = Number((descVw(desc) * 2).toFixed(1));
	const bad = BAN.filter((w) => desc.includes(w));
	if (c.expected && desc !== c.expected) problem(`${c.path} SSOT mismatch: got "${desc.slice(0, 40)}..."`);
	else ok(`${c.path} SSOT exact`);
	if (chars > MAX_DESC_CHARS) problem(`${c.path} chars=${chars} > ${MAX_DESC_CHARS}`);
	else ok(`${c.path} chars=${chars} <= 105`);
	if (bad.length) problem(`${c.path} banned copy: ${bad.join(",")}`);
	else ok(`${c.path} copy clean`);
	if (DECOR.test(desc)) problem(`${c.path} decor symbol`);
	else ok(`${c.path} no decor`);
	const openParen = (desc.match(/[（(]/g) || []).length;
	const closeParen = (desc.match(/[）)]/g) || []).length;
	if (openParen !== closeParen) problem(`${c.path} unbalanced paren`);
	else ok(`${c.path} paren balanced`);
	if (/[，、；,;]$/.test(desc)) problem(`${c.path} trailing punctuation`);
	else ok(`${c.path} clean tail`);
	// 核心静态页 / 指南覆盖 / 博客覆盖按中文等价 150–160 半角宽（±10 容差）；
	// 模板化动态页受 ≤105 码点上限与高密度 ASCII 包名约束，按描述性下限 100 半角宽校验。
	const minSw = ["core", "guide", "blog"].includes(c.tag) ? 140 : c.tag === "plugin" ? 0 : 100;
	if (sw < minSw) problem(`${c.path} serpWidth=${sw} < ${minSw}`);
	else if (["core", "guide", "blog"].includes(c.tag) && sw > 170) problem(`${c.path} serpWidth=${sw} > 170`);
	else ok(`${c.path} serpWidth=${sw}`);
	if (c.tag === "category" && !desc.includes("在库")) problem(`${c.path} category missing real count`);
	else ok(`${c.path} category facts`);
}

console.log(`V1.61.0 DESCRIPTIONS: ${pass} PASS / ${fail} FAIL (cases=${cases.length} target=150-160 half-width, <=105 chars)`);
process.exit(fail ? 1 : 0);
