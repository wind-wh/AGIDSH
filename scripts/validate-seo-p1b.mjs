#!/usr/bin/env node
/** P1-B SEO 门禁：全库目录索引化、22 个二级类目落地页、旧入口单跳 301、.html 404、邻居内链稳定、sitemap 与 canonical。
 *  用法：BASE=http://127.0.0.1:4399 node scripts/validate-seo-p1b.mjs */
import { TAXONOMY_L2, TAXONOMY_FALLBACK } from "../src/data/taxonomy.ts";
import { matchBannedWords } from "./copy-rules.mjs";

const BASE = (process.env.BASE || "https://www.agidsh.com").replace(/\/+$/, "");
const SITE = "https://www.agidsh.com";
const pathOf = (u) => {
	try { return new URL(u).pathname; } catch { return String(u); }
};
const sameCanon = (u, target) => {
	try {
		const c = new URL(u);
		return c.host === "www.agidsh.com" && c.pathname + c.search === target;
	} catch { return false; }
};
const all = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const one = (html, re) => all(html, re)[0] ?? null;

let pass = 0, fail = 0;
const problems = [];
function ok(name, cond, detail = "") {
	if (cond) { pass++; }
	else { fail++; problems.push(`${name}: ${detail}`); console.error(`  FAIL ${name} :: ${detail}`); }
}
async function get(p, init = {}) {
	return fetch(BASE + p, { redirect: "manual", ...init });
}
async function htmlOf(p) {
	const r = await get(p);
	return { r, html: r.status === 200 || r.status === 404 ? await r.text() : "" };
}
function metaOf(html) {
	return {
		titles: all(html, /<title>([\s\S]*?)<\/title>/gi),
		descs: all(html, /<meta\s+name="description"\s+content="([^"]*)"[^>]*>/gi),
		canons: all(html, /<link\s+rel="canonical"\s+href="([^"]*)"[^>]*>/gi),
		robots: all(html, /<meta\s+name="robots"\s+content="([^"]*)"[^>]*>/gi),
		h1s: all(html, /<h1\b[^>]*>[\s\S]*?<\/h1>/gi),
		lds: all(html, /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
	};
}
function parseJsonLd(html) {
	return metaOf(html).lds.map((raw) => {
		try { return JSON.parse(raw); } catch { return null; }
	});
}

console.log(`P1-B gate · base=${BASE}`);

// 1) sitemap
const smRes = await get("/sitemap.xml");
const sm = await smRes.text();
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
const paths = new Set(locs.map(pathOf));
ok("sitemap 200 + XML", smRes.status === 200 && /xml/i.test(smRes.headers.get("content-type") || ""), `${smRes.status}`);
ok("sitemap 不含自身", !paths.has("/sitemap.xml"));
ok("sitemap 无查询串", !locs.some((u) => u.includes("?")));
ok("sitemap 不含 ?cat=", !sm.includes("?cat="));
ok("sitemap 不含 /topics/", ![...paths].some((p) => p.startsWith("/topics/")));
ok("sitemap 不含作者页", ![...paths].some((p) => /^\/authors\//.test(p)));
ok("sitemap 含 /plugins/all/ (0.8)", /<loc>https:\/\/www\.agidsh\.com\/plugins\/all\/<\/loc>\s*<priority>0\.8<\/priority>/.test(sm));
const pluginDetailCount = [...paths].filter((p) => /^\/plugins\/[^/]+\/$/.test(p)).length;
ok("sitemap 插件详情统计正则 ^/plugins/[^/]+/$", pluginDetailCount >= 9000, `${pluginDetailCount}`);
const lastmods = [...sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
const today = new Date().toISOString().slice(0, 10);
const todayLastmod = lastmods.filter((d) => d === today).length;
ok("sitemap 不再全表写当天 lastmod", lastmods.length < locs.length / 2, `lastmod=${lastmods.length}/${locs.length}`);
ok("sitemap lastmod 全部为有效日期或空", lastmods.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)), `today=${today}`);
ok("sitemap 当天 lastmod 仅限当天更新条目（≤20）", todayLastmod <= 20, `today=${today} count=${todayLastmod}/${locs.length}`);

// 2) /plugins/all/ D8-B
const catalogCases = [
  ["/plugins/all/", 200, "index,follow", "/plugins/all/"],
  ["/plugins/all/?page=2", 200, "index,follow", "/plugins/all/?page=2"],
  ["/plugins/all/?q=test", 200, "noindex,follow", "/plugins/all/"],
  ["/plugins/all/?sort=updated", 200, "noindex,follow", "/plugins/all/"],
];
for (const [p, status, robots, canon] of catalogCases) {
  const { r, html } = await htmlOf(p);
  const m = metaOf(html);
  ok(`${p} 状态/元标签`, r.status === status && m.titles.length === 1 && m.descs.length === 1
    && m.canons.length === 1 && sameCanon(m.canons[0], canon) && m.robots.length === 1 && m.robots[0] === robots
    && m.h1s.length === 1, `${r.status} title=${m.titles.length} desc=${m.descs.length} canon=${m.canons[0]} robots=${m.robots.join(",")} h1=${m.h1s.length}`);
  if (m.descs[0]) ok(`${p} desc 无禁词`, matchBannedWords(m.descs[0]).length === 0, m.descs[0]);
}
ok("全库目录无 ?cat= 链接", !(await htmlOf("/plugins/all/")).html.includes("?cat="));

// 3) 22 个二级类目落地页 D4-B
const catSlugs = [...TAXONOMY_L2.map((l) => l.slug), TAXONOMY_FALLBACK.slug];
ok("类目集合 21+other=22", catSlugs.length === 22, `${catSlugs.length}`);
for (const slug of catSlugs) {
  const p = `/plugins/category/${slug}/`;
  const { r, html } = await htmlOf(p);
  const m = metaOf(html);
  const ld = parseJsonLd(html);
  const types = ld.filter(Boolean).flatMap((x) => Array.isArray(x["@graph"]) ? x["@graph"].map((g) => g["@type"]) : [x["@type"]]);
  const rows = (html.match(/href="\/plugins\/[^/?"]+\/"/g) || []).length;
  const okPage = r.status === 200 && m.titles.length === 1 && m.descs.length === 1
    && m.canons.length === 1 && sameCanon(m.canons[0], p) && (m.robots.length === 0 || m.robots[0] === "index,follow")
    && m.h1s.length === 1 && paths.has(p) && rows > 0
    && types.includes("CollectionPage") && types.includes("ItemList") && types.includes("BreadcrumbList")
    // V1.64.3 起该句属禁用工程说明语，改断言页面不得出现
    && !html.includes("各项数字不相加");
  ok(`类目页 ${slug}`, okPage, `status=${r.status} canon=${m.canons[0]} robots=${m.robots.join(",")} h1=${m.h1s.length} rows=${rows} types=${types.join(",")} inSitemap=${paths.has(p)}`);
  if (m.descs[0]) ok(`类目页 ${slug} desc 无禁词`, matchBannedWords(m.descs[0]).length === 0, m.descs[0]);
}
{
  const p = "/plugins/category/memory-knowledge/?page=2";
  const { r, html } = await htmlOf(p);
  const m = metaOf(html);
  ok("类目分页 self canonical", r.status === 200 && m.canons.length === 1 && sameCanon(m.canons[0], p), `${r.status} ${m.canons[0]}`);
}
{
  const { r, html } = await htmlOf("/plugins/category/unknown-slug/");
  const m = metaOf(html);
  ok("非法类目 slug 真 404", r.status === 404 && (m.robots[0] || "").includes("noindex") && m.canons.length === 0, `${r.status} robots=${m.robots.join(",")} canon=${m.canons.length}`);
}

// 4) 旧入口单跳 301
const redirects = [
  ["/plugins/all/?cat=memory-knowledge", "/plugins/category/memory-knowledge/"],
  ["/plugins/all/?cat=other", "/plugins/category/other/"],
  ["/category/memory-knowledge/", "/plugins/category/memory-knowledge/"],
  ["/plugins/?c=memory-knowledge", "/plugins/category/memory-knowledge/"],
  ["/plugins/?type=vision-media", "/plugins/category/vision-media/"],
  ["/plugins/c/knowledge-data/?l2=memory-knowledge", "/plugins/category/memory-knowledge/"],
  ["/plugins/all/?cat=unknown-tag", "/plugins/all/"],
];
for (const [from, to] of redirects) {
  const r = await get(from);
  const loc = r.headers.get("location") || "";
  ok(`单跳 301 ${from}`, r.status === 301 && pathOf(loc) === to, `${r.status} -> ${loc}`);
}

// 5) .html 404 / 活跃 301
{
  const r = await get("/blog/definitely-deleted-post-xyz.html");
  ok("不存在文章 .html 直接 404 无 location", r.status === 404 && !r.headers.get("location"), `${r.status} loc=${r.headers.get("location")}`);
}
{
  const blogPath = [...paths].find((p) => /^\/blog\/[^/]+\/$/.test(p));
  if (blogPath) {
    const r = await get(blogPath.replace(/\/$/, "") + ".html");
    ok("活跃文章 .html 单跳 301", r.status === 301 && pathOf(r.headers.get("location") || "") === blogPath, `${r.status} -> ${r.headers.get("location")}`);
  }
}
{
  const r = await get("/plugins/omdsh-dev/dsh-genui");
  const loc = r.headers.get("location") || "";
  ok("旧两段插件 URL 单跳 301", r.status === 301 && loc.includes("omdsh-dev-dsh-genui"), `${r.status} -> ${loc}`);
}

// 6) 详情页邻居内链与无 ?cat=
const sample = [
  "/plugins/dsh-market-dsh-market/",
  "/plugins/liustack-modlens/",
  ...[...paths].filter((p) => /^\/plugins\/[^/]+\/$/.test(p)).slice(100, 108),
];
const neighborLinks = (html) => {
  const i = html.indexOf('class="ds-neighbors"');
  if (i < 0) return [];
  const block = html.slice(i, html.indexOf("</ul>", i));
  return [...new Set(all(block, /href="(\/plugins\/[^/?"]+\/)"/g))];
};
for (const p of sample) {
  const { r, html } = await htmlOf(p);
  if (r.status !== 200) { ok(`详情页 ${p} 200`, false, `${r.status}`); continue; }
  const neighbors = neighborLinks(html);
  const { html: html2 } = await htmlOf(p);
  const neighbors2 = neighborLinks(html2);
  ok(`详情页 ${p} 邻居稳定且 8 个`, neighbors.length === 8 && neighbors.join("|") === neighbors2.join("|")
    && !neighbors.includes(p) && !html.includes("?cat="), `n=${neighbors.length} same=${neighbors.join("|") === neighbors2.join("|")}`);
  ok(`详情页 ${p} 面包屑 3 级一致`, (html.match(/class="ds-crumb"/g) || []).length === 1
    && parseJsonLd(html).some((x) => x && x["@type"] === "BreadcrumbList" && x.itemListElement.length === 3));
}

// 7) L0 / L0+ 分页 canonical 与 nofollow
{
  const p2 = "/l0/?page=2";
  const m = metaOf((await htmlOf(p2)).html);
  ok("/l0/?page=2 self canonical", m.canons.length === 1 && sameCanon(m.canons[0], p2), `${m.canons[0]}`);
  const mf = metaOf((await htmlOf("/l0/?q=test")).html);
  ok("/l0/?q=test canonical 回 /l0/", mf.canons.length === 1 && sameCanon(mf.canons[0], "/l0/"), `${mf.canons[0]}`);
  const h = (await htmlOf("/l0/")).html;
  ok("/l0/ 统计卡与分类矩阵 nofollow", (h.match(/rel="nofollow"/g) || []).length >= 5, `${(h.match(/rel="nofollow"/g) || []).length}`);
}

console.log(`\nP1-B gate: ${pass} PASS / ${fail} FAIL`);
if (fail) { console.error(problems.slice(0, 25).join("\n")); process.exit(1); }
