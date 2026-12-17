/** DSH 索引 JSON 构建器（本地数据源）。
 *  TODO(数据源适配)：versions[].source.commit 当前为占位，待接入真实 commit 字段后替换。 */
import type { SiteEntry } from "./site-data";

const CATEGORY_TITLES: Record<string, { en: string; zh: string }> = {
	"session-context": { en: "Sessions & Context", zh: "会话与上下文" },
	"dev-workflow": { en: "Dev Workflow", zh: "开发工作流" },
	"preset-prompt": { en: "Prompts & Skills", zh: "提示词与技能" },
	"client-launcher": { en: "Clients & Launchers", zh: "客户端与启动器" },
	"vision-media": { en: "Vision & Media", zh: "视觉与多媒体" },
	"model-routing": { en: "Models & Routing", zh: "模型与路由" },
	"ui-theme": { en: "UI & Themes", zh: "界面与主题" },
	"notify-remote": { en: "Notifications & Remote", zh: "通知与远程" },
	"approval-security": { en: "Approval & Security", zh: "审批与安全" },
	"memory-knowledge": { en: "Memory & Knowledge", zh: "记忆与知识库" },
	productivity: { en: "Productivity & Tasks", zh: "效率与任务" },
	"subagent-multi": { en: "Subagents & Orchestration", zh: "子代理与编排" },
	"docs-writing": { en: "Docs & Writing", zh: "文档与写作" },
	"search-web": { en: "Search & Web Access", zh: "搜索与联网" },
	"data-analysis": { en: "Data Analysis", zh: "数据分析" },
	"usage-cost": { en: "Usage & Cost", zh: "用量与成本" },
	"market-collection": { en: "Markets & Collections", zh: "市场与合集" },
	"runtime-inject": { en: "Runtime Inject", zh: "运行时注入" },
	"pet-fun": { en: "Pets & Fun", zh: "桌宠与娱乐" },
	"migrate-compat": { en: "Migration & Compatibility", zh: "迁移与兼容" },
	"learn-tutorial": { en: "Learn & Tutorial", zh: "学习与教程" },
	other: { en: "Other", zh: "其他" },
};

export function pluginPath(e: SiteEntry, origin: string, locale = "en"): string {
	const prefix = locale === "zh-CN" ? "/zh-CN" : "";
	const repo = e.repo || e.slug;
	const short = repo.includes("/") ? repo.split("/").pop()! : repo.replace(/^.*?-/, "");
	const owner = e.owner || (repo.includes("/") ? repo.split("/")[0] : "unknown");
	return `${origin}${prefix}/plugins/${owner}/${short}/`;
}

export function buildIndex(plugins: SiteEntry[], origin: string, limit?: number) {
	const list = limit ? plugins.slice(0, limit) : plugins;
	const cats: Record<string, { title: { en: string; zh: string } }> = {};
	for (const p of list) {
		for (const c of p.categories) {
			if (!cats[c]) cats[c] = { title: CATEGORY_TITLES[c] ?? { en: c, zh: c } };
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
				homepage: pluginPath(p, origin, "en"),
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
				},
			};
		}),
	};
}

export const buildTopRank = (plugins: SiteEntry[], origin: string, limit = 200) =>
	buildIndex(plugins, origin, limit);
