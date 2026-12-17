/** 全站数据获取：供 sitemap / index.json / top-rank.json 等端点使用 */
import { getEmDashCollection } from "emdash";

export type SiteEntry = {
	slug: string;
	title: string;
	description: string;
	repo: string | null;
	owner: string | null;
	stars: number;
	license: string | null;
	pluginKind: string | null;
	categories: string[];
	lastPush: string | null;
	locale: string;
};

/** 分页拉全量英文插件条目（按星标降序） */
export async function fetchAllPlugins(): Promise<SiteEntry[]> {
	const out: SiteEntry[] = [];
	let cursor: string | undefined;
	for (let i = 0; i < 40; i++) {
		const r: any = await getEmDashCollection("plugins", {
			locale: "en",
			limit: 500,
			...(cursor ? { cursor } : {}),
			orderBy: { stars: "desc" },
		});
		const entries = r.entries ?? [];
		for (const e of entries) {
			const d: any = e.data ?? {};
			let cats: string[] = [];
			try {
				cats = typeof d.categories === "string" ? JSON.parse(d.categories) : d.categories ?? [];
			} catch {
				cats = [];
			}
			out.push({
				slug: e.slug,
				title: d.title ?? e.slug,
				description: d.description ?? "",
				repo: d.repo ?? null,
				owner: d.owner ?? null,
				stars: Number(d.stars ?? 0),
				license: d.license ?? null,
				pluginKind: d.plugin_kind ?? null,
				categories: Array.isArray(cats) ? cats : [],
				lastPush: d.last_push ?? null,
				locale: e.locale ?? "en",
			});
		}
		cursor = r.nextCursor ?? r.cursor ?? undefined;
		if (!cursor || !entries.length) break;
	}
	return out;
}

/** 站点最终对外域名（上线后即本站自身） */
export const SITE_ORIGIN = "https://www.agidsh.com";

/** 由本地 slug（形如 owner-repo）推出线上形态 /plugins/<owner>/<repo>/ */
export function pluginPath(e: SiteEntry, locale = "en"): string {
	const prefix = locale === "zh-CN" ? "/zh-CN" : "";
	const repo = e.repo || e.slug;
	const short = repo.includes("/") ? repo.split("/").pop()! : repo.replace(/^.*?-/, "");
	const owner = e.owner || (repo.includes("/") ? repo.split("/")[0] : "unknown");
	return `${prefix}/plugins/${owner}/${short}/`;
}
