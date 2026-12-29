#!/usr/bin/env node
/**
 * V1.60.0 (Phase 2) 门禁：JSON-LD 实体图、Review/TechArticle/BlogPosting 修正、404 无结构化数据、
 * 助手延迟请求 /api/chat-history、sitemap 真实 lastmod 回归。
 * 用法：BASE=https://www.agidsh.com node scripts/validate-seo-p2.mjs
 */
const BASE = (process.env.BASE || "https://www.agidsh.com").replace(/\/+$/, "");
const ORIGIN = "https://www.agidsh.com";
let pass = 0;
let fail = 0;
const ok = (name, cond, detail = "") => {
	if (cond) {
		pass++;
	} else {
		fail++;
		console.log(`FAIL ${name}${detail ? " :: " + detail : ""}`);
	}
};

async function get(path) {
	const r = await fetch(BASE + path, { headers: { "User-Agent": "AGIDSH-SEO-P2-Gate/1.0" } });
	return { status: r.status, html: await r.text(), headers: r.headers };
}
function ldOf(html) {
	return [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].map((m) => {
		try {
			return JSON.parse(m[1].replace(/</g, "\\u003c"));
		} catch (e) {
			return { __parseError: String(e) };
		}
	});
}
function nodesOf(blocks) {
	const out = [];
	for (const b of blocks) {
		if (b.__parseError) continue;
		if (Array.isArray(b["@graph"])) out.push(...b["@graph"]);
		else if (b["@type"]) out.push(b);
	}
	return out;
}
const byType = (nodes, type) => nodes.filter((n) => n["@type"] === type);

const pages = [
	"/",
	"/plugins/",
	"/plugins/all/",
	"/plugins/dsh-market-dsh-market/",
	"/plugins/category/memory-knowledge/",
	"/eval/AGIDSH-E-2026-0032/",
	"/eval/AGIDSH-E-2026-0032/artifact/",
	"/blog/trace-dsh-five-dimensions-20-items/",
	"/dsharness-guide/install/",
	"/l0/",
];

for (const p of pages) {
	const { status, html } = await get(p);
	ok(`HTTP 200 ${p}`, status === 200, `status=${status}`);
	const blocks = ldOf(html);
	ok(`JSON-LD parse ${p}`, blocks.every((b) => !b.__parseError));
	const nodes = nodesOf(blocks);
	ok(`Organization x1 ${p}`, byType(nodes, "Organization").length === 1);
	ok(`WebSite x1 ${p}`, byType(nodes, "WebSite").length === 1);
	const ws = byType(nodes, "WebSite")[0];
	ok(`WebSite publisher ${p}`, ws && ws.publisher && ws.publisher["@id"] === `${ORIGIN}/#organization`);
	ok(`WebSite inLanguage ${p}`, ws && ws.inLanguage === "zh-CN");
	const seen = new Set();
	let dupId = false;
	for (const n of nodes) {
		if (!n["@id"]) continue;
		if (seen.has(n["@id"])) dupId = true;
		seen.add(n["@id"]);
	}
	ok(`no duplicate @id ${p}`, !dupId);
}

// 404 无结构化数据
{
	const { status, html } = await get("/definitely-missing-p2-check/");
	ok("404 status", status === 404, `status=${status}`);
	ok("404 no JSON-LD", ldOf(html).length === 0);
}

// 评测报告 Review
{
	const nodes = nodesOf(ldOf((await get("/eval/AGIDSH-E-2026-0032/")).html));
	const reviews = byType(nodes, "Review");
	ok("eval Review x1", reviews.length === 1);
	const r = reviews[0];
	ok("eval rating 4.1/0..5", r && r.reviewRating && r.reviewRating.ratingValue === 4.1 && r.reviewRating.bestRating === 5 && r.reviewRating.worstRating === 0);
	ok("eval itemReviewed SoftwareApplication", r && r.itemReviewed && r.itemReviewed["@type"] === "SoftwareApplication" && String(r.itemReviewed["@id"] || "").endsWith("#software"));
	ok("eval author 编辑部", r && r.author && r.author.name === "AGIDSH 编辑部");
	ok("eval reviewBody non-empty", r && typeof r.reviewBody === "string" && r.reviewBody.length > 20);
	const bc = byType(nodes, "BreadcrumbList")[0];
	ok("eval breadcrumb /evaluation/", bc && bc.itemListElement.some((it) => it.item === `${ORIGIN}/evaluation/`));
}

// 记实页 TechArticle
{
	const nodes = nodesOf(ldOf((await get("/eval/AGIDSH-E-2026-0032/artifact/")).html));
	const tech = byType(nodes, "TechArticle");
	ok("artifact TechArticle x1", tech.length === 1);
	const bc = byType(nodes, "BreadcrumbList")[0];
	ok("artifact breadcrumb /eval/<code>/", bc && bc.itemListElement.some((it) => it.item === `${ORIGIN}/eval/AGIDSH-E-2026-0032/`));
}

// 博客文章署名修正
{
	const nodes = nodesOf(ldOf((await get("/blog/trace-dsh-five-dimensions-20-items/")).html));
	const bp = byType(nodes, "BlogPosting")[0];
	ok("blog author Organization 编辑部", bp && bp.author && bp.author["@type"] === "Organization" && bp.author.name === "AGIDSH 编辑部");
	ok("blog publisher Organization", bp && bp.publisher && bp.publisher["@type"] === "Organization");
	ok("blog image absolute", bp && typeof bp.image === "string" && bp.image.startsWith("https://"));
}

// 助手延迟请求 /api/chat-history
{
	const r = await fetch(`${BASE}/assets/xsl-assistant.js`);
	const js = await r.text();
	ok("assistant script 200", r.status === 200);
	ok("assistant ensureServerHistory", js.includes("function ensureServerHistory()"));
	ok("assistant history on open only", js.includes("ensureServerHistory();") && !/renderSession\(\);\s*\n\s*loadServerSessions\(\);/.test(js));
}

// sitemap 真实 lastmod 回归
{
	const r = await fetch(`${BASE}/sitemap.xml`);
	const xml = await r.text();
	const lm = (xml.match(/<lastmod>/g) || []).length;
	ok("sitemap no self", !xml.includes(`<loc>${ORIGIN}/sitemap.xml</loc>`));
	ok("sitemap real lastmod > 0", lm > 0, `lastmod=${lm}`);
	ok("sitemap has /plugins/all/", xml.includes(`<loc>${ORIGIN}/plugins/all/</loc>`));
	ok("sitemap has 22 categories", (xml.match(/<loc>https:\/\/www\.agidsh\.com\/plugins\/category\/[^<]+\/<\/loc>/g) || []).length === 22);
}

console.log(`\nP2 gate · base=${BASE}\nP2 gate: ${pass} PASS / ${fail} FAIL`);
process.exit(fail ? 1 : 0);
