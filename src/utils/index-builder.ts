/** DSH 索引 JSON 构建器（本地数据源）。
 *  TODO(数据源适配)：versions[].source.commit 当前为占位，待接入真实 commit 字段后替换。 */
import type { SiteEntry } from "./site-data";
import { l2Label } from "../data/taxonomy";

export function pluginPath(e: SiteEntry, origin: string): string {
	// 中文单语站：无语言前缀，直链真实 slug（旧 /plugins/{owner}/{short}/ 会 301 中转）
	return `${origin}/plugins/${e.slug}/`;
}

export function buildIndex(plugins: SiteEntry[], origin: string, limit?: number, curation?: Record<string, string>) {
	const list = limit ? plugins.slice(0, limit) : plugins;
	const cats: Record<string, { title: { en: string; zh: string } }> = {};
	for (const p of list) {
		for (const c of p.categories) {
			if (!cats[c]) cats[c] = { title: { en: l2Label(c, "en"), zh: l2Label(c, "zh-CN") } };
		}
	}
	return {
		format: 1,
		title: { en: "AGI DSH · Plugin Hub", zh: "AGI DSH · 插件市场" },
		description: {
			en: "Community DeepSeek Harness plugins indexed at agidsh.com.",
			zh: "agidsh.com 收录的 DeepSeek Harness 社区插件。",
		},
		metadata: {
			categories: cats,
			sortKeys: { stars: "Stars", updated: "Recently updated", name: "Name" },
		},
		plugins: list.map((p) => {
			const repoUrl = p.repo ? `https://github.com/${p.repo}` : p.slug;
			const short = p.repo?.includes("/") ? p.repo.split("/").pop()! : p.slug;
			return {
				name: short,
				title: { en: p.title, zh: p.title },
				author: p.owner ?? "unknown",
				homepage: pluginPath(p, origin),
				repository: { url: repoUrl },
				versions: [
					{
						version: "0.0.0",
						publishTimestamp: p.lastPush ? Math.floor(new Date(p.lastPush).getTime() / 1000) : 0,
						source: {
							type: "git",
							url: repoUrl,
							commit: "TODO_PENDING_DATA_SOURCE_ADAPTER",
						},
					},
				],
				description: { en: p.description, zh: p.description },
				metadata: {
					category: p.categories[0] ?? "other",
					keywords: p.categories.slice(),
					sortKeys: { stars: p.stars },
					...(curation && curation[p.slug] ? { curated: true, scene: curation[p.slug] } : {}),
				},
			};
		}),
	};
}

export const buildTopRank = (plugins: SiteEntry[], origin: string, limit = 200) =>
	buildIndex(plugins, origin, limit);
