#!/usr/bin/env node
/** 聚合 data/metrics/*.jsonl → 文本报告。用法：node scripts/metrics-report.mjs [--last 1|7] [--date YYYY-MM-DD] */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (f) => {
	const i = args.indexOf(f);
	return i >= 0 ? args[i + 1] : null;
};
const lastN = Number(opt("--last") || 1);
const oneDate = opt("--date");
const dir = path.join(process.cwd(), "data", "metrics");

function dayKey(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const files = [];
if (fs.existsSync(dir)) {
	if (oneDate) {
		const f = path.join(dir, `${oneDate}.jsonl`);
		if (fs.existsSync(f)) files.push(f);
	} else {
		for (let i = 0; i < lastN; i++) {
			const d = new Date();
			d.setDate(d.getDate() - i);
			const f = path.join(dir, `${dayKey(d)}.jsonl`);
			if (fs.existsSync(f)) files.push(f);
		}
	}
}
const events = {};
const sessions = {};
const triage = {};
const cta = {};
const finishSessions = new Set();
let total = 0;
let droppedBot = 0;
let badLines = 0;

for (const f of files) {
	const lines = fs.readFileSync(f, "utf8").split("\n").filter(Boolean);
	for (const line of lines) {
		let r;
		try {
			r = JSON.parse(line);
		} catch {
			badLines++;
			continue;
		}
		if (!r || !r.ev) continue;
		if (r.ua && /bot|crawler|spider|headless/i.test(r.ua)) {
			droppedBot++;
			continue;
		}
		events[r.ev] = (events[r.ev] || 0) + 1;
		sessions[r.sid || ""] = true;
		total++;
		if (r.ev === "triage_click") triage[r.props?.key || "?"] = (triage[r.props?.key || "?"] || 0) + 1;
		if (r.ev === "hero_cta_click") cta[r.props?.cta || "?"] = (cta[r.props?.cta || "?"] || 0) + 1;
		if (r.ev === "start_finish_click") finishSessions.add(r.sid || "");
	}
}

console.log(`metrics report | ${files.length ? files.map((f) => path.basename(f)).join(", ") : "无数据"} | events=${total} sessions=${Object.keys(sessions).filter(Boolean).length} droppedBot=${droppedBot} badLines=${badLines}`);
const order = [
	"home_view", "hero_cta_click", "triage_click", "start_view", "start_copy_command", "start_step_view",
	"start_finish_click", "fish_open", "fish_message_sent", "fish_answer_received", "fish_feedback",
	"plugin_view", "eval_tab_view", "eval_evidence_open", "pick_click",
];
const seen = new Set(order);
for (const ev of order) console.log(`  ${ev.padEnd(22)} ${events[ev] || 0}`);
for (const ev of Object.keys(events)) if (!seen.has(ev)) console.log(`  ${ev.padEnd(22)} ${events[ev]} (未在白名单报告列表)`);
if (Object.keys(triage).length) console.log("  triage_click by key:", JSON.stringify(triage));
if (Object.keys(cta).length) console.log("  hero_cta_click by cta:", JSON.stringify(cta));
// 北极星近似（周 WFS 需要 7 天，这里给区间去重 count）
console.log(`  WFS 近似（去重会话，窗口内）：${finishSessions.size}`);
const missing = order.filter((e) => ["home_view", "hero_cta_click", "triage_click", "start_view", "start_finish_click", "fish_open", "plugin_view"].includes(e) && !events[e]);
if (missing.length) console.log(`  ⚠ 无数据事件：${missing.join(", ")}（可能未触发，或埋点未落盘）`);
