import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { LEGACY_GUIDE_REDIRECTS, LEGACY_GUIDE_KEEP_200_ROOTS, resolveLegacyGuide } from "./legacy-redirects.ts";
import { ALL_PLANNED_GUIDE_URLS } from "./guide-ia.ts";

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

test("56 个旧子页 key 每个有且仅有一条记录，状态非 301 即 410", () => {
	const actual = listActualLegacyChildKeys();
	assert.equal(actual.length, 56);
	const childRules = LEGACY_GUIDE_REDIRECTS.filter((r) => r.kind === "child");
	assert.equal(childRules.length, 56);
	const keys = childRules.map((r) => r.key).sort();
	assert.deepEqual(keys, actual);
	for (const r of childRules) assert.ok(r.status === 301 || r.status === 410, r.key);
});

test("8 个旧卷根：7 个 301 映射 + 1 个原地 200（reference）", () => {
	const rootRules = LEGACY_GUIDE_REDIRECTS.filter((r) => r.kind === "volume-root");
	assert.equal(rootRules.length, 7);
	assert.equal(LEGACY_GUIDE_KEEP_200_ROOTS.length, 1);
	assert.equal(LEGACY_GUIDE_KEEP_200_ROOTS[0], "/dsharness-guide/reference/");
});

const ONLINE_ACTIVE_PATHS = [
  "/dsharness-guide/quickstart/11-desktop-app/",
  "/dsharness-guide/quickstart/02-providers/",
  "/dsharness-guide/impression/05-quick-try/",
  "/dsharness-guide/quickstart/01-index/",
  "/dsharness-guide/quickstart/10-plugin-market/",
  "/dsharness-guide/ecosystem/03-catalog/",
  "/dsharness-guide/glossary/01-index/",
  "/dsharness-guide/glossary/02-foundations/",
  "/dsharness-guide/glossary/03-assembly/",
  "/dsharness-guide/glossary/04-work/",
  "/dsharness-guide/glossary/05-shapes/",
  "/dsharness-guide/glossary/06-confusions/",
  "/dsharness-guide/resources/04-plugins-core/",
  "/dsharness-guide/resources/05-plugins-ui/",
  "/dsharness-guide/quickstart/03-network-proxy/",
  "/dsharness-guide/quickstart/04-public-deployments/",
  "/dsharness-guide/quickstart/05-deepseek-chat-import/",
  "/dsharness-guide/quickstart/08-schedule/",
  "/dsharness-guide/quickstart/09-mcp-memory/",
  "/dsharness-guide/cases/05-creator/",
  "/dsharness-guide/quickstart/",
  "/dsharness-guide/ecosystem/",
  "/dsharness-guide/glossary/",
  "/dsharness-guide/development/01-index/",
  "/dsharness-guide/development/02-first-plugin/",
  "/dsharness-guide/development/03-config/",
  "/dsharness-guide/development/04-tools/",
  "/dsharness-guide/development/05-framework/",
  "/dsharness-guide/development/06-cordis-tutorial/",
  "/dsharness-guide/development/07-practice/",
  "/dsharness-guide/development/08-publish/",
  "/dsharness-guide/cases/02-arxiv/",
  "/dsharness-guide/cases/03-url-meta/",
  "/dsharness-guide/ecosystem/02-find/",
  "/dsharness-guide/ecosystem/04-publish/",
  "/dsharness-guide/ecosystem/05-health/",
  "/dsharness-guide/resources/03-clients/",
  "/dsharness-guide/resources/06-integrations/",
  "/dsharness-guide/resources/07-devtools/",
  "/dsharness-guide/development/",
];

test("Wave 1+2+3 精确激活 40 条（36 子页 + 4 卷根），未激活规则默认解析返回 null", () => {
	const active = LEGACY_GUIDE_REDIRECTS.filter((r) => r.active).map((r) => r.path).sort();
	assert.deepEqual(active, [...ONLINE_ACTIVE_PATHS].sort());
	for (const r of LEGACY_GUIDE_REDIRECTS) {
		if (r.active) {
			const res = resolveLegacyGuide(r.path);
			assert.ok(res !== null, "激活规则默认可解析: " + r.path);
		} else {
			assert.equal(resolveLegacyGuide(r.path), null, "未激活规则默认返回 null: " + r.path);
			assert.equal(resolveLegacyGuide("/zh-CN" + r.path), null);
		}
	}
});

test("所有 active 301 的目标均已上线或为跨栏目白名单（不接未上线目标）", () => {
	const onlineTargets = new Set([
		"/dsharness-guide/install/desktop-app/",
		"/dsharness-guide/install/desktop-uninstall/",
		"/dsharness-guide/install/providers/",
		"/dsharness-guide/install/web-ui/",
		"/dsharness-guide/plugins/index-source/",
		"/dsharness-guide/reference/glossary/",
		"/dsharness-guide/install/",
		"/dsharness-guide/plugins/",
		"/dsharness-guide/install/network-proxy/",
		"/dsharness-guide/install/public-deployment/",
		"/dsharness-guide/use/chat-import/",
		"/dsharness-guide/use/modes-permissions/",
		"/dsharness-guide/use/schedule/",
		"/dsharness-guide/use/memory-mcp/",
		"/plugins/",
		"/dsharness-guide/develop/",
		"/dsharness-guide/develop/advanced-patterns/",
		"/dsharness-guide/develop/config/",
		"/dsharness-guide/develop/cordis-basics/",
		"/dsharness-guide/develop/first-plugin/",
		"/dsharness-guide/develop/publish/",
		"/dsharness-guide/develop/services-events/",
		"/dsharness-guide/develop/tools/",
		"/dsharness-guide/plugins/clients-and-tools/",
		"/dsharness-guide/plugins/find-and-verify/",
	]);
	for (const r of LEGACY_GUIDE_REDIRECTS.filter((x) => x.active && x.status === 301)) {
		assert.ok(onlineTargets.has(r.target), r.path + " target not in online set: " + r.target);
	}
	// 对已激活的 /zh-CN 请求直接一跳到最终新目标（不传 all 也应命中）
	const zh = resolveLegacyGuide("/zh-CN/dsharness-guide/quickstart/11-desktop-app/?utm_source=test&a=1");
	assert.deepEqual(zh, { status: 301, location: "/dsharness-guide/install/desktop-app/?utm_source=test" });
});

test("所有 301 目标不在 301/410 源集合中（无环、无链、不带 hash），且落在已规划新 URL 或白名单内", () => {
	const sources301 = new Set(LEGACY_GUIDE_REDIRECTS.filter((r) => r.status === 301).map((r) => r.path));
	const sources410 = new Set(LEGACY_GUIDE_REDIRECTS.filter((r) => r.status === 410).map((r) => r.path));
	const valid200 = new Set([...ALL_PLANNED_GUIDE_URLS, ...LEGACY_GUIDE_KEEP_200_ROOTS, "/plugins/"]);
	for (const r of LEGACY_GUIDE_REDIRECTS) {
		if (r.status !== 301) {
			assert.equal(r.target, null, r.path);
			continue;
		}
		const t = r.target;
		assert.ok(t && t.startsWith("/"), r.path);
		assert.ok(!t.includes("#"), "301 Location 不带 hash: " + t);
		assert.ok(!sources301.has(t), "链式跳转目标落在 301 源上: " + t);
		assert.ok(!sources410.has(t), "301 目标落在 410 源上: " + t);
		assert.ok(valid200.has(t), "301 目标不在规划新 URL 集合: " + t);
	}
});

test("对 /zh-CN/dsharness-guide/... 输入直接输出最终新 URL（一跳）", () => {
	const zhUrl = "/zh-CN/dsharness-guide/quickstart/11-desktop-app/";
	const direct = resolveLegacyGuide("/dsharness-guide/quickstart/11-desktop-app/", { all: true });
	const viaZh = resolveLegacyGuide(zhUrl, { all: true });
	assert.deepEqual(viaZh, { status: 301, location: "/dsharness-guide/install/desktop-app/" });
	assert.deepEqual(viaZh, direct);

	// 抽查全部 56 个子页，/zh-CN 与无前缀输出完全一致且目标为新 URL 或 410
	for (const r of LEGACY_GUIDE_REDIRECTS) {
		const a = resolveLegacyGuide(r.path, { all: true });
		const b = resolveLegacyGuide("/zh-CN" + r.path, { all: true });
		const c = resolveLegacyGuide("/zh-CN" + r.path.replace(/\/$/, ""), { all: true });
		assert.deepEqual(b, a, r.path);
		assert.deepEqual(c, a, "无尾斜杠同样一跳: " + r.path);
	}
});

test("410 与 utm 参数透传规则正确（非 utm 参数不透传）", () => {
	assert.deepEqual(resolveLegacyGuide("/dsharness-guide/cases/04-audit/", { all: true }), { status: 410, location: null });
	assert.deepEqual(resolveLegacyGuide("/zh-CN/dsharness-guide/resources/02-learn", { all: true }), { status: 410, location: null });
	const utm = resolveLegacyGuide("/zh-CN/dsharness-guide/quickstart/11-desktop-app/?utm_source=zhihu&foo=bar", { all: true });
	assert.deepEqual(utm, { status: 301, location: "/dsharness-guide/install/desktop-app/?utm_source=zhihu" });
	assert.equal(resolveLegacyGuide("/dsharness-guide/not-a-real-legacy-page/", { all: true }), null);
});
