#!/usr/bin/env node
/**
 * R-09 · 评测复评与漂移提醒（eval-drift）。
 *
 * 数据源（只用现成字段，不等 ec_plugins 版本字段）：
 *   - seed/eval/AGIDSH-E-*.json（跳过 isDemo / DEMO）
 *   - versionEvaluated vs 上游 latest：优先 npm 包名（seed 的 npm 字段，可解析 @scope/name@x.y.z 前缀），
 *     否则 GitHub 仓库（seed 的 repo 字段）releases/latest，再退 tags 第一项
 *   - recheckDue：seed 现成字段，缺失时按 evaluatedAt + 90 天补
 *
 * 输出：
 *   - SQLite 表 eval_drift（当前状态，一行一条；upsert + 清掉已不在 seed 的行）
 *   - 兜底快照 JSON（--out，默认 src/data/eval-drift-fallback.json）
 *   - 待复评队列小节（--queue <md>，替换 <!-- eval-drift:start --> … <!-- eval-drift:end --> 之间）
 *
 * 用法：
 *   node scripts/eval-drift.mjs [--db data.db] [--out src/data/eval-drift-fallback.json]
 *                               [--queue eval-queue.md] [--token-file /opt/emdash/.secrets/github_token]
 *                               [--seed seed/eval] [--dry-run] [--json]
 * 退出码：0 正常（单条查询失败只标 unknown，不中断）；1 致命（seed 目录缺失等）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f, d = null) => {
	const i = args.indexOf(f);
	return i >= 0 && i + 1 < args.length ? args[i + 1] : d;
};

const DB_PATH = opt("--db") || process.env.EMDASH_DB_PATH || path.join(ROOT, "data.db");
const OUT_PATH = opt("--out", path.join(ROOT, "src", "data", "eval-drift-fallback.json"));
const QUEUE_PATH = opt("--queue");
const TOKEN_FILE = opt("--token-file", "/opt/emdash/.secrets/github_token");
const SEED_DIR = opt("--seed", path.join(ROOT, "seed", "eval"));
const DRY = has("--dry-run");
const AS_JSON = has("--json");

const TZ_MS = 8 * 3600 * 1000;
const todayCst = () => new Date(Date.now() + TZ_MS).toISOString().slice(0, 10);
const nowCst = () => new Date(Date.now() + TZ_MS).toISOString().replace("T", " ").slice(0, 16);
const checkedAt = new Date().toISOString();

// ---------- 版本比较 ----------
function normVer(s) {
	return String(s || "")
		.trim()
		.replace(/^[a-zA-Z-]*v(?=\d)/i, "")
		.trim();
}
function parseSemver(s) {
	const m = normVer(s).match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/);
	if (!m) return null;
	return { nums: [Number(m[1]), Number(m[2]), Number(m[3])], pre: m[4] ? m[4].split(".") : [] };
}
/** 返回 1(a>b) / -1(a<b) / 0(相等) / null(不可比较) */
function cmpSemver(a, b) {
	const A = parseSemver(a);
	const B = parseSemver(b);
	if (!A || !B) return null;
	for (let i = 0; i < 3; i++) if (A.nums[i] !== B.nums[i]) return A.nums[i] > B.nums[i] ? 1 : -1;
	if (!A.pre.length && !B.pre.length) return 0;
	if (!A.pre.length) return 1;
	if (!B.pre.length) return -1;
	const n = Math.max(A.pre.length, B.pre.length);
	for (let i = 0; i < n; i++) {
		const x = A.pre[i];
		const y = B.pre[i];
		if (x === undefined) return -1;
		if (y === undefined) return 1;
		const xn = /^\d+$/.test(x);
		const yn = /^\d+$/.test(y);
		if (xn && yn) {
			if (Number(x) !== Number(y)) return Number(x) > Number(y) ? 1 : -1;
		} else if (xn !== yn) {
			return xn ? -1 : 1;
		} else if (x !== y) {
			return x > y ? 1 : -1;
		}
	}
	return 0;
}

/** 从 seed 的 npm 字段解析包名：允许 "@scope/name@1.2.3（说明…）" 这类前缀写法；解析不了返回 null */
function npmPackageOf(raw) {
	const s = String(raw || "").trim();
	if (!s) return null;
	const m = s.match(/^(@?[a-z0-9][a-z0-9._-]*(?:\/[a-z0-9][a-z0-9._-]*)?)(?:@[0-9A-Za-z.+-]+)?(?=[\s（(]|$)/);
	if (!m) return null;
	const name = m[1];
	if (!/^(@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*$/.test(name)) return null;
	return name;
}
function githubRepoOf(raw) {
	const m = String(raw || "")
		.trim()
		.match(/^https?:\/\/(?:www\.)?github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
	if (!m) return null;
	return `${m[1]}/${m[2].replace(/\.git$/i, "")}`;
}

// ---------- 网络 ----------
async function fetchJson(url, { headers = {}, timeoutMs = 10000 } = {}) {
	const res = await fetch(url, {
		signal: AbortSignal.timeout(timeoutMs),
		headers: { "User-Agent": "agidsh-eval-drift", Accept: "application/json", ...headers },
	});
	const text = await res.text();
	let json = null;
	try {
		json = JSON.parse(text);
	} catch {}
	return { status: res.status, json, text };
}

async function npmLatest(pkg) {
	const enc = pkg.startsWith("@") ? pkg.replace("/", "%2F") : encodeURIComponent(pkg);
	const tries = [
		["npmmirror", `https://registry.npmmirror.com/${enc}/latest`],
		["npm", `https://registry.npmjs.org/-/package/${enc}/dist-tags`],
	];
	let lastErr = "";
	for (const [name, url] of tries) {
		try {
			const r = await fetchJson(url, { timeoutMs: 10000 });
			if (r.status === 200 && r.json) {
				const v = name === "npm" ? r.json.latest : r.json.version;
				if (v) return { version: normVer(v), registry: name };
			}
			lastErr = `${name} HTTP ${r.status}`;
		} catch (e) {
			lastErr = `${name} ${e.name || e.message}`;
		}
	}
	throw new Error(lastErr || "npm lookup failed");
}

async function githubLatest(repo, token) {
	const headers = { Accept: "application/vnd.github+json" };
	if (token) headers.Authorization = `Bearer ${token}`;
	let lastErr = "";
	try {
		const r = await fetchJson(`https://api.github.com/repos/${repo}/releases/latest`, { headers });
		if (r.status === 200 && r.json?.tag_name) return { version: normVer(r.json.tag_name), tag: r.json.tag_name, kind: "release" };
		lastErr = `release HTTP ${r.status}`;
	} catch (e) {
		lastErr = `release ${e.name || e.message}`;
	}
	try {
		const r = await fetchJson(`https://api.github.com/repos/${repo}/tags?per_page=1`, { headers });
		if (r.status === 200 && Array.isArray(r.json) && r.json.length) return { version: normVer(r.json[0].name), tag: r.json[0].name, kind: "tag" };
		lastErr += ` / tag HTTP ${r.status}`;
	} catch (e) {
		lastErr += ` / tag ${e.name || e.message}`;
	}
	throw new Error(lastErr);
}

// ---------- 数据 ----------
function loadReports() {
	if (!fs.existsSync(SEED_DIR)) throw new Error(`seed dir not found: ${SEED_DIR}`);
	const out = [];
	for (const fn of fs
		.readdirSync(SEED_DIR)
		.filter((f) => /^AGIDSH-.*\.json$/.test(f))
		.sort()) {
		try {
			const d = JSON.parse(fs.readFileSync(path.join(SEED_DIR, fn), "utf8"));
			if (d.isDemo || /DEMO/i.test(String(d.evalCode || ""))) continue;
			if (!d.evalCode) continue;
			out.push(d);
		} catch (e) {
			console.warn(`skip ${fn}: ${e.message}`);
		}
	}
	return out;
}
function recheckDueOf(d) {
	if (d.recheckDue) return String(d.recheckDue);
	if (!d.evaluatedAt) return "";
	const t = Date.parse(`${d.evaluatedAt}T00:00:00Z`);
	if (!Number.isFinite(t)) return "";
	return new Date(t + 90 * 86400000).toISOString().slice(0, 10);
}

async function checkReport(d, ctx) {
	const evaluated = normVer(d.versionEvaluated);
	const pkg = npmPackageOf(d.npm);
	const repo = githubRepoOf(d.repo);
	const item = {
		evalCode: d.evalCode,
		pluginRef: d.pluginRef || "",
		pluginName: d.pluginName || d.evalCode,
		versionEvaluated: evaluated,
		latestVersion: "",
		source: "none",
		sourceRef: "",
		status: "unknown",
		evaluatedAt: d.evaluatedAt || "",
		recheckDue: recheckDueOf(d),
		checkedAt,
		detail: "",
	};
	if (pkg) {
		item.source = "npm";
		item.sourceRef = pkg;
		try {
			const r = await npmLatest(pkg);
			item.latestVersion = r.version;
			item.detail = `npm ${pkg} latest=${r.version}（${r.registry}）`;
		} catch (e) {
			item.detail = `npm ${pkg} 查询失败：${e.message}`;
			return item;
		}
	} else if (repo) {
		item.source = "github";
		item.sourceRef = repo;
		try {
			const r = await githubLatest(repo, ctx.token);
			item.latestVersion = r.version;
			item.detail = `github ${repo} ${r.kind}=${r.tag}`;
		} catch (e) {
			item.detail = `github ${repo} 查询失败：${e.message}`;
			return item;
		}
	} else {
		item.detail = "无可用 npm 包名，也无 GitHub 仓库地址";
		return item;
	}
	if (!item.latestVersion) {
		item.detail += "；上游未返回版本号";
		return item;
	}
	if (item.latestVersion.toLowerCase() === evaluated.toLowerCase()) {
		item.status = "current";
		return item;
	}
	const c = cmpSemver(item.latestVersion, evaluated);
	if (c == null) {
		item.status = "diff";
		item.detail += `；无法比较 ${evaluated} 与 ${item.latestVersion}`;
		return item;
	}
	if (c > 0) {
		item.status = "behind";
		return item;
	}
	item.status = "ahead";
	item.detail += `；上游最新 ${item.latestVersion} 低于评测版本 ${evaluated}`;
	return item;
}

// ---------- 输出 ----------
function writeDb(items, dbPath) {
	if (!fs.existsSync(dbPath)) throw new Error(`db not found: ${dbPath}`);
	const db = new DatabaseSync(dbPath);
	try {
		db.exec(`CREATE TABLE IF NOT EXISTS eval_drift (
			eval_code TEXT PRIMARY KEY,
			plugin_ref TEXT,
			plugin_name TEXT,
			version_evaluated TEXT,
			latest_version TEXT,
			source TEXT,
			source_ref TEXT,
			status TEXT,
			evaluated_at TEXT,
			recheck_due TEXT,
			checked_at TEXT,
			detail TEXT
		)`);
		const up = db.prepare(`INSERT INTO eval_drift
			(eval_code, plugin_ref, plugin_name, version_evaluated, latest_version, source, source_ref, status, evaluated_at, recheck_due, checked_at, detail)
			VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
			ON CONFLICT(eval_code) DO UPDATE SET
				plugin_ref=excluded.plugin_ref, plugin_name=excluded.plugin_name, version_evaluated=excluded.version_evaluated,
				latest_version=excluded.latest_version, source=excluded.source, source_ref=excluded.source_ref, status=excluded.status,
				evaluated_at=excluded.evaluated_at, recheck_due=excluded.recheck_due, checked_at=excluded.checked_at, detail=excluded.detail`);
		db.exec("BEGIN");
		for (const it of items) {
			up.run(it.evalCode, it.pluginRef, it.pluginName, it.versionEvaluated, it.latestVersion, it.source, it.sourceRef, it.status, it.evaluatedAt, it.recheckDue, it.checkedAt, it.detail);
		}
		const keep = new Set(items.map((x) => x.evalCode));
		const del = db.prepare("DELETE FROM eval_drift WHERE eval_code = ?");
		for (const r of db.prepare("SELECT eval_code FROM eval_drift").all()) {
			if (!keep.has(r.eval_code)) del.run(r.eval_code);
		}
		db.exec("COMMIT");
	} finally {
		db.close();
	}
}

function buildQueueSection(items, generatedAt, today) {
	const behind = items.filter((x) => x.status === "behind");
	const due = items.filter((x) => x.recheckDue && x.recheckDue <= today);
	const unknown = items.filter((x) => x.status === "unknown");
	const other = items.filter((x) => x.status === "ahead" || x.status === "diff");
	const lines = [];
	lines.push("<!-- eval-drift:start -->");
	lines.push(`## 复评与漂移（自动生成 · ${generatedAt}）`);
	lines.push("");
	lines.push(`- 评测总数 ${items.length} ｜ 上游已发新版 ${behind.length} ｜ 待复评 ${due.length} ｜ 未知 ${unknown.length}${other.length ? ` ｜ 其他 ${other.length}` : ""}`);
	lines.push("- 上游已发新版（版本落后，不自动降分）：");
	if (behind.length) for (const x of behind) lines.push(`  - ${x.evalCode} · ${x.pluginName} · 验证 ${x.versionEvaluated} → 上游 ${x.latestVersion}（${x.source}: ${x.sourceRef}）`);
	else lines.push("  - （无）");
	lines.push("- 待复评（已到 90 天期限）：");
	if (due.length) for (const x of due) lines.push(`  - ${x.evalCode} · ${x.pluginName} · 复评截止 ${x.recheckDue}（验证 ${x.versionEvaluated}）`);
	else lines.push("  - （无）");
	if (unknown.length) {
		lines.push("- 未知（无来源 / 查询失败）：");
		for (const x of unknown) lines.push(`  - ${x.evalCode} · ${x.pluginName} · ${x.detail}`);
	}
	if (other.length) {
		lines.push("- 其他（需人工确认）：");
		for (const x of other) lines.push(`  - ${x.evalCode} · ${x.pluginName} · ${x.status} · 验证 ${x.versionEvaluated} / 上游 ${x.latestVersion}（${x.detail}）`);
	}
	lines.push("- 说明：由 `scripts/eval-drift.mjs` 自动生成，请勿手改本段。");
	lines.push("<!-- eval-drift:end -->");
	return lines.join("\n");
}

function writeQueue(file, section) {
	let s = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
	const START = "<!-- eval-drift:start -->";
	const END = "<!-- eval-drift:end -->";
	const a = s.indexOf(START);
	const b = s.indexOf(END);
	if (a >= 0 && b > a) {
		s = s.slice(0, a) + section + s.slice(b + END.length);
	} else {
		s = (s.trimEnd() ? `${s.trimEnd()}\n\n` : "") + section + "\n";
	}
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, s, "utf8");
}

function readToken() {
	const cands = [process.env.GITHUB_TOKEN, TOKEN_FILE].filter(Boolean);
	for (const f of cands) {
		try {
			if (fs.existsSync(f)) {
				const t = fs.readFileSync(f, "utf8").trim();
				if (t) return t;
			} else if (process.env.GITHUB_TOKEN === f) {
				return f.trim();
			}
		} catch {}
	}
	return "";
}

// ---------- main ----------
const reports = loadReports();
if (!reports.length) {
	console.log("[eval-drift] no reports in seed/eval — nothing to do");
	process.exit(0);
}
const ctx = { token: readToken(), checkedAt };
const items = [];
for (const d of reports) {
	const it = await checkReport(d, ctx);
	items.push(it);
}
const today = todayCst();
const summary = {
	total: items.length,
	current: items.filter((x) => x.status === "current").length,
	behind: items.filter((x) => x.status === "behind").length,
	ahead: items.filter((x) => x.status === "ahead").length,
	diff: items.filter((x) => x.status === "diff").length,
	unknown: items.filter((x) => x.status === "unknown").length,
	due: items.filter((x) => x.recheckDue && x.recheckDue <= today).length,
	checkedAt,
};

const payload = { generatedAt: checkedAt, today, summary, items };
if (AS_JSON) {
	console.log(JSON.stringify(payload, null, 1));
} else {
	console.log(`=== eval-drift · ${nowCst()} CST ===`);
	for (const it of items) {
		const arrow = it.status === "current" ? "==" : "->";
		console.log(`${it.evalCode.slice(-4)} ${String(it.pluginName).padEnd(18).slice(0, 18)} ${String(it.versionEvaluated).padEnd(14)} ${arrow} ${String(it.latestVersion || "?").padEnd(14)} ${it.status.padEnd(7)} ${it.source}:${it.sourceRef || "-"}`);
	}
	console.log(`summary: total=${summary.total} current=${summary.current} behind=${summary.behind} ahead=${summary.ahead} diff=${summary.diff} unknown=${summary.unknown} due=${summary.due}`);
}

if (!DRY) {
	if (OUT_PATH) {
		fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
		fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 1) + "\n", "utf8");
		console.log(`[eval-drift] fallback snapshot -> ${OUT_PATH}`);
	}
	try {
		writeDb(items, DB_PATH);
		console.log(`[eval-drift] db eval_drift upserted (${items.length}) -> ${DB_PATH}`);
	} catch (e) {
		console.error(`[eval-drift] db write skipped: ${e.message}`);
	}
	if (QUEUE_PATH) {
		writeQueue(QUEUE_PATH, buildQueueSection(items, nowCst(), today));
		console.log(`[eval-drift] queue section -> ${QUEUE_PATH}`);
	}
}
process.exit(0);
