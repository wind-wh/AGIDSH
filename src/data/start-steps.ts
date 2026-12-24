/** 「3 分钟跑起来」内容配置（官方 README 核对 + 实机复验状态如实标注）。
 *  R-01（2026-12-23）：Windows 轨在 Windows 11 + 干净 DSH_HOME + 0.3.0-rc.4 实跑；
 *  新增「没看到这个 → 你在这」分支卡（START_BRANCHES）与 9 张脱敏实机截图（START_SHOTS）。 */
export interface StartStep {
	n: number;
	titleZh: string;
	titleEn: string;
	cmd?: string;
	expectZh: string;
	expectEn: string;
}

export interface StartTrouble {
	qZh: string;
	qEn: string;
	aZh: string;
	aEn: string;
	ask: string;
}

export interface StartOs {
	key: "windows" | "macos" | "wsl";
	label: string;
	verified: boolean;
	verifyNoteZh: string;
	verifyNoteEn: string;
	steps: StartStep[];
	troubles: StartTrouble[];
}

export interface StartBranch {
	id: string;
	/** true = 2026-12-23 Windows 11 实机见到或验证过；false = 已知现象（本机未复现） */
	observed: boolean;
	titleZh: string;
	titleEn: string;
	/** 症状指纹（终端/界面里能直接搜到的字） */
	fp: string[];
	seenZh: string;
	seenEn: string;
	nextZh: string[];
	nextEn: string[];
	stopZh: string;
	stopEn: string;
	ask: string;
}

export interface StartShot {
	file: string;
	captionZh: string;
	captionEn: string;
}

export const START_META = {
	version: "0.3.0-rc.4",
	verifiedAt: "2026-12-23",
	source: "官方 README + Windows 11 实机（干净 DSH_HOME）/ WSL2 实跑",
	sourceEn: "Official README + Windows 11 on-device run (clean DSH_HOME) / WSL2 run",
	verifiedBy: "AGIDSH 编辑部",
	verifiedByEn: "AGIDSH Editorial Team",
	revisions: [
		{
			date: "2026-12-23",
			version: "0.3.0-rc.4",
			zh: "Windows 轨实机复验（Windows 11 / Node 22.23.4 / 干净 DSH_HOME）：首次 npx 拉包 365 秒、EBADENGINE 实测、端口占用报错、设置→模型自定义提供商全流程、首条回复 2 秒；新增 10 张分支卡与 9 张脱敏截图。",
			en: "Windows track verified on-device (Windows 11 / Node 22.23.4 / clean DSH_HOME): first npx pull 365s, EBADENGINE observed, port-conflict error, custom-provider flow under Settings → Model, first reply in 2s; added 10 branch cards and 9 redacted screenshots.",
		},
		{
			date: "2026-12-16",
			version: "0.3.0-rc.2",
			zh: "首发：Windows / macOS / WSL 三轨步骤与 4 条常见卡点。",
			en: "First release: Windows / macOS / WSL tracks and 4 common blockers.",
		},
	],
};

const COMMON_TROUBLES: StartTrouble[] = [
	{
		qZh: "npx 一直卡住 / 下载不动",
		qEn: "npx hangs or downloads slowly",
		aZh: "先确认 node -v（官方包要求 ^24.22.3 或 ≥26.13.1）。Windows 实机首次 npx 拉包 365 秒（约 6 分钟），包缓存后启动到打印地址约 7 秒；等一会儿，或换网络（手机热点）重跑——已下载的包会命中缓存。",
		aEn: "Check node -v first (the package asks for ^24.22.3 or >=26.13.1). On our Windows machine the first npx pull took 365s (about 6 minutes); with the package cached, startup to the printed URL took about 7s. Wait, or rerun on another network (phone hotspot) — cached packages are reused.",
		ask: "DeepSeek Harness 的 npx 一直卡住不动，怎么排查？",
	},
	{
		qZh: "页面打开了，但发消息没反应 / 报错",
		qEn: "The page opens but sending a message fails",
		aZh: "先看模型有没有配好：右下角是否已选中模型、设置 → 模型 里提供商是否亮绿点、API Key 是否填对且有余额。报错原文复制下来问小鱼。",
		aEn: "Check the model setup first: a model is selected bottom-right, the provider shows a green dot under 设置 → 模型, and the API key is valid with balance. Copy the error text and ask the fish.",
		ask: "DeepSeek Harness 页面打开了但发消息报错，可能是哪些原因？",
	},
	{
		qZh: "输入框像灰的 / 发送键点不动",
		qEn: "Input looks greyed out / send button stays disabled",
		aZh: "实机现象：没选模型时右下角显示「请选择模型」、发送键是灰的；选好模型并输入文字后发送键变蓝。点「请选择模型」只显示「暂无可用模型」时，去左下角 更多 → 设置 → 模型 添加 API 密钥或自定义提供商。",
		aEn: "Observed: with no model selected the bottom-right shows 请选择模型 and the send button is grey; after picking a model and typing, the send button turns blue. If the picker only shows 暂无可用模型, go to ··· 更多 → 设置 → 模型 to add an API key or a custom provider.",
		ask: "DeepSeek Harness 的输入框是灰的，怎么办？",
	},
	{
		qZh: "想换端口 / 不想自动开浏览器",
		qEn: "Change the port / don't auto-open the browser",
		aZh: "官方命令支持 --no-open（不自动开浏览器，只打印地址）与 --port <端口>（换端口，例如 --port 8080），以 dsh web --help 为准；默认地址是 http://127.0.0.1:3080/?token=…。",
		aEn: "The CLI supports --no-open (prints the URL only) and --port <port> (for example --port 8080) — see dsh web --help; the default URL is http://127.0.0.1:3080/?token=….",
		ask: "DeepSeek Harness 怎么换端口，或者不自动打开浏览器？",
	},
];

export const START_OS: StartOs[] = [
	{
		key: "windows",
		label: "Windows",
		verified: true,
		verifyNoteZh: "已在 Windows 11 实机（干净 DSH_HOME，Node 22.23.4，0.3.0-rc.4）跑通：首次 npx 拉包 365 秒 → 打印带 token 地址并打开默认浏览器 → 设置里建自定义模型提供商 → 选模型 → 发消息 2 秒收到回复。9 张实机截图在页面底部。",
		verifyNoteEn: "Verified on a Windows 11 machine (clean DSH_HOME, Node 22.23.4, 0.3.0-rc.4): first npx pull 365s → URL with token printed and default browser opened → custom model provider created in settings → model picked → first message answered in 2s. 9 on-device screenshots at the bottom.",
		steps: [
			{
				n: 1,
				titleZh: "确认 Node.js 版本",
				titleEn: "Check Node.js",
				cmd: "node -v",
				expectZh: "看到 v24.22+ 最贴合官方包要求（^24.22.3 或 ≥26.13.1）。本机实测 v22.23.4：终端先打印 EBADENGINE 警告（required: { node: '^24.22.3 || >=26.13.1' }），但仍能启动并完成一轮对话。提示「不是内部或外部命令」→ 到 nodejs.org 装 LTS 后重开 PowerShell。",
				expectEn: "v24.22+ matches the package engine (^24.22.3 or >=26.13.1). On our Windows 11 machine with v22.23.4, npm printed an EBADENGINE warning (required: { node: '^24.22.3 || >=26.13.1' }) and DSH still started and completed a chat turn. If the command is not recognized, install Node.js LTS from nodejs.org and reopen PowerShell.",
			},
			{
				n: 2,
				titleZh: "启动 DSH Web",
				titleEn: "Start DSH Web",
				cmd: "npx @deepseek-ai/dsh web",
				expectZh: "终端打印 `dsh web: http://127.0.0.1:3080/?token=…`（带 token，复制整行地址）和 `dsh web: opening the default browser; pass --no-open to disable`，随后自动打开默认浏览器。本机实测：首次 npx 拉包 365 秒（约 6 分钟，视网络而定）；包缓存后启动到打印地址约 7 秒。",
				expectEn: "The terminal prints `dsh web: http://127.0.0.1:3080/?token=…` (with a token — copy the full URL) and `dsh web: opening the default browser; pass --no-open to disable`, then opens your default browser. On our machine: the first npx download took 365s (about 6 minutes, network dependent); with the package cached, startup to the printed URL took about 7s.",
			},
			{
				n: 3,
				titleZh: "配置模型并发出第一条消息",
				titleEn: "Configure a model and send the first message",
				expectZh: "新 profile 已自带「默认工作区」，不用手动选。首次打开会弹「开始使用」：有 DeepSeek 官方密钥就点「添加 API Key」填入；用中转站或自建接口，走 左下角 更多 → 设置 → 模型 → 添加模型提供商 → 自定义模型 API，填 Provider ID、显示名称、API 协议、API 地址、API 密钥 → 获取可用模型 → 勾选模型后点「更新列表」→ 创建提供商 → 关闭设置。回到主界面，点右下角「请选择模型」选中刚加的模型，输入「你好，用一句话介绍你自己」并发送。本机实测：选中 DeepSeek V4.1 Flash 1214，2 秒收到回复「已完成，用时 2 秒」。",
				expectEn: "A fresh profile already has a default workspace, so no manual pick is needed. On first open a 开始使用 dialog appears: with a DeepSeek official key choose 添加 API Key; for a relay or self-hosted endpoint go to ··· 更多 (bottom-left) → 设置 → 模型 → 添加模型提供商 → 自定义模型 API, fill Provider ID, 显示名称, API 协议, API 地址 and API 密钥 → 获取可用模型 → tick the model and click 更新列表 → 创建提供商 → close settings. Back on the main screen, pick the new model in the bottom-right 请选择模型 menu, type 你好，用一句话介绍你自己 and send. On our machine: DeepSeek V4.1 Flash 1214 replied in 2s ('已完成，用时 2 秒').",
			},
		],
		troubles: COMMON_TROUBLES,
	},
	{
		key: "macos",
		label: "macOS",
		verified: false,
		verifyNoteZh: "文档走查（未在 macOS 实机复跑）：命令与官方 README 一致；与 Windows 轨的差异只有 Node 安装方式（brew install node 或 nodejs.org LTS）和终端（Terminal / zsh）。步骤与验收信号相同。",
		verifyNoteEn: "Documentation walkthrough (not run on a Mac): commands match the official README; the only differences from the Windows track are how Node is installed (brew install node or nodejs.org LTS) and the shell (Terminal / zsh). Steps and signals are the same.",
		steps: [
			{
				n: 1,
				titleZh: "确认 Node.js 版本",
				titleEn: "Check Node.js",
				cmd: "node -v",
				expectZh: "看到 v24.22+（官方包 engine 要求 ^24.22.3 或 ≥26.13.1；v22 可能能跑但会报 EBADENGINE 警告）。没有的话用 brew install node 或从 nodejs.org 装 LTS。",
				expectEn: "You see v24.22+ (engine asks for ^24.22.3 or >=26.13.1; v22 may still boot with an EBADENGINE warning). Otherwise install Node.js LTS via brew or nodejs.org.",
			},
			{
				n: 2,
				titleZh: "启动 DSH Web",
				titleEn: "Start DSH Web",
				cmd: "npx @deepseek-ai/dsh web",
				expectZh: "终端打印 `dsh web: http://127.0.0.1:3080/?token=…`（带 token）并尝试打开默认浏览器。首次运行下载依赖需数分钟（同版本包在 Windows 实机 365 秒）。",
				expectEn: "The terminal prints `dsh web: http://127.0.0.1:3080/?token=…` (with a token) and tries to open your default browser. First run downloads packages for several minutes (365s for the same package on our Windows machine).",
			},
			{
				n: 3,
				titleZh: "配置模型并发出第一条消息",
				titleEn: "Configure a model and send the first message",
				expectZh: "与 Windows 轨第 3 步相同（同一套 Web UI）：首次打开选「添加 API Key」或到 更多 → 设置 → 模型 添加提供商 → 右下角选模型 → 输入「你好，用一句话介绍你自己」发送，收到回复即跑通。",
				expectEn: "Same as step 3 on the Windows track (same Web UI): choose 添加 API Key on first open or add a provider via ··· 更多 → 设置 → 模型, pick the model bottom-right, type 你好，用一句话介绍你自己 and send; a reply means it works.",
			},
		],
		troubles: COMMON_TROUBLES,
	},
	{
		key: "wsl",
		label: "WSL / Linux",
		verified: true,
		verifyNoteZh: "已在本机 WSL2（Ubuntu，Node 22.24，0.3.0-rc.2）实跑步骤 1–2：终端打印 `dsh web: http://127.0.0.1:3080/?token=…`，Web UI 可打开；步骤 3 的界面流程与 Windows 轨相同（见下方 Windows 实机截图）。",
		verifyNoteEn: "Steps 1–2 verified on local WSL2 (Ubuntu, Node 22.24, 0.3.0-rc.2): the command printed `dsh web: http://127.0.0.1:3080/?token=…` and the Web UI opened; step 3 uses the same UI flow as the Windows track (see the Windows screenshots below).",
		steps: [
			{
				n: 1,
				titleZh: "确认 Node.js 版本",
				titleEn: "Check Node.js",
				cmd: "node -v",
				expectZh: "看到 v24.22+ 最稳（engine 要求 ^24.22.3 或 ≥26.13.1）；v22.24 实测也能启动但会打印 EBADENGINE 警告。",
				expectEn: "v24.22+ is safest (engine asks for ^24.22.3 or >=26.13.1); v22.24 also booted in our test with an EBADENGINE warning.",
			},
			{
				n: 2,
				titleZh: "启动 DSH Web",
				titleEn: "Start DSH Web",
				cmd: "npx @deepseek-ai/dsh web",
				expectZh: "终端打印 `dsh web: http://127.0.0.1:3080/?token=…`；按提示打开该地址（带 token）。首次运行下载依赖需数分钟（同版本包在 Windows 实机 365 秒）。",
				expectEn: "The terminal prints `dsh web: http://127.0.0.1:3080/?token=…`; open that URL (with the token). First run downloads packages for several minutes (365s for the same package on our Windows machine).",
			},
			{
				n: 3,
				titleZh: "配置模型并发出第一条消息",
				titleEn: "Configure a model and send the first message",
				expectZh: "与 Windows 轨第 3 步相同（同一套 Web UI）：首次打开选「添加 API Key」或到 更多 → 设置 → 模型 添加提供商 → 右下角选模型 → 输入「你好，用一句话介绍你自己」发送，收到回复即跑通。",
				expectEn: "Same as step 3 on the Windows track (same Web UI): choose 添加 API Key on first open or add a provider via ··· 更多 → 设置 → 模型, pick the model bottom-right, type 你好，用一句话介绍你自己 and send; a reply means it works.",
			},
		],
		troubles: COMMON_TROUBLES,
	},
];

/** 「没看到这个 → 你在这」分支卡（R-01，≥8 张；按症状指纹检索）。 */
export const START_BRANCHES: StartBranch[] = [
	{
		id: "W01",
		observed: true,
		titleZh: "npx 一直卡在下载 / 不打印地址",
		titleEn: "npx stays on downloading / no URL printed",
		fp: ["npx", "npm warn deprecated", "无地址", "下载"],
		seenZh: "敲下 `npx @deepseek-ai/dsh web` 后终端一直停在下载，几分钟都没看到 `dsh web: http://…`。",
		seenEn: "After running `npx @deepseek-ai/dsh web` the terminal stays on downloading for minutes with no `dsh web: http://…` line.",
		nextZh: [
			"先等：本机首次拉包实测 365 秒（约 6 分钟）；之后包进缓存，再启动到打印地址约 7 秒。",
			"另开一个终端跑 `node -v`：官方包要求 ^24.22.3 或 ≥26.13.1；提示命令不存在就先装 Node.js LTS 并重开 PowerShell。",
			"超过 10 分钟仍无新输出：换网络（手机热点）后重跑，已下载的包会命中缓存。",
		],
		nextEn: [
			"Wait first: the first pull on our machine took 365s (about 6 minutes); once cached, startup to the printed URL took about 7s.",
			"Run `node -v` in another terminal: the package asks for ^24.22.3 or >=26.13.1; if the command is missing, install Node.js LTS and reopen PowerShell.",
			"No new output after 10 minutes: rerun on another network (phone hotspot); downloaded packages come from cache.",
		],
		stopZh: "同一网络超过 10 分钟仍无输出：换网络或换一台机器再走；不要删 profile 目录。",
		stopEn: "Still no output after 10 minutes on the same network: switch network or machine; do not delete the profile folder.",
		ask: "DeepSeek Harness 的 npx 一直卡在下载不动，怎么排查？",
	},
	{
		id: "W02",
		observed: true,
		titleZh: "3080 打不开 / 终端报 EADDRINUSE",
		titleEn: "3080 unreachable / terminal shows EADDRINUSE",
		fp: ["EADDRINUSE", "127.0.0.1:3080", "startup failed", "webserver (required)"],
		seenZh: "终端报 `dsh: startup failed: 2 required plugins did not activate` → `webserver (required)` → `Error: listen EADDRINUSE: address already in use 127.0.0.1:3080`。",
		seenEn: "The terminal shows `dsh: startup failed: 2 required plugins did not activate` → `webserver (required)` → `Error: listen EADDRINUSE: address already in use 127.0.0.1:3080`.",
		nextZh: [
			"说明 127.0.0.1:3080 已被占用（常见于已经有一个 dsh web 在跑）：先看任务管理器/托盘里现有的 dsh、node 进程。",
			"换端口启动：`npx @deepseek-ai/dsh web --port 8080`，打开终端新打印的地址（带新 token）。",
			"终端会给出诊断日志路径（形如 <DSH_HOME>\\logs\\startup-2026-12-23T14-42-44.346Z-….log），可打开看待排查项。",
		],
		nextEn: [
			"127.0.0.1:3080 is already taken (often a dsh web instance is still running): check existing dsh / node processes in Task Manager or the tray.",
			"Start on another port: `npx @deepseek-ai/dsh web --port 8080`, then open the newly printed URL (with the new token).",
			"The terminal prints a diagnostics log path (like <DSH_HOME>\\logs\\startup-2026-12-23T14-42-44.346Z-….log) you can open for details.",
		],
		stopZh: "换端口后仍报 EADDRINUSE：重启电脑或换一个端口号再试。",
		stopEn: "EADDRINUSE again on the new port: reboot or try yet another port number.",
		ask: "DeepSeek Harness 报 EADDRINUSE 或 3080 端口被占用，怎么办？",
	},
	{
		id: "W03",
		observed: true,
		titleZh: "终端刷 EBADENGINE 警告",
		titleEn: "Terminal prints EBADENGINE warnings",
		fp: ["EBADENGINE", "Unsupported engine", "v22", "^24.22.3 || >=26.13.1"],
		seenZh: "npm 打印 `npm warn EBADENGINE Unsupported engine`：required { node: '^24.22.3 || >=26.13.1' }、current { node: 'v22.23.4', npm: '10.9.9' }。",
		seenEn: "npm prints `npm warn EBADENGINE Unsupported engine`: required { node: '^24.22.3 || >=26.13.1' }, current { node: 'v22.23.4', npm: '10.9.9' }.",
		nextZh: [
			"先看它继续跑：本机 v22.23.4 实测只报警告，之后照常打印地址、进页面并完成对话。",
			"想消掉警告：到 nodejs.org 装 Node 24 LTS（或 ≥26.13.1），重开 PowerShell 后 `node -v` 确认。",
			"启动后若遇到其它怪问题，先在 Node 24 下复测一轮再定位。",
		],
		nextEn: [
			"Let it continue: on our v22.23.4 machine it only warned, then printed the URL and completed a chat turn as usual.",
			"To silence it: install Node 24 LTS (or >=26.13.1) from nodejs.org, reopen PowerShell and check `node -v`.",
			"If anything odd happens after startup, re-test under Node 24 first.",
		],
		stopZh: "升级 Node 后仍起不来：退回原来的 Node 版本或换一台机器。",
		stopEn: "Still fails after upgrading Node: switch back to the previous Node version or use another machine.",
		ask: "DeepSeek Harness 启动时出现 EBADENGINE 警告，要紧吗？",
	},
	{
		id: "W04",
		observed: false,
		titleZh: "提示 node / npx 不是内部或外部命令",
		titleEn: "node or npx is not recognized",
		fp: ["'node' 不是内部或外部命令", "command not found: npx", "无法将“npx”项识别"],
		seenZh: "运行 `node -v` 或 `npx` 时，系统提示找不到命令。",
		seenEn: "Running `node -v` or `npx` says the command cannot be found.",
		nextZh: [
			"到 nodejs.org 装 LTS 版本（npm / npx 随 Node 一起装）。",
			"完全关闭并重开 PowerShell，再跑 `node -v`、`npm -v`。",
			"还不行：看系统环境变量 Path 里有没有 Node 安装目录。",
		],
		nextEn: [
			"Install Node.js LTS from nodejs.org (npm / npx come with Node).",
			"Fully close and reopen PowerShell, then run `node -v` and `npm -v`.",
			"If still missing: check the system Path variable for the Node install folder.",
		],
		stopZh: "重装并重开终端后仍找不到：换一个终端窗口或换系统账户再验。",
		stopEn: "Still not found after reinstalling and reopening the terminal: try another terminal window or another account.",
		ask: "DeepSeek Harness 提示找不到 node 或 npx 命令，怎么处理？",
	},
	{
		id: "W05",
		observed: true,
		titleZh: "提示找不到 pnpm / 装插件失败",
		titleEn: "pnpm missing / plugin install fails",
		fp: ["pnpm", "'pnpm' 不是内部或外部命令", "dsh plugin"],
		seenZh: "终端说找不到 pnpm，或 `dsh plugin` 安装插件时报 pnpm 相关错误。",
		seenEn: "The terminal says pnpm is missing, or `dsh plugin` fails with pnpm errors.",
		nextZh: [
			"只是跑网页版（`npx @deepseek-ai/dsh web`）：本机 PATH 里同样没有 pnpm，实测不影响启动、选模型和对话。",
			"只有用 `dsh plugin --profile <name> …` 装插件时才用到 pnpm（见 `dsh --help`）：到 pnpm.io 装 pnpm 并重开终端。",
			"`pnpm -v` 能打印版本后，再重跑刚才的插件安装命令。",
		],
		nextEn: [
			"For the web app only (`npx @deepseek-ai/dsh web`): pnpm was also missing from PATH on our machine and did not affect startup, model selection or chat.",
			"pnpm is used only by `dsh plugin --profile <name> …` (see `dsh --help`): install pnpm from pnpm.io and reopen the terminal.",
			"Once `pnpm -v` prints a version, rerun the plugin install command.",
		],
		stopZh: "装完 pnpm 插件仍装不上：先确认网页版主流程可用，再单独查插件来源与网络。",
		stopEn: "Plugin install still fails after installing pnpm: confirm the web app flow works first, then check the plugin source and network.",
		ask: "DeepSeek Harness 提示找不到 pnpm 或装插件失败，怎么办？",
	},
	{
		id: "W06",
		observed: false,
		titleZh: "发消息报 401 / invalid api key / 余额不足",
		titleEn: "Sending fails with 401 / invalid api key / balance",
		fp: ["401", "Unauthorized", "invalid api key", "Insufficient Balance", "未配置 API 密钥"],
		seenZh: "点发送后请求失败，提示 401、invalid api key 或余额不足；设置 → 模型 里可能同时显示红点「未配置 API 密钥」。",
		seenEn: "Sending fails with 401, invalid api key or a balance error; 设置 → 模型 may also show a red dot 未配置 API 密钥.",
		nextZh: [
			"先在右下角「请选择模型」确认选中了模型；空白 profile 里这里会显示「暂无可用模型」（本机实测）。",
			"到左下角 更多 → 设置 → 模型 核对：提供商标识右侧是否绿点；DeepSeek API 未填密钥时显示「未配置 API 密钥」。",
			"检查 Key 是否完整、余额/额度是否可用、API 地址是否以 /v1 结尾、协议是否选对（如 OpenAI Chat Completions）；改完点保存再发一次。",
		],
		nextEn: [
			"Confirm a model is selected in the bottom-right 请选择模型 menu; a blank profile shows 暂无可用模型 there (observed on our machine).",
			"Check 设置 → 模型: the provider should show a green dot; DeepSeek API shows 未配置 API 密钥 when no key is set.",
			"Check the key is complete, the balance/quota is valid, the API address ends with /v1 and the protocol matches (e.g. OpenAI Chat Completions); save and send again.",
		],
		stopZh: "核对 Key 与地址后仍 401：到服务商控制台看该 Key 的权限和余额；仍不行把脱敏后的报错原文发到页脚纠错邮箱。",
		stopEn: "Still 401 after checking the key and address: check the key's permissions and balance in the provider console; if it persists, send the redacted error text to the correction mailbox in the footer.",
		ask: "DeepSeek Harness 发消息报 401 或 invalid api key，怎么排查？",
	},
	{
		id: "W07",
		observed: true,
		titleZh: "输入框像灰的 / 发送键点不动 / 只显示暂无可用模型",
		titleEn: "Input greyed out / send disabled / only 暂无可用模型",
		fp: ["请选择模型", "暂无可用模型", "发送键灰色"],
		seenZh: "能打字但发送键是灰的；点右下角「请选择模型」只弹出一个「暂无可用模型」提示。",
		seenEn: "You can type but the send button stays grey; clicking 请选择模型 only shows 暂无可用模型.",
		nextZh: [
			"这不是安装失败：本机全新 profile 实测就是这样，右下角显示「请选择模型」，输入框占位文字很浅。",
			"到左下角 更多 → 设置 → 模型：填 DeepSeek 官方 API 密钥，或点「添加模型提供商」→「自定义模型 API」建一个中转/自建接口。",
			"建好后回主界面点右下角模型菜单选中它；输入文字后发送键变蓝，点一下或按回车即可发送。",
		],
		nextEn: [
			"This is not an install failure: a fresh profile on our machine shows 请选择模型 bottom-right with a pale placeholder.",
			"Go to ··· 更多 → 设置 → 模型: enter a DeepSeek official API key, or click 添加模型提供商 → 自定义模型 API to add a relay or self-hosted endpoint.",
			"Back on the main screen pick that model in the bottom-right menu; after typing, the send button turns blue — click it or press Enter.",
		],
		stopZh: "配好模型后仍提示暂无可用模型：看「获取可用模型」返回的提示，或确认勾选模型后点了「更新列表」。",
		stopEn: "Still 暂无可用模型 after configuring: read the hint from 获取可用模型, or make sure you clicked 更新列表 after ticking the model.",
		ask: "DeepSeek Harness 输入框是灰的、发送键点不动，为什么？",
	},
	{
		id: "W08",
		observed: true,
		titleZh: "路径含中文 / 空格，担心或已经报错",
		titleEn: "Chinese or space in path — worried or already failing",
		fp: ["中文路径", "空格", "工作区报错", "默认工作区"],
		seenZh: "工作区路径里有中文或空格，担心会出错；或添加自己的文件夹后报错。",
		seenEn: "A workspace path contains Chinese characters or spaces; or adding your own folder fails.",
		nextZh: [
			"本机实测：默认工作区落在 C:\\Users\\<用户名>\\OneDrive\\文档\\deepseek-harness\\default-workspace（含中文「文档」与空格），一轮对话正常完成。",
			"自己加目录报错时：侧边栏「添加工作区」换一个纯英文、无空格的目录（例如 D:\\dsh-work）再试。",
			"主界面左上「默认工作区」下拉可切换工作区（本机实测可见）。",
		],
		nextEn: [
			"Observed: the default workspace sits at C:\\Users\\<name>\\OneDrive\\文档\\deepseek-harness\\default-workspace (Chinese 文档 plus a space) and a chat turn completed normally.",
			"If adding your own folder fails: use 添加工作区 in the sidebar with a plain-ASCII, space-free folder (e.g. D:\\dsh-work).",
			"The 默认工作区 dropdown at the top-left of the main screen switches workspaces (seen on our machine).",
		],
		stopZh: "换全英文路径仍报错：把报错原文与工作区完整路径（用户名可打码）发到页脚纠错邮箱。",
		stopEn: "Still failing on an ASCII path: send the error text and the full workspace path (mask the username) to the correction mailbox in the footer.",
		ask: "DeepSeek Harness 工作区路径含中文或空格会出问题吗？",
	},
	{
		id: "W09",
		observed: true,
		titleZh: "浏览器没自动打开 / 手动开 3080 打不开",
		titleEn: "Browser did not open / 3080 fails manually",
		fp: ["dsh web: http://127.0.0.1:3080/?token=…", "opening the default browser", "无法访问此网站"],
		seenZh: "终端打印了地址但浏览器没弹出来；或手动打开 http://127.0.0.1:3080（没带 token）显示无法访问。",
		seenEn: "The terminal printed a URL but no browser opened; or opening http://127.0.0.1:3080 without the token fails.",
		nextZh: [
			"本机实测终端会打印 `dsh web: http://127.0.0.1:3080/?token=…`，随后一行 `dsh web: opening the default browser; pass --no-open to disable`。",
			"没自动开：把终端那行带 `?token=…` 的完整地址复制到浏览器地址栏打开（token 每次启动都不同）。",
			"不想自动开浏览器 / 换端口：加 `--no-open`、`--port 8080`（见 `dsh web --help`）。",
		],
		nextEn: [
			"Observed: the terminal prints `dsh web: http://127.0.0.1:3080/?token=…` followed by `dsh web: opening the default browser; pass --no-open to disable`.",
			"If no browser opened: copy the full URL including `?token=…` from the terminal into the address bar (the token differs on every start).",
			"No auto-open / another port: add `--no-open` or `--port 8080` (see `dsh web --help`).",
		],
		stopZh: "带 token 的完整地址也打不开：确认终端窗口还开着（关掉终端＝服务停止），并看终端有没有报错。",
		stopEn: "The full URL with token also fails: keep the terminal window open (closing it stops the server) and check the terminal for errors.",
		ask: "DeepSeek Harness 浏览器没有自动打开，或者 127.0.0.1:3080 打不开，怎么办？",
	},
	{
		id: "W10",
		observed: true,
		titleZh: "页面显示「重新连接中」",
		titleEn: "Page shows 重新连接中 (reconnecting)",
		fp: ["连接中断，正在重试", "重新连接中"],
		seenZh: "页面右下角出现「重新连接中」，消息发不出去。",
		seenEn: "The bottom-right of the page shows 重新连接中 and messages cannot be sent.",
		nextZh: [
			"本机实测：dsh web 进程退出后，已打开的页面就变成「重新连接中」。",
			"回到终端重新运行 `npx @deepseek-ai/dsh web`，用终端新打印的带 token 地址重新打开页面。",
			"已建的模型提供商保存在 profile 的配置文件里（本机在 profiles\\web\\cordis.patch.yml 看到写入），不用每次重配。",
		],
		nextEn: [
			"Observed: after the dsh web process exits, the open page switches to 重新连接中.",
			"Rerun `npx @deepseek-ai/dsh web` in the terminal and reopen the page with the newly printed URL.",
			"The model provider is saved in the profile config file (written into profiles\\web\\cordis.patch.yml on our machine), so it need not be re-entered on every start.",
		],
		stopZh: "重启后仍反复断连：把终端完整输出（脱敏）发到页脚纠错邮箱。",
		stopEn: "Still disconnecting repeatedly after restart: send the full redacted terminal output to the correction mailbox in the footer.",
		ask: "DeepSeek Harness 页面显示「重新连接中」怎么办？",
	},
];

/** Windows 实机截图（0.3.0-rc.4 / 2026-12-23 / public/start/ 脱敏版）。 */
export const START_SHOTS: StartShot[] = [
	{ file: "win-01-preview-notice.webp", captionZh: "首次打开：预览版说明弹窗", captionEn: "First open: preview notice dialog" },
	{ file: "win-02-first-open.webp", captionZh: "「开始使用」弹窗：添加 API Key 或登录", captionEn: "'开始使用' dialog: add an API key or sign in" },
	{ file: "win-03-no-model-tooltip.webp", captionZh: "未配置模型：点「请选择模型」只显示「暂无可用模型」", captionEn: "No model configured: the picker shows 暂无可用模型" },
	{ file: "win-04-settings-model.webp", captionZh: "设置 → 模型：DeepSeek API 未配置密钥 + 添加模型提供商", captionEn: "Settings → Model: DeepSeek API has no key + add provider" },
	{ file: "win-05-pick-models.webp", captionZh: "获取可用模型：勾选模型后点「更新列表」", captionEn: "Fetch models: tick a model, then click 更新列表" },
	{ file: "win-06-provider-created.webp", captionZh: "自定义提供商建好后显示绿点", captionEn: "Custom provider created, shown with a green dot" },
	{ file: "win-07-model-list.webp", captionZh: "右下角模型菜单：选中刚加的模型", captionEn: "Bottom-right model menu: pick the new model" },
	{ file: "win-08-typed.webp", captionZh: "输入第一条消息，发送键变蓝", captionEn: "First message typed, send button turns blue" },
	{ file: "win-09-first-reply.webp", captionZh: "收到回复：「已完成，用时 2 秒」", captionEn: "Reply received: '已完成，用时 2 秒'" },
];
