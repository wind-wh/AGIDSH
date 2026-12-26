#!/usr/bin/env node
/**
 * AGIDSH 开站自检 / 站内链 & 索引源自检（开站 check-list 验收工具）
 *
 * 用法：
 *   node scripts/site-selfcheck.mjs                          # 默认测生产 https://www.agidsh.com
 *   node scripts/site-selfcheck.mjs --base=https://www.agidsh.com
 *   node scripts/site-selfcheck.mjs --quick                  # 跳过 869 条 sitemap 逐页抓取
 *   node scripts/site-selfcheck.mjs --concurrency=8
 *
 * 产出：逐项 PASS/FAIL + 末尾 SUMMARY；退出码 0=全部通过，1=有失败项。
 * 依赖：Node 22 内置 fetch（无第三方依赖）。
 */

const args = process.argv.slice(2);
function arg(name, def) {
	const hit = args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
	if (!hit) return def;
	if (hit.includes("=")) return hit.slice(hit.indexOf("=") + 1);
	return true;
}
const BASE = String(arg("base", process.env.BASE || "https://www.agidsh.com")).replace(/\/+$/, "");
const CONCURRENCY = Math.max(1, Number(arg("concurrency", 8)) || 8);
const QUICK = arg("quick", false) === true;
const ORIGIN = new URL(BASE).origin;
const UA = "agidsh-site-selfcheck/1.0 (+https://www.agidsh.com)";

const results = [];
function check(name, ok, detail = "") {
	results.push({ name, ok: Boolean(ok), detail: String(detail || "") });
	console.log(`  ${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
}
function section(title) {
	console.log(`\n== ${title} ==`);
}

async function fetchText(url, { redirect = "follow", timeout = 25000, tries = 2 } = {}) {
	let lastErr;
	for (let i = 0; i < tries; i++) {
		try {
			const res = await fetch(url, {
				redirect,
				signal: AbortSignal.timeout(timeout),
				headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,application/xml,*/*" },
			});
			const text = await res.text();
			return { status: res.status, headers: res.headers, text, url: res.url };
		} catch (e) {
			lastErr = e;
		}
	}
	throw lastErr;
}

async function pool(items, limit, worker) {
	const out = new Array(items.length);
	let idx = 0;
	const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (true) {
			const i = idx++;
			if (i >= items.length) return;
			out[i] = await worker(items[i], i);
		}
	});
	await Promise.all(runners);
	return out;
}

function extractCanonical(html) {
	const links = html.match(/<link\b[^>]*>/gi) || [];
	for (const l of links) {
		if (/\brel=["']?canonical["']?/i.test(l)) {
			const m = l.match(/\bhref=["']([^"']+)["']/i);
			if (m) return m[1].replace(/&amp;/g, "&");
		}
	}
	return null;
}
function extractRobots(html) {
	const metas = html.match(/<meta\b[^>]*>/gi) || [];
	for (const m of metas) {
		if (/\bname=["']?robots["']?/i.test(m)) {
			const c = m.match(/\bcontent=["']([^"']*)["']/i);
			if (c) return c[1].toLowerCase();
		}
	}
	return "";
}
function extractTitle(html) {
	const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
	return m ? m[1].replace(/\s+/g, " ").trim() : "";
}
const norm = (u) => u.replace(/\/+$/, "");

async function main() {
	console.log(`AGIDSH 开站自检 · ${new Date().toISOString()} · base=${BASE} · concurrency=${CONCURRENCY}${QUICK ? " · quick" : ""}`);

	/* ---------- 1) robots / sitemap 基础 ---------- */
	section("1) robots.txt 与 sitemap.xml");
	const robots = await fetchText(`${BASE}/robots.txt`);
	check("robots.txt 返回 200", robots.status === 200, `${robots.status}`);
	check("robots.txt 包含 Sitemap 指向", robots.text.includes(`Sitemap: ${BASE}/sitemap.xml`));
	check("robots.txt 保留 Allow: / 与 Disallow: /_emdash/", /Allow:\s*\//.test(robots.text) && robots.text.includes("Disallow: /_emdash/"));

	const sm = await fetchText(`${BASE}/sitemap.xml`);
	const locs = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
	check("sitemap.xml 返回 200 且为 XML", sm.status === 200 && /xml/i.test(sm.headers.get("content-type") || ""), `${sm.status} · ${locs.length} 条`);
	const badLocs = locs.filter((u) => !u.startsWith(`${BASE}/`));
	check("sitemap 全部指向当前站点", badLocs.length === 0, badLocs.length ? `${badLocs.length} 条异常：${badLocs.slice(0, 3).join(" ")}` : "");
	const legacyLocs = locs.filter((u) => /^\/(zh-CN|en)(\/|$)/.test(new URL(u).pathname) || /[?&]/.test(u) || /localhost|127\.0\.0\.1/.test(u));
	check("sitemap 无旧语言前缀 / 查询串 / localhost", legacyLocs.length === 0, legacyLocs.slice(0, 3).join(" "));
	const dupLocs = locs.length - new Set(locs).size;
	check("sitemap URL 无重复", dupLocs === 0, dupLocs ? `${dupLocs} 条重复` : "");
	// 2026-12-26：sitemap 只收已发布精选 + 指南 + 评测 + 作者（线上 637 条），旧阈值 800 为全站插件入表时期遗留；阈值调到 600，其余结构断言不变
	check("sitemap 条数 ≥ 600", locs.length >= 600, `${locs.length} 条`);
	const sitemapSet = new Set(locs);

	/* ---------- 2) 索引源 ---------- */
	section("2) 索引源 index.json / top-rank.json");
	let idx = null;
	let top = null;
	try {
		const r = await fetchText(`${BASE}/index.json`, { timeout: 90000, tries: 3 });
		idx = JSON.parse(r.text);
		check("index.json 可访问并可解析", r.status === 200 && Array.isArray(idx.plugins), `${r.status} · ${idx.plugins?.length} plugins`);
	} catch (e) {
		check("index.json 可访问并可解析", false, e.message);
	}
	try {
		const r = await fetchText(`${BASE}/top-rank.json`);
		top = JSON.parse(r.text);
		check("top-rank.json 可访问并可解析", r.status === 200 && Array.isArray(top.plugins), `${r.status} · ${top.plugins?.length} plugins`);
	} catch (e) {
		check("top-rank.json 可访问并可解析", false, e.message);
	}
	let curatedCount = 0;
	let fallbackSample = null;
	if (idx?.plugins) {
		const pl = idx.plugins;
		check("index.json 插件数 ≥ 10,000", pl.length >= 10000, `${pl.length}`);
		const badHome = pl.filter((p) => !String(p.homepage || "").startsWith(`${BASE}/plugins/`));
		check("index.json 每条 homepage 指向本站 /plugins/<slug>/", badHome.length === 0, badHome.length ? `${badHome.length} 条异常` : "");
		const missingKeys = pl.filter((p) => !p.name || !p.repository || !p.description);
		check("index.json 字段齐全（name/repository/description）", missingKeys.length === 0, missingKeys.length ? `${missingKeys.length} 条缺字段` : "");
		curatedCount = pl.filter((p) => p.metadata?.curated === true).length;
		if (top?.plugins) {
			check("top-rank 条数 = index.json curated 条数", top.plugins.length === curatedCount, `top=${top.plugins.length} curated=${curatedCount}`);
			const topHomes = new Set(top.plugins.map((p) => norm(String(p.homepage || ""))));
			const allHome = new Set(pl.map((p) => norm(String(p.homepage || ""))));
			const notInIndex = [...topHomes].filter((h) => !allHome.has(h));
			check("top-rank 全部条目都在 index.json 中", notInIndex.length === 0, notInIndex.slice(0, 2).join(" "));
			const notInSitemap = [...topHomes].filter((h) => !sitemapSet.has(h + "/"));
			check("top-rank 全部条目都在 sitemap 中", notInSitemap.length === 0, notInSitemap.slice(0, 2).join(" "));
			const scenes = top.plugins.filter((p) => p.metadata?.scene).length;
			check("top-rank 每条带 metadata.scene", scenes === top.plugins.length, `${scenes}/${top.plugins.length}`);
			const cand = pl.find((p) => {
				const home = norm(String(p.homepage || ""));
				return home.startsWith(`${BASE}/plugins/`) && !topHomes.has(home) && !sitemapSet.has(home + "/");
			});
			if (cand) fallbackSample = cand.homepage;
		}
	}

	/* ---------- 3) 未入选兜底页 noindex ---------- */
	section("3) 未入选兜底页（noindex,follow，不进 sitemap）");
	if (fallbackSample) {
		const r = await fetchText(fallbackSample);
		const robotsMeta = extractRobots(r.text);
		check("兜底页返回 200", r.status === 200, fallbackSample);
		check("兜底页带 noindex 且 follow", robotsMeta.includes("noindex") && robotsMeta.includes("follow"), `robots=${robotsMeta || "—"}`);
		check("兜底页不在 sitemap 中", !sitemapSet.has(fallbackSample), fallbackSample);
	} else {
		check("找到未入选兜底页样本", false, "index.json 中找不到非 curated 且不在 sitemap 的插件");
	}

	/* ---------- 4) 旧路由 301 / 404 / 附属文件 ---------- */
	section("4) 旧路由 301、404、验证文件与备案号");
	const redirects = [
		["/zh-CN/", `${BASE}/`],
		["/zh-CN/plugins/", `${BASE}/plugins/`],
		["/zh-CN/plugins/?q=x", `${BASE}/plugins/?q=x`],
		["/zh-CN/eval/AGIDSH-E-2026-0001/", `${BASE}/eval/AGIDSH-E-2026-0001/`],
		["/picks/", `${BASE}/plugins/`],
		["/decisions", `${BASE}/dsharness-guide/`],
		["/about.html", `${BASE}/about/`],
		["/category/memory-knowledge", `${BASE}/plugins/scene/memory/`],
		["http://www.agidsh.com/", `${BASE}/`],
		["http://agidsh.com/", `${BASE}/`],
		["https://agidsh.com/", `${BASE}/`],
	];
	const seenLoc = new Set();
	for (const [from, expect] of redirects) {
		try {
			const abs = from.startsWith("http") ? from : BASE + from;
			const r = await fetchText(abs, { redirect: "manual" });
			const loc = r.headers.get("location") || "";
			const resolved = loc ? new URL(loc, abs).href : "";
			check(`301 ${from} → ${expect.replace(BASE, "")}`, r.status === 301 && resolved === expect, `实际 ${r.status} → ${loc}`);
			seenLoc.add(from);
		} catch (e) {
			check(`301 ${from} → ${expect.replace(BASE, "")}`, false, e.message);
		}
	}
	for (const p of ["/plugins/__no_such_slug__/", "/eval/AGIDSH-E-9999/", "/__no_page__/"]) {
		const r = await fetchText(BASE + p, { redirect: "manual" });
		check(`404 ${p}`, r.status === 404, `${r.status}`);
	}

	const bing = await fetchText(`${BASE}/BingSiteAuth.xml`);
	check("Bing 验证文件可访问且含 token", bing.status === 200 && bing.text.includes("4B770E7448709015224C08E86DD023BF"), `${bing.status}`);
	const baidu = await fetchText(`${BASE}/baidu_verify_codeva-Jad8KSEfG3.html`);
	check("Baidu 验证文件可访问且内容精确", baidu.status === 200 && baidu.text.trim() === "9cb3f6c36c0ab5862515d5ee11ab995e", `${baidu.status}`);
	const sogou = await fetchText(`${BASE}/sogousiteverification.txt`);
	check("Sogou 验证文件可访问且内容精确", sogou.status === 200 && sogou.text.trim() === "G0Mzd7YrCx", `${sogou.status}`);
	const idxnow = await fetchText(`${BASE}/a500771ab47708c2568a9c504c132691.txt`);
	check("IndexNow key 文件可访问且内容精确", idxnow.status === 200 && idxnow.text.trim() === "a500771ab47708c2568a9c504c132691", `${idxnow.status}`);

	const feed = await fetchText(`${BASE}/feed.xml`);
	const feedItems = (feed.text.match(/<item>/g) || []).length;
	check("feed.xml 可访问（RSS 2.0，含条目）", feed.status === 200 && /<rss/.test(feed.text) && feedItems > 0, `${feed.status} · items=${feedItems}`);

	const home = await fetchText(`${BASE}/`);
	check("首页含 ICP 备案号", home.text.includes("粤ICP备2026213584号-1"));
	check("ICP 备案号链接指向工信部", home.text.includes("beian.miit.gov.cn"));

	/* ---------- 5) sitemap 全量抓取（状态 200 / canonical / title / noindex / lang） ---------- */
	section("5) sitemap 逐页抓取（状态 / canonical / title / noindex / lang）");
	if (QUICK) {
		console.log("  SKIP  --quick：跳过 " + locs.length + " 条逐页抓取");
	} else {
		const t0 = Date.now();
		const bad = { status: [], canon: [], title: [], noindex: [], lang: [], err: [] };
		let done = 0;
		await pool(locs, CONCURRENCY, async (u) => {
			try {
				const r = await fetchText(u, { timeout: 25000, tries: 2 });
				if (r.status !== 200) {
					bad.status.push(`${u} → ${r.status}`);
					return;
				}
				const pathname = new URL(u).pathname;
				if (/\.(xml|json|txt)$/i.test(pathname)) return; // 非 HTML 资源（sitemap.xml 等）只查状态码
				const ct = r.headers.get("content-type") || "";
				if (!/html/i.test(ct)) {
					bad.title.push(`${u} 非 HTML (${ct})`);
					return;
				}
				const title = extractTitle(r.text);
				if (!title) bad.title.push(u);
				const canon = extractCanonical(r.text);
				if (!canon || norm(canon) !== norm(u)) bad.canon.push(`${u} → ${canon || "无"}`);
				const robotsMeta = extractRobots(r.text);
				if (robotsMeta.includes("noindex")) bad.noindex.push(u);
				if (!/<html[^>]*\blang=["']zh-CN["']/i.test(r.text)) bad.lang.push(u);
			} catch (e) {
				bad.err.push(`${u} → ${e.name || e.message}`);
			} finally {
				done++;
				if (done % 100 === 0) console.log(`  … ${done}/${locs.length}`);
			}
		});
		const secs = ((Date.now() - t0) / 1000).toFixed(1);
		check("sitemap 全部 URL 返回 200", bad.status.length === 0 && bad.err.length === 0, `异常 ${bad.status.length} · 网络错 ${bad.err.length}${bad.status[0] ? " · 例：" + bad.status[0] : bad.err[0] ? " · 例：" + bad.err[0] : ""}`);
		check("sitemap 全部页面有 title 且为 HTML", bad.title.length === 0, bad.title.length ? `${bad.title.length} 条，例：${bad.title[0]}` : "");
		check("sitemap 全部页面 canonical 自指", bad.canon.length === 0, bad.canon.length ? `${bad.canon.length} 条，例：${bad.canon[0]}` : "");
		check("sitemap 全部页面无 noindex", bad.noindex.length === 0, bad.noindex.length ? `${bad.noindex.length} 条，例：${bad.noindex[0]}` : "");
		check("sitemap 全部页面 html lang=zh-CN", bad.lang.length === 0, bad.lang.length ? `${bad.lang.length} 条，例：${bad.lang[0]}` : "");
		console.log(`  抓取耗时 ${secs}s`);
	}

	/* ---------- 6) 关键页站内链自检 ---------- */
	section("6) 关键页站内链自检（全 200）");
	const firstOf = (re) => locs.find((u) => re.test(new URL(u).pathname));
	const keyPages = [
		"/",
		"/plugins/",
		"/about/",
		"/plugins/scene/writing/",
		"/plugins/scene/image/",
		"/plugins/scene/learn/",
		"/plugins/scene/radar/",
		"/plugins/scene/entry/",
		"/evaluation/",
		"/start/",
		"/troubleshooting/",
		"/l0/",
		"/releases/",
		"/inspect/",
		"/play/",
		"/dsharness-guide/",
		"/blog/",
		"/ai-news/",
	];
	for (const re of [/\/eval\/AGIDSH-E-2026-0002\/$/, /\/authors\/[^/]+\/$/, /\/blog\/[^/]+\/$/, /\/ai-news\/[^/]+\/$/, /\/play\/[^/]+\/$/]) {
		const u = firstOf(re);
		if (u) keyPages.push(new URL(u).pathname);
	}
	const targets = new Set();
	const keyFetched = [];
	for (const p of keyPages) {
		const u = BASE + p;
		const r = await fetchText(u);
		if (r.status !== 200) {
			keyFetched.push({ p, status: r.status });
			continue;
		}
		keyFetched.push({ p, status: 200 });
		for (const m of r.text.matchAll(/href=["']([^"']+)["']/g)) {
			const raw = m[1].replace(/&amp;/g, "&");
			if (raw.startsWith("#") || /^(mailto:|tel:|javascript:|data:)/i.test(raw)) continue;
			let abs;
			try {
				abs = new URL(raw, u);
			} catch {
				continue;
			}
			if (abs.origin !== ORIGIN) continue;
			targets.add(abs.pathname + abs.search);
		}
	}
	const badKey = keyFetched.filter((k) => k.status !== 200);
	check("关键页均可访问（200）", badKey.length === 0, badKey.map((k) => `${k.p} → ${k.status}`).join(" "));
	const tgtList = [...targets].sort();
	const t0 = Date.now();
	const checkOnce = async (list, conc, timeout) => {
		const failed = [];
		await pool(list, conc, async (p) => {
			try {
				const r = await fetchText(BASE + p, { redirect: "manual", timeout, tries: 1 });
				if (r.status !== 200) {
					const loc = r.headers.get("location");
					failed.push({ p, msg: `${p} → ${r.status}${loc ? " " + loc : ""}` });
				}
			} catch (e) {
				failed.push({ p, msg: `${p} → ERR ${e.name || e.message}` });
			}
		});
		return failed;
	};
	let linkBad = await checkOnce(tgtList, CONCURRENCY, 15000);
	if (linkBad.length) {
		// 失败项单独低并发重试一轮（首轮并发下偶发超时）
		const retry = linkBad.map((x) => x.p);
		linkBad = await checkOnce(retry, Math.min(4, CONCURRENCY), 30000);
	}
	const non200 = linkBad.map((x) => x.msg);
	check("关键页站内链全部 200", non200.length === 0, `检查 ${tgtList.length} 个去重内链目标（${((Date.now() - t0) / 1000).toFixed(1)}s）${non200.length ? ` · ${non200.length} 条异常` : ""}`);
	if (non200.length) {
		for (const x of non200.slice(0, 30)) console.log("    - " + x);
	}

	/* ---------- 汇总 ---------- */
	const failed = results.filter((r) => !r.ok);
	console.log(`\nSUMMARY: passed=${results.length - failed.length} failed=${failed.length}`);
	if (failed.length) {
		console.log("失败项：");
		for (const f of failed) console.log(`  - ${f.name}${f.detail ? " — " + f.detail : ""}`);
	}
	process.exit(failed.length ? 1 : 0);
}

main().catch((e) => {
	console.error("selfcheck crashed:", e);
	process.exit(2);
});
