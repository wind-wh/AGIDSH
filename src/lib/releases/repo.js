/**
 * DSH Release Radar 读路径：dsh_releases（SQLite，定时任务自动同步）→ 进程内 60 秒缓存 → 仓库内快照兜底。
 * 缺表 / 空表 / DB 异常一律降级到打包快照，绝不让动态页或首页 500。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import fallback from "../../data/releases-fallback.json";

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

const parse = (s) => {
	if (Array.isArray(s)) return s;
	try {
		const v = JSON.parse(s || "[]");
		return Array.isArray(v) ? v : [];
	} catch {
		return [];
	}
};

function normalize(raw, fallbackFetchedAt = "") {
	return {
		tag: String(raw.tag || ""),
		version: String(raw.version || String(raw.tag || "").replace(/^dsh-v?/i, "")),
		name: String(raw.name || raw.version || ""),
		htmlUrl: String(raw.htmlUrl || raw.html_url || ""),
		publishedAt: String(raw.publishedAt || raw.published_at || ""),
		prerelease: !!(raw.prerelease === true || Number(raw.prerelease) === 1),
		introZh: String(raw.introZh ?? raw.intro_zh ?? ""),
		introEn: String(raw.introEn ?? raw.intro_en ?? ""),
		sectionsZh: parse(raw.sectionsZh ?? raw.sections_zh ?? raw.sections_zh_json),
		sectionsEn: parse(raw.sectionsEn ?? raw.sections_en ?? raw.sections_en_json),
		compareUrl: String(raw.compareUrl ?? raw.compare_url ?? ""),
		fetchedAt: String(raw.fetchedAt || raw.fetched_at || fallbackFetchedAt || ""),
	};
}

function fallbackReleases() {
	const list = Array.isArray(fallback?.releases) ? fallback.releases : [];
	return list.map((r) => normalize(r, fallback.fetchedAt || "")).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function fromDb() {
	let db = null;
	try {
		db = new DatabaseSync(dbPath(), { readOnly: true });
		const rows = db
			.prepare(
				"SELECT tag, version, name, html_url, published_at, prerelease, intro_zh, intro_en, sections_zh_json, sections_en_json, compare_url, fetched_at FROM dsh_releases ORDER BY published_at DESC, tag DESC",
			)
			.all();
		return rows.map((r) => normalize(r));
	} catch {
		return [];
	} finally {
		try {
			if (db) db.close();
		} catch {}
	}
}

export function getReleases() {
	if (memo && Date.now() - memo.at < TTL_MS) return memo.data;
	let list = fromDb();
	if (!list.length) list = fallbackReleases();
	memo = { at: Date.now(), data: list };
	return list;
}

export function getLatestRelease() {
	return getReleases()[0] || null;
}
