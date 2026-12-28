#!/usr/bin/env node
/**
 * 指标周报最小化（R-07 · 口径 v1.1）：只读 data/metrics/*.jsonl，不写站点、不入库、无 Cookie。
 *
 * 用法：
 *   node scripts/metrics-report.mjs                    # 最近 1 天文本摘要（旧行为）
 *   node scripts/metrics-report.mjs --last 7           # 最近 N 天文本摘要
 *   node scripts/metrics-report.mjs --week             # 最近一个完整自然周 → deliverables/metrics/week-YYYYWW.md
 *   node scripts/metrics-report.mjs --week --week-of 2027-01-05   # 指定日期所在自然周
 *   node scripts/metrics-report.mjs --week --out /tmp/w.md        # 自定义输出路径
 *
 * 口径（与 deliverables/strategy/03-data-metrics.md §2.2 一致）：
 * - WFS（周跑通会话数）= 自然周内按 sid 去重，满足 (a) 有 start_finish_click 且同会话有 start_step_view(step=first_task)，
 *   或 (b) 有 fish_feedback(helpful=up) 的会话；一条会话只计 1。⚠ 当前 fish_feedback 未落盘 entry 字段，暂按全部 up 计。
 * - /start 完成率 = 有 start_finish_click 的会话 ÷ 有 start_view 的会话（start_view < 30 只报 n/N，不报比率）。
 * - 结论卡首屏可见率 = conclusion_card_view ÷ plugin_view（事件待 R-02 上线；为 0 时明标「—」）。
 * - 小鱼有用率 = fish_feedback(helpful=up) ÷ fish_feedback 总数（n ≥ 10 才报）。
 * - 护栏：bot 剔除数、坏行、>200 事件的异常回放会话、事件总数、未知事件数。
 * - 不报「留存率/转化率/用户数」：无账号，session_id 不持久。
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const opt = (f) => {
	const i = args.indexOf(f);
	return i >= 0 ? args[i + 1] : null;
};
const TZ = 8 * 3600 * 1000;
const WEEK = has("--week");
const lastN = Number(opt("--last") || 1);
const oneDate = opt("--date");
const dir = path.join(process.cwd(), "data", "metrics");

const KNOWN_EVENTS = [
	"home_view",
	"hero_cta_click",
	"triage_click",
	"start_view",
	"start_copy_command",
	"start_step_view",
	"start_finish_click",
	"fish_open",
	"fish_message_sent",
	"fish_answer_received",
	"fish_feedback",
	"plugin_view",
	"eval_tab_view",
	"eval_evidence_open",
	"pick_click",
	"scene_card_click",
	"curated_card_click",
	"install_copy",
	"fallback_view",
	"fallback_alt_click",
	"nomination_click",
	"empty_search",
	"library_dir_click",
	// 口径 v1.1 / R-05 / R-03 / R-02 / R-04 / R-01 / R-06（先入白名单，按批次接线）
	"correction_click",
	"cleanup_card_expand",
	"conclusion_card_view",
	"start_branch_click",
	"trouble_resolved",
	"trouble_entry_expand",
	"fish_exit_click",
	"topic_page_view",
	"topic_evidence_click",
	"topic_related_click",
];
const KNOWN = new Set(KNOWN_EVENTS);
const BOT_RE = /bot|crawler|spider|slurp|bingpreview|lighthouse|headless|python-requests|curl\//i;

function dayKeyOf(ms) {
	const d = new Date(ms + TZ);
	return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}
const todayLocalKey = () => dayKeyOf(Date.now());
function addDaysKey(key, delta) {
	const t = Date.parse(key + "T00:00:00Z") + delta * 86400000;
	return new Date(t).toISOString().slice(0, 10);
}
/** 某日期所在自然周的周一（周一 00:00 – 周日 24:00，UTC+8） */
function mondayOf(key) {
	const dt = new Date(key + "T00:00:00Z");
	const back = (dt.getUTCDay() + 6) % 7;
	return addDaysKey(key, -back);
}
function isoWeekNumber(mondayKey) {
	const dt = new Date(mondayKey + "T00:00:00Z");
	const day = dt.getUTCDay() || 7;
	dt.setUTCDate(dt.getUTCDate() + 4 - day);
	const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
	const week = Math.ceil(((dt - yearStart) / 86400000 + 1) / 7);
	return { week, year: dt.getUTCFullYear() };
}

const dayKeys = [];
if (WEEK) {
	let anyDay = opt("--week-of");
	if (!anyDay) {
		const today = todayLocalKey();
		anyDay = addDaysKey(mondayOf(today), -3); // 上一个完整自然周里的任一天
	}
	const monday = mondayOf(anyDay);
	for (let i = 0; i < 7; i++) dayKeys.push(addDaysKey(monday, i));
} else if (oneDate) {
	dayKeys.push(oneDate);
} else {
	const today = todayLocalKey();
	for (let i = 0; i < lastN; i++) dayKeys.push(addDaysKey(today, -i));
}

const files = dayKeys.map((k) => path.join(dir, `${k}.jsonl`)).filter((f) => fs.existsSync(f));

const events = {};
const sessions = new Set();
const eventsBySid = new Map();
const rowsBySid = new Map();
let total = 0;
let droppedBot = 0;
let badLines = 0;
let unknownEvents = 0;
const triage = {};
const cta = {};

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
		if (r.ua && BOT_RE.test(r.ua)) {
			droppedBot++;
			continue;
		}
		if (!KNOWN.has(r.ev)) unknownEvents++;
		const sid = String(r.sid || "");
		eventsBySid.set(sid, (eventsBySid.get(sid) || 0) + 1);
		if (!rowsBySid.has(sid)) rowsBySid.set(sid, []);
		rowsBySid.get(sid).push(r);
	}
}

// 异常回放剔除：单会话事件 > 200 的整会话不计
const replaySids = new Set();
for (const [sid, n] of eventsBySid) if (n > 200) replaySids.add(sid);
let replayDroppedEvents = 0;

for (const [sid, rows] of rowsBySid) {
	if (replaySids.has(sid)) {
		replayDroppedEvents += rows.length;
		continue;
	}
	for (const r of rows) {
		events[r.ev] = (events[r.ev] || 0) + 1;
		if (sid) sessions.add(sid);
		total++;
		if (r.ev === "triage_click") triage[r.props?.key || "?"] = (triage[r.props?.key || "?"] || 0) + 1;
		if (r.ev === "hero_cta_click") cta[r.props?.cta || "?"] = (cta[r.props?.cta || "?"] || 0) + 1;
	}
}

// ===== 指标计算（会话级） =====
const setFinishedStart = new Set();
const setFishUp = new Set();
const setStartView = new Set();
const setPluginView = new Set();
const setConclusionView = new Set();
const winFinished = { win: 0, total: 0 };
let fbUp = 0;
let fbDown = 0;
for (const [sid, rows] of rowsBySid) {
	if (replaySids.has(sid)) continue;
	const hasFinish = rows.some((r) => r.ev === "start_finish_click");
	const hasFirstTask = rows.some((r) => r.ev === "start_step_view" && r.props?.step === "first_task");
	if (hasFinish && hasFirstTask) setFinishedStart.add(sid);
	if (rows.some((r) => r.ev === "fish_feedback" && r.props?.helpful === "up")) setFishUp.add(sid);
	if (rows.some((r) => r.ev === "start_view")) setStartView.add(sid);
	if (rows.some((r) => r.ev === "plugin_view")) setPluginView.add(sid);
	if (rows.some((r) => r.ev === "conclusion_card_view")) setConclusionView.add(sid);
	const fin = rows.find((r) => r.ev === "start_finish_click");
	if (fin) {
		winFinished.total++;
		const os = String(fin.props?.os || "").toLowerCase();
		if (os === "windows" || os === "win") winFinished.win++;
	}
	for (const r of rows) {
		if (r.ev !== "fish_feedback") continue;
		if (r.props?.helpful === "up") fbUp++;
		else if (r.props?.helpful === "down") fbDown++;
	}
}
let trSolved = 0;
let trUnsolved = 0;
for (const [sid, rows] of rowsBySid) {
	if (replaySids.has(sid)) continue;
	for (const r of rows) {
		if (r.ev !== "trouble_resolved") continue;
		const v = r.props?.resolved;
		if (v === true || v === "true" || v === 1) trSolved++;
		else trUnsolved++;
	}
}
const wfs = new Set([...setFinishedStart, ...setFishUp]).size;
const startView = setStartView.size;
const startFinish = events.start_finish_click || 0;
const fishFbTotal = fbUp + fbDown;
const conclusionViews = events.conclusion_card_view || 0;
const pluginViews = events.plugin_view || 0;

const rate = (num, den) => (den > 0 ? `${num}/${den} = ${((num / den) * 100).toFixed(1)}%` : "—（分母为 0）");
const startRate = startView >= 30 ? rate(startFinish, startView) : `${startFinish}/${startView}（start_view < 30，只报 n/N 不报比率）`;
const fishRate = fishFbTotal >= 10 ? `${fbUp}/${fishFbTotal} = ${((fbUp / fishFbTotal) * 100).toFixed(1)}%` : `${fbUp}/${fishFbTotal}（n < 10，只报 n/N）`;
const conclusionRate = conclusionViews > 0 && pluginViews > 0 ? rate(conclusionViews, pluginViews) : "—（事件尚未上线 / 为 0）";
const firstLineAlert = total === 0 ? "⚠ 断流：本周窗口 0 事件" : "";

// ===== R-09 复评与漂移（读 eval_drift 表；缺表降级到仓库快照；无数据返回 null） =====
function readEvalDrift() {
	const dbFile = opt("--db") || process.env.EMDASH_DB_PATH || path.join(process.cwd(), "data.db");
	try {
		if (fs.existsSync(dbFile)) {
			const db = new DatabaseSync(dbFile, { readOnly: true });
			try {
				const rows = db.prepare("SELECT eval_code, plugin_name, version_evaluated, latest_version, status, recheck_due, checked_at FROM eval_drift ORDER BY eval_code").all();
				if (rows && rows.length) {
					return rows.map((r) => ({
						evalCode: r.eval_code,
						pluginName: r.plugin_name || r.eval_code,
						versionEvaluated: r.version_evaluated || "",
						latestVersion: r.latest_version || "",
						status: r.status || "unknown",
						recheckDue: r.recheck_due || "",
						checkedAt: r.checked_at || "",
					}));
				}
			} finally {
				try { db.close(); } catch {}
			}
		}
	} catch {}
	try {
		const fb = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src", "data", "eval-drift-fallback.json"), "utf8"));
		if (Array.isArray(fb?.items) && fb.items.length) return fb.items;
	} catch {}
	return null;
}
const evalDrift = readEvalDrift();
const driftToday = new Date(Date.now() + TZ).toISOString().slice(0, 10);
const driftBehind = evalDrift ? evalDrift.filter((x) => x.status === "behind") : [];
const driftDue = evalDrift ? evalDrift.filter((x) => x.recheckDue && x.recheckDue <= driftToday) : [];
const driftChecked = evalDrift ? evalDrift.map((x) => x.checkedAt || "").sort().pop() || "" : "";
const driftLine = evalDrift
	? `【复评漂移】评测 ${evalDrift.length} 条｜上游已发新版 ${driftBehind.length} 条${driftBehind.length ? `（${driftBehind.slice(0, 6).map((x) => `${x.pluginName} ${x.versionEvaluated}→${x.latestVersion}`).join("、")}${driftBehind.length > 6 ? " 等" : ""}）` : ""}｜待复评 ${driftDue.length} 条${driftDue.length ? `（${driftDue.map((x) => `${x.pluginName} 截止 ${x.recheckDue}`).join("、")}）` : ""}｜最近检查 ${String(driftChecked).slice(0, 10) || "—"}`
	: "【复评漂移】无数据（eval-drift 未运行或表缺失）";

// ===== 输出：周报 markdown =====
if (WEEK) {
	const monday = dayKeys[0];
	const sunday = dayKeys[6];
	const { week, year } = isoWeekNumber(monday);
	const outPath = opt("--out") || path.join(process.cwd(), "deliverables", "metrics", `week-${year}W${String(week).padStart(2, "0")}.md`);
	const md = `# AGIDSH 周报 · W${String(week).padStart(2, "0")} · ${monday.slice(5)} ~ ${sunday.slice(5)} · 口径 v1.1

${firstLineAlert ? `> ${firstLineAlert}\n` : ""}> 生成：\`node scripts/metrics-report.mjs --week\`（只读 data/metrics/*.jsonl；无账号、session_id 不持久，不报「用户数」）

【状态】备案：已通过（粤ICP备2026213584号-1；D0 = 2026-12-23，WFS 开表日）｜数据文件：${files.length}/7 天${files.length ? `（${files.map((f) => path.basename(f, ".jsonl")).join("、")}）` : "（无）"}
【北极星】WFS = ${wfs}（/start 跑通 ${setFinishedStart.size}｜小鱼 feedback up ${setFishUp.size}）｜分母 start_view = ${startView}｜Windows 占比(按 start_finish_click os) ${winFinished.win}/${winFinished.total}｜可判读：${startView >= 30 ? "是" : "否（start_view < 30）"}
【4 指标】① WFS = ${wfs}（会话数）｜② /start 完成率 = ${startRate}｜③ 结论卡首屏可见率 = ${conclusionRate}｜④ 小鱼有用率 = ${fishRate}
【漏斗】home_view ${events.home_view || 0} → start_view ${startView} → start_finish_click ${startFinish}（会话 ${setFinishedStart.size}）｜hero_cta_click ${events.hero_cta_click || 0}｜triage_click ${events.triage_click || 0}
【助手】fish_open ${events.fish_open || 0}｜fish_message_sent ${events.fish_message_sent || 0}｜fish_answer_received ${events.fish_answer_received || 0}｜fish_feedback ${fishFbTotal}（up ${fbUp} / down ${fbDown}）
【评测】plugin_view ${pluginViews}｜eval_tab_view ${events.eval_tab_view || 0}｜eval_evidence_open ${events.eval_evidence_open || 0}｜conclusion_card_view ${conclusionViews}｜cleanup_card_expand ${events.cleanup_card_expand || 0}
${driftLine}
【精选门户】scene_card_click ${events.scene_card_click || 0}｜curated_card_click ${events.curated_card_click || 0}｜install_copy ${events.install_copy || 0}｜fallback_view ${events.fallback_view || 0}｜fallback_alt_click ${events.fallback_alt_click || 0}｜empty_search ${events.empty_search || 0}｜nomination_click ${events.nomination_click || 0}｜correction_click ${events.correction_click || 0}｜library_dir_click ${events.library_dir_click || 0}
【排错手册】trouble_entry_expand ${events.trouble_entry_expand || 0}｜trouble_resolved ${trSolved + trUnsolved}（解决 ${trSolved} / 未解决 ${trUnsolved}）
【护栏】事件总数 ${total}｜会话数 ${sessions.size}｜bot 剔除 ${droppedBot}｜坏行 ${badLines}｜异常回放剔除 ${replaySids.size} 会话/${replayDroppedEvents} 事件｜未知事件 ${unknownEvents}
【口径提醒】WFS 目前 (b) 未按 entry 过滤（fish_feedback 未落盘 entry）；结论卡事件待 R-02 上线；\`eval_tab_view\` 尚未接线。

## 下周 Top3 动作
1. （待填）
2. （待填）
3. （待填）

---
<details><summary>逐事件计数</summary>

${KNOWN_EVENTS.map((e) => `- ${e}: ${events[e] || 0}`).join("\n")}

</details>
`;
	fs.mkdirSync(path.dirname(outPath), { recursive: true });
	fs.writeFileSync(outPath, md, "utf8");
	console.log(md.split("\n").slice(0, 10).join("\n"));
	console.log(`\n周报已写入：${outPath}`);
	if (total === 0) {
		console.error("⚠ 断流：窗口内 0 事件（周报首行已标记）。");
		process.exitCode = 2;
	}
} else {
	// 旧行为：单日 / 最近 N 天文本摘要
	console.log(`metrics report | ${files.length ? files.map((f) => path.basename(f)).join(", ") : "无数据"} | events=${total} sessions=${sessions.size} droppedBot=${droppedBot} badLines=${badLines} replayDropped=${replaySids.size}`);
	for (const ev of KNOWN_EVENTS) console.log(`  ${ev.padEnd(22)} ${events[ev] || 0}`);
	for (const ev of Object.keys(events)) if (!KNOWN.has(ev)) console.log(`  ${ev.padEnd(22)} ${events[ev]} (未知事件)`);
	if (Object.keys(triage).length) console.log("  triage_click by key:", JSON.stringify(triage));
	if (Object.keys(cta).length) console.log("  hero_cta_click by cta:", JSON.stringify(cta));
	console.log(`  WFS 近似（去重会话，窗口内）：${wfs}`);
	console.log(`  ${driftLine}`);
	const missing = ["home_view", "start_view", "start_finish_click", "fish_open", "plugin_view"].filter((e) => !events[e]);
	if (missing.length && total > 0) console.log(`  ⚠ 无数据事件：${missing.join(", ")}（可能未触发，或埋点未落盘）`);
	if (total === 0) process.exitCode = 2;
}
