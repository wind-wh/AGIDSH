import type { APIRoute } from "astro";
import fs from "node:fs";
import path from "node:path";

export const prerender = false;

const ALLOWED = new Set([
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
	// 插件页精选化（R-26a）：场景卡 / 精选卡 / 安装复制 / 兜底页 / 提名 / 空搜索
	"scene_card_click",
	"curated_card_click",
	"install_copy",
	"fallback_view",
	"fallback_alt_click",
	"nomination_click",
	"empty_search",
	// 全库插件目录入口卡（V1.26.9）
	"library_dir_click",
	// 口径 v1.1（05-roadmap §6.3 唯一事件表）：R-05 纠错 / R-03 清理卡 / R-02 结论卡 / R-01 分支 / R-04 排错 / R-06 小鱼出口
	"correction_click",
	"cleanup_card_expand",
	"conclusion_card_view",
	"start_branch_click",
	"trouble_resolved",
	"trouble_entry_expand",
	"fish_exit_click",
	// DSH 专题门户 / 专题 Hub / 文章证据点击（V1.51.0）
	"topic_page_view",
	"topic_evidence_click",
	"topic_related_click",
]);
const BOT_RE = /bot|crawler|spider|slurp|bingpreview|lighthouse|headless|python-requests|curl\//i;
const FORBIDDEN_KEYS = new Set(["q", "text", "message", "email", "prompt", "content"]);

// 内存限流：每 IP 每分钟 60 次（单进程）
const rate = new Map<string, number[]>();
function allowedByRate(ip: string): boolean {
	const now = Date.now();
	const arr = (rate.get(ip) || []).filter((t) => now - t < 60_000);
	if (arr.length >= 60) {
		rate.set(ip, arr);
		return false;
	}
	arr.push(now);
	rate.set(ip, arr);
	if (rate.size > 5000) rate.clear();
	return true;
}

function cleanProps(raw: any): Record<string, string | number | boolean> {
	const out: Record<string, string | number | boolean> = {};
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
	let n = 0;
	for (const k of Object.keys(raw)) {
		if (n >= 8) break;
		const key = String(k).slice(0, 24);
		if (FORBIDDEN_KEYS.has(key.toLowerCase())) continue;
		const v = raw[k];
		if (typeof v === "number" || typeof v === "boolean") out[key] = v;
		else if (typeof v === "string") out[key] = v.slice(0, 80);
		else continue;
		n++;
	}
	return out;
}

const noContent = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
	try {
		const ct = request.headers.get("content-type") || "";
		if (!ct.includes("application/json")) return noContent();
		const ua = request.headers.get("user-agent") || "";
		if (BOT_RE.test(ua)) return noContent();

		const text = await request.text();
		if (!text || text.length > 4096) return noContent();
		if (!allowedByRate(clientAddress || "unknown")) return noContent();

		let arr: any;
		try {
			arr = JSON.parse(text);
		} catch {
			return noContent();
		}
		if (!Array.isArray(arr)) arr = [arr];
		if (arr.length > 20) arr = arr.slice(0, 20);

		const day = new Date();
		const dayKey = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
		const dir = path.join(process.cwd(), "data", "metrics");
		const lines: string[] = [];
		for (const it of arr) {
			if (!it || typeof it !== "object") continue;
			const ev = String(it.ev || "");
			if (!ALLOWED.has(ev)) continue;
			const record = {
				ts: Number(it.ts) || Date.now(),
				ev,
				props: cleanProps(it.props),
				sid: String(it.sid || "").slice(0, 40),
				path: String(it.path || "").slice(0, 200),
				locale: String(it.locale || "").slice(0, 12),
				ua: ua.slice(0, 120),
			};
			let line = JSON.stringify(record);
			if (line.length > 480) {
				record.props = {};
				line = JSON.stringify(record);
			}
			lines.push(line);
		}
		if (lines.length) {
			try {
				fs.mkdirSync(dir, { recursive: true });
				fs.appendFileSync(path.join(dir, `${dayKey}.jsonl`), lines.join("\n") + "\n", "utf8");
			} catch {}
		}
		return noContent();
	} catch {
		return noContent();
	}
};

export const ALL: APIRoute = () => new Response(null, { status: 405, headers: { Allow: "POST" } });
