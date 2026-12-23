/**
 * 自动巡检 CI 读路径：dsh_inspect_runs（dsh-inspect.mjs 每 12 小时写入）。
 * 缺表 / 空表 / 脏数据一律降级为空，绝不让页面 500。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const TTL_MS = 30_000;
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

function parseChecks(raw) {
	try {
		const arr = JSON.parse(raw || "[]");
		return Array.isArray(arr) ? arr : [];
	} catch {
		return [];
	}
}

function rowToRun(r) {
	return {
		id: Number(r.id) || 0,
		runAt: String(r.run_at || ""),
		version: String(r.version || ""),
		siteVersion: String(r.site_version || ""),
		status: String(r.status || "fail"),
		checksTotal: Number(r.checks_total) || 0,
		checksPassed: Number(r.checks_passed) || 0,
		durationMs: Number(r.duration_ms) || 0,
		registry: String(r.registry || ""),
		nodeVersion: String(r.node_version || ""),
		checks: parseChecks(r.checks_json),
		issueNumber: r.issue_number == null ? "" : String(r.issue_number),
		issueUrl: String(r.issue_url || ""),
		issueKind: String(r.issue_kind || ""),
		note: String(r.note || ""),
	};
}

export function getInspectRuns(limit = 10) {
	if (memo && Date.now() - memo.at < TTL_MS) return memo.data.slice(0, limit);
	let list = [];
	let db = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const rows = db
			.prepare(
				"SELECT id, run_at, version, site_version, status, checks_total, checks_passed, duration_ms, registry, node_version, checks_json, issue_number, issue_url, issue_kind, note FROM dsh_inspect_runs ORDER BY id DESC LIMIT 60",
			)
			.all();
		list = rows.map(rowToRun);
	} catch {
		list = [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
	memo = { at: Date.now(), data: list };
	return list.slice(0, limit);
}

export function getLatestInspect() {
	return getInspectRuns(1)[0] || null;
}
