/**
 * 硬规定 12 文案规则单一事实源（SSOT）。
 * 供 scripts/validate-copy.mjs（源码/seed 扫描）与 scripts/validate-posts.mjs（DB 文章扫描）共同引用。
 *
 * 词表边界（2026-12-28 华哥两次拍板）：
 *   1) 只做信息整理，不做选型顾问：只拦「人群标签」与「选型/安装指令」的精准短语，不误伤技术事实表达。
 *   2) 写作质量靠方法论，不靠大量禁词：
 *      - 中文裸词一刀切清零（ZH = []）：「替代/建议/适合/总之/很好/够用/漂亮」等日常词与引语原话一律不拦。
 *      - 拦 AI 元话语壳标签（META_LABELS）：如「一句话总结：……」这类标签本身不该进文章，
 *        正文直接写结论那句话本身（方法论：开篇即结论句，不贴过程标签）。
 *   3) 引文块与整段独立引文「……」属于逐字引用，由 validate-posts 在扫描前豁免。
 */

/** 中文裸词：按站长 2026-12-28 裁决清零，不再用子串黑名单管语气。 */
export const ZH = [];

/** 人群标签与选型/安装指令的精准短语（非单词） */
export const ZH_PHRASES = [
	// 人群标签（对应硬规定 12：禁止输出适合谁/不适合谁、适合小团队等人群画像标签）
	"适合谁", "不适合谁", "适合人群", "适合小团队", "适合中小企业", "适合个人开发者",
	// 选型/安装指令结论短语（区别于「升级前建议先备份」这类操作提示）
	"建议选择", "建议安装", "建议优先", "建议大家", "建议直接",
	// 导购式替代品暗示（区别于接口替换动词「替代/代替」）
	"替代品推荐",
];

/** AI 元话语壳标签：结论本身可写，标签本身不进正文 */
export const META_LABELS = [
	"一句话总结", "一句话概括", "一句话结论",
];

export const EN = [
	"suitable for", "who it's for", "who it is for", "good fit", "not a fit",
	"best for", "ideal for", "must-have", "worth it", "for teams", "beginners",
	"editor's pick", "editor's verdict",
];

export const LEGACY_KEYS = [
	"fitFor", "notFitFor", "advice", "alternatives", "conclusion", "verdict", "verdicts",
	"fitForZh", "notFitForZh", "mustHave", "verdictZh", "upgradeZh", "impacts",
];

export const SKIP_PATH = /\.(quote|label|task|evalCode|pluginRef|pluginName|repo|npm|author|license|versionEvaluated|commit|environment|evaluators|dshVersion|evaluatedAt|recheckDue|source|sourceZh|sourceEn|url|href|link|slug|primaryScene|secondaryScenes|key|code)$/;

/**
 * 纯函数：返回文本命中的禁用短语/元标签列表（空数组表示通过）。
 * 保留白名单边界：SKILL.md 原文「Not for dashboards」属能力边界证据。
 */
export function matchBannedWords(text, isEn = false) {
	const clean = String(text ?? "").replace(/Not for dashboards/g, "");
	const hits = [];
	for (const w of ZH) if (clean.includes(w)) hits.push(w);
	for (const w of ZH_PHRASES) if (clean.includes(w)) hits.push(w);
	for (const w of META_LABELS) if (clean.includes(w)) hits.push(w);
	if (isEn) {
		const low = clean.toLowerCase();
		for (const w of EN) if (low.includes(w)) hits.push(w);
	}
	return [...new Set(hits)];
}
