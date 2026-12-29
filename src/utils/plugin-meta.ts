/** 插件详情页 Title / Description / OG 统一生成器（P1-A）。
 *  纯函数、确定性，供 PluginPage.astro 与 scripts/test-plugin-meta.mjs 共用。
 *  文案规则与 scripts/copy-rules.mjs 的 ZH_PHRASES + META_LABELS 保持逐条同步（单测断言）。
 */
const HYPE_RE = /全网最强|最强|第一|首个|最实用|神器|无敌|吊打|必备|必装|天花板/;
/** 硬规定 12 短语黑名单（与 scripts/copy-rules.mjs 的 ZH_PHRASES + META_LABELS 完全一致） */
export const BANNED_COPY: readonly string[] = [
	"适合谁", "不适合谁", "适合人群", "适合小团队", "适合中小企业", "适合个人开发者",
	"建议选择", "建议安装", "建议优先", "建议大家", "建议直接",
	"替代品推荐",
	"一句话总结", "一句话概括", "一句话结论",
];
const BANNED_COPY_RE = new RegExp(BANNED_COPY.join("|"));
const brandless = (s: string) => s.replace(/DeepSeek|Harness|AGIDSH|DSH/gi, "").replace(/\s+/g, "");

/** 中文 SERP 半角宽 150 ≈ 视觉宽度 vw 75（CJK=1、ASCII=0.55） */
function descVw(s: string): number {
	return [...s].reduce((a, c) => a + (/[　-鿿＀-￯]/.test(c) ? 1 : /[\s._/-]/.test(c) ? 0.4 : 0.55), 0);
}

/** 未闭合括号残段裁切：上游 README 简介被截断时常见「由 Genca（缙嘉集团」 */
function trimDanglingParen(text: string): string {
	let open = -1, depth = 0;
	for (let i = 0; i < text.length; i++) {
		const c = text[i];
		if (c === "（" || c === "(") {
			if (depth === 0) open = i;
			depth++;
		} else if (c === "）" || c === ")") {
			depth = Math.max(0, depth - 1);
			if (depth === 0) open = -1;
		}
	}
	if (open < 0) return text;
	const comma = text.lastIndexOf("，", open);
	return (comma > 20 ? text.slice(0, comma) : text.slice(0, open)).replace(/[，、\s]+$/, "");
}

function lcsLen(a: string, b: string): number {
	let best = 0;
	const dp = new Array(b.length + 1).fill(0);
	for (let i = 1; i <= a.length; i++) {
		for (let j = b.length; j >= 1; j--) {
			if (a[i - 1] === b[j - 1]) {
				dp[j] = dp[j - 1] + 1;
				if (dp[j] > best) best = dp[j];
			} else dp[j] = 0;
		}
	}
	return best;
}

/** 上游简介清洗：剥装饰与口号、按原子分句语义去重、在安全标点边界收句。 */
export function cleanSourceDesc(raw: string | null | undefined, maxLen = 76): string {
	const s = String(raw || "")
		.replace(/<[^>]+>/g, " ")
		.replace(/\[([^\]]*)\]\([^)]+\)/g, "$1")
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/`([^`]+)`/g, "$1")
		.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
		.replace(/[→←↗↘✓✔★☆]/g, " ")
		.replace(/\s+/g, " ").trim();
	const segs = s.split(/\s*(?:。|；|;|——?|｜|\||·)\s*/).map((x) => x.trim()).filter(Boolean);
	const atomic = segs.flatMap((seg) =>
		seg.split(/[，,]/).map((x) => x.trim()).filter((p) => p && !HYPE_RE.test(p) && !BANNED_COPY_RE.test(p)),
	);
	const kept: string[] = [];
	for (const piece of atomic) {
		const bp = brandless(piece);
		const dup = kept.some((k) => {
			const bk = brandless(k);
			const l = lcsLen(bk, bp);
			return l >= 4 && l / Math.max(1, Math.min(bk.length, bp.length)) >= 0.45;
		});
		if (!dup) kept.push(piece);
	}
	const joined = kept.join("，");
	if ([...joined].length <= maxLen) return trimDanglingParen(joined);

	let paren = 0, bestCut = -1;
	const limit = Math.min(joined.length, maxLen);
	for (let i = 0; i < limit; i++) {
		if (joined[i] === "（" || joined[i] === "(") paren++;
		if (joined[i] === "）" || joined[i] === ")") paren = Math.max(0, paren - 1);
		if (i < 30 || joined[i] !== "，" || paren !== 0) continue;
		const rest = joined.slice(i + 1);
		if (rest.length < 10) continue;
		if (/^(即可|从而|便可|也能|并可|进而|才能|并|可)/.test(rest)) continue;
		const prevStart = Math.max(joined.lastIndexOf("，", i - 1), joined.lastIndexOf("。", i - 1)) + 1;
		if (i - prevStart < 6) continue;
		bestCut = i;
	}
	if (bestCut >= 30) return trimDanglingParen(joined.slice(0, bestCut).replace(/[，、\s]+$/, ""));
	return trimDanglingParen(kept[0] || "");
}

const hashMod3 = (s: string) => {
	let h = 0;
	for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
	return Math.abs(h) % 3;
};

/** 105 码点封顶：优先在句号/逗号边界收尾，不硬切单词或括号。 */
function clampDesc(s: string, max = 105): string {
	if ([...s].length <= max) return trimDanglingParen(s);
	const cs = [...s].slice(0, max - 1);
	let cut = -1;
	for (let i = cs.length - 1; i >= 40; i--) {
		if (cs[i] === "。" || cs[i] === "；" || cs[i] === "，") { cut = i + (cs[i] === "，" ? 0 : 1); break; }
	}
	let out = trimDanglingParen(cut > 0 ? cs.slice(0, cut).join("") : cs.join(""));
	out = out.replace(/[，、；,;\s]+$/, "");
	return out.endsWith("。") || out.endsWith("；") ? out : `${out}。`;
}

export interface PluginMetaInput {
	slug: string;
	title?: string | null;
	description?: string | null;
	repo?: string | null;
	sourceUrl?: string | null;
	catZh?: string | null;
	previewStorageKey?: string | null;
	oneLinerZh?: string | null;
	hasL1?: boolean;
	l0Label?: string | null;
	/** 由调用方从 src/utils/site-data.ts 注入 SITE_ORIGIN，避免重复硬编码域名 */
	siteOrigin: string;
}

export function buildPluginMeta(input: PluginMetaInput): {
	title: string;
	description: string;
	ogImage: string | null;
} {
	const pkgName = String(input.title || input.slug || "").trim() || input.slug;
	const catZh = input.catZh && input.catZh !== "其他" ? input.catZh : "";
	const cleanDesc = cleanSourceDesc(input.description ?? "");
	const repoShort = String(input.repo || input.sourceUrl || "")
		.replace(/^https?:\/\/(?:www\.)?github\.com\//i, "")
		.replace(/\.git$/i, "")
		.replace(/^\/+|\/+$/g, "");
	const facts: string[] = [];
	if (input.hasL1) facts.push("附站内真机评测报告与过程记实");
	if (input.l0Label) facts.push(`L0 静态体检标签为${input.l0Label}`);
	const factSuffix = facts.join("，");

	// Title：精选有已过文案门禁的中文功能短语且足够短时并入主标题，其余统一「包名：类目插件说明」
	const phrase = input.oneLinerZh && [...input.oneLinerZh].length <= 14
		? String(input.oneLinerZh).replace(/[，。、；：]/g, "").trim()
		: "";
	const mainTitle = phrase
		? `${pkgName}：${phrase}`
		: `${pkgName}：${catZh ? `${catZh}插件说明` : "插件档案"}`;

	// Description：稳定句式 A/B/C（hash(slug) % 3），绝不回落全站 33 字口号
	let desc = "";
	if (cleanDesc) {
		const template = hashMod3(input.slug);
		const tail = factSuffix ? `。${factSuffix}` : "。";
		if (template === 0) {
			desc = `${cleanDesc}。归入${catZh || "插件"}分类，对应包名 ${pkgName}${repoShort ? `，源码仓库 ${repoShort}` : ""}${tail}`;
		} else if (template === 1) {
			desc = `${catZh ? `${catZh}类 DSH 插件` : "DSH 插件"} ${pkgName}：${cleanDesc}${factSuffix ? `，${factSuffix}` : ""}。`;
		} else {
			desc = `${cleanDesc}。页面整理 ${pkgName} 的功能说明、来源仓库与${catZh || "插件"}分类信息${factSuffix ? `，${factSuffix}` : ""}。`;
		}
	} else {
		desc = `${pkgName} 的 DeepSeek Harness 插件档案，整理${catZh || "插件"}分类信息、源码仓库、安装说明与静态体检记录${factSuffix ? `，${factSuffix}` : ""}。`;
	}
	// V1.61.0：目标 SERP 半角宽 150 ≈ vw 75，按真实事实逐项补足（不编造、不重复、≤105 码点）
	if (descVw(desc) < 75) {
		const extra: string[] = [
			repoShort && !desc.includes(repoShort) ? `源码仓库 ${repoShort}` : "",
			catZh && !desc.includes(catZh) ? `归入${catZh}分类` : "",
			input.hasL1 && !desc.includes("真机评测报告") ? "附站内真机评测报告与过程记实" : "",
			input.l0Label && !desc.includes(input.l0Label) ? `L0 静态体检标签为${input.l0Label}` : "",
			"分类为标签命中，各项数字不相加",
		].filter(Boolean) as string[];
		for (const piece of extra) {
			if (descVw(desc) >= 75) break;
			if ([...desc].length + [...piece].length + 2 > 105) break;
			const lastDot = desc.lastIndexOf("。");
			const head = lastDot >= 0 ? desc.slice(0, lastDot) : desc;
			const tail = lastDot >= 0 ? "。" : "";
			desc = `${head.replace(/[，、；]+$/, "")}，${piece}${tail}`;
		}
	}
	desc = clampDesc(desc);

	const ogImage = input.previewStorageKey
		? `${input.siteOrigin}/_emdash/api/media/file/${encodeURIComponent(input.previewStorageKey)}`
		: null;

	return { title: mainTitle, description: desc, ogImage };
}
