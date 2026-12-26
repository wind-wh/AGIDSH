#!/usr/bin/env node
// em-analytics-hub 0.3.0 与 EmDash 1.8.0 的契约差异修补（幂等；postinstall 与发布 runner 都会调用）：
// 1) dist/sandbox-entry.js 以 definePlugin({...}) 导出且不带 id。EmDash 1.8.0 的 definePlugin 强制要求 id，
//    且沙盒格式入口应默认导出裸对象 { hooks, routes }；否则插件一 import 就抛错，后台 runtime 初始化失败。
// 2) routes.track 的 handler 直接调 routeCtx.request.headers.get(...)，而 1.8.0 进程内标准插件路由给的是纯对象请求头；
//    这里在调用前把纯对象包成 WHATWG Headers。
// 3) routes["beacon.js"] 返回 new Response(...)：1.8.0 标准路由只走 JSON 信封（raw 响应需 pluginResponse() 且禁 JS MIME）。
//    本站页面由 page:fragments 内联注入信标，不依赖该端点，保持原样。
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const file = join(process.cwd(), "node_modules", "em-analytics-hub", "dist", "sandbox-entry.js");
if (!existsSync(file)) {
	console.log("[patch-em-analytics-hub] package not installed; skip");
	process.exit(0);
}
const orig = readFileSync(file, "utf8");
let s = orig;
const done = [];

if (s.includes("export default definePlugin({")) {
	s = s.replace("export default definePlugin({", "export default {");
	const closing = "    },\n});\n// ── Error reporting helper";
	if (!s.includes(closing)) {
		console.error("[patch-em-analytics-hub] closing marker not found; abort");
		process.exit(1);
	}
	s = s.replace(closing, "    },\n};\n// ── Error reporting helper");
	done.push("export-bare-object");
}

if (!s.includes("typeof h.get !== \"function\"")) {
	const oldTrack = [
		"        track: {",
		"            public: true,",
		"            handler: handleTrack,",
		"        },",
	].join("\n");
	if (!s.includes(oldTrack)) {
		console.error("[patch-em-analytics-hub] track route block not found; abort");
		process.exit(1);
	}
	const newTrack = [
		"        track: {",
		"            public: true,",
		"            handler: (rc, ctx) => {",
		"                const req = rc && rc.request;",
		"                const h = req && req.headers;",
		"                if (req && h && typeof h.get !== \"function\") {",
		"                    rc = { ...rc, request: { ...req, headers: new Headers(h) } };",
		"                }",
		"                return handleTrack(rc, ctx);",
		"            },",
		"        },",
	].join("\n");
	s = s.replace(oldTrack, newTrack);
	done.push("track-headers");
}

if (s !== orig) writeFileSync(file, s);
console.log("[patch-em-analytics-hub] " + (done.length ? "patched: " + done.join(",") : "already patched"));