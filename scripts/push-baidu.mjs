#!/usr/bin/env node
/**
 * 百度站长平台「普通收录 · 主动推送」：把 sitemap 的 URL 推给百度。
 * 注意（2026-12-24 实测）：
 *   1) 接口参数 site 必须是不带协议的域名（如 www.agidsh.com），带 https:// 会返回 400 site init fail；
 *   2) 接口只走 http://data.zz.baidu.com（https 连接失败）；
 *   3) 单次批量超过当日剩余配额时，脚本会自动折半重试（按 remain 自适应）。
 * 用法：
 *   node scripts/push-baidu.mjs --all            # 推全部（按 priority 从高到低）
 *   node scripts/push-baidu.mjs                   # 增量：未推过的 URL + lastmod 晚于上次推送时间的 URL
 *   node scripts/push-baidu.mjs --dynamic         # V1.60.0 动态优先级队列：核心页 1.0 / 22 类目页 0.95 / 评测报告 0.9，7 天冷却
 * 参数：--site（站点源，默认 https://www.agidsh.com 或 env BAIDU_PUSH_SITE）/ --push-site（推送参数域名，默认从 site 去协议）
 *       --token（或 env BAIDU_PUSH_TOKEN）/ --sitemap（URL 或本地文件路径，默认 `${SITE}/sitemap.xml`）/ --state（默认 data/baidu-push-state.json）/ --limit（默认 2000）
 *       --max-batches（默认 5：一次运行最多连推几批，遇配额耗尽自动停，下轮增量继续）/ --dynamic / --cooldown-days（默认 7）/ --dry-run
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
// V1.44.0：sitemap 扩到 1.1 万条，默认 50 条/次要推 230 次 → 默认放大到 2000 条/批，并支持连续多批。
const LIMIT = Math.max(1, Number(val("limit", "2000")) || 2000);
const MAX_BATCHES = Math.max(1, Number(val("max-batches", "5")) || 5);
const DYNAMIC = has("dynamic");
const COOLDOWN_DAYS = Math.max(0, Number(val("cooldown-days", "7")) || 0);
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

const sm = /^https?:\/\//i.test(SITEMAP)
	? await fetchText(SITEMAP)
	: (() => {
			// 本地文件路径（如 --sitemap=/opt/emdash/data/baidu-priority-sitemap.xml）：直接读盘，不走网络
			try {
				return { status: 200, text: fs.readFileSync(SITEMAP, "utf8") };
			} catch (e) {
				return { status: 0, text: "", err: e };
			}
		})();
if (sm.status !== 200) {
	console.error(`ERROR: sitemap 拉取失败 status=${sm.status}${sm.err ? " " + sm.err.message : ""}`);
	process.exit(1);
}
const entries = [];
const re = /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?(?:\s*<priority>([^<]+)<\/priority>)?/g;
let m;
while ((m = re.exec(sm.text))) {
	entries.push({ loc: m[1].trim(), lastmod: (m[2] || "").trim(), priority: Number(m[3] || "0.5") || 0 });
}
// V1.60.0 动态优先级：核心页 1.0 / 22 个可索引类目落地页 0.95 / L1 评测报告 0.9，其余沿用 sitemap priority。
// 同级保持 sitemap 原顺序（稳定排序），保证新增 23 条 URL 在 10 条/天配额下优先进入队列。
const CORE_PATHS = new Set([
	"/", "/plugins/", "/plugins/all/", "/blog/", "/trace/", "/dsharness-guide/", "/evaluation/", "/l0/", "/start/",
]);
const effectivePriority = (e) => {
	if (!DYNAMIC) return e.priority;
	let path = "";
	try { path = new URL(e.loc).pathname; } catch { return e.priority; }
	if (CORE_PATHS.has(path)) return 1.0;
	if (/^\/plugins\/category\/[^/]+\/$/.test(path)) return 0.95;
	if (/^\/eval\/[^/]+\/$/.test(path)) return 0.9;
	return e.priority;
};
const ordered = entries
	.map((e, i) => ({ ...e, i, p: effectivePriority(e) }))
	.sort((a, b) => (b.p - a.p) || (a.i - b.i))
	.map(({ loc }) => loc);
const lastmodByUrl = new Map(entries.filter((e) => e.lastmod).map((e) => [e.loc, e.lastmod]));

let state = {};
try {
	state = JSON.parse(fs.readFileSync(STATE, "utf8"));
} catch {}
const pushedAtOf = (v) => {
	const raw = typeof v === "object" && v !== null ? v.pushedAt : v;
	const t = Date.parse(raw || "");
	return Number.isFinite(t) ? t : 0;
};
const isUpdated = (u) => {
	const lt = Date.parse(lastmodByUrl.get(u) || "");
	return Number.isFinite(lt) && lt > pushedAtOf(state[u]);
};
const cooldownMs = COOLDOWN_DAYS * 86400e3;
const todo = ALL ? ordered : ordered.filter((u) => {
	const prev = state[u];
	if (!prev) return true;
	if (isUpdated(u)) return true;
	return !(DYNAMIC && cooldownMs > 0 && Date.now() - pushedAtOf(prev) < cooldownMs);
});
console.log(`sitemap=${entries.length} 待推=${todo.length} mode=${ALL ? "all" : DYNAMIC ? "dynamic" : "incremental"} cooldownDays=${DYNAMIC ? COOLDOWN_DAYS : 0} push-site=${PUSH_SITE} limit=${LIMIT} max-batches=${MAX_BATCHES}${DRY ? " (dry-run)" : ""}`);

if (!todo.length) {
	console.log("nothing to push");
	process.exit(0);
}
if (DRY) {
	console.log("sample:", todo.slice(0, 3).join(" , "));
	const batches = [];
	for (let i = 0; i < todo.length && batches.length < MAX_BATCHES; i += LIMIT) batches.push(todo.slice(i, i + LIMIT));
	console.log(`  计划 ${batches.length} 批：${batches.map((b) => b.length).join(" + ")}`);
	process.exit(0);
}

const endpoint = `http://data.zz.baidu.com/urls?site=${encodeURIComponent(PUSH_SITE)}&token=${encodeURIComponent(TOKEN)}`;
// 候选批量：先尽量用大配额（若站点配额上调会自动多吃），再按常见小配额梯度下探
const candidates = [...new Set([LIMIT, 50, 30, 20, 15, 10, 8, 6, 4, 3, 2, 1].filter((n) => n <= LIMIT && n >= 1))].sort((a, b) => b - a);

/** 推一批，返回真正被接受的 URL 数组；一条都没接受时返回 null（配额耗尽/参数问题） */
async function pushBatch(batch) {
	for (let attempt = 0; attempt < candidates.length; attempt++) {
		const size = candidates[attempt];
		const slice = batch.slice(0, size);
		const res = await fetchText(endpoint, { method: "POST", headers: { "Content-Type": "text/plain" }, body: slice.join("\n") });
		let json = null;
		try {
			json = JSON.parse(res.text);
		} catch {}
		console.log(`  try#${attempt + 1} size=${size} http=${res.status} resp=${res.text.trim()}`);
		if (json && typeof json.success === "number" && json.success > 0) {
			return slice.slice(0, json.success);
		}
		const msg = (json && json.message) || `http ${res.status}`;
		// 只有配额/批量大小类拒绝才继续换更小批量；站点初始化失败等非批量问题直接退出
		if (!/quota|配额|上限|超出|over|exceed|too many|size/i.test(msg)) return null;
	}
	return null;
}

// V1.44.0：连续多批推送（配额允许时一次跑完 1.1 万条），配额耗尽即停并保留状态，下轮增量续推。
let totalAccepted = 0;
let stopped = false;
for (let bi = 0; bi < MAX_BATCHES && !stopped; bi++) {
	const offset = totalAccepted;
	const batch = todo.slice(offset, offset + LIMIT);
	if (!batch.length) break;
	console.log(`batch ${bi + 1}/${MAX_BATCHES}：${batch.length} 条`);
	const accepted = await pushBatch(batch);
	if (!accepted || !accepted.length) {
		console.log(`  本批未接受（配额耗尽或参数问题），停止后续批次`);
		stopped = true;
		break;
	}
	const now = new Date().toISOString();
	for (const u of accepted) state[u] = now;
	fs.mkdirSync(path.dirname(STATE), { recursive: true });
	fs.writeFileSync(STATE, JSON.stringify(state, null, 2), "utf8");
	totalAccepted += accepted.length;
	console.log(`  已接受 ${accepted.length} 条（累计 ${totalAccepted}），已记账`);
}

if (!totalAccepted) {
	console.error("ERROR: 未推送成功，状态未更新");
	process.exit(1);
}
console.log(`state saved: pushedNow=${totalAccepted} totalTracked=${Object.keys(state).length} -> ${STATE}`);
if (todo.length > totalAccepted) {
	console.log(`note: 仍有 ${todo.length - totalAccepted} 条未推（配额或 max-batches 限制），下次增量继续`);
}
