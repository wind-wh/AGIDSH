#!/usr/bin/env node
/**
 * IndexNow 批量 URL 提交（Bing / Yandex / Naver / Seznam / 360 等共享抓取通知）。
 * 前提：站点根目录已托管 key 文件（`<key>.txt`，内容就是 key），脚本提交前会先自检该 URL 返回的 key 一致。
 * 用法：
 *   node scripts/indexnow-push.mjs --all          # 提交 sitemap 全部 URL（按 priority 排序，分批 ≤10000）
 *   node scripts/indexnow-push.mjs                 # 增量：只提交从未成功提交过的 URL（state 记录）
 * 参数：--site（默认 https://www.agidsh.com 或 env INDEXNOW_SITE）/ --key（或 env INDEXNOW_KEY）
 *       --host（默认取 --site 的域名部分）/ --key-location / --sitemap / --state / --limit（默认 10000，单次提交条数）/ --endpoint / --dry-run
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

const SITE = val("site", process.env.INDEXNOW_SITE || "https://www.agidsh.com").replace(/\/+$/, "");
const HOST = val("host", SITE.replace(/^https?:\/\//, "").split("/")[0]);
const KEY = val("key", process.env.INDEXNOW_KEY || "");
const KEY_LOC = val("key-location", KEY ? `${SITE}/${KEY}.txt` : "");
const SITEMAP = val("sitemap", `${SITE}/sitemap.xml`);
const STATE = val("state", path.join(process.cwd(), "data", "indexnow-push-state.json"));
const LIMIT = Math.max(1, Math.min(10000, Number(val("limit", "10000")) || 10000));
const ENDPOINT = val("endpoint", process.env.INDEXNOW_ENDPOINT || "https://api.indexnow.org/indexnow");
const ALL = has("all");
const DRY = has("dry-run");

if (!KEY || !/^[A-Za-z0-9-]{8,128}$/.test(KEY)) {
	console.error("ERROR: 缺少或非法的 IndexNow key（8–128 位字母/数字/连字符；--key 或 INDEXNOW_KEY）");
	process.exit(2);
}

async function fetchText(url, opts = {}, timeoutMs = 90000) {
	const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(timeoutMs) });
	return { status: r.status, text: await r.text() };
}

// 1) key 文件自检
try {
	const kr = await fetchText(KEY_LOC, {}, 30000);
	const ok = kr.status === 200 && kr.text.trim() === KEY;
	console.log(`key check ${KEY_LOC} -> http=${kr.status} match=${ok}`);
	if (!ok) {
		console.error("ERROR: key 文件内容与 key 不一致，中止提交（先确认 key 文件已在站点根目录可访问）");
		process.exit(1);
	}
} catch (e) {
	console.error("ERROR: key 文件拉取失败：", e.message);
	process.exit(1);
}

// 2) 解析 sitemap（priority 从高到低，稳定排序）
const sm = await fetchText(SITEMAP);
if (sm.status !== 200) {
	console.error(`ERROR: sitemap 拉取失败 status=${sm.status}`);
	process.exit(1);
}
const entries = [];
const re = /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?(?:\s*<priority>([^<]+)<\/priority>)?/g;
let m;
while ((m = re.exec(sm.text))) entries.push({ loc: m[1].trim(), priority: Number(m[3] || "0.5") || 0 });
const ordered = entries
	.map((e, i) => ({ ...e, i }))
	.sort((a, b) => (b.priority - a.priority) || (a.i - b.i))
	.map(({ loc }) => loc);

let state = {};
try {
	state = JSON.parse(fs.readFileSync(STATE, "utf8"));
} catch {}
const todo = ALL ? ordered : ordered.filter((u) => !state[u]);
const batch = todo.slice(0, LIMIT);
console.log(`sitemap=${entries.length} 待提交=${todo.length} 本批=${batch.length} mode=${ALL ? "all" : "incremental"} endpoint=${ENDPOINT}${DRY ? " (dry-run)" : ""}`);
if (!batch.length) {
	console.log("nothing to submit");
	process.exit(0);
}
if (DRY) {
	console.log("sample:", batch.slice(0, 3).join(" , "));
	process.exit(0);
}

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOC, urlList: batch };
const res = await fetchText(ENDPOINT, {
	method: "POST",
	headers: { "Content-Type": "application/json; charset=utf-8" },
	body: JSON.stringify(payload),
});
console.log(`indexnow http=${res.status} body=${(res.text || "").trim().slice(0, 300) || "(empty)"}`);

// IndexNow 状态码：200 OK（已接收）；202 Accepted（已接收待验证 key）；其它为错误
if (res.status !== 200 && res.status !== 202) {
	console.error(`ERROR: IndexNow 未接受（http=${res.status}），状态未更新`);
	process.exit(1);
}

const now = new Date().toISOString();
for (const u of batch) state[u] = now;
fs.mkdirSync(path.dirname(STATE), { recursive: true });
fs.writeFileSync(STATE, JSON.stringify(state, null, 2), "utf8");
console.log(`state saved: submitted=${batch.length} totalTracked=${Object.keys(state).length} -> ${STATE}`);
