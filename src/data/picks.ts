/** 精选插件三榜配置（编辑提名；徽章由评测数据现算，无 published 报告一律显示「编辑提名 · 待评测」）。 */
export interface PickItem {
	slug: string;
	noteZh: string;
	noteEn: string;
}

export interface PickScenario {
	key: string;
	zh: string;
	en: string;
	descZh: string;
	descEn: string;
	items: PickItem[];
}

export const PICKS_META = {
	updatedAt: "2026-12-16",
	verifiedBy: "AGIDSH 编辑部",
};

export const PICKS: {
	mustHave: PickItem[];
	scenarios: PickScenario[];
	newStars: PickItem[];
} = {
	mustHave: [
		{ slug: "tt-a1i-archify", noteZh: "架构 / 图表生成类技能，社区星标靠前。", noteEn: "Architecture & diagram generation skill." },
		{ slug: "anywhere-labs-dsh-desktop", noteZh: "DSH 桌面客户端，不想一直开终端可以看它。", noteEn: "Desktop client for DSH." },
		{ slug: "ebony-vinyl-dsh-our-free-model", noteZh: "模型接入 / 免费额度相关，讨论度高。", noteEn: "Model access & free-tier helper." },
		{ slug: "alchaincyf-nuwa-skill", noteZh: "提示词 / 技能类，编辑提名。", noteEn: "Prompt & skill package." },
		{ slug: "alchaincyf-huashu-design", noteZh: "设计向技能包，适合做视觉产出。", noteEn: "Design-oriented skill pack." },
		{ slug: "dsh-market-dsh-market", noteZh: "插件市场 / 发现入口，装完更好逛。", noteEn: "Plugin market / discovery entry." },
		{ slug: "rohitg00-agentmemory", noteZh: "记忆类插件，给 Agent 加长期记忆。", noteEn: "Long-term memory for your agent." },
		{ slug: "mvanhorn-last30days-skill", noteZh: "近期信息 / 调研类技能。", noteEn: "Research & recent-info skill." },
		{ slug: "zhu1090093659-dsh-web", noteZh: "Web 端相关，浏览器里用 DSH。", noteEn: "Web-related companion for DSH." },
		{ slug: "tencent-browserskill", noteZh: "浏览器操作能力，来自腾讯。", noteEn: "Browser automation skill by Tencent." },
	],
	scenarios: [],
	newStars: [],
};
