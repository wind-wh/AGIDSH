/** 「3 分钟跑起来」内容配置（官方 README 核对 + 实机复验状态如实标注）。 */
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

export const START_META = {
	version: "0.3.0-rc.2",
	verifiedAt: "2026-12-16",
	source: "官方 README + WSL2 实跑（0.3.0-rc.2）",
	verifiedBy: "AGIDSH 编辑部",
};

const COMMON_TROUBLES: StartTrouble[] = [
	{
		qZh: "npx 一直卡住 / 下载不动",
		qEn: "npx hangs or downloads slowly",
		aZh: "先确认 Node 版本（node -v ≥ 20）；换一个网络（手机热点）重试；第一次要下载依赖，等 1–2 分钟属正常。",
		aEn: "Check node -v (>= 20); retry on another network; first run downloads dependencies and can take 1–2 minutes.",
		ask: "DeepSeek Harness 的 npx 一直卡住不动，怎么排查？",
	},
	{
		qZh: "页面打开了，但发消息没反应 / 报错",
		qEn: "The page opens but sending a message fails",
		aZh: "先看是不是模型没配好：API Key 是否填对、有余额、provider 选对。报错原文复制下来问小鱼。",
		aEn: "Check the model setup first: API key, balance, provider. Copy the error text and ask the fish.",
		ask: "DeepSeek Harness 页面打开了但发消息报错，可能是哪些原因？",
	},
	{
		qZh: "输入框是灰的，打不了字",
		qEn: "The input box is greyed out",
		aZh: "通常是还没选工作区：先在界面里选择或新建一个工作文件夹，输入框就会亮起来。这不是安装失败。",
		aEn: "Usually no workspace is selected yet: pick or create a working folder and the input becomes active. This is not an install failure.",
		ask: "DeepSeek Harness 的输入框是灰的，怎么办？",
	},
	{
		qZh: "想换端口 / 不想自动开浏览器",
		qEn: "Change the port / don't auto-open the browser",
		aZh: "官方命令支持 --no-open 不自动开浏览器（只打印地址）；默认地址是 http://127.0.0.1:3080。端口相关参数以 dsh web --help 为准。",
		aEn: "The CLI supports --no-open (prints the URL only); default is http://127.0.0.1:3080. Check dsh web --help for port options.",
		ask: "DeepSeek Harness 怎么换端口，或者不自动打开浏览器？",
	},
];

export const START_OS: StartOs[] = [
	{
		key: "windows",
		label: "Windows",
		verified: false,
		verifyNoteZh: "按官方 README 整理，Windows 实机复验进行中（步骤与 macOS 共用同一套官方命令）。",
		verifyNoteEn: "Compiled from the official README; Windows on-device verification is in progress.",
		steps: [
			{
				n: 1,
				titleZh: "确认 Node.js 版本",
				titleEn: "Check Node.js",
				cmd: "node -v",
				expectZh: "看到 v24.22+（官方包 engine 要求 ^24.22.3 或 ≥26.13.1）。v22 有概率仍能启动但会报 EBADENGINE 警告。提示「不是内部或外部命令」→ 去 nodejs.org 装 LTS 后重开 PowerShell。",
				expectEn: "You see v24.22+ (the package engine asks for ^24.22.3 or >=26.13.1); v22 may still boot with an EBADENGINE warning. If the command is missing, install Node.js LTS from nodejs.org and reopen PowerShell.",
			},
			{
				n: 2,
				titleZh: "启动 DSH Web",
				titleEn: "Start DSH Web",
				cmd: "npx @deepseek-ai/dsh web",
				expectZh: "终端打印 http://127.0.0.1:3080 并自动打开浏览器（没打开就手动访问这个地址）。首次运行会下载依赖，等 1–2 分钟。",
				expectEn: "The terminal prints http://127.0.0.1:3080 and opens your browser (open it manually if not). First run downloads packages — allow 1–2 minutes.",
			},
			{
				n: 3,
				titleZh: "配置模型并发出第一条消息",
				titleEn: "Configure a model and send the first message",
				expectZh: "在 Web 界面按引导填入模型 API Key（或选一个已接入的 provider）→ 选择工作区 → 新建会话 → 输入「你好，用一句话介绍你自己」→ 看到回复就说明跑通了。",
				expectEn: "In the Web UI, enter a model API key (or pick a configured provider) → select a workspace → start a session → send 'Hi, introduce yourself in one sentence' → you get a reply.",
			},
		],
		troubles: COMMON_TROUBLES,
	},
	{
		key: "macos",
		label: "macOS",
		verified: false,
		verifyNoteZh: "命令与官方 README 一致；macOS 实机复验进行中（首次运行同样需要下载依赖）。",
		verifyNoteEn: "Commands follow the official README; macOS on-device verification is in progress.",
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
				expectZh: "终端打印 http://127.0.0.1:3080 并自动打开浏览器（没打开就手动访问）。首次运行会下载依赖，等 1–2 分钟。",
				expectEn: "The terminal prints http://127.0.0.1:3080 and opens your browser. First run downloads packages — allow 1–2 minutes.",
			},
			{
				n: 3,
				titleZh: "配置模型并发出第一条消息",
				titleEn: "Configure a model and send the first message",
				expectZh: "在 Web 界面按引导填入模型 API Key（或选一个已接入的 provider）→ 选择工作区 → 新建会话 → 输入「你好，用一句话介绍你自己」→ 看到回复即跑通。",
				expectEn: "In the Web UI, enter a model API key (or pick a configured provider) → select a workspace → start a session → send a greeting → you get a reply.",
			},
		],
		troubles: COMMON_TROUBLES,
	},
	{
		key: "wsl",
		label: "WSL / Linux",
		verified: true,
		verifyNoteZh: "已在本机 WSL2（Ubuntu，Node 22.24）实跑：命令在终端打印 `dsh web: http://127.0.0.1:3080/?token=…`，Web UI 可打开（步骤 1–2 已实跑；步骤 3 以界面引导为准）。",
		verifyNoteEn: "Verified on local WSL2 (Ubuntu, Node 22.24): the command printed `dsh web: http://127.0.0.1:3080/?token=…` and the Web UI opened (steps 1–2 verified; step 3 follows the UI).",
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
				expectZh: "终端打印 `dsh web: http://127.0.0.1:3080/?token=…`；按提示打开该地址（带 token）。首次运行下载依赖需 1–2 分钟。",
				expectEn: "The terminal prints `dsh web: http://127.0.0.1:3080/?token=…`; open that URL (with the token). First run downloads packages in 1–2 minutes.",
			},
			{
				n: 3,
				titleZh: "配置模型并发出第一条消息",
				titleEn: "Configure a model and send the first message",
				expectZh: "在 Web 界面按引导填入模型 API Key（或选一个已接入的 provider）→ 选择工作区 → 新建会话 → 输入「你好，用一句话介绍你自己」→ 看到回复即跑通。",
				expectEn: "In the Web UI enter a model API key (or pick a configured provider) → select a workspace → start a session → send a greeting → you get a reply.",
			},
		],
		troubles: COMMON_TROUBLES,
	},
];
