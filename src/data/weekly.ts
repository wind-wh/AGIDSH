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
		impactZh: "第一次来，不用先看懂插件目录——选一张卡就能往下走。",
		impactEn: "First visit? Pick the card that matches your blocker.",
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
		impactZh: "挑插件前，先看有没有实测报告；没测过的插件我们只写「暂未评测」。",
		impactEn: "Check for a tested report before installing; untested plugins say so.",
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
		impactZh: "装不上时别再翻十个帖子，先按一页走一遍。",
		impactEn: "Stuck installing? Follow one page instead of ten forum posts.",
		source: "AGIDSH 编辑部",
		verifiedAt: "2026-12-16",
		verifiedBy: "AGIDSH 编辑部",
		link: "start",
	},
];
