#!/usr/bin/env node
/**
 * 百度站长平台「普通收录 · 主动推送」：把 sitemap 的 URL 推给百度。
 * 注意（2026-12-24 实测）：
 *   1) 接口参数 site 必须是不带协议的域名（如 www.agidsh.com），带 https:// 会返回 400 site init fail；
 *   2) 接口只走 http://data.zz.baidu.com（https 连接失败）；
 *   3) 单次批量超过当日剩余配额时，脚本会自动折半重试（按 remain 自适应）。
 * 用法：
 *   node scripts/push-baidu.mjs --all            # 推全部（按 priority 从高到低）
 *   node scripts/push-baidu.mjs                   # 增量：只推从未成功推过的 URL（sitemap lastmod 是构建日，不用于判变）
 * 参数：--site（站点源，默认 https://www.agidsh.com 或 env BAIDU_PUSH_SITE）/ --push-site（推送参数域名，默认从 site 去协议）
 *       --token（或 env BAIDU_PUSH_TOKEN）/ --sitemap / --state（默认 data/baidu-push-state.json）/ --limit（默认 50）/ --dry-run
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const has = (f) => args.includes(f) || args.includes("--" + f);
const val = (k, def = "") => {
	const hit = args.find((a) => a.startsWith(`--${k}=`));
	if (hit) return hit.slice(k.length + 3);
	const i = args.indexOf(`--${k}`);
	return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : def;
};

const SITE = val("site", process.env.BAIDU_PUSH_SITE || "https://www.agidsh.com").replace(/\/+$/, "");
const PUSH_SITE = val("push-site", process.env.BAIDU_PUSH_SITE_PARAM || SITE.replace(/^https?:\/\//, "")).replace(/\/+$/, "");
const TOKEN = val("token", process.env.BAIDU_PUSH_TOKEN || "");
const SITEMAP = val("sitemap", `${SITE}/sitemap.xml`);
const STATE = val("state", path.join(process.cwd(), "data", "baidu-push-state.json"));
const LIMIT = Math.max(1, Number(val("limit", "50")) || 50);
const ALL = has("all");
const DRY = has("dry-run");

if (!TOKEN) {
	console.error("ERROR: 缺少 token（--token=... 或 BAIDU_PUSH_TOKEN）");
	process.exit(2);
}

async function fetchText(url, opts = {}, timeoutMs = 60000) {
	const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(timeoutMs) });
	return { status: r.status, text: await r.text() };
}

const sm = await fetchText(SITEMAP);
if (sm.status !== 200) {
	console.error(`ERROR: sitemap 拉取失败 status=${sm.status}`);
	process.exit(1);
}
const entries = [];
const re = /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?(?:\s*<priority>([^<]+)<\/priority>)?/g;
let m;
while ((m = re.exec(sm.text))) {
	entries.push({ loc: m[1].trim(), priority: Number(m[3] || "0.5") || 0 });
}
// 高优先级优先；同级保持 sitemap 原顺序（稳定排序）
const ordered = entries
	.map((e, i) => ({ ...e, i }))
	.sort((a, b) => (b.priority - a.priority) || (a.i - b.i))
	.map(({ loc }) => loc);

let state = {};
try {
	state = JSON.parse(fs.readFileSync(STATE, "utf8"));
} catch {}
const todo = ALL ? ordered : ordered.filter((u) => !state[u]);
const batch0 = todo.slice(0, LIMIT);
console.log(`sitemap=${entries.length} 待推=${todo.length} 本批=${batch0.length} mode=${ALL ? "all" : "incremental"} push-site=${PUSH_SITE}${DRY ? " (dry-run)" : ""}`);

if (!batch0.length) {
	console.log("nothing to push");
	process.exit(0);
}
if (DRY) {
	console.log("sample:", batch0.slice(0, 3).join(" , "));
	process.exit(0);
}

const endpoint = `http://data.zz.baidu.com/urls?site=${encodeURIComponent(PUSH_SITE)}&token=${encodeURIComponent(TOKEN)}`;
// 候选批量：先尽量用大配额（若站点配额上调会自动多吃），再按常见小配额梯度下探
const candidates = [...new Set([LIMIT, 50, 30, 20, 15, 10, 8, 6, 4, 3, 2, 1].filter((n) => n <= LIMIT && n >= 1))].sort((a, b) => b - a);
let accepted = [];
let lastErr = "";
for (let attempt = 0; attempt < candidates.length; attempt++) {
	const size = candidates[attempt];
	const slice = batch0.slice(0, size);
	const res = await fetchText(endpoint, { method: "POST", headers: { "Content-Type": "text/plain" }, body: slice.join("\n") });
	let json = null;
	try {
		json = JSON.parse(res.text);
	} catch {}
	console.log(`try#${attempt + 1} size=${size} http=${res.status} resp=${res.text.trim()}`);
	if (json && typeof json.success === "number" && json.success > 0) {
		accepted = slice.slice(0, json.success);
		break;
	}
	lastErr = (json && json.message) || `http ${res.status}`;
	// 只有配额/批量大小类拒绝才继续换更小批量；站点初始化失败等非批量问题直接退出
	if (!/quota|配额|上限|超出|over|exceed|too many|size/i.test(lastErr)) break;
}

if (!accepted.length) {
	console.error(`ERROR: 未推送成功（${lastErr}），状态未更新`);
	process.exit(1);
}

const now = new Date().toISOString();
for (const u of accepted) state[u] = now;
fs.mkdirSync(path.dirname(STATE), { recursive: true });
fs.writeFileSync(STATE, JSON.stringify(state, null, 2), "utf8");
console.log(`state saved: pushedNow=${accepted.length} totalTracked=${Object.keys(state).length} -> ${STATE}`);
if (todo.length > accepted.length) {
	console.log(`note: 仍有 ${todo.length - accepted.length} 条未推（配额或 limit 限制），下次增量继续`);
}
