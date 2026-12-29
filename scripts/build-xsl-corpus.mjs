#!/usr/bin/env node
/**
 * 小深蓝 · 全站多源语料抽取（全能助手 P0）
 *
 * 源（全部以「有效行」为准，必须 deleted_at IS NULL）：
 *   plugin   ec_plugins        zh-CN published
 *   article  ec_blog_posts     全部有效行（中/英）
 *   report   ec_eval_reports   published 且 is_demo=0
 *   trouble  src/data/troubleshooting.ts   TROUBLES
 *   release  dsh_releases（或 releases-fallback.json）前 15 条 + RELEASE_NOTES
 *   category src/data/taxonomy.ts          TAXONOMY_L2 + other
 *   guide    src/data/guide/registry.ts      ONLINE_UNITS（36 个互动主题课：每单元 1 篇概览 + 每条 fact 1 篇）
 *
 * 用法：
 *   node scripts/build-xsl-corpus.mjs [--db data.db] [--plugins-json file] [--out data/xsl-corpus.json]
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import zlib from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const arg = (name, def) => {
	const i = argv.indexOf(name);
	return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};
const DB = arg("--db", process.env.EMDASH_DB_PATH || path.join(ROOT, "data.db"));
const PLUGINS_JSON = arg("--plugins-json", "");
const RELEASES_JSON = arg("--releases-json", "");
const OUT = arg("--out", path.join(ROOT, "data", "xsl-corpus.json.gz"));

function contentToPlain(raw) {
	if (!raw) return "";
	try {
		const blocks = typeof raw === "string" ? JSON.parse(raw) : raw;
		if (!Array.isArray(blocks)) return "";
		const parts = [];
		for (const b of blocks) {
			if (!b || !Array.isArray(b.children)) continue;
			const t = b.children.map((c) => (c && typeof c.text === "string" ? c.text : "")).join("");
			if (t.trim()) parts.push(t.trim());
		}
		return parts.join(" ").replace(/\s+/g, " ").trim();
	} catch {
		return "";
	}
}

const clip = (s, n) => {
	const t = String(s || "").replace(/\s+/g, " ").trim();
	return t.length > n ? t.slice(0, n) : t;
};

const docs = [];
const stats = {};

/* ---------------- plugin ---------------- */
const catZh = new Map();
{
	const tx = await import(pathToFileURL(path.join(ROOT, "src/data/taxonomy.ts")).href);
	for (const l of tx.TAXONOMY_L2) catZh.set(l.slug, l.zh);
	catZh.set(tx.TAXONOMY_FALLBACK.slug, tx.TAXONOMY_FALLBACK.zh);
}

let pluginRows = [];
if (PLUGINS_JSON) {
	pluginRows = JSON.parse(fs.readFileSync(PLUGINS_JSON, "utf8"));
} else {
	const db = new DatabaseSync(DB, { readOnly: true });
	try {
		pluginRows = db
			.prepare(
				"SELECT slug, repo, title, description, content, stars, categories, plugin_kind FROM ec_plugins WHERE locale = 'zh-CN' AND status = 'published' AND deleted_at IS NULL",
			)
			.all()
			.map((r) => ({
				slug: String(r.slug || ""),
				repo: String(r.repo || ""),
				title: String(r.title || ""),
				description: String(r.description || ""),
				intro: clip(contentToPlain(r.content), 400),
				stars: Number(r.stars) || 0,
				categories: (() => {
					try {
						const p = JSON.parse(r.categories || "[]");
						return Array.isArray(p) ? p.map(String) : [];
					} catch {
						return [];
					}
				})(),
				plugin_kind: String(r.plugin_kind || "plugin"),
			}));
	} finally {
		try {
			db.close();
		} catch {}
	}
}

const catCount = new Map();
for (const p of pluginRows) {
	const cats = p.categories || [];
	const catsZh = cats.map((c) => catZh.get(c) || c).join(" ");
	const intro = clip(p.intro, 400);
	const text = [p.title, p.description, intro, catsZh, p.repo, `星标${p.stars}`].filter(Boolean).join(" · ");
	const pluginClass = p.plugin_kind === "plugin" || p.plugin_kind === "skin" ? "native" : "other";
	docs.push({
		id: "plugin:" + p.slug,
		source: "plugin",
		slug: p.slug,
		title: p.title,
		text,
		url: `/plugins/${encodeURIComponent(p.slug)}/`,
		meta: {
			repo: p.repo,
			stars: p.stars || 0,
			description: clip(p.description, 160),
			categories: cats,
			catText: cats.map((c) => `${c} ${catZh.get(c) || ""}`).join(" ").toLowerCase(),
			kind: p.plugin_kind,
			pluginClass,
			intro,
		},
	});
	for (const c of cats) catCount.set(c, (catCount.get(c) || 0) + 1);
}
stats.plugin = pluginRows.length;

/* ---------------- article ---------------- */
{
	const db = new DatabaseSync(DB, { readOnly: true });
	try {
		const rows = db
			.prepare("SELECT slug, title, excerpt, content, locale FROM ec_blog_posts WHERE deleted_at IS NULL")
			.all();
		const seen = new Set();
		for (const r of rows) {
			const slug = String(r.slug || "");
			if (!slug) continue;
			const body = clip(contentToPlain(r.content), 2000);
			const text = [r.title, r.excerpt, body, slug].filter(Boolean).join(" · ");
			// 同一 slug 可能中英各一行：只保留一行，合并标题
			const id = "article:" + slug;
			if (seen.has(id)) continue;
			seen.add(id);
			docs.push({
				id,
				source: "article",
				slug,
				title: String(r.title || slug),
				text,
				url: `/blog/${encodeURIComponent(slug)}/`,
				meta: {
					excerpt: clip(r.excerpt, 240),
					locale: String(r.locale || "zh-CN"),
					title: String(r.title || slug),
				},
			});
		}
		stats.article = docs.filter((d) => d.source === "article").length;
	} finally {
		try {
			db.close();
		} catch {}
	}
}

/* ---------------- report ---------------- */
{
	const db = new DatabaseSync(DB, { readOnly: true });
	try {
		const rows = db
			.prepare(
				"SELECT eval_code, plugin_name, repo, version_evaluated, total, grade, summary, dimensions_json, evaluated_at, gate_result FROM ec_eval_reports WHERE deleted_at IS NULL AND status = 'published' AND is_demo = 0",
			)
			.all();
		for (const r of rows) {
			let dims = "";
			try {
				const dj = JSON.parse(r.dimensions_json || "{}");
				const DIM_ZH = { trust: "可信任度 T", reliability: "可靠性 R", adaptability: "适用性 A", convention: "规范性 C", effectiveness: "有效性 E" };
				const entries = dj && typeof dj === "object" ? Object.entries(dj) : [];
				dims = entries
					.slice(0, 8)
					.map(([k, v]) => {
						const name = DIM_ZH[k] || k;
						const sc = v && typeof v === "object" ? (v.score ?? v.total ?? "") : (v ?? "");
						return `${name}${sc === "" ? "" : " " + sc}`;
					})
					.join(" ");
			} catch {}
			const code = String(r.eval_code || "");
			const text = [
				`评测报告 ${r.plugin_name}`,
				r.repo,
				r.version_evaluated ? `版本 ${r.version_evaluated}` : "",
				`综合 ${r.total} 分 ${r.grade || ""}`,
				dims,
				clip(r.summary, 520),
				r.evaluated_at ? `评测日期 ${String(r.evaluated_at).slice(0, 10)}` : "",
			]
				.filter(Boolean)
				.join(" · ");
			docs.push({
				id: "report:" + code,
				source: "report",
				slug: code,
				title: `评测报告：${r.plugin_name}`,
				text,
				url: `/eval/${encodeURIComponent(code)}/`,
				meta: {
					code,
					plugin: String(r.plugin_name || ""),
					repo: String(r.repo || ""),
					version: String(r.version_evaluated || ""),
					total: r.total == null ? null : Number(r.total),
					grade: String(r.grade || ""),
					date: String(r.evaluated_at || "").slice(0, 10),
					summary: clip(r.summary, 220),
				},
			});
		}
		stats.report = rows.length;
	} finally {
		try {
			db.close();
		} catch {}
	}
}

/* ---------------- trouble ---------------- */
{
	const { TROUBLES } = await import(pathToFileURL(path.join(ROOT, "src/data/troubleshooting.ts")).href);
	for (const e of TROUBLES) {
		const anchor = `tr-${String(e.id || "").toLowerCase()}`;
		const stepsZh = (e.steps || []).map((s) => s.zh).filter(Boolean).join(" ");
		const text = [
			e.titleZh,
			e.titleEn,
			(e.fingerprints || []).join(" "),
			e.symptomZh,
			e.causeZh,
			e.fixedZh,
			stepsZh,
			e.rollbackZh,
			e.err || "",
		]
			.filter(Boolean)
			.join(" · ");
		docs.push({
			id: "trouble:" + e.id,
			source: "trouble",
			slug: e.id,
			title: e.titleZh,
			text,
			url: `/troubleshooting/#${anchor}`,
			meta: {
				id: e.id,
				anchor,
				cat: e.cat || "",
				level: e.level || "",
				titleZh: e.titleZh,
				titleEn: e.titleEn,
				fingerprints: e.fingerprints || [],
				symptomZh: e.symptomZh,
				causeZh: e.causeZh,
				fixedZh: e.fixedZh,
				stepsZh: e.steps || [],
				verifiedAt: e.verifiedAt || "",
			},
		});
	}
	stats.trouble = TROUBLES.length;
}

/* ---------------- release ---------------- */
{
	let list = [];
	if (RELEASES_JSON) {
		try {
			const j = JSON.parse(fs.readFileSync(RELEASES_JSON, "utf8"));
			list = Array.isArray(j) ? j : Array.isArray(j.rows) ? j.rows : [];
		} catch {
			list = [];
		}
	}
	if (!list.length) {
		const db = new DatabaseSync(DB, { readOnly: true });
		try {
			list = db
				.prepare(
					"SELECT tag, version, name, intro_zh, sections_zh_json, published_at, prerelease FROM dsh_releases ORDER BY published_at DESC, tag DESC LIMIT 50",
				)
				.all();
		} catch {
			list = [];
		} finally {
			try {
				db.close();
			} catch {}
		}
	}
	if (!list.length) {
		const fb = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/releases-fallback.json"), "utf8"));
		list = (fb.releases || []).slice(0, 50);
	}
	list.sort((a, b) => String(b.published_at || b.publishedAt || "").localeCompare(String(a.published_at || a.publishedAt || "")));
	const shDate = (iso) => {
		try {
			return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(String(iso || "")));
		} catch {
			return String(iso || "").slice(0, 10);
		}
	};
	const { RELEASE_NOTES } = await import(pathToFileURL(path.join(ROOT, "src/data/release-notes.ts")).href);
	for (const r of list) {
		const version = String(r.version || String(r.tag || "").replace(/^dsh-v?/i, ""));
		const rawPublished = String(r.published_at || r.publishedAt || "");
		const date = shDate(rawPublished);
		const pre = r.prerelease === true || Number(r.prerelease) === 1;
		const note = RELEASE_NOTES[version] || null;
		let sectionsText = "";
		try {
			const secs = typeof r.sections_zh_json === "string" ? JSON.parse(r.sections_zh_json || "[]") : r.sections_zh_json;
			if (Array.isArray(secs)) {
				sectionsText = secs
					.map((s) => {
						const items = Array.isArray(s.items) ? s.items.map((it) => (typeof it.text === "string" ? it.text : "")).filter(Boolean).join("；") : "";
						return `${s.title || s.key || ""}：${items}`;
					})
					.join(" ");
			}
		} catch {}
		const text = [
			`版本 ${version}`,
			`发布日期 ${date}`,
			pre ? "预发布（prerelease）" : "正式版",
			r.name || "",
			note ? note.headlineZh : "",
			note && Array.isArray(note.factsZh) ? note.factsZh.join("；") : "",
			r.intro_zh || r.introZh || "",
			sectionsText,
		]
			.filter(Boolean)
			.join(" · ");
		docs.push({
			id: "release:" + version,
			source: "release",
			slug: version,
			title: `DSH ${version} 版本动态`,
			text: clip(text, 1600),
			url: `/releases/#rel-${version.replace(/[^a-z0-9.-]/gi, "-")}`,
			meta: {
				version,
				tag: r.tag || "",
				date,
				publishedAt: rawPublished,
				prerelease: pre ? 1 : 0,
				headlineZh: note ? note.headlineZh : "",
				factsZh: note && Array.isArray(note.factsZh) ? note.factsZh.slice(0, 6) : [],
			},
		});
	}
	stats.release = list.length;
}

/* ---------------- category ---------------- */
{
	const tx = await import(pathToFileURL(path.join(ROOT, "src/data/taxonomy.ts")).href);
	const cats = [...tx.TAXONOMY_L2.map((l) => ({ slug: l.slug, zh: l.zh, en: l.en, legacyZh: l.legacyZh || [], l1: l.l1, inNav: true }))];
	cats.push({
		slug: tx.TAXONOMY_FALLBACK.slug,
		zh: tx.TAXONOMY_FALLBACK.zh,
		en: tx.TAXONOMY_FALLBACK.en,
		legacyZh: [],
		l1: "",
		inNav: false,
	});
	for (const c of cats) {
		const count = catCount.get(c.slug) || 0;
		const text = [
			`插件类目 ${c.zh}`,
			c.en,
			(c.legacyZh || []).join(" "),
			`slug ${c.slug}`,
			`共 ${count} 个插件`,
			`类目落地页 /plugins/category/${c.slug}/`,
		]
			.filter(Boolean)
			.join(" · ");
		docs.push({
			id: "category:" + c.slug,
			source: "category",
			slug: c.slug,
			title: `${c.zh}（${c.en}）`,
			text,
			url: `/plugins/category/${encodeURIComponent(c.slug)}/`,
			meta: { slug: c.slug, zh: c.zh, en: c.en, count },
		});
	}
	stats.category = cats.length;
}

/* ---------------- guide（指南互动课：每单元 1 篇概览 + 每条 fact 1 篇可引用事实） ---------------- */
{
	// registry.ts 用无扩展名的相对导入（./guide-ia），node 直接加载会 ERR_MODULE_NOT_FOUND；
	// 单元文件本身只含 type-only 导入，可逐个直接加载。units/ 目录里的 36 个文件即全部在线单元。
	const UNITS_DIR = path.join(ROOT, "src/data/guide/units");
	const unitFiles = fs.readdirSync(UNITS_DIR).filter((f) => f.endsWith(".ts")).sort();
	for (const f of unitFiles) {
		const mod = await import(pathToFileURL(path.join(UNITS_DIR, f)).href);
		const u = mod.UNIT;
		if (!u || !u.meta) continue;
		const m = u.meta || {};
		const unitId = String(m.unitId || "");
		if (!unitId) continue;
		const canonical = String(m.canonical || "/dsharness-guide/");
		const secTitle = String(m.sectionTitleZh || "");
		const facts = Array.isArray(u.facts) ? u.facts : [];
		const secText = (Array.isArray(u.doc) ? u.doc : [])
			.map((d) =>
				[d.heading, d.conclusionZh, d.appliesLine, (d.steps || []).join(" "), (d.commands || []).join(" "), (d.boundaries || []).join(" ")].filter(Boolean).join(" ")
			)
			.join(" · ");
		const qaText = (Array.isArray(u.faq) ? u.faq : []).concat(Array.isArray(u.quiz) ? u.quiz : [])
			.map((f) => [f.question, f.answer].filter(Boolean).join(" "))
			.join(" · ");
		const overview = [
			m.title,
			m.titleTag,
			m.description,
			secTitle,
			(Array.isArray(u.quickFacts) ? u.quickFacts : []).map((q) => String(q.label || "") + " " + String(q.value || "")).join(" "),
			secText,
			qaText,
		]
			.filter(Boolean)
			.join(" · ");
		docs.push({
			id: "guide:" + unitId,
			source: "guide",
			slug: unitId,
			title: String(m.title || unitId),
			text: overview,
			url: canonical,
			meta: {
				description: String(m.description || "").slice(0, 160),
				unitId,
				section: m.section || "",
				level: m.level || "",
				canonical,
				sectionTitleZh: secTitle,
				factCount: facts.length,
				baselineKeys: m.baselineKeys || [],
			},
		});
		for (const f of facts) {
			const fid = String(f.id || "");
			if (!fid) continue;
			docs.push({
				id: "guide:" + unitId + "#" + fid,
				source: "guide",
				slug: unitId,
				title: String(m.title || unitId) + " · " + fid,
				text: [
					m.title,
					secTitle,
					f.text,
					"适用 " + (f.surface || "cross"),
					"版本 " + (f.version || ""),
					"核对日期 " + (f.verifiedAt || ""),
					"证据类型 " + (f.evidenceType || ""),
					"系统 " + (f.os || []).join("/"),
				]
					.filter(Boolean)
					.join(" · "),
				url: canonical + "#fact-" + fid,
				meta: {
					description: String(f.text || "").slice(0, 160),
					unitId,
					factId: fid,
					section: m.section || "",
					level: m.level || "",
					canonical,
					sourceUrl: f.sourceUrl || "",
					sourcePath: f.sourcePath || "",
					version: f.version || "",
					verifiedAt: f.verifiedAt || "",
					evidenceType: f.evidenceType || "",
					surface: f.surface || "",
					os: f.os || [],
				},
			});
		}
	}
	stats.guide = docs.filter((d) => d.source === "guide").length;
}

/* ---------------- 写出 ---------------- */
const out = {
	version: 1,
	built_at: new Date().toISOString(),
	sources: stats,
	count: docs.length,
	docs,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const json = JSON.stringify(out);
const buf = OUT.endsWith(".gz") ? zlib.gzipSync(Buffer.from(json), { level: 9 }) : Buffer.from(json);
fs.writeFileSync(OUT, buf);
const size = buf.length;
console.log(`[xsl-corpus] docs=${docs.length}`, JSON.stringify(stats), `bytes=${size} (${(size / 1048576).toFixed(1)} MB)`);