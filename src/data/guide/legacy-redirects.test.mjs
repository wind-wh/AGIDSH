import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
	LEGACY_GUIDE_REDIRECTS,
	LEGACY_GUIDE_KEEP_200_ROOTS,
	LEGACY_GUIDE_ALL_PATHS,
	LEGACY_GUIDE_OFFLINE,
	resolveLegacyGuide,
} from "./legacy-redirects.ts";
import { ALL_PLANNED_GUIDE_URLS, GUIDE_SECTIONS, GUIDE_ROOT } from "./guide-ia.ts";

const unitDir = path.join(process.cwd(), "src/data/guide/units");
const ONLINE_NEW_URLS = [
	GUIDE_ROOT.href,
	...GUIDE_SECTIONS.filter((s) => s.hubStatus === "online").map((s) => s.hubHref),
	...fs.readdirSync(unitDir).filter((f) => f.endsWith(".ts")).sort().map((f) => {
		const txt = fs.readFileSync(path.join(unitDir, f), "utf8");
		return (txt.match(/"canonical":\s*"([^"]+)"/) || [])[1];
	}).filter(Boolean),
];

const OLD_VOLS = ["impression", "quickstart", "development", "reference", "glossary", "cases", "ecosystem", "resources"];

function listActualLegacyChildKeys() {
	const keys = [];
	for (const v of OLD_VOLS) {
		const dir = path.join(process.cwd(), "src/data", v);
		if (!fs.existsSync(dir)) continue;
		for (const f of fs.readdirSync(dir)) {
			if (/^[0-9].*\.md$/.test(f)) keys.push(`${v}/${f.slice(0, -3)}`);
		}
	}
	return keys.sort();
}

test("56 个旧子页 key 每个有且仅有一条记录（离线映射审计完整）", () => {
	const actual = listActualLegacyChildKeys();
	assert.equal(actual.length, 56);
	const childRules = LEGACY_GUIDE_REDIRECTS.filter((r) => r.kind === "child");
	assert.equal(childRules.length, 56);
	const keys = childRules.map((r) => r.key).sort();
	assert.deepEqual(keys, actual);
	for (const r of childRules) assert.ok(r.status === 301 || r.status === 410, r.key);
});

test("8 个旧卷根：7 条下线映射 + 1 个原地新版速查 hub，无 200 过渡目录", () => {
	const rootRules = LEGACY_GUIDE_REDIRECTS.filter((r) => r.kind === "volume-root");
	assert.equal(rootRules.length, 7);
	assert.deepEqual(LEGACY_GUIDE_KEEP_200_ROOTS, []);
	assert.equal(LEGACY_GUIDE_ALL_PATHS.length, 63);
	assert.ok(ONLINE_NEW_URLS.includes("/dsharness-guide/reference/"));
});

test("全部 301 已撤销：active 规则 0 条，63 个旧地址默认统一 410 下线", () => {
	assert.equal(LEGACY_GUIDE_OFFLINE, true);
	assert.equal(LEGACY_GUIDE_REDIRECTS.filter((r) => r.active).length, 0);
	for (const p of LEGACY_GUIDE_ALL_PATHS) {
		assert.deepEqual(resolveLegacyGuide(p), { status: 410, location: null }, p);
		assert.deepEqual(resolveLegacyGuide("/zh-CN" + p), { status: 410, location: null }, "/zh-CN" + p);
		assert.deepEqual(resolveLegacyGuide(p.replace(/\/$/, "")), { status: 410, location: null }, p + " no trailing slash");
		assert.deepEqual(resolveLegacyGuide(p + "?utm_source=old&foo=bar"), { status: 410, location: null }, p + " query");
	}
});

test("29 个新指南 URL 均不被误判下线，/zh-CN 新总览仍走通用前缀 301", () => {
	assert.equal(ONLINE_NEW_URLS.length, 29);
	for (const u of ONLINE_NEW_URLS) {
		assert.equal(resolveLegacyGuide(u), null, "新 URL 不应命中旧地址下线: " + u);
		assert.equal(resolveLegacyGuide("/zh-CN" + u), null, "新 URL 加前缀不应命中旧地址下线: " + u);
	}
	assert.equal(resolveLegacyGuide("/dsharness-guide/not-a-real-legacy-page/"), null);
	assert.equal(resolveLegacyGuide("/dsharness-guide/"), null);
});

test("离线审计映射（all=true）：所有 301 目标在规划新 URL 内，无环无链无 hash", () => {
	const sources301 = new Set(LEGACY_GUIDE_REDIRECTS.filter((r) => r.status === 301).map((r) => r.path));
	const sources410 = new Set(LEGACY_GUIDE_REDIRECTS.filter((r) => r.status === 410).map((r) => r.path));
	const valid200 = new Set([...ALL_PLANNED_GUIDE_URLS, "/plugins/"]);
	for (const r of LEGACY_GUIDE_REDIRECTS) {
		if (r.status !== 301) {
			assert.equal(r.target, null, r.path);
			assert.deepEqual(resolveLegacyGuide(r.path, { all: true }), { status: 410, location: null });
			continue;
		}
		const t = r.target;
		assert.ok(t && t.startsWith("/"), r.path);
		assert.ok(!t.includes("#"), "301 Location 不带 hash: " + t);
		assert.ok(!sources301.has(t), "链式跳转目标落在 301 源上: " + t);
		assert.ok(!sources410.has(t), "301 目标落在 410 源上: " + t);
		assert.ok(valid200.has(t), "301 目标不在规划新 URL 集合: " + t);
		const a = resolveLegacyGuide(r.path, { all: true });
		const b = resolveLegacyGuide("/zh-CN" + r.path, { all: true });
		const c = resolveLegacyGuide("/zh-CN" + r.path.replace(/\/$/, ""), { all: true });
		assert.deepEqual(b, a, r.path);
		assert.deepEqual(c, a, "无尾斜杠同样一跳: " + r.path);
	}
});

test("离线审计映射（all=true）：utm 透传与 /zh-CN 一跳规则仍可复核", () => {
	assert.deepEqual(resolveLegacyGuide("/dsharness-guide/cases/04-audit/", { all: true }), { status: 410, location: null });
	assert.deepEqual(resolveLegacyGuide("/zh-CN/dsharness-guide/resources/02-learn", { all: true }), { status: 410, location: null });
	const utm = resolveLegacyGuide("/zh-CN/dsharness-guide/quickstart/11-desktop-app/?utm_source=zhihu&foo=bar", { all: true });
	assert.deepEqual(utm, { status: 301, location: "/dsharness-guide/install/desktop-app/?utm_source=zhihu" });
	assert.equal(resolveLegacyGuide("/dsharness-guide/not-a-real-legacy-page/", { all: true }), null);
});
