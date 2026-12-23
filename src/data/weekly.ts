/** 首页「本周更新」手工配置（3–5 条；没有真实来源时宁可不填，不编）。 */
export interface WeeklyItem {
	date: string;
	titleZh: string;
	titleEn: string;
	summaryZh: string;
	summaryEn: string;
	impactZh: string;
	impactEn: string;
	source: string;
	verifiedAt: string;
	verifiedBy: string;
	link: string; // 逻辑路径（无语言前缀）或 http(s)
}

export const WEEKLY: WeeklyItem[] = [
	{
		date: "2026-12-16",
		titleZh: "「从这里玩转」首页改版：先选你卡在哪一步",
		titleEn: "Homepage revamp: start from where you're stuck",
		summaryZh: "首页新增分诊四卡、玩转四步、编辑精选与「问小鱼」入口。",
		summaryEn: "New triage cards, a four-step route, editor picks and a 'Ask the fish' entry.",
		impactZh: "首页结构：四张分诊卡、玩转四步、最近更新的精选与问小鱼入口。",
		impactEn: "Homepage structure: four triage cards, a four-step route, recently updated picks and an Ask-the-fish entry.",
		source: "AGIDSH 编辑部",
		verifiedAt: "2026-12-16",
		verifiedBy: "AGIDSH 编辑部",
		link: "/",
	},
	{
		date: "2026-12-16",
		titleZh: "TRACE-DSH 插件评测体系上线：方法公开，评分有证据",
		titleEn: "TRACE-DSH evaluation is live: open method, evidence-backed scores",
		summaryZh: "五维 20 项、硬门槛封顶、每个分数挂证据；插件详情页新增「评测报告」Tab。",
		summaryEn: "Five dimensions, 20 items, hard gates and evidence for every score; plugin pages get an evaluation tab.",
		impactZh: "插件详情页有评测报告 Tab；未评测插件显示「暂未评测」。",
		impactEn: "Plugin pages have an evaluation tab; untested plugins show 'not evaluated'.",
		source: "AGIDSH 编辑部",
		verifiedAt: "2026-12-16",
		verifiedBy: "AGIDSH 编辑部",
		link: "evaluation",
	},
	{
		date: "2026-12-16",
		titleZh: "新页「3 分钟跑起来」：Windows / macOS 按步骤复制命令",
		titleEn: "New page: get DSH running in 3 minutes",
		summaryZh: "每一步带「看到这个就对了」的验收点，卡住了可以直接问小鱼。",
		summaryEn: "Each step has a 'what you should see' checkpoint, plus an Ask-the-fish fallback.",
		impactZh: "每一步附「看到这个」验收点与问小鱼入口。",
		impactEn: "Each step has a 'what you should see' checkpoint plus an Ask-the-fish entry.",
		source: "AGIDSH 编辑部",
		verifiedAt: "2026-12-16",
		verifiedBy: "AGIDSH 编辑部",
		link: "start",
	},
];
