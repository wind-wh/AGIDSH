/** 全站 <title> 统一组装（P1-A）：中文 SERP 视觉宽度预算 + 单品牌后缀。
 *  与 deliverables/ops/seo-baseline-20261229/title-desc-formula-check.mjs 同构，单测见 scripts/test-plugin-meta.mjs。
 */
export const BRAND_SUFFIX = " — AGIDSH";
export const DEFAULT_MAIN = "DSH 插件库与 DeepSeek Harness 中文指南";
const TITLE_MAX = 60;

export const vw = (s: string): number =>
	[...s].reduce(
		(a, c) => a + (/[　-鿿＀-￯]/.test(c) ? 1 : /[\s._/-]/.test(c) ? 0.4 : 0.55),
		0,
	);

export const stripBrand = (s: string): string =>
	String(s || "")
		.replace(/\s*(?:[|—–-]\s*AGIDSH|[|—–-]\s*AGI DSH · 探索者)\s*$/i, "")
		.trim();

/** 只按语义分隔符收句或换 shortTitle，禁止在包名内部按 - / _ 截断 */
export function fitMain(raw: string, shortTitle?: string, maxW = 24): string {
	const s = stripBrand(raw);
	if (vw(s) <= maxW) return s;
	const parts = s.split(/(?=[：:，,])|\s+·\s+/).map((p) => p.trim()).filter(Boolean);
	let acc = "";
	for (const p of parts) {
		const next = acc + p;
		if (vw(next) <= maxW) acc = next;
		else break;
	}
	acc = acc.replace(/[，,、：:·\s]+$/, "");
	if (vw(acc) >= 6) return acc;
	if (shortTitle) {
		const st = stripBrand(shortTitle);
		if (vw(st) <= maxW + 6) return st;
	}
	return s;
}

const clampChars = (s: string, max: number) => {
	const cs = [...s];
	return cs.length <= max ? s : cs.slice(0, Math.max(1, max - 1)).join("").trimEnd() + "…";
};

export function buildSeoTitle(opts: {
	title?: string | null;
	siteTitle?: string;
	shortTitle?: string;
	exactTitle?: boolean;
	maxW?: number;
}): string {
	const { title, siteTitle, shortTitle, exactTitle = false, maxW = 24 } = opts;
	if (exactTitle && title) return clampChars(title.trim(), TITLE_MAX);
	const rawMain = !title || title === siteTitle ? DEFAULT_MAIN : title;
	return clampChars(`${fitMain(rawMain, shortTitle, maxW)}${BRAND_SUFFIX}`, TITLE_MAX);
}
