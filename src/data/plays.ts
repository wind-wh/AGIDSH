/**
 * 「原来还能这么玩」玩法专栏数据（双周 1 篇）。
 * 每篇文章：一个具体场景 + 可复制的路子 + 风险边界；标注来源级别，不冒充实测。
 */
export interface L {
	zh: string;
	en: string;
}

export interface PlayRoute {
	name: string;
	badge: L;
	platform: L;
	link?: string;
	install?: string;
	best: L;
	points: L[];
	caution: L;
	metrics?: string;
}

export interface PlayStep {
	title: L;
	body: L;
	cmd?: string;
}

export interface PlayNote {
	level: "official" | "tested" | "experience";
	text: L;
}

export interface PlayArticle {
	slug: string;
	number: string;
	date: string;
	title: L;
	subtitle: L;
	kicker: L;
	tags: L[];
	difficulty: L;
	time: L;
	version: string;
	source: L;
	/** R-05 证据口径：是否做过端到端实跑；false → 页面顶部黄条降级为「路线汇编 · 未实跑」 */
	e2eTested?: boolean;
	scenario: L;
	routesTitle: L;
	routes: PlayRoute[];
	steps: PlayStep[];
	combos: { title: L; body: L }[];
	safety: { title: L; body: L }[];
	notes: PlayNote[];
}

export const PLAYS: PlayArticle[] = [
	{
		slug: "01-chat-group-remote",
		number: "01",
		date: "2026-12-23",
		kicker: { zh: "PLAYBOOK #01 · 远程入口", en: "PLAYBOOK #01 · REMOTE ENTRY" },
		title: {
			zh: "在群里 @ 一下，让家里的电脑替我干活",
			en: "One ping in a chat group, and your home PC does the work",
		},
		subtitle: {
			zh: "把 DSH 接进 QQ / 飞书，手机当遥控器：通勤路上派活，到工位收结果。",
			en: "Hook DSH into QQ or Feishu and use your phone as the remote: dispatch on the commute, collect the result at your desk.",
		},
		tags: [
			{ zh: "IM 机器人", en: "IM bot" },
			{ zh: "手机派活", en: "Remote dispatch" },
			{ zh: "整合包", en: "Stack" },
		],
		difficulty: { zh: "入门 · 会装插件即可", en: "Starter · basic plugin install" },
		time: { zh: "15–25 分钟（不含平台注册）", en: "15–25 min (platform signup excluded)" },
		version: "0.3.0-rc.1+",
		e2eTested: false,
		source: {
			zh: "官方 Release + 插件说明 + 站内 L0（方案整理）",
			en: "Official release + plugin docs + our L0 (editorial plan)",
		},
		scenario: {
			zh: "人在地铁上，电脑在家的书桌上开着 DSH。你在手机 QQ / 飞书小群里丢一句：「把 ~/reports 里最新的周报整理成一页要点，直接贴群里。」过一会儿，机器人把结果贴了回来。没有远程桌面，也不用开电脑热点——只是给 DSH 开了一个能收消息的入口。",
			en: "You're on the subway; DSH is running on the home PC. You drop a line in a small QQ or Feishu group: “Summarize the newest report in ~/reports into one page and post it here.” A little later the bot posts the result back. No remote desktop, no hotspot — just an inbox DSH can receive messages from.",
		},
		routesTitle: { zh: "先选路：官方内置 + 四个站内插件", en: "Pick your route: one built-in + four indexed plugins" },
		routes: [
			{
				name: "官方内置 IM 插件",
				badge: { zh: "官方 · 0.3.0-rc.1 起 · 实验性", en: "Official · since 0.3.0-rc.1 · experimental" },
				platform: { zh: "QQ · Telegram · 飞书 · Lark", en: "QQ · Telegram · Feishu · Lark" },
				link: "releases/#v0.3.0-rc.1",
				best: { zh: "想先零成本试水，不想多装插件", en: "Zero-cost first try without extra plugins" },
				points: [
					{ zh: "扫码创建或绑定机器人，在群聊和私聊中向智能体发起任务、收发文本 / 富文本 / 媒体消息。", en: "Create or bind a bot by QR code, then start tasks from groups or DMs with text, rich text and media." },
					{ zh: "和聊天模式、侧栏对话同在 0.3.0 大版本里，跟着官方节奏更新。", en: "Ships alongside chat mode and sidebar chat in 0.3.0, following the official release cadence." },
				],
				caution: { zh: "官方标为实验性：先拿测试群和单独工作区试，别把主工作区直接暴露进去。", en: "Marked experimental by the official notes: try a test group and a dedicated workspace first." },
			},
			{
				name: "dsh-im",
				badge: { zh: "第三方 · MIT", en: "Community · MIT" },
				platform: { zh: "飞书 / 微信 / 钉钉 / 企业微信 / QQ / Slack / Telegram / Discord / WhatsApp", en: "Feishu / WeChat / DingTalk / WeCom / QQ / Slack / Telegram / Discord / WhatsApp" },
				link: "plugins/xmanrui-dsh-im/",
				install: "dsh plugin add github:xmanrui/dsh-im",
				metrics: "4,020★ · L0 通过",
				best: { zh: "一个入口管多个群、多个机器人，要远程审批", en: "One entry for many groups/bots, with remote approval" },
				points: [
					{ zh: "一个 Bundle 统一管理十个 IM 渠道与 AI Office：多机器人、流式回复、工作区 / 会话绑定、远程审批与超时结果补发。", en: "One bundle for ten IM channels and AI Office: multi-bot, streaming replies, workspace/session binding, remote approval and late-result delivery." },
					{ zh: "据站内资源卷：新版兼容原版 DSH 并覆盖原版 Web profile，走公开 `/api` Fetch 接口，不用改或重编译 DSH。", en: "Per our resource map: it works with unmodified DSH and the stock web profile via the public `/api` Fetch interface — no patching DSH." },
				],
				caution: { zh: "授权聊天用户仍可触发模型与工具，工作区 / 会话列表可能暴露本机路径和敏感元数据——只对可信用户开放。", en: "Authorized chat users can trigger models and tools; workspace/session lists may expose local paths and metadata — trusted users only." },
			},
			{
				name: "dsh-qqbot",
				badge: { zh: "腾讯团队 · MIT", en: "Tencent team · MIT" },
				platform: { zh: "QQ 单点", en: "QQ only" },
				link: "plugins/tencent-connect-dsh-qqbot/",
				install: "dsh plugin add github:tencent-connect/dsh-qqbot",
				metrics: "653★ · L0 通过",
				best: { zh: "只想接 QQ，越简单越好", en: "Just QQ, keep it simple" },
				points: [
					{ zh: "腾讯团队维护的 QQ Bot 插件：扫码绑定、私聊与群聊会话隔离、重启恢复。", en: "A QQ Bot plugin maintained by Tencent Connect: QR binding, isolated DM/group sessions and restart recovery." },
				],
				caution: { zh: "站内资源卷提示：绑定凭据会明文落在本机配置，注意权限与备份，别把配置文件外发。", en: "Our resource notes flag plaintext local binding credentials — lock file permissions and never share the config." },
			},
			{
				name: "dsh-lark",
				badge: { zh: "第三方 · MIT", en: "Community · MIT" },
				platform: { zh: "飞书 / Lark（官方 SDK）", en: "Feishu / Lark (official SDK)" },
				link: "plugins/sugarforever-dsh-lark/",
				install: "dsh plugin add github:sugarforever/dsh-lark",
				metrics: "26★ · L0 通过",
				best: { zh: "飞书极简接入，权限申请越少越好", en: "Minimal Feishu hook with fewer scopes" },
				points: [
					{ zh: "飞书官方 Node SDK + WebSocket 长连接，无需公网回调；默认只申请三项消息权限，凭据从环境变量读。", en: "Official Feishu Node SDK + WebSocket long connection, no public callback needed; requests only three message scopes by default and reads credentials from env vars." },
				],
				caution: { zh: "功能相对克制：要流式卡片、工作区与审批等更全能力，看 dsh-lark-bot。", en: "Deliberately minimal: for streaming cards, workspaces and approval, look at dsh-lark-bot." },
			},
			{
				name: "dsh-lark-bot",
				badge: { zh: "第三方 · AGPL-3.0", en: "Community · AGPL-3.0" },
				platform: { zh: "飞书 / Lark", en: "Feishu / Lark" },
				link: "plugins/plutokeating-dsh-lark-bot/",
				install: "dsh plugin add github:PlutoKeating/dsh-lark-bot",
				metrics: "45★ · L0 通过",
				best: { zh: "想要流式卡片、多角色、崩溃自救的全能型", en: "All-in: streaming cards, multi-role, crash rescue" },
				points: [
					{ zh: "扫码即用：流式卡片、项目工作区、并行任务、多角色 Agent、跨会话通知、对话内模型 / 密钥管理与安全网守护（dsh 崩溃后飞书仍可自救）。", en: "Scan-and-go: streaming cards, project workspaces, parallel tasks, multi-role agents, cross-session notifications, in-chat model/key management and a safety net that can rescue DSH after a crash." },
				],
				caution: { zh: "AGPL-3.0；站内资源卷提示应用凭据以权限 600 的明文配置存在本机；功能越多，授权面越大。", en: "AGPL-3.0; our resource notes say app credentials sit in a plaintext local config with mode 600. More features, larger permission surface." },
			},
		],
		steps: [
			{
				title: { zh: "先圈一块试验场", en: "Set up a small sandbox first" },
				body: {
					zh: "准备一个专用机器人账号 + 一个 3 人以内的测试群（或只和自己的私聊）。别一上来就拉工作大群或客户群；先在「只有你知道密码」的地方把流程走通。",
					en: "Use a dedicated bot account and a test group of at most three people (or just a DM with yourself). Don't start in a big work or customer group — prove the loop where you control everyone.",
				},
			},
			{
				title: { zh: "装入口：内置启用，或复制安装命令", en: "Install the entry: built-in or one command" },
				body: {
					zh: "官方内置的：在 DSH 插件页找到内置 IM 插件启用。第三方的：打开站内插件详情页，复制「安装命令」——形如 `dsh plugin add github:<owner>/<repo>`；若你的宿主不支持 `github:` 前缀，就用详情页给的第二条本地克隆安装法。装完回插件页确认已启用，再看一眼 L0 徽章。",
					en: "Built-in: enable the IM plugin from DSH's plugins page. Third-party: open its page on AGIDSH and copy the install command — `dsh plugin add github:<owner>/<repo>`; if your host lacks the `github:` prefix, use the second, clone-and-install command on that page. Confirm it is enabled and glance at the L0 badge.",
				},
				cmd: "dsh plugin add github:sugarforever/dsh-lark",
			},
			{
				title: { zh: "绑定机器人，守住凭据", en: "Bind the bot, guard the credentials" },
				body: {
					zh: "内置与扫码型插件按界面引导扫码创建 / 绑定机器人；需要填凭据的，只放进环境变量或权限 600 的本机配置文件。凭据不进群聊、不进 Git、不截图发人。",
					en: "For built-in and QR-based plugins, follow the UI to create/bind the bot. When credentials are needed, keep them in env vars or a local config with mode 600. Never paste them into chat, Git, or screenshots.",
				},
			},
			{
				title: { zh: "圈最小工作区 + 收紧权限", en: "Give it a minimal workspace and tight permissions" },
				body: {
					zh: "单独建一个目录当工作区（例如 `~/dsh-im-playground`），只让它看这一块。保持默认的 `workspace-write` 沙箱与 `ask` 审批；不要把 `danger-full-access` 或审批 `never` 暴露给人多的群。支持远程审批的插件，先故意发一条越界命令，确认「拒绝 / 超时」分支能兜住。",
					en: "Create a dedicated folder as the workspace (e.g. `~/dsh-im-playground`) and expose only that. Keep the default `workspace-write` sandbox and `ask` approval; never expose `danger-full-access` or approval `never` to a busy group. If the plugin supports remote approval, test a rejected/timed-out command first.",
				},
			},
			{
				title: { zh: "派一个安全任务验全链路", en: "Send one safe task to verify the loop" },
				body: {
					zh: "在测试群发：「先只读，不要改文件：列出当前工作区里的文件，并用 3 行告诉我这个目录大概是做什么的。」看到回复回到群里，说明链路通了；再试一次长任务，看超时补发 / 重启恢复是否符合说明。",
					en: "Post in the test group: “Read-only for now: list the files in the current workspace and tell me in three lines what it seems to be for.” When the reply lands in the group, the loop works. Then try a long-running task to check late delivery / restart recovery.",
				},
			},
		],
		combos: [
			{
				title: { zh: "地铁遥控器", en: "Subway remote" },
				body: { zh: "通勤路上发一句「把昨天的会议纪要整理成 3 条待办」，到工位收结果。长任务交给 dsh-im 的超时结果补发，不怕回复比你先到不了。", en: "On the commute, ask for yesterday's meeting notes to become three todos; collect the result at your desk. dsh-im's late-result delivery covers tasks that outlive the chat window." },
			},
			{
				title: { zh: "一个项目群 = 一个工作区", en: "One project group = one workspace" },
				body: { zh: "用 dsh-im 或 dsh-lark-bot 的工作区 / 会话绑定，把项目群和对应目录绑在一起；群就是遥控器，也是进度看板。", en: "Use workspace/session binding in dsh-im or dsh-lark-bot to pair a project group with its folder; the group becomes both remote and status board." },
			},
			{
				title: { zh: "审批留在手机上点", en: "Approve from your phone" },
				body: { zh: "远程审批用于「命令要跑、但人不在电脑前」的情况；它是收紧权限后的审批通道，不改变 `danger-full-access` 的权限边界。", en: "Remote approval covers commands that need to run while you are away from the desk; it is an approval channel after tightening permissions and does not change the permission boundary of `danger-full-access`." },
			},
		],
		safety: [
			{
				title: { zh: "凭据放哪？", en: "Where do credentials live?" },
				body: { zh: "优先环境变量或 DSH Credentials。dsh-qqbot 绑定、dsh-lark-bot 凭据是明文落本机配置——知道位置、收紧权限（600），不要提交进仓库。", en: "Prefer env vars or DSH Credentials. dsh-qqbot bindings and dsh-lark-bot credentials live in plaintext local configs — know where, chmod 600, never commit." },
			},
			{
				title: { zh: "数据发给谁？", en: "Who receives the data?" },
				body: { zh: "IM 插件会把对话发到外部平台，授权用户能触发模型与工具。工作区 / 会话列表还可能暴露本机路径与元数据——只对可信的人开放。", en: "IM plugins send conversations to an external platform, and authorized users can trigger models and tools. Workspace/session lists can leak local paths and metadata — trusted people only." },
			},
			{
				title: { zh: "卸载干不干净？", en: "Does uninstalling clean up?" },
				body: { zh: "不少插件的卸载只清本地状态，不会删第三方平台上的机器人、Webhook 或云端资源。不用了要回原平台手动清理。", en: "Many plugins only clear local state; the bot, webhook or cloud resources on the third-party platform remain. Clean those up on the platform side." },
			},
			{
				title: { zh: "权限给多大？", en: "How much access?" },
				body: { zh: "最小工作区、默认沙箱与审批、专用机器人、测试群先行。做完了再往下放，而不是反过来。", en: "Minimal workspace, default sandbox and approval, dedicated bot, test group first. Expand after it works, not before." },
			},
		],
		notes: [
			{
				level: "official",
				text: { zh: "官方内置 IM 插件能力（QQ / Telegram / 飞书 / Lark、扫码创建或绑定机器人、群聊私聊发起任务、文本/富文本/媒体消息、实验性）来自 0.3.0-rc.1 Release Notes。", en: "The built-in IM plugin (QQ / Telegram / Feishu / Lark, QR bot creation/binding, group and DM tasks, text/rich/media, experimental) comes from the 0.3.0-rc.1 release notes." },
			},
			{
				level: "official",
				text: { zh: "四个第三方插件的简介、许可证与接入方式来自各自仓库说明与站内资源卷《外部集成》；安装命令来自插件详情页统一格式。", en: "Descriptions, licenses and hookup details for the four community plugins come from their repos and our resource map; install commands follow the plugin page format." },
			},
			{
				level: "experience",
				text: { zh: "四个插件在 2026-12-17 全站 L0 体检中均为「通过」（静态扫描 + AI 复核）；这是静态体检，不等同于运行期动态验证。", en: "All four passed our 2026-12-17 full-site L0 screening (static scan + AI review), which is not runtime verification." },
			},
			{
				level: "experience",
				text: { zh: "本篇是编辑部玩法方案：五步流程与安全清单按官方说明、资源卷四条通用检查整理；我们还没有用真实 IM 账号做端到端绑定实跑。具体界面与参数以插件页最新说明为准，试完欢迎来纠错。", en: "This is an editorial playbook: the five steps and safety list follow official notes and our resource-map checklist. We have not yet run an end-to-end bind with a real IM account. Follow each plugin page for current UI and options, and tell us if anything is off." },
			},
		],
	},
];

export const PLAY_COUNT = PLAYS.length;

export function getPlay(slug: string): PlayArticle | undefined {
	return PLAYS.find((p) => p.slug === slug);
}
