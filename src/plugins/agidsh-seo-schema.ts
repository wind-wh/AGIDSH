/**
 * V1.60.0 本地原生 EmDash 插件：通过 `page:metadata` hook 接管 `id: "primary"` JSON-LD。
 * - 全站（404 除外）：Organization + WebSite 实体图，统一 logo / alternateName / inLanguage / publisher。
 * - 文章页（pageType === "article"）：修正版 BlogPosting，author 由 Person "AGIDSH Editorial" 统一为 Organization "AGIDSH 编辑部"。
 * - /eval/<code>/：Review（真实可见总分、0–5 量表、itemReviewed 指向插件页）+ 3 级 BreadcrumbList。
 * - /eval/<code>/artifact/：TechArticle + 3 级 BreadcrumbList。
 * 不改 node_modules；每个 id 只输出一次，EmDashHead first-wins 去重，不产生重复 JSON-LD。
 */
import { getPublishedByCode } from "../lib/eval/repo.js";
import { artifactsForCode } from "../data/eval-artifacts.js";
import { chronicleForCode } from "../data/eval-chronicles.js";
import { SITE_ORIGIN } from "../utils/site-data.js";

const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
const LOGO_URL = `${SITE_ORIGIN}/brand/apple-touch-icon.png`;

const ORG = {
	"@type": "Organization",
	"@id": ORG_ID,
	name: "AGIDSH",
	alternateName: ["AGI DSH · 探索者"],
	url: SITE_ORIGIN,
	logo: {
		"@type": "ImageObject",
		"@id": `${SITE_ORIGIN}/#logo`,
		url: LOGO_URL,
		width: 180,
		height: 180,
	},
};

const WEBSITE = {
	"@type": "WebSite",
	"@id": WEBSITE_ID,
	name: "AGI DSH · 探索者",
	alternateName: ["AGIDSH"],
	url: SITE_ORIGIN,
	inLanguage: "zh-CN",
	publisher: { "@id": ORG_ID },
};

const PUBLISHER = {
	"@type": "Organization",
	"@id": ORG_ID,
	name: "AGIDSH",
	url: SITE_ORIGIN,
	logo: { "@id": `${SITE_ORIGIN}/#logo` },
};

const EDITOR = {
	"@type": "Organization",
	name: "AGIDSH 编辑部",
	url: `${SITE_ORIGIN}/about/`,
};

function crumb(pos: number, name: string, item: string) {
	return { "@type": "ListItem", position: pos, name, item };
}

function cleanText(value: any, max = 300): string | undefined {
	if (typeof value !== "string") return undefined;
	const text = value.replace(/\s+/g, " ").trim().slice(0, max);
	return text || undefined;
}

function buildBlogPosting(page: any): Record<string, any> | null {
	if (page.pageType !== "article" || !page.canonical) return null;
	const ogTitle = page.seo?.ogTitle ?? page.pageTitle ?? page.title;
	const description = page.seo?.ogDescription || page.description;
	const ogImage = page.seo?.ogImage || page.image || `${SITE_ORIGIN}/og/default-1200x630.png`;
	const published = page.articleMeta?.publishedTime || undefined;
	const modified = page.articleMeta?.modifiedTime || published;
	return {
		"@type": "BlogPosting",
		"@id": `${page.canonical}#article`,
		headline: ogTitle || undefined,
		description: description || undefined,
		image: ogImage,
		url: page.canonical,
		inLanguage: "zh-CN",
		datePublished: published,
		dateModified: modified,
		author: EDITOR,
		publisher: PUBLISHER,
		mainEntityOfPage: { "@type": "WebPage", "@id": page.canonical },
	};
}

function buildEvalReport(code: string, canonical: string): any[] {
	const report: any = getPublishedByCode(code);
	if (!report || report.isDemo || report.total == null) return [];
	const pluginUrl = report.pluginRef ? `${SITE_ORIGIN}/plugins/${report.pluginRef}/` : canonical;
	const reviewBody = cleanText(report.userSummary || report.summary, 300);
	const review = {
		"@type": "Review",
		"@id": `${canonical}#review`,
		name: `${report.pluginName} 评测报告`,
		url: canonical,
		inLanguage: "zh-CN",
		datePublished: report.publishedAt || report.evaluatedAt || undefined,
		author: EDITOR,
		publisher: PUBLISHER,
		reviewRating: {
			"@type": "Rating",
			ratingValue: Number(report.total),
			bestRating: 5,
			worstRating: 0,
		},
		reviewBody,
		itemReviewed: {
			"@type": "SoftwareApplication",
			"@id": `${pluginUrl}#software`,
			name: report.pluginName,
			url: pluginUrl,
		},
	};
	const breadcrumb = {
		"@type": "BreadcrumbList",
		"@id": `${canonical}#breadcrumb`,
		itemListElement: [
			crumb(1, "首页", `${SITE_ORIGIN}/`),
			crumb(2, "评测方法与报告", `${SITE_ORIGIN}/evaluation/`),
			crumb(3, `${report.pluginName} 评测报告`, canonical),
		],
	};
	return [review, breadcrumb];
}

function buildEvalArtifact(code: string, canonical: string): any[] {
	const report: any = getPublishedByCode(code);
	if (!report || report.isDemo) return [];
	const artifacts = artifactsForCode(code);
	const chronicle = chronicleForCode(code);
	if (!artifacts.length && !chronicle) return [];
	const title = chronicle
		? `评测过程记实：${chronicle.title}`
		: artifacts[0]
			? `实测产物：${artifacts[0].title}`
			: `评测过程记实：${report.pluginName}`;
	const description = cleanText(chronicle?.summary || artifacts[0]?.summary, 200);
	const reportUrl = `${SITE_ORIGIN}/eval/${code}/`;
	const article: Record<string, any> = {
		"@type": "TechArticle",
		"@id": `${canonical}#article`,
		headline: title,
		description,
		url: canonical,
		inLanguage: "zh-CN",
		datePublished: chronicle?.startedAt || artifacts[0]?.generatedAt || undefined,
		author: EDITOR,
		publisher: PUBLISHER,
		mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
	};
	if (artifacts[0]?.poster) article.image = `${SITE_ORIGIN}${artifacts[0].poster}`;
	const breadcrumb = {
		"@type": "BreadcrumbList",
		"@id": `${canonical}#breadcrumb`,
		itemListElement: [
			crumb(1, "首页", `${SITE_ORIGIN}/`),
			crumb(2, `${report.pluginName} 评测报告`, reportUrl),
			crumb(3, chronicle ? "评测过程记实" : "实测产物", canonical),
		],
	};
	return [article, breadcrumb];
}

export function createPlugin() {
	return {
		id: "agidsh-seo-schema",
		version: "1.0.0",
		capabilities: [],
		admin: {},
		storage: {},
		hooks: {
			"page:metadata": {
				pluginId: "agidsh-seo-schema",
				priority: 100,
				timeout: 5000,
				dependencies: [],
				errorPolicy: "continue",
				exclusive: false,
				handler: ({ page }: { page: any }) => {
				// 404 页与预览态不输出任何结构化数据（Base 通过 omitSiteSchema 置空 siteName）
				if (!page?.siteName || !page?.canonical || page.preview) return [];
				const out: any[] = [];
				const graph: any[] = [ORG, WEBSITE];
				const blogPosting = buildBlogPosting(page);
				if (blogPosting) graph.push(blogPosting);
				out.push({
					kind: "jsonld",
					id: "primary",
					graph: { "@context": "https://schema.org", "@graph": graph },
				});

				const path = String(page.path || "").replace(/\/+$/, "") || "/";
				const evalMatch = /^\/eval\/([^/]+)$/.exec(path);
				const artifactMatch = /^\/eval\/([^/]+)\/artifact$/.exec(path);
				if (evalMatch) {
					for (const node of buildEvalReport(decodeURIComponent(evalMatch[1]), page.canonical)) {
						out.push({ kind: "jsonld", id: `eval-${node["@type"].toLowerCase()}`, graph: { "@context": "https://schema.org", ...node } });
					}
				} else if (artifactMatch) {
					for (const node of buildEvalArtifact(decodeURIComponent(artifactMatch[1]), page.canonical)) {
						out.push({ kind: "jsonld", id: `artifact-${node["@type"].toLowerCase()}`, graph: { "@context": "https://schema.org", ...node } });
					}
				}
					return out;
				},
			},
		},
	};
}
