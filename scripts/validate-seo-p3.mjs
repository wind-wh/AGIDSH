#!/usr/bin/env node
/** V1.62.0 Phase 3 门禁：固定锚点、结构化摘要模块、插件事实表、徽章与 llms.txt。 */
import { TROUBLES } from "../src/data/troubleshooting.ts";
import { CORE_DESCRIPTIONS } from "../src/data/seo-descriptions.ts";

const BASE = (process.env.BASE || "http://127.0.0.1:4321").replace(/\/$/, "");
let pass = 0;
let fail = 0;
const ok = (name, cond, detail = "") => {
	if (cond) pass += 1;
	else {
		fail += 1;
		console.error(`  FAIL ${name}${detail ? ` :: ${detail}` : ""}`);
	}
};
const get = async (p) => {
	const r = await fetch(`${BASE}${p}`, { redirect: "manual" });
	return { status: r.status, body: await r.text(), headers: r.headers };
};
const metaDesc = (html) => (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || "";

// 1) /troubleshooting/ 固定锚点 + 速查目录 + 结构化错误块
{
	const { status, body: html } = await get("/troubleshooting/");
	ok("troubleshooting 200", status === 200, `status=${status}`);
	const ids = [...html.matchAll(/id="(tr-t\d+)"/g)].map((m) => m[1]);
	const expected = TROUBLES.map((e) => `tr-${e.id.toLowerCase()}`);
	ok("固定锚点数量与 TROUBLES 一致", ids.length === expected.length, `got=${ids.length} want=${expected.length}`);
	ok("固定锚点全部命中", expected.every((a) => ids.includes(a)));
	ok("无旧版裸锚点 id=\"tXX\"", !/id="t\d+"/.test(html));
	ok("顶部报错速查目录存在", html.includes("报错速查目录") && html.includes('class="tr-index-list"'));
	const jumpIds = [...html.matchAll(/href="#(tr-t\d+)"/g)].map((m) => m[1]);
	ok("目录链接逐条指向固定锚点", jumpIds.length === expected.length && expected.every((a) => jumpIds.includes(a)), `links=${jumpIds.length}`);
	ok("结构化错误指纹 pre/code", (html.match(/<pre class="tr-fp-pre"[^>]*><code[^>]*>/g) || []).length === expected.length);
	ok("版本与核对状态事实行", (html.match(/class="tr-fact"/g) || []).length === expected.length);
	ok("未复现条目如实标注来源", TROUBLES.filter((e) => e.versionValidated === "未复现").every((e) => html.includes("未复现（来源：")));
	ok("结构化步骤 ol", (html.match(/<ol class="tr-steps"[^>]*>/g) || []).length === expected.length);
	ok("验证现象与回滚段落", html.includes("怎么知道好了") && html.includes("回滚 · 救砖"));
	ok("结构化 article 容器", (html.match(/<article class="tr-body"/g) || []).length === expected.length);
	ok("描述动态条数", metaDesc(html) === CORE_DESCRIPTIONS["/troubleshooting/"] && metaDesc(html).includes(`${TROUBLES.length} 条`));
}

// 2) /releases/ 稳定锚点 + 核心变更 + 兼容表
{
	const { status, body: html } = await get("/releases/");
	ok("releases 200", status === 200, `status=${status}`);
	const ids = [...html.matchAll(/id="(rel-[a-z0-9.-]+)"/g)].map((m) => m[1]);
	ok("版本稳定锚点存在", ids.length >= 10, `count=${ids.length}`);
	ok("锚点遵循 rel-<version> 格式", ids.every((a) => /^rel-\d/.test(a)));
	const jumps = [...html.matchAll(/href="#(rel-[a-z0-9.-]+)"/g)].map((m) => m[1]);
	ok("版本直达 chip 全部命中锚点", jumps.length === ids.length && jumps.every((j) => ids.includes(j)), `chips=${jumps.length}`);
	ok("核心变更列表标题", html.includes("本版核心变更"));
	ok("无空兼容性表", !/<table class="rl-compat">[\s\S]*?<\/table>/.test(html) || html.includes('scope="col"'));
	ok("版本核对日期可见", html.includes("核对 20"));
}

// 3) 插件页速查事实表 + 命令准确性
{
	const { status, body: html } = await get("/plugins/michengai-dsh-archive-manager/");
	ok("插件详情 200", status === 200, `status=${status}`);
	ok("速查事实表存在且语义完整", /<table class="ds-facts-table"[^>]*>/.test(html) && /<caption[^>]*>/.test(html) && html.includes('scope="row"'));
	ok("安装来源标签准确", html.includes("GitHub 源码仓库安装（以仓库 README 指定命令为准）"));
	ok("模板 github: 命令已移除", !html.includes("dsh plugin add github:"));
	ok("命令核对提示存在", html.includes("dsh plugin --help") && html.includes("--profile"));
	ok("事实表链接 L0 与 L1 报告", html.includes('href="#l0"') && html.includes("/eval/AGIDSH-E-2026-0032/"));
}

// 4) /start/ 平台前置条件表 + 步骤
{
	const { status, body: html } = await get("/start/");
	ok("start 200", status === 200, `status=${status}`);
	ok("官方桌面端系统要求表", /<table class="offdesk-req-table"[^>]*>/.test(html) && html.includes('scope="col"') && html.includes('scope="row"'));
	ok("编号步骤 ol 完整", /<ol class="offdesk-steps"[^>]*>/.test(html) && /<ol class="start-steps"[^>]*>/.test(html));
}

// 5) 徽章 SVG、引用代码块与 /llms.txt
{
	for (const p of ["/badge/trace-eval.svg", "/badge/guide-cn.svg"]) {
		const r = await get(p);
		ok(`${p} 200 svg`, r.status === 200 && /image\/svg\+xml/.test(r.headers.get("content-type") || ""), `status=${r.status}`);
		ok(`${p} 无圆角`, r.body.includes("<svg") && !/\brx=/.test(r.body));
	}
	const l = await get("/llms.txt");
	const lines = l.body.split(/\r?\n/).filter(Boolean);
	ok("/llms.txt 200 纯文本", l.status === 200 && /text\/plain/.test(l.headers.get("content-type") || ""), `status=${l.status}`);
	ok("/llms.txt 约 30 行", lines.length >= 25 && lines.length <= 40, `lines=${lines.length}`);
	ok("/llms.txt 声明非官方与 TDM", l.body.includes("非官方") && l.body.includes("tdm-policy.json") && l.body.includes("不作搜索排名承诺"));
	const idx = await get("/dsh-plugin-index/");
	ok("索引页徽章引用格式", idx.status === 200 && idx.body.includes("/badge/guide-cn.svg") && idx.body.includes("/badge/trace-eval.svg") && idx.body.includes("REPLACE_SLUG") && idx.body.includes("REPLACE_CODE"));
}

console.log(`V1.62.0 P3 GATE: ${pass} PASS / ${fail} FAIL (BASE=${BASE})`);
if (fail) process.exit(1);
