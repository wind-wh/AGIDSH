#!/usr/bin/env node
/** P1-A 元标签门禁：node scripts/validate-seo-p1a.mjs（BASE 默认本地 SSR 4399，可指向生产 https://www.agidsh.com） */
import { matchBannedWords } from "./copy-rules.mjs";

const BASE = (process.env.BASE || "http://127.0.0.1:4399").replace(/\/$/, "");
const TAGLINE = "面向中文用户的 DeepSeek Harness 指南与玩法社区。";
const DECOR = /[→←↗↘✓✔★☆]/;
const SUFFIX = " — AGIDSH";
const vw = (s) => [...s].reduce((a, c) => a + (/[　-鿿＀-￯]/.test(c) ? 1 : /[\s._/-]/.test(c) ? 0.4 : 0.55), 0);

const one = (html, re) => {
	const m = [...html.matchAll(re)];
	return m.length === 1 ? (m[0][1] ?? m[0][0]) : null;
};
const all = (html, re) => [...html.matchAll(re)];
const decode = (s) =>
	String(s ?? "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");

function checkHtml(url, html, status) {
	const problems = [];
	// 只检查 <head> 内的 HTML 元标签，排除 <svg><title> 等非文档标题
	const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? html;
	const titles = all(head, /<title>([\s\S]*?)<\/title>/gi);
	const descs = all(head, /<meta\s+name="description"\s+content="([^"]*)"[^>]*>/gi);
	const canons = all(head, /<link\s+rel="canonical"\s+href="([^"]*)"[^>]*>/gi);
	const robots = all(head, /<meta\s+name="robots"\s+content="([^"]*)"[^>]*>/gi);
	const ogImgs = all(head, /<meta\s+property="og:image"\s+content="([^"]*)"[^>]*>/gi);
	const ogLocales = all(head, /<meta\s+property="og:locale"\s+content="([^"]*)"[^>]*>/gi);
	const h1s = all(html, /<h1\b[^>]*>/gi);

	if (titles.length !== 1) problems.push(`title count=${titles.length}`);
	if (descs.length !== 1) problems.push(`description count=${descs.length}`);
	if (robots.length > 1) problems.push(`robots count=${robots.length}`);
	if (ogImgs.length !== 1) problems.push(`og:image count=${ogImgs.length}`);
	if (ogLocales.length !== 1 || ogLocales[0]?.[1] !== "zh_CN") problems.push(`og:locale=${ogLocales.map(m => m[1]).join(",")}`);
	if (h1s.length !== 1) problems.push(`h1 count=${h1s.length}`);

	const title = decode(titles[0]?.[1]);
	const desc = decode(descs[0]?.[1]);
	if (title) {
		if (!title.endsWith(SUFFIX)) problems.push(`title suffix missing: ${title}`);
		if (title.split(SUFFIX).length - 1 !== 1) problems.push(`double brand suffix: ${title}`);
		if (title.includes("AGI DSH · 探索者")) problems.push(`legacy brand in title: ${title}`);
		if ([...title].length > 60) problems.push(`title cp=${[...title].length}: ${title}`);
		const main = title.slice(0, -SUFFIX.length);
		if (vw(main) > 24.5) problems.push(`title main vw=${vw(main).toFixed(1)}: ${title}`);
		if (DECOR.test(title)) problems.push(`decor in title: ${title}`);
		const banned = matchBannedWords(title);
		if (banned.length) problems.push(`banned in title ${banned.join(",")}: ${title}`);
	}
	if (desc) {
		if (desc === TAGLINE) problems.push("description fell back to site tagline");
		if ([...desc].length > 105) problems.push(`description cp=${[...desc].length}`);
		if (DECOR.test(desc)) problems.push(`decor in desc: ${desc}`);
		const banned = matchBannedWords(desc);
		if (banned.length) problems.push(`banned in desc ${banned.join(",")}: ${desc}`);
	}

	const robotsVal = robots[0]?.[1] || "";
	if (status === 404) {
		if (canons.length !== 0) problems.push(`404 has canonical: ${canons[0]?.[1]}`);
		if (!robotsVal.includes("noindex")) problems.push(`404 missing noindex`);
	} else {
		if (canons.length !== 1) problems.push(`canonical count=${canons.length}`);
		else {
			const c = new URL(canons[0][1]);
			const expected = new URL(url).pathname.endsWith("/") ? new URL(url).pathname : `${new URL(url).pathname}/`;
			if (c.host !== "www.agidsh.com") problems.push(`canonical host=${c.host}`);
			if (c.pathname !== expected || c.search) problems.push(`canonical=${c.href} expected path=${expected}`);
		}
	}

	const ldBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
	const graphs = [];
	for (const m of ldBlocks) {
		try { graphs.push(JSON.parse(m[1].replace(/\\u003c/g, "<"))); }
		catch (e) { problems.push(`bad JSON-LD: ${e.message}`); }
	}
	const flat = graphs.flatMap((g) => g?.["@graph"] ? g["@graph"] : [g]);
	if (status === 404 && flat.some((g) => g?.["@type"] === "WebSite")) problems.push("404 emits WebSite JSON-LD");
	const pathname = new URL(url).pathname;
	if (/^\/plugins\/[^/]+\/$/.test(pathname) && pathname !== "/plugins/all/") {
		const sw = flat.find((g) => g?.["@type"] === "SoftwareApplication");
		const bc = flat.find((g) => g?.["@type"] === "BreadcrumbList");
		if (!sw) problems.push("missing SoftwareApplication");
		else if (sw.url && (sw.url.includes("?") || sw.url.endsWith("//"))) problems.push(`bad SoftwareApplication.url=${sw.url}`);
		if (!bc || bc.itemListElement?.length !== 3) problems.push(`BreadcrumbList items=${bc?.itemListElement?.length}`);
	}

	return { url, status, title, desc: [...desc].length, robots: robotsVal || "-", problems };
}

const PAGES = [
	"/", "/plugins/", "/plugins/dsh-market-dsh-market/", "/plugins/liustack-modlens/",
	"/trace/", "/evaluation/", "/l0/", "/l0plus/", "/start/", "/troubleshooting/",
	"/releases/", "/inspect/", "/play/", "/dsharness-guide/", "/dsh-plugin-index/",
	"/blog/", "/eval/AGIDSH-E-2026-0032/", "/eval/AGIDSH-E-2026-0032/artifact/",
	"/nonexistent-seo-probe-98765/",
];

// 从 sitemap 分层抽 20 个插件详情页（非仅精选）
try {
	const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
	const urls = [...sm.matchAll(/<loc>([^<]*\/plugins\/[^/?]+\/)<\/loc>/g)].map((m) => m[1]);
	const picks = [];
	for (let i = 0; i < 20; i++) {
		const idx = Math.floor((i + 0.5) * urls.length / 20);
		if (urls[idx]) picks.push(new URL(urls[idx]).pathname);
	}
	PAGES.push(...picks.filter((p, i, a) => a.indexOf(p) === i));
} catch (e) {
	console.log("sitemap sample skipped:", e.message);
}

let fail = 0;
const results = [];
for (const path of PAGES) {
	try {
		const r = await fetch(`${BASE}${path}`, { redirect: "manual" });
		const html = await r.text();
		const out = checkHtml(`${BASE}${path}`, html, r.status);
		results.push(out);
		if (out.problems.length) { fail++; console.log(`FAIL ${path} (${r.status}):`, out.problems.join(" | ")); }
		else console.log(`OK   ${path} (${r.status}) | ${out.title} | desc=${out.desc} | robots=${out.robots}`);
	} catch (e) {
		fail++; console.log(`ERR  ${path}: ${e.message}`);
	}
}
console.log(`\nP1-A gate: ${results.length - fail}/${results.length} passed`);
if (fail) process.exit(1);
