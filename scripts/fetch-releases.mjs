#!/usr/bin/env node
/**
 * DSH Release Radar 数据同步（V1.21.0）：
 *   拉取 GitHub Releases（deepseek-ai/deepseek-harness）→ 拆分中英文正文与分组成员 → upsert 到 SQLite `dsh_releases`
 *   同时可写出快照 JSON（--out）供离线回退；--import 可从快照离线灌库（不联网）。
 *
 * 用法：
 *   node scripts/fetch-releases.mjs --db /opt/emdash/data.db --token-file /opt/emdash/.secrets/github_token --out /opt/emdash/state/releases-snapshot.json
 *   node scripts/fetch-releases.mjs --import src/data/releases-fallback.json --db data.db
 *   node scripts/fetch-releases.mjs --dry-run
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const REPO = "deepseek-ai/deepseek-harness";
const arg = (name, def = "") => {
	const i = process.argv.indexOf(`--${name}`);
	return i >= 0 ? process.argv[i + 1] ?? "" : def;
};
const flag = (name) => process.argv.includes(`--${name}`);

const DB_PATH = arg("db", path.join(process.cwd(), "data.db"));
const TOKEN_FILE = arg("token-file", path.join(process.cwd(), ".secrets", "github_token"));
const OUT = arg("out");
const IMPORT = arg("import");
const LIMIT = Math.max(1, Math.min(100, Number(arg("limit", "60")) || 60));
const DRY = flag("dry-run");

const decodeEntities = (s) =>
	String(s)
		.replace(/&nbsp;/g, " ")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&amp;/g, "&");

const KEY_ALIASES = [
	[/新增功能|new features?/i, "features"],
	[/体验优化|improvements?/i, "improvements"],
	[/问题修复|bug fixes?|fixes/i, "fixes"],
	[/破坏性变更|breaking/i, "breaking"],
	[/其他变更|chores?/i, "chores"],
];

function sectionKey(title) {
	for (const [re, key] of KEY_ALIASES) if (re.test(title)) return key;
	return "other";
}

/** 把结尾的 “@a, @b” / “by @a” 署名拆出来，正文保留原文（含 Markdown 链接/行内代码）。 */
function splitCredits(raw) {
	let text = String(raw || "").trim();
	const credits = [];
	const re = /(?:,?\s*by)?\s*,?\s*@([A-Za-z0-9](?:[A-Za-z0-9_.-]*[A-Za-z0-9])?)\s*$/i;
	for (let i = 0; i < 20; i++) {
		const m = text.match(re);
		if (!m) break;
		credits.unshift(m[1]);
		text = text.slice(0, m.index).replace(/[,，\s]+$/, "");
	}
	return { text: text.trim(), credits };
}

function splitZhEn(body) {
	const enStart = body.search(/<h3[^>]*id="en-[^"]*"[^>]*>/i);
	const full = body.search(/^Full Changelog:/m);
	const zhEnd = enStart >= 0 ? enStart : full >= 0 ? full : body.length;
	return {
		zhRaw: body.slice(0, zhEnd),
		enRaw: enStart >= 0 ? body.slice(enStart, full > enStart ? full : body.length) : "",
	};
}

function parsePart(raw) {
	const intro = [];
	const sections = [];
	let cur = null;
	for (const line of String(raw || "").split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed) continue;
		if (/^\[中文\]/.test(trimmed) || /^\[English\]/.test(trimmed) || /^<!--/.test(trimmed)) continue;
		const hm = trimmed.match(/^<h3[^>]*>(.*?)<\/h3>\s*$/i) || trimmed.match(/^#{2,6}\s+(.+?)\s*$/);
		if (hm) {
			const title = decodeEntities(hm[1].replace(/<[^>]+>/g, "").trim());
			cur = { key: sectionKey(title), title, items: [] };
			sections.push(cur);
			continue;
		}
		const bm = line.match(/^\s*[-*+]\s+(.*)$/);
		if (bm) {
			if (!cur) {
				cur = { key: "other", title: "", items: [] };
				sections.push(cur);
			}
			const { text, credits } = splitCredits(bm[1]);
			if (text) cur.items.push({ text, credits });
			continue;
		}
		// 非条目文字：首段前归入 intro；条目后的续行并到上一条
		if (!sections.length) intro.push(trimmed);
		else if (cur && cur.items.length) cur.items[cur.items.length - 1].text += " " + trimmed;
		else intro.push(trimmed);
	}
	return { intro: intro.join(" ").trim(), sections: sections.filter((s) => s.items.length > 0) };
}

function parseRelease(r) {
	const body = String(r.body || "");
	const { zhRaw, enRaw } = splitZhEn(body);
	const zh = parsePart(zhRaw);
	const en = parsePart(enRaw);
	const cmp = body.match(/Full Changelog:\s*(\S+)/);
	return {
		tag: String(r.tag_name || r.name || "").trim(),
		version: String(r.tag_name || r.name || "").replace(/^dsh-v?/i, "").trim(),
		name: String(r.name || r.tag_name || "").trim(),
		htmlUrl: String(r.html_url || ""),
		publishedAt: String(r.published_at || r.created_at || ""),
		prerelease: r.prerelease ? 1 : 0,
		introZh: zh.intro,
		introEn: en.intro,
		sectionsZh: zh.sections,
		sectionsEn: en.sections,
		compareUrl: cmp ? cmp[1] : "",
	};
}

function openDb() {
	const db = new DatabaseSync(DB_PATH);
	db.exec(`
		CREATE TABLE IF NOT EXISTS dsh_releases (
			tag TEXT PRIMARY KEY,
			version TEXT NOT NULL,
			name TEXT,
			html_url TEXT,
			published_at TEXT,
			prerelease INTEGER NOT NULL DEFAULT 0,
			intro_zh TEXT,
			intro_en TEXT,
			sections_zh_json TEXT NOT NULL DEFAULT '[]',
			sections_en_json TEXT NOT NULL DEFAULT '[]',
			compare_url TEXT,
			fetched_at TEXT NOT NULL
		);
		CREATE INDEX IF NOT EXISTS idx_dsh_releases_published ON dsh_releases(published_at DESC);
	`);
	return db;
}

function upsert(db, releases, fetchedAt) {
	const stmt = db.prepare(`
		INSERT INTO dsh_releases
			(tag, version, name, html_url, published_at, prerelease, intro_zh, intro_en, sections_zh_json, sections_en_json, compare_url, fetched_at)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
		ON CONFLICT(tag) DO UPDATE SET
			version = excluded.version,
			name = excluded.name,
			html_url = excluded.html_url,
			published_at = excluded.published_at,
			prerelease = excluded.prerelease,
			intro_zh = excluded.intro_zh,
			intro_en = excluded.intro_en,
			sections_zh_json = excluded.sections_zh_json,
			sections_en_json = excluded.sections_en_json,
			compare_url = excluded.compare_url,
			fetched_at = excluded.fetched_at
	`);
	db.exec("BEGIN");
	try {
		for (const r of releases) {
			if (!r.tag || !r.version) continue;
			stmt.run(
				r.tag,
				r.version,
				r.name || "",
				r.htmlUrl || "",
				r.publishedAt || "",
				Number(r.prerelease) ? 1 : 0,
				r.introZh || "",
				r.introEn || "",
				JSON.stringify(r.sectionsZh || []),
				JSON.stringify(r.sectionsEn || []),
				r.compareUrl || "",
				fetchedAt,
			);
		}
		db.exec("COMMIT");
	} catch (e) {
		try {
			db.exec("ROLLBACK");
		} catch {}
		throw e;
	}
}

async function fetchReleases() {
	const token = fs.existsSync(TOKEN_FILE) ? fs.readFileSync(TOKEN_FILE, "utf8").trim() : "";
	const headers = {
		Accept: "application/vnd.github+json",
		"User-Agent": "agidsh-release-radar",
		"X-GitHub-Api-Version": "2022-11-28",
	};
	if (token) headers.Authorization = `Bearer ${token}`;
	let lastErr = null;
	for (let attempt = 1; attempt <= 3; attempt++) {
		try {
			const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=${LIMIT}`, {
				headers,
				signal: AbortSignal.timeout(30_000),
			});
			if (!res.ok) {
				const detail = (await res.text()).slice(0, 180).replace(/\s+/g, " ");
				throw new Error(`GitHub API ${res.status}: ${detail}`);
			}
			const data = await res.json();
			if (!Array.isArray(data)) throw new Error("unexpected GitHub payload (not an array)");
			return data;
		} catch (e) {
			lastErr = e;
			if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 1500));
		}
	}
	throw lastErr;
}

async function main() {
	const fetchedAt = new Date().toISOString();
	let releases;
	if (IMPORT) {
		const snap = JSON.parse(fs.readFileSync(IMPORT, "utf8"));
		releases = Array.isArray(snap) ? snap : snap.releases || [];
	} else {
		const raw = await fetchReleases();
		releases = raw.filter((r) => !r.draft).map(parseRelease);
	}
	releases.sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));
	for (const r of releases) r.fetchedAt = fetchedAt;

	const latest = releases[0];
	const totalItems = releases.reduce((n, r) => {
		const secs = r.sectionsZh?.length ? r.sectionsZh : r.sectionsEn || [];
		return n + secs.reduce((m, s) => m + (s.items?.length || 0), 0);
	}, 0);
	const summary = {
		ok: true,
		fetchedAt,
		repo: REPO,
		releases: releases.length,
		items: totalItems,
		latest: latest ? `${latest.version} (${latest.publishedAt})` : "none",
	};

	if (OUT) {
		fs.mkdirSync(path.dirname(OUT), { recursive: true });
		fs.writeFileSync(OUT, JSON.stringify({ fetchedAt, repo: REPO, releases }, null, "\t") + "\n");
		summary.out = OUT;
	}
	if (!DRY) {
		const db = openDb();
		try {
			upsert(db, releases, fetchedAt);
		} finally {
			try {
				db.close();
			} catch {}
		}
		summary.db = DB_PATH;
	} else {
		summary.dryRun = true;
	}
	console.log(JSON.stringify(summary));
}

main().catch((e) => {
	console.error(JSON.stringify({ ok: false, error: String(e?.message || e), repo: REPO }));
	process.exit(1);
});
