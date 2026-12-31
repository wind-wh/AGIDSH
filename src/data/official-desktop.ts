/**
 * 官方桌面客户端（DeepSeek Harness Desktop）事实单一数据源。
 * 核对日期：2026-12-31。
 * 来源：
 *  1) 官网 https://www.deepseek.com/harness/ 与 https://www.deepseek.com/download/（下载按钮、系统要求、官方描述）
 *  2) 官方安装包 HTTP HEAD 响应头（Content-Disposition 文件名、Content-Length、Last-Modified）
 *  3) 官方仓库 apps/desktop/README.zh.md、docs/user/guide/desktop-uninstall-cleanup.zh.md、apps/desktop/docs/diagnostics/README.zh.md
 *  4) GitHub Releases：dsh-v0.3.0-rc.1 / dsh-v0.3.0-rc.5 / dsh-v0.4.0-alpha.1 / dsh-v0.4.0-rc.2 / dsh-v0.4.1-alpha.1
 * 实机核验边界（2026-12-31 更新）：Windows 桌面端已由用户在 Windows 实机安装、启动并完成对话（2026-12-24 22:59 截图核验，当日官网直链为 0.3.0-rc.5；
 * 截图未展开「关于」面板，应用内精确版本号未从截图读取）。2026-12-31 官网直链安装包已更新为 0.4.0-rc.2，本次仅核对下载页与安装包 HTTP 响应头，未在实机安装该版本。
 * macOS 安装、Linux AppImage 运行、安装器签名/SmartScreen 细节、托盘找回、更新安装与卸载目录保留仍未实机逐项复跑。
 */

export const OFFICIAL_DESKTOP = {
	verifiedAt: "2026-12-31",
	installerVersion: "0.4.0-rc.2",
	pageUrl: "https://www.deepseek.com/harness/",
	downloadPageUrl: "https://www.deepseek.com/download/",
	guideHref: "/dsharness-guide/install/desktop-app/",
	uninstallDocUrl: "https://deepseek-harness.github.io/deepseek-harness/guide/desktop-uninstall-cleanup",
	repoReadmeUrl: "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
	diagnosticsDocUrl: "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md",
	alphaReleaseUrl: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1",

	windowsRealRun: {
		verifiedAt: "2026-12-24",
		scopeZh: "用户 Windows 实机安装并运行官方桌面客户端（当日官网直链安装包 0.3.0-rc.5；截图未显示「关于」面板版本号）",
		factsZh: [
			"中文原生窗口正常启动：标题栏含「应用」「编辑」菜单，左上角为 deepseek HARNESS 标识，左下角显示用户头像与昵称。",
			"左侧主导航含「新会话」「插件」「自动化任务」「更多」，下方「工作区」列表可并列多个工作区（截图含插件测评工作区、AGIDSH、DSH、默认工作区），会话条目显示相对更新时间。",
			"会话顶部提供模式下拉（截图显示「标准模式」）与「对话」「轨迹」标签页；助手回复以 Markdown 列表渲染，完成后显示用时（该次自我介绍回复显示「已完成，用时 2 秒」）。",
			"输入区可见「工作区内修改」权限范围下拉、模型选择器（截图显示 DeepSeek V4.1 Flash 1214 Default）、语音输入按钮；占位提示支持 / 调用指令与 @ 文件或对话。",
			"底部状态栏展示轮次/步数、tok/s 速度、token 用量、缓存命中率与上下文占比（截图数值为单次会话瞬时读数，不代表固定性能指标）。",
		],
	},

	installers: [
		{
			platform: "windows-x64",
			shortLabel: "下载 Windows 版",
			buttonZh: "Windows 版（.exe）",
			labelZh: "Windows 64 位安装包",
			url: "https://download.deepseek.com/desktop/dsh-latest-windows-x64.exe",
			fileName: "deepseek-harness-0.4.0-rc.2-win-x64.exe",
			bytes: 313306880,
			sizeLabel: "313.3 MB（约 298.8 MiB）",
			lastModified: "2026-12-29 11:38 UTC",
			requirementZh: "Windows 10 或更高版本，64 位（x64）",
		},
		{
			platform: "macos-arm64",
			shortLabel: "下载 macOS 版",
			buttonZh: "macOS 版（.dmg）",
			labelZh: "macOS Apple 芯片安装包",
			url: "https://download.deepseek.com/desktop/dsh-latest-macos-arm64.dmg",
			fileName: "deepseek-harness-0.4.0-rc.2-mac-arm64.dmg",
			bytes: 287481255,
			sizeLabel: "287.5 MB（约 274.2 MiB）",
			lastModified: "2026-12-29 11:42 UTC",
			requirementZh: "Apple 芯片（M 系列），macOS 13 或更高版本",
		},
		{
			platform: "linux-x64",
			shortLabel: "下载 Linux 版",
			buttonZh: "Linux 版（.AppImage）",
			labelZh: "Linux 64 位安装包（AppImage）",
			url: "https://download.deepseek.com/desktop/dsh-latest-linux-x64.AppImage",
			fileName: "deepseek-harness-0.4.0-rc.2-linux-x86_64.AppImage",
			bytes: 411680540,
			sizeLabel: "411.7 MB（约 392.6 MiB）",
			lastModified: "2026-12-29 11:40 UTC",
			requirementZh: "Linux x64（官网标注 x64 · AppImage）",
		},
	],

	platformNotes: [
		"官网下载页当前展示三个桌面端下载入口：Windows（x64）、macOS（Apple 芯片）与 Linux（x64 AppImage）。",
		"Intel 芯片 Mac：官网下载页没有 Intel Mac 的下载入口。",
		"Windows ARM64：2026-12-31 实测固定 CDN 地址 dsh-latest-windows-arm64.exe 仍返回 404；0.4.0-alpha.1 Release Notes 提及 ARM64 原生打包改动，官网下载页没有对应入口。",
		"Linux：2026-12-31 实测 dsh-latest-linux-x64.AppImage 返回 200，文件名为 deepseek-harness-0.4.0-rc.2-linux-x86_64.AppImage（411,680,540 字节，2026-12-29 11:40 GMT）；官方 README 说明以普通用户打开 AppImage，「管理 dsh 命令…」会创建 ~/.local/bin/dsh。",
		"版本差：2026-12-31 官网直链安装包为 0.4.0-rc.2（修改时间 2026-12-29），GitHub 已发布更高的预发布标签 dsh-v0.4.1-alpha.1；安装包内置 dsh 内核版本以应用内「关于 DeepSeek Harness」面板显示为准。",
	],

	features: [
		"官网定位：支持后台运行和本地文件读写，官方说明中写明当前版本仍在持续迭代、部分功能和体验持续完善。",
		"免装 Node 与 pnpm：桌面壳是完整 dsh Web 应用外的 Electron 壳，随包携带 Node 运行时模式与 pnpm 分发包，使用应用本身不要求系统另装 Node.js 或 pnpm。",
		"本地回环运行：Host 绑定 127.0.0.1 并使用系统分配的随机端口，默认不与 npx Web 的 3080 端口冲突；不需要浏览器 token 地址换 Cookie。",
		"关窗后台继续：点主窗口关闭按钮或 ⌘W（Windows 为 × / Alt+F4）默认只隐藏窗口，页面与 Host 继续运行；Windows 常驻系统托盘图标，macOS 可通过 Dock 图标或再次启动找回窗口。",
		"可选 dsh 终端命令：应用菜单「管理 dsh 命令…」提供安装、修复和移除，把桌面端内置运行时注册为终端 dsh 命令，应用关闭后也可调用。",
		"原生体验与文档预览：rc.1 更新日志记录新增桌面端实验性原生 Office 文档预览（侧栏或浮窗缩放、选区与幻灯片全屏），以及 CUA 键鼠操作的浮动预览窗；README 记录桌面麦克风权限与本地文件夹选择对话框。",
		"应用内更新：打包应用启动后异步检查更新（常规约 10 分钟间隔加随机抖动），自动检查本身不弹窗也不下载安装包；用户确认后才下载与安装重启。「设置 → 通用设置 → 更新渠道」可切换正式版（stable）与开发版（develop）。",
	],

	limits: [
		"开发者预览阶段：官方 README 声明存在破坏兼容性变更的风险；官网也注明部分功能和体验仍在持续完善。",
		"更新安装会中断任务：重启安装前会提示将被中断的运行中会话、排队消息或后台任务；官方文档注明定时提醒只在应用运行时及已加载会话中触发。",
		"渠道切换不降级：官方文档注明更新渠道切换不降级已装版本，也不自动安装；连续点击五次「当前版本」可在风险提示后解锁每日构建（nightly）渠道。",
		"插件生命周期脚本：官方 README 注明依赖生命周期脚本遵循 pnpm 构建权限，桌面端不提供单独的审批对话框。",
		"与独立 CLI 共享主目录但隔离激活：桌面端与 CLI 共享 $DSH_HOME（默认 ~/.dsh）下的会话、设置、凭据、工作区和存储，但可执行包、插件激活状态与锁文件彼此隔离——桌面端里禁用一个插件不会替 npx CLI 自动禁用同一插件配置。",
	],

	paths: {
		homeZh: "~/.dsh（若设置环境变量 DSH_HOME 则为该目录）：保存会话、设置、凭据（默认 .credentials.yaml）、插件与工作区数据，桌面端与独立 CLI 共享。",
		winUserData: "%APPDATA%\\@deepseek-ai\\dsh-desktop（含 desktop/settings.json 壳配置与 logs 日志目录）",
		macUserData: "~/Library/Application Support/@deepseek-ai/dsh-desktop",
		winLogs: "%APPDATA%\\@deepseek-ai\\dsh-desktop\\logs",
		macLogs: "~/Library/Logs/DeepSeek Harness",
		profilePatch: "profile 下的 cordis.patch.yml（profile 级 patch；home 级 patch 不在桌面端恢复操作修改范围内）",
	},

	uninstall: [
		"卸载前先结束使用桌面端内置 dsh 命令的任务；若安装过该命令，先在应用菜单选「管理 dsh 命令… → 移除」，再用菜单或系统托盘「退出」完全退出应用（只关窗口不会退出）。",
		"Windows：在「设置 → 应用 → 已安装的应用」（Windows 11）或「控制面板 → 程序和功能」卸载；安装器若发现应用仍在运行会提示先去托盘退出。",
		"macOS：在 Finder 的「应用程序」中把 DeepSeek Harness 删除；官方说明卸载后本地数据清理是可选步骤。",
		"卸载数据边界：官方文档注明 Windows 卸载器通常会删除应用数据目录与更新下载缓存，但保留 Harness 主目录 ~/.dsh；桌面壳配置与命令 PATH 注册按安装归属清理，其他独立安装的 CLI 不受影响。",
		"可选彻底清理有不可逆代价：官方卸载指南给出的清理脚本会永久删除默认 ~/.dsh（包含会话、凭据、设置、插件、缓存与共享 CLI 状态）以及桌面端数据/缓存目录；自定义了 DSH_HOME 时必须单独检查该目录并先备份凭据。",
	],

	recovery: [
		"启动或运行中发生致命错误时弹出原生恢复框，按钮含「退出」「重启」「禁用第三方插件、备份 profile patch 并重启」「获取诊断报告」。最后一项会把 cordis.patch.yml 改名备份为 .bak-时间戳 后新建空 patch，已安装包保留。",
		"监听失败含 listen EADDRINUSE 时，恢复框提示退出其他正在运行的 DSH 实例，而非插件恢复按钮（默认随机端口一般不撞端口，手动 patch 固定端口时可能遇到）。",
		"凭据文件无效（默认 $DSH_HOME/.credentials.yaml）时对话框直接给出文件路径与原因，按钮为「重置并重启」「显示凭据文件」「获取诊断报告」「退出」。重置会把凭据文件改名备份为 .bak-时间戳 并以空凭据重启，会话与插件状态保留，但备份文件仍含旧凭据。",
		"诊断报告文件名形如 crash-<UTC 时间>-<source>.log，在平台日志目录中只保留最新 10 份；内容含错误链与最多 64 KiB 的 Host stderr 尾部，可能带插件输出，发给他人前先检查敏感信息。",
	],

	/** 排错页「官方桌面端专题」条目（独立于 26 条终端/Web 指纹库） */
	desktopTrouble: [
		{
			id: "D01",
			q: "点了 × 或按 ⌘W 后窗口不见了，程序是不是退了？",
			cause: "官方桌面端默认行为是「关闭主窗口即隐藏窗口」，Host 与任务继续运行；Windows 首次隐藏会弹一次后台运行确认。",
			steps: [
				"Windows：单击右下角系统托盘的 DeepSeek Harness 图标打开窗口；右键菜单可选「打开 DeepSeek Harness」或「退出 DeepSeek Harness」。",
				"macOS：点 Dock 上的应用图标、再次启动应用，或用 dsh://open 唤回窗口（macOS 无菜单栏常驻图标）。",
				"要真正停止后台任务：走应用菜单「退出」、macOS ⌘Q、Windows 托盘右键「退出」或 Linux Alt+F4 / Ctrl+Q；有运行中任务或定时提醒时弹「退出 DeepSeek Harness？」确认框。",
			],
			rollback: "在退出确认框点「取消」（或按 Esc）不会改变窗口与任务状态。",
			source: "官方 apps/desktop/README.zh.md「关闭窗口与退出」",
			url: "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
		},
		{
			id: "D02",
			q: "卸载桌面端后，会话、凭据和插件为什么还在？",
			cause: "Windows 卸载器保留 Harness 主目录 ~/.dsh（或 DSH_HOME），macOS 手动删除应用也不自动清用户目录；官方说明本地数据清理由用户选择。",
			steps: [
				"先确认自己是否还要保留会话记录与模型凭据：这些都在 Harness 主目录里，且与 npx CLI 共用。",
				"若要保留数据，无需手动删除目录；重装后应用会重新读取同一主目录。",
				"若确认彻底清空，先退出应用并备份凭据，再参照官方卸载指南的脚本清理默认 ~/.dsh 与桌面端缓存/配置目录；改过 DSH_HOME 的目录脚本不会替你做主删除，需单独核查。",
			],
			rollback: "官方清理脚本执行即永久删除，没有回收站回滚；只能在执行前备份 ~/.dsh 来兜底。",
			source: "官方指南《卸载 DSH 桌面端》",
			url: "https://deepseek-harness.github.io/deepseek-harness/guide/desktop-uninstall-cleanup",
		},
		{
			id: "D03",
			q: "桌面端启动报凭据文件无效 / .credentials.yaml 错误？",
			cause: "凭据提供方是 required 启动项，默认文档 $DSH_HOME/.credentials.yaml 被拒绝或校验失败时 Host 停止启动；桌面端识别这类错误后改用专用恢复对话框。",
			steps: [
				"在恢复框里读文档路径与原因（不会显示已保存的密钥值），可先点「显示凭据文件」在文件管理器中定位。",
				"自行修正权限或 YAML 后点「退出」再重新打开应用；官方文档提示权限过开时给出的命令形如 chmod 600。",
				"或点「重置并重启」并在二次确认里确认：桌面端把原文件改名为 <name>.bak-<时间戳>，以空凭据重启后去「设置 → 模型」重填 API Key。",
			],
			rollback: "改名后的 .bak 文件仍保留旧凭据，确认不再回退后请自行删除；「重置并重启」不改变任务、会话、设置与插件状态。",
			source: "官方 apps/desktop/docs/diagnostics/README.zh.md",
			url: "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md",
		},
		{
			id: "D04",
			q: "装完插件后桌面端起不来 / 插件导致 Host 崩溃？",
			cause: "插件包操作错误或插件变更后 Host 启动失败会触发原生致命恢复；Desktop 不靠启动超时猜故障，只在明确启动/渲染失败时弹恢复框。",
			steps: [
				"在恢复对话框选「禁用第三方插件、备份 profile patch 并重启」。",
				"应用会在 profile 事务锁内禁用第三方 bundle，并把 cordis.patch.yml 改名为 cordis.patch.yml.bak-<时间戳>（同名自动加序号），下次启动生成空 patch。",
				"恢复后进插件管理逐个排查最近安装的包；需要诊断材料时点「获取诊断报告」并在文件管理器里找到 crash-*.log。",
			],
			rollback: "已安装的插件包和备份文件都会保留，home 级 patch 不被这一步修改；但原 profile 自定义 patch 已被移到 .bak 文件，恢复自定义配置需人工比对备份。",
			source: "官方诊断文档「遇到故障怎么办」",
			url: "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md",
		},
		{
			id: "D05",
			q: "桌面端提示更新重启超时 / 更新渠道订阅丢失？",
			cause: "插件保持长连接会导致桌面端更新重启等待超时；这是官方 Release Notes 在 0.4.0-alpha.1 中列明的已修复项。",
			steps: [
				"先在「关于 DeepSeek Harness」确认当前客户端版本；2026-12-31 官网直链安装包为 0.4.0-rc.2，已包含该修复。仍停在 0.3.0-rc.5 或更早版本时，按下面的检查更新流程升级。",
				"点应用菜单「检查更新…」手动查一次当前渠道（stable 或 develop）是否有可装版本；手动检查只查询，仍需你确认下载与安装。",
				"更新前保存工作并留意确认框列出的将被中断会话与后台任务；若渠道订阅异常，可在「设置 → 通用设置 → 更新渠道」重新选择渠道后重查（渠道切换不会自动降级当前版本）。",
			],
			rollback: "若任务收尾失败但 Host 已退出，官方流程会拒绝继续安装并恢复当前版本的 Host；安装器启动失败也走同一恢复路径。",
			source: "GitHub Release dsh-v0.4.0-alpha.1 与官方 README「更新」",
			url: "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1",
		},
	],

	distinguishRows: [
		{ name: "官方桌面客户端（DeepSeek Harness Desktop）", from: "DeepSeek 官方（官网 download.deepseek.com 直链）", need: "内置 Electron/Node/pnpm 运行时，免装 Node", scope: "官网入口：Windows x64（Win 10+）、macOS Apple 芯片（macOS 13+）、Linux x64 AppImage", data: "~/.dsh 与 CLI 共享主数据；Electron userData 存壳配置" },
		{ name: "命令行 Web UI（npx @deepseek-ai/dsh web）", from: "DeepSeek 官方 npm 包", need: "需本机安装 Node（官方 engine 要求 ^24.22.3 或 ≥26.13.1）", scope: "本机浏览器打开 127.0.0.1:3080（带 token）或远程/服务器部署", data: "~/.dsh 与 profile；默认固定 3080 端口" },
		{ name: "第三方桌面壳 / 桌面插件（如插件库 dsh-desktop 等）", from: "社区作者或团队仓库，非官网安装包", need: "各项目独立声明（内置运行时或依赖外部 Node）", scope: "各自 Release 渠道，支持系统与架构以仓库为准", data: "版本线、数据目录、profile 与更新源可能独立（以各仓库 README 为准）" },
		{ name: "DeepSeek 网页版 / 手机 App", from: "DeepSeek 官方聊天产品", need: "浏览器或手机应用商店 / 官网 App 下载", scope: "在线对话、文件上传等云端产品能力", data: "云端会话，不等同于本机 DSH 的 ~/.dsh 工作台" },
	],
} as const;
