/**
 * R-05 证据口径：每条 L1 评测的「跑次」事实记录（逐条取自 seed/eval/<code>.json 的 summary 原文）。
 * 只有 0006 做了 3 轮（含东京转发复测与 Windows Edge 端到端）；其余 9 条均为单轮、未做 3 次重复。
 * 页面不再统一宣称「每条都跑了 3 次重复」——那是模板要求，不是已发生的事实。
 */
export interface EvalRunFact {
	zh: string;
	en: string;
	/** 原文局限摘录（可选，用于校验/追溯） */
	limitZh?: string;
}

export const EVAL_RUNS: Record<string, EvalRunFact> = {
	"AGIDSH-E-2026-0001": { zh: "单轮（1 条任务完成，未做 3 次重复）", en: "Single round (1 task completed; no 3x repeat)", limitZh: "仅完成 1 条任务、未做 3 次重复与负样本触发测试" },
	"AGIDSH-E-2026-0002": { zh: "单轮（1 次完整成功，未做 3 次重复）", en: "Single round (1 full success; no 3x repeat)", limitZh: "只完整成功 1 次，未做 3 次重复" },
	"AGIDSH-E-2026-0003": { zh: "单轮（1 次运行）", en: "Single round (1 run)", limitZh: "仅 1 次运行" },
	"AGIDSH-E-2026-0004": { zh: "单轮（2 个简单任务，未重复 3 次）", en: "Single round (2 simple tasks; no 3x repeat)", limitZh: "仅 2 个简单任务且未重复 3 次" },
	"AGIDSH-E-2026-0005": { zh: "单轮（只运行一次，未重复 3 次）", en: "Single round (ran once; no 3x repeat)", limitZh: "只运行一次未重复 3 次" },
	"AGIDSH-E-2026-0006": { zh: "三轮（含东京转发复测与 Windows Edge 端到端）", en: "Three rounds (incl. relayed retest and Windows Edge end-to-end)", limitZh: "只测了 1 个静态页面/1 种任务，多轮重复未全测" },
	"AGIDSH-E-2026-0007": { zh: "单轮（未重复）", en: "Single round (no repeat)", limitZh: "仅 1 轮运行未重复" },
	"AGIDSH-E-2026-0008": { zh: "单轮（1 个主题）", en: "Single round (1 topic)", limitZh: "仅 1 个主题 1 轮" },
	"AGIDSH-E-2026-0009": { zh: "单轮（UI 巡检）", en: "Single round (UI walkthrough)", limitZh: "仅 1 轮 UI 巡检" },
	"AGIDSH-E-2026-0010": { zh: "单轮（L1 实测）", en: "Single round (L1 hands-on)", limitZh: "L1 单轮实测" },
};

export function runFactOf(evalCode: string): EvalRunFact {
	return EVAL_RUNS[evalCode] || { zh: "未记录", en: "Not recorded" };
}

/** 把 dshVersion 原文归一成短版本号（用于跨版本可比性分组） */
export function shortDshVersion(raw: string): string {
	const m = String(raw || "").match(/\b\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?\b/);
	return m ? m[0] : String(raw || "").trim();
}
