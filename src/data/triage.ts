/** 首页「你卡在哪一步？」分诊卡配置（零依赖，编辑可改文案）。href 为无语言前缀的逻辑路径。 */
export type TriageTone = "pink" | "yellow" | "mint" | "purple";

export interface TriageItem {
	key: "install" | "config" | "pick" | "play";
	tone: TriageTone;
	href: string;
	ask: string;
	zh: { title: string; desc: string; cta: string };
	en: { title: string; desc: string; cta: string };
}

export const TRIAGE: TriageItem[] = [
	{
		key: "install",
		tone: "pink",
		href: "start",
		ask: "DeepSeek Harness 装不上怎么办？先说 npx 卡住怎么处理",
		zh: { title: "装不上", desc: "npx 卡住 / Node 版本 / Windows 各种坑", cta: "看 3 分钟跑起来" },
		en: { title: "Can't install", desc: "npx hangs / Node version / Windows quirks", cta: "Start in 3 minutes" },
	},
	{
		key: "config",
		tone: "yellow",
		href: "decisions",
		ask: "DeepSeek Harness 的 API Key 填在哪？输入框一直是灰的",
		zh: { title: "配不好", desc: "API Key 填哪 / 模型连不上 / 输入框是灰的", cta: "看四张判断表" },
		en: { title: "Can't configure", desc: "Where the API key goes / model unreachable / greyed-out input", cta: "Four decision tables" },
	},
	{
		key: "pick",
		tone: "mint",
		href: "plugins",
		ask: "有没有值得先装的 DeepSeek Harness 插件推荐？",
		zh: { title: "不知道装哪个插件", desc: "{total} 条里挑不出来", cta: "按活挑插件" },
		en: { title: "Which plugin?", desc: "Can't pick from {total} entries", cta: "Curated picks" },
	},
	{
		key: "play",
		tone: "purple",
		href: "dsharness-guide/cases/05-creator",
		ask: "DSH 有什么好玩的插件组合或玩法？",
		zh: { title: "玩不转", desc: "能用，但不知道还能怎么玩", cta: "看玩法案例" },
		en: { title: "What else can it do?", desc: "It works — now what?", cta: "See playbooks" },
	},
];
