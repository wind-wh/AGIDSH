/**
 * R-09 复评与漂移读路径（唯一入口，只读）：
 *   eval_drift 表（scripts/eval-drift.mjs 日更）→ 进程内 60 秒缓存 → 仓库内快照 src/data/eval-drift-fallback.json。
 * 缺表 / 空表 / DB 异常 / 快照损坏一律降级为 null，绝不让评测页或评测报告 500。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import fallback from "../../data/eval-drift-fallback.json";

const TTL_MS = 60_000;
let memo = null;

function dbPath() {
	const cands = [process.env.EMDASH_DB_PATH, path.join(process.cwd(), "data.db")].filter(Boolean);
	for (const c of cands) {
		try {
			if (fs.existsSync(c)) return c;
		} catch {}
	}
	return path.join(process.cwd(), "data.db");
}

function rowToItem(r) {
	return {
		evalCode: r.eval_code,
		pluginRef: r.plugin_ref || "",
		pluginName: r.plugin_name || r.eval_code,
		versionEvaluated: r.version_evaluated || "",
		latestVersion: r.latest_version || "",
		source: r.source || "none",
		sourceRef: r.source_ref || "",
		status: r.status || "unknown",
		evaluatedAt: r.evaluated_at || "",
		recheckDue: r.recheck_due || "",
		checkedAt: r.checked_at || "",
		detail: r.detail || "",
	};
}

function readDb() {
	try {
		if (!fs.existsSync(dbPath())) return null;
		const db = new DatabaseSync(dbPath(), { readOnly: true });
		try {
			const rows = db.prepare("SELECT * FROM eval_drift ORDER BY eval_code").all();
			if (!rows || !rows.length) return null;
			return rows.map(rowToItem);
		} finally {
			try {
				db.close();
			} catch {}
		}
	} catch {
		return null;
	}
}

function readFallback() {
	try {
		const items = Array.isArray(fallback?.items) ? fallback.items : Array.isArray(fallback) ? fallback : [];
		if (!items.length) return null;
		return items.map((x) => ({
			evalCode: String(x.evalCode || ""),
			pluginRef: String(x.pluginRef || ""),
			pluginName: String(x.pluginName || x.evalCode || ""),
			versionEvaluated: String(x.versionEvaluated || ""),
			latestVersion: String(x.latestVersion || ""),
			source: String(x.source || "none"),
			sourceRef: String(x.sourceRef || ""),
			status: String(x.status || "unknown"),
			evaluatedAt: String(x.evaluatedAt || ""),
			recheckDue: String(x.recheckDue || ""),
			checkedAt: String(x.checkedAt || ""),
			detail: String(x.detail || ""),
		}));
	} catch {
		return null;
	}
}

/** 全部漂移记录；无数据时返回 null。 */
export function getEvalDrift() {
	const now = Date.now();
	if (memo && now - memo.at < TTL_MS) return memo.val;
	const items = readDb() || readFallback();
	let val = null;
	if (items && items.length) {
		const checkedAt = items
			.map((x) => x.checkedAt || "")
			.sort()
			.pop() || "";
		val = { items, checkedAt };
	}
	memo = { at: now, val };
	return val;
}

/** 单条评测的漂移记录；无数据返回 null。 */
export function getDriftFor(evalCode) {
	if (!evalCode) return null;
	const d = getEvalDrift();
	return d ? d.items.find((x) => x.evalCode === evalCode) || null : null;
}

/** 中国时区（UTC+8）的今天，YYYY-MM-DD。 */
export function todayCst() {
	return new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

/** 汇总：总数、上游已发新版（behind）、待复评（recheckDue ≤ 今天）、未知、其他（ahead/diff）。 */
export function getEvalDriftSummary() {
	const d = getEvalDrift();
	if (!d) return null;
	const today = todayCst();
	const items = d.items;
	return {
		total: items.length,
		behind: items.filter((x) => x.status === "behind"),
		due: items.filter((x) => x.recheckDue && x.recheckDue <= today),
		unknown: items.filter((x) => x.status === "unknown"),
		other: items.filter((x) => x.status === "ahead" || x.status === "diff"),
		checkedAt: d.checkedAt,
		today,
	};
}
