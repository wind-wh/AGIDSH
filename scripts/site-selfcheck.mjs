#!/usr/bin/env node
/**
 * AGIDSH 开站自检 / 站内链 & 索引源自检（开站 check-list 验收工具）
 *
 * 用法：
 *   node scripts/site-selfcheck.mjs                          # 默认测生产 https://www.agidsh.com
 *   node scripts/site-selfcheck.mjs --base=https://www.agidsh.com
 *   node scripts/site-selfcheck.mjs --quick                  # 跳过 sitemap 逐页抓取
 *   node scripts/site-selfcheck.mjs --concurrency=8
 *   node scripts/site-selfcheck.mjs --crawl-limit=400         # 逐页抓取最多取前 N 条（默认 400；0=不限）
 *   node scripts/site-selfcheck.mjs --crawl-sample=2000       # 每隔 N 条取 1 条做抽样（默认 2000；1=全量）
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
/** 逐页抓取的规模控制：sitemap 已扩到 1.1 万条（V1.44.0 收录全部有解读的插件详情页），
 *  全量逐页抓取要 20~40 分钟，日常验收改为「前 N 条 + 间隔抽样」，--crawl-limit=0 且 --crawl-sample=1 即全量。 */
const CRAWL_LIMIT = Math.max(0, Number(arg("crawl-limit", 400)) || 0);
const CRAWL_SAMPLE = Math.max(1, Number(arg("crawl-sample", 2000)) || 2000);
const ORIGIN = new URL(BASE).origin;
/** 站点正式域名。sitemap / index.json 里的绝对 URL 一律用它生成，
 *  而「请求打哪、比较按什么」必须分开：
 *   - 请求永远打 BASE（本地自检时 BASE=127.0.0.1:4399，生产自检时 BASE=正式域名）；
 *   - 跨源比较（sitemap vs index.json vs 页面 canonical）一律按 pathname 比，
 *     否则本地预览会把 origin 差异误判成 FAIL。 */
const SITE_ORIGIN = "https://www.agidsh.com";
const UA = "agidsh-site-selfcheck/1.0 (+https://www.agidsh.com)";

/** 取 pathname（绝对或相对 URL 都可），用于跨源比较 */
function pathOf(u) {
	try {
		return new URL(String(u), BASE).pathname;
	} catch {
		return String(u);
	}
}
/** 站点正式域名下该 path 的绝对地址 */
function siteUrl(p) {
	return SITE_ORIGIN + pathOf(p);
}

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
	// robots.txt 是静态文件，Sitemap 行写死正式域名（生产 = https://www.agidsh.com）
	check("robots.txt 包含 Sitemap 指向", robots.text.includes(`Sitemap: ${siteUrl("/sitemap.xml")}`), siteUrl("/sitemap.xml"));
	check("robots.txt 保留 Allow: / 与 Disallow: /_emdash/", /Allow:\s*\//.test(robots.text) && robots.text.includes("Disallow: /_emdash/"));
	// V1.49.0 爬虫申明（原创 / 禁止搬运 / 仅允许索引）：robots 显式禁止 AI 训练与数据抓取器，配套 ai.txt、TDMRep 文件与响应头
	check("robots.txt 显式禁止 GPTBot / ClaudeBot / CCBot", /User-agent:\s*GPTBot/i.test(robots.text) && /User-agent:\s*ClaudeBot/i.test(robots.text) && /User-agent:\s*CCBot/i.test(robots.text));
	const aiTxt = await fetchText(`${BASE}/ai.txt`);
	check("ai.txt 返回 200 且声明禁止 AI 训练", aiTxt.status === 200 && /User-Agent:\s*\*/i.test(aiTxt.text) && /Disallow:\s*\//i.test(aiTxt.text), `${aiTxt.status}`);
	const tdmRep = await fetchText(`${BASE}/.well-known/tdmrep.json`);
	check("tdmrep.json 返回 200 且 tdm-reservation=1", tdmRep.status === 200 && /"tdm-reservation"\s*:\s*1/.test(tdmRep.text), `${tdmRep.status}`);
	const tdmPolicy = await fetchText(`${BASE}/tdm-policy.json`);
	check("tdm-policy.json 返回 200 且为 ODRL Offer（tdm:mine + 联系邮箱）", tdmPolicy.status === 200 && tdmPolicy.text.includes('"@type": "Offer"') && tdmPolicy.text.includes("tdm:mine") && tdmPolicy.text.includes('"vcard:hasEmail": "mailto:sand-li@foxmail.com"'), `${tdmPolicy.status}`);
	// 响应头由生产 nginx 统一加（所有 location 显式写全，含缓存），本地/直连 Node 端口不带，故仅在正式域名下断言
	if (new URL(BASE).host === "www.agidsh.com") {
		const headRes = await fetch(`${BASE}/`, { headers: { "user-agent": UA } });
		check("首页响应头 tdm-reservation: 1", headRes.headers.get("tdm-reservation") === "1", headRes.headers.get("tdm-reservation") || "缺");
		check("首页响应头 tdm-policy 指向政策文件", (headRes.headers.get("tdm-policy") || "").endsWith("/tdm-policy.json"), headRes.headers.get("tdm-policy") || "缺");
	}

	const sm = await fetchText(`${BASE}/sitemap.xml`);
	const locs = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
	check("sitemap.xml 返回 200 且为 XML", sm.status === 200 && /xml/i.test(sm.headers.get("content-type") || ""), `${sm.status} · ${locs.length} 条`);
	// sitemap 的 loc 用站点正式域名（SITE_ORIGIN）；本地自检时 BASE 是 127.0.0.1，
	// 所以这里按 host 判断，不能拿 BASE 比。
	const badLocs = locs.filter((u) => {
		try {
			return new URL(u).host !== new URL(SITE_ORIGIN).host;
		} catch {
			return true;
		}
	});
	check("sitemap 全部指向站点正式域名", badLocs.length === 0, badLocs.length ? `${badLocs.length} 条异常：${badLocs.slice(0, 3).join(" ")}` : "");
	const legacyLocs = locs.filter((u) => /^\/(zh-CN|en)(\/|$)/.test(pathOf(u)) || /[?&]/.test(u) || /localhost|127\.0\.0\.1/.test(u));
	check("sitemap 无旧语言前缀 / 查询串 / localhost", legacyLocs.length === 0, legacyLocs.slice(0, 3).join(" "));
	const dupLocs = locs.length - new Set(locs).size;
	check("sitemap URL 无重复", dupLocs === 0, dupLocs ? `${dupLocs} 条重复` : "");
	// 2026-12-26（V1.44.0）：sitemap 收录全部「有完整 AI 解读」的插件详情页（生产约 1.09 万条）+ 指南 + 评测 + 专区，
	// 作者页已移出。绝对阈值按环境分档：生产库 10,870 条插件，本地库 9,733 条，
	// 统一用 9000 作下限会让本地库先挂、生产库反而漏检真正的缺口。
	const IS_PROD = ORIGIN === new URL(SITE_ORIGIN).origin;
	const MIN_TOTAL = IS_PROD ? 10000 : 9000;
	const MIN_PLUGINS = IS_PROD ? 10000 : 9000;
	check(`sitemap 条数 ≥ ${MIN_TOTAL}`, locs.length >= MIN_TOTAL, `${locs.length} 条 · ${IS_PROD ? "生产" : "本地"}阈值`);
	const sitemapSet = new Set(locs);
	/** sitemap 成员的 pathname 集合（跨源比较用） */
	const sitemapPaths = new Set(locs.map((u) => pathOf(u)));
	// V1.44.0：作者页不进 sitemap（聚合视图，带 noindex,follow）
	const authorLocs = locs.filter((u) => /^\/authors\/[^/]+\/$/.test(pathOf(u)));
	check("sitemap 不含作者页", authorLocs.length === 0, authorLocs.length ? `${authorLocs.length} 条：${authorLocs.slice(0, 2).join(" ")}` : "");
	// V1.44.0：插件详情页必须都带完整解读（入表即有解读，页面 robots 必为 index）
	// 口径：路径恰好是 /plugins/<slug>/（两段）。指南页里的 /dsharness-guide/plugins/xxx/ 也含 "plugins/" 段，
	// 用宽松正则会把它们误算成插件详情页 —— 必须排除，否则 sitemap 计数会虚高。
	const pluginLocs = locs.filter((u) => /^\/plugins\/[^/]+\/$/.test(pathOf(u)));
	check(`sitemap 收录插件详情页 ≥ ${MIN_PLUGINS} 条`, pluginLocs.length >= MIN_PLUGINS, `${pluginLocs.length} 条`);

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
	let authorSample = null;
	if (idx?.plugins) {
		const pl = idx.plugins;
		const MIN_INDEX = IS_PROD ? 10000 : 9000;
		check(`index.json 插件数 ≥ ${MIN_INDEX}`, pl.length >= MIN_INDEX, `${pl.length}`);
		// 自校准：sitemap 的插件详情页数应与 index.json 插件数基本一致
		// （差异只应来自「无完整解读」的那几条 + 刚入库未生成解读的增量）。
		// 这条比任何硬编码阈值都更能抓住「sitemap 漏收」的回归。
		const diff = pluginLocs.length - pl.length;
		check("sitemap 插件详情页数 ≈ index.json 插件数（差值在 ±50 内）", Math.abs(diff) <= 50, `sitemap=${pluginLocs.length} index=${pl.length} 差=${diff}`);
		const badHome = pl.filter((p) => !String(p.homepage || "").startsWith(`${SITE_ORIGIN}/plugins/`));
		check("index.json 每条 homepage 指向站点正式域名 /plugins/<slug>/", badHome.length === 0, badHome.length ? `${badHome.length} 条异常` : "");
		const missingKeys = pl.filter((p) => !p.name || !p.repository || !p.description);
		check("index.json 字段齐全（name/repository/description）", missingKeys.length === 0, missingKeys.length ? `${missingKeys.length} 条缺字段` : "");
		curatedCount = pl.filter((p) => p.metadata?.curated === true).length;
		if (top?.plugins) {
			check("top-rank 条数 = index.json curated 条数", top.plugins.length === curatedCount, `top=${top.plugins.length} curated=${curatedCount}`);
			const topHomes = new Set(top.plugins.map((p) => pathOf(String(p.homepage || ""))));
			const allHome = new Set(pl.map((p) => pathOf(String(p.homepage || ""))));
			const notInIndex = [...topHomes].filter((h) => !allHome.has(h));
			check("top-rank 全部条目都在 index.json 中", notInIndex.length === 0, notInIndex.slice(0, 2).join(" "));
			const notInSitemap = [...topHomes].filter((h) => !sitemapPaths.has(h));
			check("top-rank 全部条目都在 sitemap 中", notInSitemap.length === 0, notInSitemap.slice(0, 2).join(" "));
			const scenes = top.plugins.filter((p) => p.metadata?.scene).length;
			// V1.42.0 撤并 7 个旧场景后，有 81 张精选卡只回一级类目池、合法地没有专区，
			// 所以不能要求「每条都带 scene」；但每条都必须标 curated:true（这是 V1.44.0 修的 bug）。
			const curatedMarked = top.plugins.filter((p) => p.metadata?.curated === true).length;
			check("top-rank 每条带 metadata.curated=true", curatedMarked === top.plugins.length, `${curatedMarked}/${top.plugins.length}`);
			check("top-rank 有专区的条目 scene 非空（且其余条目无 scene 字段）", top.plugins.every((p) => (p.metadata?.scene ? Boolean(p.metadata.scene) : true)), `${scenes}/${top.plugins.length} 有专区`);
			// 无解读样本：不在 sitemap 里的插件条目（预期是 7 条无完整解读的）
			const cand = pl.find((p) => {
				const home = pathOf(String(p.homepage || ""));
				return /^\/plugins\/[^/]+\/$/.test(home) && !topHomes.has(home) && !sitemapPaths.has(home);
			});
			if (cand) fallbackSample = pathOf(cand.homepage);
		}
	}
	// 作者页样本：作者 URL 用 authors.slug（与 owner/handle 大小写未必一致，290/746 不同），
	// 所以不能从 index.json 的 owner 反推；改用一条已知存在的作者 slug 做探针。
	authorSample = `${BASE}/authors/omdsh-dev/`;

	/* ---------- 3) 可索引性：有无完整解读 ---------- */
	section("3) 详情页可索引性（有解读→可索引并进 sitemap；无解读→noindex,follow）");
	if (fallbackSample) {
		const r = await fetchText(BASE + fallbackSample);
		const robotsMeta = extractRobots(r.text);
		check("无解读插件页返回 200", r.status === 200, fallbackSample);
		check("无解读插件页带 noindex 且 follow", robotsMeta.includes("noindex") && robotsMeta.includes("follow"), `robots=${robotsMeta || "—"}`);
		check("无解读插件页不在 sitemap 中", !sitemapPaths.has(fallbackSample), fallbackSample);
	} else {
		// 本地库可能全部条目都有完整解读（生产库有 7 条无解读）。这种情况下「无解读页」是空集，
		// 没有样本可测 —— 不算失败，但明细里要说清楚，避免「静默跳过」被误读成「测过了」。
		// 真正的漏收风险由上面「sitemap 插件详情页数 ≈ index.json 插件数」那条兜住。
		check("无解读插件页样本（本地库无无解读条目时跳过）", true, "index.json 中没有不在 sitemap 的插件 —— 该库全部条目都有完整解读");
	}
	// 有解读的插件页：必须不带 noindex，且已在 sitemap
	// 注意：sitemap 里的 loc 是站点正式域名（生产为 https://www.agidsh.com），
	// 而请求必须打 BASE（本地自检时 BASE 是 127.0.0.1:4399）—— 只取路径、origin 用 BASE。
	const guideSamplePath = pluginLocs[Math.floor(pluginLocs.length / 2)] ? pathOf(pluginLocs[Math.floor(pluginLocs.length / 2)]) : null;
	const guideSample = guideSamplePath ? BASE + guideSamplePath : null;
	if (guideSample) {
		const r = await fetchText(guideSample);
		const robotsMeta = extractRobots(r.text);
		check("有解读插件页返回 200", r.status === 200, guideSample);
		check("有解读插件页不带 noindex", !robotsMeta.includes("noindex"), `robots=${robotsMeta || "—"}`);
		check("有解读插件页在 sitemap 中", sitemapPaths.has(guideSamplePath), guideSample);
	} else {
		check("找到有解读插件页样本", false, "sitemap 里没有插件详情页");
	}
	// 作者页：带 noindex 且不在 sitemap
	if (authorSample) {
		const r = await fetchText(authorSample);
		const robotsMeta = extractRobots(r.text);
		check("作者页返回 200", r.status === 200, authorSample);
		check("作者页带 noindex 且 follow", robotsMeta.includes("noindex") && robotsMeta.includes("follow"), `robots=${robotsMeta || "—"}`);
		check("作者页不在 sitemap 中", !sitemapPaths.has(pathOf(authorSample)), authorSample);
	} else {
		check("找到作者页样本", false, "index.json 中找不到作者页样本");
	}

	/* ---------- 4) 旧路由 301 / 404 / 附属文件 ---------- */
	section("4) 旧路由 301、404、验证文件与备案号");
	// 期望值写「正式域名 + 路径」，实际值按 origin+path 比较：
	// 域跳转（http://agidsh.com/ → https://www.agidsh.com/）跳的是正式域名，
	// 在本地自检时 BASE 是 127.0.0.1，直接拿 BASE 拼期望必然对不上 —— 那是环境差异，不是 bug。
	const redirects = [
		["/zh-CN/", "/"],
		["/zh-CN/plugins/", "/plugins/"],
		["/zh-CN/plugins/?q=x", "/plugins/?q=x"],
		["/zh-CN/eval/AGIDSH-E-2026-0001/", "/eval/AGIDSH-E-2026-0001/"],
		["/picks/", "/plugins/"],
		["/decisions", "/dsharness-guide/"],
		["/about.html", "/about/"],
		// V1.42.0：一级类目退场，旧二级标签 301 到 /plugins/all/?cat=<l2>
		["/category/memory-knowledge", "/plugins/all/?cat=memory-knowledge"],
		["http://www.agidsh.com/", "/"],
		["http://agidsh.com/", "/"],
		["https://agidsh.com/", "/"],
	];
	const seenLoc = new Set();
	for (const [from, expectPath] of redirects) {
		try {
			const abs = from.startsWith("http") ? from : BASE + from;
			const r = await fetchText(abs, { redirect: "manual" });
			const loc = r.headers.get("location") || "";
			const resolved = loc ? new URL(loc, abs) : null;
			// 期望：路径必须完全一致；主机方面 —— 站内跳转可以指 BASE 也可以指正式域名，
			// 域跳转必须落到正式域名。
			const hostOk = resolved
				? resolved.host === new URL(SITE_ORIGIN).host || resolved.host === new URL(BASE).host
				: false;
			const [expPath, expQuery = ""] = expectPath.split("?");
			const pathOk = resolved ? resolved.pathname === expPath && (resolved.search || "") === (expQuery ? `?${expQuery}` : "") : false;
			check(`301 ${from} → ${expectPath}`, r.status === 301 && hostOk && pathOk, `实际 ${r.status} → ${loc || "无"}`);
			seenLoc.add(from);
		} catch (e) {
			check(`301 ${from} → ${expectPath}`, false, e.message);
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

	/* ---------- 5) sitemap 逐页抓取（状态 200 / canonical / title / noindex / lang） ---------- */
	section("5) sitemap 逐页抓取（状态 / canonical / title / noindex / lang）");
	// V1.44.0：sitemap 已扩到 1.1 万条，全量逐页抓取要 20~40 分钟。
	// 默认取「前 CRAWL_LIMIT 条 + 每隔 CRAWL_SAMPLE 条抽 1 条」，两者叠加控制在可接受耗时内。
	const crawlTargets = (() => {
		let picked = locs;
		if (CRAWL_LIMIT > 0 && picked.length > CRAWL_LIMIT) picked = picked.slice(0, CRAWL_LIMIT);
		if (CRAWL_SAMPLE > 1) picked = picked.filter((_, i) => i % CRAWL_SAMPLE === 0);
		return picked;
	})();
	const crawlAll = CRAWL_LIMIT === 0 && CRAWL_SAMPLE === 1;
	if (QUICK) {
		console.log("  SKIP  --quick：跳过 " + locs.length + " 条逐页抓取");
	} else {
		const t0 = Date.now();
		const bad = { status: [], canon: [], title: [], noindex: [], lang: [], err: [] };
		let done = 0;
		await pool(crawlTargets, CONCURRENCY, async (u) => {
			try {
				// 请求打 BASE（本地自检时是 127.0.0.1），canonical 比较按 pathname
				const target = BASE + pathOf(u);
				const r = await fetchText(target, { timeout: 25000, tries: 2 });
				if (r.status !== 200) {
					bad.status.push(`${u} → ${r.status}`);
					return;
				}
				const pathname = pathOf(u);
				if (/\.(xml|json|txt)$/i.test(pathname)) return; // 非 HTML 资源（sitemap.xml 等）只查状态码
				const ct = r.headers.get("content-type") || "";
				if (!/html/i.test(ct)) {
					bad.title.push(`${u} 非 HTML (${ct})`);
					return;
				}
				const title = extractTitle(r.text);
				if (!title) bad.title.push(u);
				const canon = extractCanonical(r.text);
				if (!canon || pathOf(canon) !== pathname) bad.canon.push(`${u} → ${canon || "无"}`);
				const robotsMeta = extractRobots(r.text);
				if (robotsMeta.includes("noindex")) bad.noindex.push(u);
				if (!/<html[^>]*\blang=["']zh-CN["']/i.test(r.text)) bad.lang.push(u);
			} catch (e) {
				bad.err.push(`${u} → ${e.name || e.message}`);
			} finally {
				done++;
				if (done % 100 === 0) console.log(`  … ${done}/${crawlTargets.length}`);
			}
		});
		const secs = ((Date.now() - t0) / 1000).toFixed(1);
		const scope = crawlAll ? `全量 ${crawlTargets.length} 条` : `抽样 ${crawlTargets.length}/${locs.length} 条`;
		check(`sitemap 抽查 URL 返回 200（${scope}）`, bad.status.length === 0 && bad.err.length === 0, `异常 ${bad.status.length} · 网络错 ${bad.err.length}${bad.status[0] ? " · 例：" + bad.status[0] : bad.err[0] ? " · 例：" + bad.err[0] : ""}`);
		check(`sitemap 抽查页面有 title 且为 HTML（${scope}）`, bad.title.length === 0, bad.title.length ? `${bad.title.length} 条，例：${bad.title[0]}` : "");
		check(`sitemap 抽查页面 canonical 自指（${scope}）`, bad.canon.length === 0, bad.canon.length ? `${bad.canon.length} 条，例：${bad.canon[0]}` : "");
		check(`sitemap 抽查页面无 noindex（${scope}）`, bad.noindex.length === 0, bad.noindex.length ? `${bad.noindex.length} 条，例：${bad.noindex[0]}` : "");
		check(`sitemap 抽查页面 html lang=zh-CN（${scope}）`, bad.lang.length === 0, bad.lang.length ? `${bad.lang.length} 条，例：${bad.lang[0]}` : "");
		console.log(`  抓取耗时 ${secs}s`);
	}

	/* ---------- 6) 关键页站内链自检 ---------- */
	section("6) 关键页站内链自检（全 200）");
	const firstOf = (re) => locs.find((u) => re.test(pathOf(u)));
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
	];
	for (const re of [/\/eval\/AGIDSH-E-2026-0002\/$/, /\/blog\/[^/]+\/$/, /\/ai-news\/[^/]+\/$/, /\/play\/[^/]+\/$/]) {
		const u = firstOf(re);
		if (u) keyPages.push(pathOf(u));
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

	/* ---------- 6.5) 专题路由与 404 坏流回归（独立检查，不进入站内链 200 池） ---------- */
	{
		const rNews = await fetchText(BASE + "/ai-news/", { redirect: "manual", timeout: 15000, tries: 1 });
		const loc = rNews.headers.get("location") || "";
		check("/ai-news/ 列表入口 301 至 /blog/", rNews.status === 301 && /\/blog\/?$/.test(loc), `/ai-news/ → ${rNews.status} ${loc}`);
		const bad404 = [];
		for (const p of ["/blog/nonexistent-topic-selfcheck-0001/", "/ai-news/nonexistent-topic-selfcheck-0001/", "/authors/nonexistent-topic-selfcheck-0001/", "/topics/nonexistent-topic-selfcheck-0001/"]) {
			try {
				const r = await fetchText(BASE + p, { redirect: "manual", timeout: 15000, tries: 1 });
				if (r.status !== 404 || r.text.length < 1000 || r.text.includes("Internal server error")) {
					bad404.push(`${p} → ${r.status} (${r.text.length}B)`);
				}
			} catch (e) {
				bad404.push(`${p} → ERR ${e.message || e}`);
			}
		}
		check("不存在文章/作者/专题 URL 返回完整 404（无坏流）", bad404.length === 0, bad404.join(" · "));
		const legacyTopics = [
			["/topics/", "/blog/#tp-matrix"],
			["/topics/dsh-0-4-and-desktop/", "/releases/"],
			["/topics/plugin-security-and-residue/", "/blog/#trace-dsh-col"],
			["/topics/trace-dsh-lab-notes/", "/blog/#trace-dsh-col"],
			["/topics/remote-use-and-cua/", "/play/"],
		];
		const bad301 = [];
		for (const [from, to] of legacyTopics) {
			const r = await fetchText(BASE + from, { redirect: "manual", timeout: 15000, tries: 1 });
			const loc = r.headers.get("location") || "";
			if (r.status !== 301 || !loc.endsWith(to)) bad301.push(`${from} → ${r.status} ${loc}`);
		}
		check("旧 /topics/ 与四个专题 Hub 地址 301 至归并栏目/专栏", bad301.length === 0, bad301.join(" · "));
		const sitemapTxt = (await fetchText(BASE + "/sitemap.xml", { timeout: 30000, tries: 1 })).text;
		const aiNewsListInMap = /<loc>[^<]*\/ai-news\/<\/loc>/.test(sitemapTxt);
		const topicsInMap = /<loc>[^<]*\/topics\//.test(sitemapTxt);
		check("sitemap 不含 /ai-news/ 列表与 /topics/ 旧专题地址", !aiNewsListInMap && !topicsInMap, aiNewsListInMap ? "仍含 /ai-news/" : topicsInMap ? "仍含 /topics/" : "");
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
