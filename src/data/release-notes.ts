/**
 * DSH 动态（Release Radar）编辑部内容层：
 *   官方 GitHub Releases 原文由 scripts/fetch-releases.mjs 自动同步；
 *   这里的「影响解读」是本站编辑部按版本手写的判断（谁受影响 / 变了什么 / 要做什么），
 *   未覆盖的早期版本走默认兜底，不编造。
 */
export interface ReleaseImpact {
	whoZh: string;
	whoEn: string;
	whatZh: string;
	whatEn: string;
	actZh: string;
	actEn: string;
}

export interface ReleaseNote {
	headlineZh: string;
	headlineEn: string;
	verdictZh: string;
	verdictEn: string;
	upgradeZh: string;
	upgradeEn: string;
	tagsZh: string[];
	tagsEn: string[];
	impacts: ReleaseImpact[];
}

export interface ReleaseRec {
	tag: string;
	version: string;
	name: string;
	htmlUrl: string;
	publishedAt: string;
	prerelease: boolean;
	introZh: string;
	introEn: string;
	sectionsZh: { key: string; title: string; items: { text: string; credits: string[] }[] }[];
	sectionsEn: { key: string; title: string; items: { text: string; credits: string[] }[] }[];
	compareUrl: string;
	fetchedAt: string;
}

export const RELEASE_CATS: Record<string, { zh: string; en: string }> = {
	features: { zh: "新增功能", en: "New features" },
	improvements: { zh: "体验优化", en: "Improvements" },
	fixes: { zh: "问题修复", en: "Bug fixes" },
	chores: { zh: "其他变更", en: "Chores" },
	breaking: { zh: "破坏性变更", en: "Breaking changes" },
	other: { zh: "其他", en: "Other" },
};

export const RELEASE_NOTES: Record<string, ReleaseNote> = {
	"0.3.0-rc.4": {
		headlineZh: "Bash 工具可以省略 description，命令照样直接跑",
		headlineEn: "Bash tool runs even when description is omitted",
		verdictZh: "只有一条参数兼容性改动，低风险补丁：日常用 Bash 的直接升即可。",
		verdictEn: "A single parameter-compatibility tweak and a low-risk patch: Bash users can take it now.",
		upgradeZh: "建议升级",
		upgradeEn: "Recommended",
		tagsZh: ["补丁版", "低风险"],
		tagsEn: ["Patch", "Low risk"],
		impacts: [
			{
				whoZh: "每天让 DSH 跑命令的人",
				whoEn: "Anyone running commands through DSH daily",
				whatZh: "官方放宽 Bash 工具参数兼容性：执行时省略 `description` 参数也能直接运行命令。",
				whatEn: "Bash tool parameter compatibility is relaxed: commands run directly when `description` is omitted at execution time.",
				actZh: "升级后旧调用不受影响；之前为了凑参数写的占位 description 可以去掉。",
				actEn: "Existing calls keep working; placeholder descriptions added only for parameter validation can be dropped.",
			},
			{
				whoZh: "写 Skill / 自动化脚本的作者",
				whoEn: "Skill and automation authors",
				whatZh: "少传一个字段，脚本调用 Bash 时更不容易卡在参数校验。",
				whatEn: "One less field to pass, so scripted Bash calls are less likely to fail parameter validation.",
				actZh: "仍建议保留简短 description：轨迹里一眼能看懂这条命令在干嘛。",
				actEn: "Still keep a short description when possible — it makes agent traces readable.",
			},
		],
	},
	"0.3.0-rc.3": {
		headlineZh: "自动电脑操作（CUA）默认启用，Windows / macOS 多修了一轮",
		headlineEn: "Computer Use (CUA) is enabled by default, with Windows/macOS fixes",
		verdictZh: "想尝鲜「让 DSH 动电脑」就升；默认启用 CUA 意味着权限边界要先想清楚。",
		verdictEn: "Take it to try computer use; CUA is on by default, so think about its permission boundary first.",
		upgradeZh: "按需升级",
		upgradeEn: "Selective",
		tagsZh: ["默认行为变化", "谨慎"],
		tagsEn: ["Default changed", "Caution"],
		impacts: [
			{
				whoZh: "普通用户 / 尝鲜党",
				whoEn: "Everyday users and early adopters",
				whatZh: "CUA 插件默认启用，并改进了智能体与用户引导；投屏预览会显示虚拟指针，能看到移动轨迹和点击位置。",
				whatEn: "CUA is enabled by default with better agent/user guidance; the screen-cast preview shows a virtual pointer with movement and click positions.",
				actZh: "第一次让 DSH 操作电脑时，留意授权范围；不需要可在插件页关掉 CUA。",
				actEn: "Watch the permission scope the first time it drives your computer; disable CUA from the plugins page if you don't need it.",
			},
			{
				whoZh: "Windows / macOS 桌面用户",
				whoEn: "Windows and macOS desktop users",
				whatZh: "修复 Windows CUA 失败/取消时按键和鼠标未释放、误把 UWP 临时窗口当操作窗口、截图缩放误报；修复 macOS 截图选中虚拟指针或提示面板。",
				whatEn: "Fixes Windows CUA stuck keys/buttons after fail or cancel, UWP transient windows and scaled-capture false errors; fixes macOS captures picking the virtual pointer or hint panel.",
				actZh: "之前遇到过 CUA 卡键或截图异常，升级后重试。",
				actEn: "If you hit stuck keys or bad captures before, retry after upgrading.",
			},
			{
				whoZh: "用聊天模式 + 插件的人",
				whoEn: "Chat-mode users with plugins enabled",
				whatZh: "修复聊天模式启用插件时额外带入非预期工具的问题。",
				whatEn: "Fixes Chat mode bringing unexpected extra tools when plugins are enabled.",
				actZh: "聊天模式的工具列表会更干净，无需改配置。",
				actEn: "Chat mode gets a cleaner tool list with no config change.",
			},
		],
	},
	"0.3.0-rc.2": {
		headlineZh: "Computer Use 上架插件页，官方给了 cua-mcp 起步模板",
		headlineEn: "Computer Use moves into the plugins page, plus an official `cua-mcp` profile",
		verdictZh: "需要电脑操作或想接 MCP 的再开；只聊天写代码的可以跳过。",
		verdictEn: "Turn it on if you want computer use or MCP; pure chat/coding users can skip.",
		upgradeZh: "按需升级",
		upgradeEn: "Selective",
		tagsZh: ["功能新增", "按需"],
		tagsEn: ["Feature", "Optional"],
		impacts: [
			{
				whoZh: "想让 DSH 操作电脑的人",
				whoEn: "People who want DSH to operate the computer",
				whatZh: "Computer Use 可在插件页「内置插件配置」开启；npm 分发的辅助程序已签名。",
				whatEn: "Computer Use can be enabled from Built-in plugin configuration on the plugins page; the npm-distributed helper is signed.",
				actZh: "在插件页找到内置插件配置再开启；这是后续 rc.3 默认启用的前置版本。",
				actEn: "Enable it from Built-in plugin configuration; this is the prerequisite release before rc.3 turns it on by default.",
			},
			{
				whoZh: "旧 profile 启动失败的用户",
				whoEn: "Users whose legacy profiles failed to start",
				whatZh: "兼容旧版 profile 中弃用的 `agents` 配置导致的启动失败；修复会话面板展开异常。",
				whatEn: "Fixes startup failures from deprecated `agents` config in legacy profiles and unexpected session panel expansion.",
				actZh: "旧配置可直接升级，不必手改 profile。",
				actEn: "Old profiles can upgrade directly without hand-editing.",
			},
			{
				whoZh: "想直接接 MCP 的尝鲜者",
				whoEn: "MCP early adopters",
				whatZh: "官方提供 `cua-mcp` 模板，可通过 `dsh --profile cua-mcp` 直接启动。",
				whatEn: "An official `cua-mcp` profile template launches directly with `dsh --profile cua-mcp`.",
				actZh: "把 profile 名换掉即可试用；排错仍可查本站排错手册。",
				actEn: "Swap in that profile name to try it; troubleshooting stays in our handbook.",
			},
		],
	},
	"0.3.0-rc.1": {
		headlineZh: "0.3.0 大版本：代码审阅、官方连接器、Web 远程与聊天模式",
		headlineEn: "The 0.3.0 jump: code review, official connectors, web remote and chat mode",
		verdictZh: "变动多、覆盖面广：先在工作区提交/备份，再按你用得上的场景逐步试。",
		verdictEn: "A broad release: commit or back up your workspace first, then adopt the parts you need.",
		upgradeZh: "谨慎升级",
		upgradeEn: "Caution",
		tagsZh: ["大版本", "变动多"],
		tagsEn: ["Major", "Broad"],
		impacts: [
			{
				whoZh: "团队协作 / 审 PR 的人",
				whoEn: "Teams reviewing pull requests",
				whatZh: "新增代码审阅页面，集中处理本人相关 PR，可在会话里与智能体协作审阅；新增会话状态面板与已读/未读。",
				whatEn: "New code review page for your PRs with in-session agent review, plus a session status panel and read/unread states.",
				actZh: "重度 PR 用户优先试；打开后先确认仓库授权范围。",
				actEn: "PR-heavy users should try it first; check repository permissions when you connect.",
			},
			{
				whoZh: "常用办公套件的人",
				whoEn: "Users of office suites",
				whatZh: "新增 MCP / CLI 连接器管理，官方连接器覆盖 Linear、Notion、腾讯文档、飞书、企业微信、腾讯会议、钉钉；支持从 Codex / Claude Code 导入 MCP。",
				whatEn: "New MCP/CLI connector management with official connectors for Linear, Notion, Tencent Docs, Feishu, WeCom, Tencent Meeting and DingTalk; import MCP from Codex/Claude Code.",
				actZh: "按需安装，别一次把所有连接器都授权了。",
				actEn: "Install only what you need; avoid authorizing every connector at once.",
			},
			{
				whoZh: "远程 / 移动场景用户",
				whoEn: "Remote and mobile users",
				whatZh: "新增 Web 远程连接（二维码、登录链接、设备配对）、语音输入云端识别与实验性语音朗读；插件市场支持 Git 仓库来源（含私有仓库）。",
				whatEn: "Web remote connections (QR, login link, device pairing), voice input, experimental speech playback, and Git-repo plugin sources including private repos.",
				actZh: "远程连接属于高风险入口，配对设备后留意会话权限；语音与朗读标记为实验性，按需开。",
				actEn: "Remote access is high-risk: review session permissions after pairing; voice features are experimental.",
			},
			{
				whoZh: "IM 与侧栏尝鲜党",
				whoEn: "IM and sidebar early adopters",
				whatZh: "新增实验性 IM 插件（QQ、Telegram、飞书、Lark）、侧栏对话 `/side`、会话续跑与时间线插件。",
				whatEn: "Experimental IM plugin (QQ, Telegram, Feishu, Lark), sidebar chat `/side`, session resume and timeline plugins.",
				actZh: "都标了实验性：先用不重要的会话试，出问题按排错手册回滚。",
				actEn: "All experimental: try on non-critical sessions and keep the rollback path handy.",
			},
		],
	},
	"0.3.0-alpha.1": {
		headlineZh: "0.3.0 首个 alpha：聊天模式预览与远程设备管理",
		headlineEn: "First 0.3.0 alpha: chat-mode preview and remote device management",
		verdictZh: "已被 rc 系列覆盖，除非要复现旧问题，否则直接看 rc。",
		verdictEn: "Superseded by the rc line; unless reproducing an old issue, go straight to rc.",
		upgradeZh: "无需停留",
		upgradeEn: "Skip",
		tagsZh: ["预览版"],
		tagsEn: ["Preview"],
		impacts: [
			{
				whoZh: "追新用户",
				whoEn: "Early adopters",
				whatZh: "这是 0.3.0 系列的第一版预览，后续 rc.1 已汇总更大范围的改动。",
				whatEn: "This is the first preview of 0.3.0; rc.1 already rolls up a much wider set of changes.",
				actZh: "把这一版当历史记录看，升级直接选最新即可。",
				actEn: "Treat it as history and upgrade straight to the latest.",
			},
		],
	},
};

export function noteFor(version: string): ReleaseNote {
	const hit = RELEASE_NOTES[version];
	if (hit) return hit;
	return {
		headlineZh: `DSH ${version} 更新`,
		headlineEn: `DSH ${version} release`,
		verdictZh: "早期版本，仅作版本历史保留；新装或升级直接看最新版即可。",
		verdictEn: "An earlier release kept for history; install or upgrade to the latest instead.",
		upgradeZh: "仅存档",
		upgradeEn: "Archive",
		tagsZh: ["历史版本"],
		tagsEn: ["Archived"],
		impacts: [],
	};
}

export function sectionsOf(rel: ReleaseRec, zh: boolean) {
	const first = zh ? rel.sectionsZh : rel.sectionsEn;
	const second = zh ? rel.sectionsEn : rel.sectionsZh;
	return (first && first.length ? first : second || []).filter((s) => s.items && s.items.length);
}

export function countsOf(rel: ReleaseRec, zh = true) {
	const out = { features: 0, improvements: 0, fixes: 0, chores: 0, breaking: 0, other: 0, total: 0 };
	for (const sec of sectionsOf(rel, zh)) {
		const n = sec.items.length;
		out.total += n;
		if (sec.key in out) out[sec.key] += n;
		else out.other += n;
	}
	return out;
}

export function dateInShanghai(iso: string) {
	try {
		return new Intl.DateTimeFormat("en-CA", {
			timeZone: "Asia/Shanghai",
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
		}).format(new Date(iso));
	} catch {
		return String(iso || "").slice(0, 10);
	}
}

/** 首页「本周更新」条目：最新 Release 自动置顶，编辑部旧条目顺延。 */
export function releaseToWeekly(rel: ReleaseRec) {
	const c = countsOf(rel, true);
	const note = noteFor(rel.version);
	const bitsZh = [
		c.features ? `新增 ${c.features}` : "",
		c.improvements ? `体验优化 ${c.improvements}` : "",
		c.fixes ? `问题修复 ${c.fixes}` : "",
		c.chores ? `其他 ${c.chores}` : "",
	].filter(Boolean);
	const bitsEn = [
		c.features ? `${c.features} new` : "",
		c.improvements ? `${c.improvements} improvements` : "",
		c.fixes ? `${c.fixes} fixes` : "",
		c.chores ? `${c.chores} chores` : "",
	].filter(Boolean);
	const date = dateInShanghai(rel.publishedAt);
	return {
		date,
		titleZh: `DSH ${rel.version}：${note.headlineZh}`,
		titleEn: `DSH ${rel.version}: ${note.headlineEn}`,
		summaryZh: `官方更新共 ${c.total} 条${bitsZh.length ? `（${bitsZh.join(" / ")}）` : ""}。`,
		summaryEn: `Official release: ${c.total} items${bitsEn.length ? ` (${bitsEn.join(" / ")})` : ""}.`,
		impactZh: note.verdictZh,
		impactEn: note.verdictEn,
		source: "GitHub Releases · 官方原文",
		verifiedAt: date,
		verifiedBy: "AGIDSH 编辑部 解读",
		link: `releases/#v${rel.version}`,
	};
}
