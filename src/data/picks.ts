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
	updatedAt: "2026-12-17",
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
	scenarios: [
		{
			key: "writing",
			zh: "场景包 · 写作与内容",
			en: "Scenario pack · Writing & content",
			descZh: "从公文、小说到风格蒸馏与近期调研，先把「写得出、写得像」解决。",
			descEn: "From official documents and fiction to style distillation and recent-info research.",
			items: [
				{ slug: "alchaincyf-nuwa-skill", noteZh: "把一个人的思维方式与表达习惯蒸馏成可调用技能——写文案、改稿前先用它定调。", noteEn: "Distill someone's thinking and writing style into a reusable skill." },
				{ slug: "mvanhorn-last30days-skill", noteZh: "跨 Reddit / X / HN 等平台的近期信息调研，写选题或追热点前先让它扫一遍。", noteEn: "Recent-info research across Reddit, X, HN and more." },
				{ slug: "zenstory-ai-oh-story-dsh", noteZh: "网文、短剧、小说改游戏与视频解说的创作工作台，写长篇的可以看这条。", noteEn: "Creation workbench for web novels, short dramas and story adaptation." },
				{ slug: "linhut-gongwen-skill", noteZh: "按 GB/T 9704 公文格式做写作、格式检查与修订，体制内材料场景对口。", noteEn: "Official-document writing and GB/T 9704 format checks." },
			],
		},
		{
			key: "design",
			zh: "场景包 · 设计与图表",
			en: "Scenario pack · Design & diagrams",
			descZh: "从架构图到可交付的设计稿，先出图，再谈审美。",
			descEn: "From architecture diagrams to deliverable design files — get something on screen first.",
			items: [
				{ slug: "alchaincyf-huashu-design", noteZh: "网页 / App 原型 / 信息图 / 可编辑 PPTX，一句话出可交付设计。", noteEn: "One prompt to deliverable designs: web, app, infographics, PPTX." },
				{ slug: "tt-a1i-archify", noteZh: "架构图、时序图、数据流图，带交互的独立 HTML，可验证可导出。", noteEn: "Architecture, sequence and data-flow diagrams as verifiable HTML." },
				{ slug: "op7418-dsh-guizang-design", noteZh: "网页 PPT、图文卡片、排版与去 AI 味，一套中文设计系统。", noteEn: "Web PPT, card graphics, typography and de-AI-flavor styling." },
			],
		},
		{
			key: "memory",
			zh: "场景包 · 记忆与上下文",
			en: "Scenario pack · Memory & context",
			descZh: "跨会话记住项目与人，不想每次从头解释，就先装一个。",
			descEn: "Remember projects across sessions so you don't explain everything again.",
			items: [
				{ slug: "rohitg00-agentmemory", noteZh: "持久记忆引擎：记住项目约定、历史决策，下次会话直接接着干。", noteEn: "Persistent memory for projects and decisions across sessions." },
				{ slug: "omdsh-dev-dsh-mnemon", noteZh: "三层记忆控制平面：运行时上下文、项目文档检索、长期记忆与 WebUI。", noteEn: "Three-layer memory control plane with searchable docs and WebUI." },
				{ slug: "csyangwen-dsh-memory-evolve", noteZh: "跨会话长期记忆 + 后台自我进化，带技能管理与会话搜索。", noteEn: "Long-term memory with background self-evolution and session search." },
			],
		},
		{
			key: "automation",
			zh: "场景包 · 自动化与浏览器",
			en: "Scenario pack · Automation & browser",
			descZh: "让 Agent 真的动手：开浏览器、发通知、断网自动续跑。",
			descEn: "Let the agent act: drive the browser, ping you on desktop, resume interrupted runs.",
			items: [
				{ slug: "tencent-browserskill", noteZh: "让 AI 直接操作你已登录的真实浏览器，不用重新登录。", noteEn: "Let the agent drive your real logged-in browser." },
				{ slug: "chromoany-dsh-notify-me", noteZh: "任务需要你操作或回复完成时弹系统通知 + 提示音 + 标签页标题。", noteEn: "Desktop alerts, sounds and tab titles when a run finishes or needs you." },
				{ slug: "hsiangnianian-dsh-auto-continue", noteZh: "网络抖动导致请求中断时自动发送「继续」，带退避和浏览器通知。", noteEn: "Auto-continues interrupted runs with backoff and notifications." },
			],
		},
		{
			key: "remote",
			zh: "场景包 · 远程与多端渠道",
			en: "Scenario pack · Remote & channels",
			descZh: "不在电脑前也能干活：桌面客户端、Web 聚合、P2P 远程与 IM 渠道。",
			descEn: "Work away from the desk: desktop client, web aggregation, P2P remote access and IM channels.",
			items: [
				{ slug: "anywhere-labs-dsh-desktop", noteZh: "社区桌面客户端：插件市场、引导页、多平台安装包，不想开终端可以看它。", noteEn: "Community desktop client with plugin market and onboarding." },
				{ slug: "zhu1090093659-dsh-web", noteZh: "Web 端插件聚合生态：任务看板、皮肤、宠物与移动端入口。", noteEn: "Web plugin ecosystem: task board, skins and mobile entry." },
				{ slug: "liguobao-ds-harness-remote", noteZh: "P2P 端到端加密远程访问，用手机或浏览器连回本机 DSH 工作区。", noteEn: "P2P remote access to your local DSH workspace from phone or web." },
				{ slug: "xmanrui-dsh-im", noteZh: "把飞书、微信、钉钉、Telegram 等 IM 机器人接进 DSH，手机上也能下任务。", noteEn: "Connect Lark, WeChat, DingTalk, Telegram and more IM bots to DSH." },
			],
		},
	],
	newStars: [
		{ slug: "kunkundi-crossdesk", noteZh: "轻量跨平台远程桌面，支持 Web 客户端访问——想随时连回本机可以留意。", noteEn: "Lightweight cross-platform remote desktop with web client access." },
		{ slug: "evermind-ai-everos", noteZh: "本地优先、Markdown 原生的可移植记忆层，记忆方向的新面孔。", noteEn: "Local-first, Markdown-native portable memory layer for agents." },
		{ slug: "lipu-jpg-openwrite", noteZh: "OpenWrite 的小说创作插件：统一创作 Agent、56 个小说工具与审稿 DAG。", noteEn: "OpenWrite novel-writing plugin with 56 tools and a review DAG." },
		{ slug: "zseven-w-openpencil", noteZh: "开源 AI 原生矢量设计工具，支持并发 Agent Teams，要动真格改稿时看它。", noteEn: "Open-source AI-native vector design tool with concurrent agent teams." },
		{ slug: "sunchaokun-ppt-design-skill", noteZh: "面向演示设计场景的 PPT 技能，强调精确控制与可编辑 PPTX。", noteEn: "PPT design skill focused on precise control and editable PPTX." },
		{ slug: "xcisxc29-dsh-wechat", noteZh: "给 DSH 接一条微信通道，小体量但方向实用。", noteEn: "A WeChat channel for DeepSeek Harness — small but practical." },
	],
};
