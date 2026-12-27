/**
 * 评测过程记实（TRACE-DSH EVALUATION CHRONICLE）。
 * 把一次评测从供应链审查到上线验收的时间线、失败与重跑、环境前置、卸载回滚、产物与页面发布
 * 原样记录下来，挂在 /eval/{evalCode}/artifact/（评测报告内自动出现「评测过程记实」区块）。
 * 只登记真实评测；内容来自当时运行日志、收据与发布单，不美化失败步骤。
 */
export type ChronicleStatus = "ok" | "warn" | "fail" | "info";

export interface ChronicleMetric {
	label: string;
	value: string;
}

export interface ChronicleStep {
	/** 时间（Asia/Shanghai），如 12:12 或 17:33–17:37 */
	time: string;
	/** 阶段标签 */
	phase: string;
	title: string;
	status: ChronicleStatus;
	detail: string;
	metrics?: ChronicleMetric[];
	/** 证据（命令回执 / 日志数字 / 说明） */
	evidence?: string;
	/** 可选站内锚点或链接 */
	href?: string;
	hrefLabel?: string;
}

export interface EvalChronicle {
	title: string;
	summary: string;
	startedAt: string;
	endedAt: string;
	duration: string;
	reviewers: string;
	environment: string[];
	verdict: { label: string; note: string; tone: ChronicleStatus };
	steps: ChronicleStep[];
	takeaways: string[];
}

export const EVAL_CHRONICLES: Record<string, EvalChronicle> = {
	"AGIDSH-E-2026-0001": {
		title: "archify 实测 emdash-trial 运行时请求架构图",
		summary:
			"一次包含超时、补环境、临时产物丢失与同任务复现的完整 L1：从供应链审查到 headless 主任务，再到四门禁通过、评分 3.9 · ★★★☆☆、产物与 4 张验收截图原样归档上线。",
		startedAt: "2026-12-16 12:09",
		endedAt: "2026-12-16 13:53",
		duration: "约 1 小时 44 分（含超时重跑、复现归档与两次页面上线）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 22.24.0 · pnpm 12.29.0",
			"DSH 0.3.0-rc.2 headless · 模型 deepseek-chat",
			"chrome-headless-shell（Playwright 1259）+ 本地 sysroot 4 个共享库",
		],
		verdict: {
			label: "3.9 · ★★★☆☆",
			note: "T 4.0 / R 3.6 / A 3.9 / C 4.3 / E 3.9 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "12:09",
				phase: "供应链与静态审查",
				title: "核对 npm 包、仓库与 tarball",
				status: "ok",
				detail:
					"读取本地插件行、npm 元数据与 GitHub 仓库；@tt-a1i/archify-dsh@1.2.0 固定 commit af3aaf3c，0 运行依赖、无 preinstall/install/postinstall 脚本；包体 22.3MB、101 文件。发现 PR 功能会读 GH_TOKEN/GITHUB_TOKEN，以及交付时一次更新检查外联（可用 ARCHIFY_UPDATE_CHECK_DISABLED=1 关闭）。",
				metrics: [
					{ label: "版本", value: "1.2.0" },
					{ label: "运行依赖", value: "0" },
					{ label: "包体", value: "22.3MB" },
				],
				evidence: "preflight.mjs / npm view / GitHub API / tarball 静态扫描",
			},
			{
				time: "12:12",
				phase: "环境准备与安装",
				title: "补齐 pnpm 后装入 web 与 headless profile",
				status: "ok",
				detail:
					"WSL 起初没有 pnpm，dsh plugin add 报 spawn pnpm ENOENT；执行 corepack enable pnpm 后安装成功，两个 profile 都装入了 archify 1.2.0。",
				metrics: [
					{ label: "安装耗时", value: "4.3s" },
					{ label: "node_modules", value: "23MB" },
				],
				evidence: "dsh plugin --profile web/headless add 日志",
			},
			{
				time: "12:12–12:20",
				phase: "主任务 T-01",
				title: "headless 生成架构图：480s 超时（EXIT 124）",
				status: "fail",
				detail:
					"使用 archify 梳理 emdash-trial 的运行时请求链路；模型卡在布局连线优化与寻找浏览器上，480s 超时退出。图表产物已生成，但 finalize 与 browser-check 未收尾。如实记为 partial + 人工介入。",
				metrics: [
					{ label: "耗时", value: "480s（超时）" },
					{ label: "退出码", value: "EXIT 124" },
					{ label: "人工介入", value: "是" },
				],
				evidence: "trace://AGIDSH-E-2026-0001/T-01",
			},
			{
				time: "12:21–12:24",
				phase: "补环境重跑 T-02",
				title: "补齐浏览器后 finalize + browser-check 通过",
				status: "ok",
				detail:
					"下载 chrome-headless-shell，并把 4 个缺失共享库（libnspr4 / libnss3 / libasound2t64 等）解包到本地 sysroot；设置 ARCHIFY_CHROME 后重跑最终交付命令，4.07s 内 validate / deliver / check / browser-check 四门禁全部通过。",
				metrics: [
					{ label: "耗时", value: "4.07s" },
					{ label: "四门禁", value: "全过" },
				],
				evidence: "trace://AGIDSH-E-2026-0001/T-02",
			},
			{
				time: "12:25",
				phase: "评分与首次上线（R2）",
				title: "五维评分 3.9 · ★★★☆☆，数据 seed 上生产",
				status: "ok",
				detail:
					"按 TRACE-DSH 20 项逐项打分：T 4.0 / R 3.6 / A 3.9 / C 4.3 / E 3.9 → 3.9 · ★★★☆☆；未做 3 次重复与负样本触发测试，报告与页面如实标注局限。生产备份 data.db.bak-r2-20261216-122526 后写入评测并验证详情页、API、首页与 /picks 徽章。",
				metrics: [
					{ label: "总分", value: "3.9 · ★★★☆☆" },
					{ label: "备份", value: "data.db.bak-r2" },
				],
				evidence: "release V1.0.0-R2.md · verify-live 全 PASS",
			},
			{
				time: "12:44",
				phase: "意外与补救",
				title: "WSL 重启清空 /tmp，首跑产物丢失",
				status: "warn",
				detail:
					"首跑生成的 989,923B HTML 与 sysroot 只存在 /tmp，WSL 重启后被清空。没有隐瞒或改写首跑记录：评测分数与结论保留，补做一次同任务复现归档，并在报告与产物页公开说明字节与布局差异。",
				metrics: [
					{ label: "丢失产物", value: "989,923B" },
					{ label: "原因", value: "WSL 重启清空 /tmp" },
				],
				evidence: "评测 JSON note · 产物页归档说明",
			},
			{
				time: "12:48–12:52",
				phase: "复现归档 T-03",
				title: "同任务重放 292s，产出可归档副本",
				status: "ok",
				detail:
					"用同一任务、同一插件 1.2.0、同一 DSH 0.3.0-rc.2 在持久目录重放：292s 完整结束（EXIT 0），产出 emdash-request-flow.html 972,442B；图中 18 个组件、26 条连线、4 张说明卡；review-2 四门禁全过（finalize 2.7s，诊断 0 条）。",
				metrics: [
					{ label: "耗时", value: "292s" },
					{ label: "产物", value: "972,442B" },
					{ label: "结构", value: "18 组件 / 26 连线 / 4 卡片" },
				],
				evidence: "trace://AGIDSH-E-2026-0001/T-03 · review-2 收据",
				href: "#a-request-flow",
				hrefLabel: "看归档产物 ↑",
			},
			{
				time: "12:53",
				phase: "产物归档与登记",
				title: "原样存入 public/artifacts 并登记指纹",
				status: "ok",
				detail:
					"HTML 逐字节归档到 public/artifacts/AGIDSH-E-2026-0001/，在 eval-artifacts.ts 登记文件大小与 SHA-256（15c1a4c8566a…）；评测 JSON 增补 T-03「复现归档」并在 note 写明首跑 989,923B 与复现 972,442B 的差异。",
				metrics: [{ label: "SHA-256", value: "15c1a4c8…" }],
				evidence: "public/artifacts/AGIDSH-E-2026-0001/emdash-request-flow.html",
			},
			{
				time: "12:59–13:01",
				phase: "页面发布（R3）",
				title: "产物子页与报告区块上线",
				status: "ok",
				detail:
					"生产构建 2m27s 并重启 emdash；上线 /eval/AGIDSH-E-2026-0001/artifact/：iframe sandbox 预览、全屏/下载、SHA-256、归档说明与阅读边界；报告 Tab 与独立评测页自动出现「实测产物」区块；sitemap 收录。",
				metrics: [
					{ label: "构建", value: "2m27s" },
					{ label: "子页", value: "200 · 19,190B（当时）" },
				],
				evidence: "release V1.0.0-R3.md",
			},
			{
				time: "13:42–13:53",
				phase: "截图入档（R4）",
				title: "4 张浏览器验收截图也归档为产物",
				status: "ok",
				detail:
					"按「截图也算产物」把 review-2 的 visual-check 截图（1440×900 与 2048×1320 各浅/深）逐字节归档到 screenshots/，登记尺寸、主题、字节与 SHA-256；产物子页新增 2×2 验收截图画廊与打开原图/下载按钮；poster.png 与 1440×900 浅色截图逐字节一致。",
				metrics: [
					{ label: "截图", value: "4 张" },
					{ label: "体积", value: "139,518 / 162,506 / 213,049 / 249,922B" },
				],
				evidence: "release V1.0.0-R4.md",
				href: "#screenshots",
				hrefLabel: "看验收截图 ↓",
			},
			{
				time: "评分后",
				phase: "卸载与回滚验证",
				title: "两个 profile 卸载后恢复原状",
				status: "ok",
				detail:
					"dsh plugin --profile web remove @tt-a1i/archify-dsh 后 node_modules 从 23MB 降到 20K；profile 的 package.json 与安装前备份只差一个空 dependencies 字段；headless profile 恢复原始两份 bundle。",
				metrics: [{ label: "node_modules", value: "23MB → 20K" }],
				evidence: "卸载前后 diff",
			},
		],
		takeaways: [
			"产物要先落持久盘（如 ~/agidsh-eval-runs/<code>/），/tmp 不能是唯一存放处；首跑丢产物时用同任务复现并公开字节差异，不悄悄改写历史。",
			"视觉门禁类插件（archify）的浏览器依赖是必需前置：Chrome + 缺失共享库要提前备好，否则主任务会卡在收尾阶段。",
			"一条评测上线不等于过程结束：产物、截图、归档、指纹与页面发布都是评测过程的一部分，时间线要一并记录。",
		],
	},
	"AGIDSH-E-2026-0002": {
		title: "nuwa-skill 蒸馏段永平视角（含两次中断的补测）",
		summary:
			"女娲人物思维蒸馏技能的实机过程：277s 完成主任务却没过自带质检，补测一路撞上 API 余额耗尽与 10 分钟超时，最后用本机 DSH 客户端的 WorkBuddy 模型跑通负样本并彻底卸载回滚。",
		startedAt: "2026-12-16 17:22",
		endedAt: "2026-12-16 17:50",
		duration: "约 28 分钟（含主任务 277s、两次补测中断与跨 WSL/Windows 双端验证）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"主测：Ubuntu 26.04（WSL2）· Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.2 headless · deepseek-chat",
			"补测/负样本：Windows 客户端内置 DSH 0.3.0-rc.2 CLI · Node 24.22.3 · WorkBuddy 模型 deepseek-v4.1-flash",
			"安装包：仓库源码 npm pack 的 huashu-nuwa-2.0.1.tgz（1.1MB / 178 文件）",
		],
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 4.0 / R 3.5 / A 3.9 / C 3.6 / E 3.4 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "17:22",
				phase: "预检与建队列",
				title: "按清单开始第 2 项，绕开 WSL 的 GitHub 连接问题",
				status: "info",
				detail:
					"评测队列第 2 项指向 alchaincyf-nuwa-skill。WSL 直连 GitHub clone 三次超时失败，改由 Windows 侧下载仓库 zip（40.8MB）再复制进持久目录解包；仓库 git 42MB 里多为 promo/assets 等宣传素材，实际 npm pack 仅 1.1MB。",
				metrics: [
					{ label: "仓库", value: "42MB / 205 文件" },
					{ label: "安装包", value: "1.1MB / 178 文件" },
				],
				evidence: "codeload zip · npm pack",
			},
			{
				time: "17:27",
				phase: "供应链与静态审查",
				title: "MIT 零依赖，但版本元数据两处不一致",
				status: "ok",
				detail:
					"GitHub alchaincyf/nuwa-skill（MIT，40,560 星），固定 commit f6bd92f9；package.json 2.0.1、无依赖、无安装脚本；4 个脚本只用 Python 标准库；唯一外部命令是可选字幕脚本调用 yt-dlp。仓库无 CHANGELOG，且 package.json 写 2.0.1 而 SKILL.md metadata 写 2.0.2。",
				metrics: [
					{ label: "依赖", value: "0" },
					{ label: "安装脚本", value: "无" },
					{ label: "版本", value: "2.0.1 vs 2.0.2" },
				],
				evidence: "grep / package.json / SKILL.md frontmatter",
			},
			{
				time: "17:28–17:33",
				phase: "安装与主任务 T-01",
				title: "277s 产出 13 文件 / 136KB 的段永平视角 Skill",
				status: "ok",
				detail:
					"本地 tarball 装入 web 与 headless 各约 2s（node_modules 3.1MB）；headless 实跑「使用女娲把段永平蒸馏成可运行人物视角 Skill」277s 完成（EXIT 0，日志 100,582B），产出 SKILL.md 349 行 + 8 份调研底稿 + casebook + voice + FIDELITY，共 13 文件 136KB。",
				metrics: [
					{ label: "安装", value: "约 2s" },
					{ label: "主任务", value: "277s" },
					{ label: "产物", value: "13 文件 / 136KB" },
				],
				evidence: "trace://AGIDSH-E-2026-0002/T-01",
			},
			{
				time: "17:33",
				phase: "自带质检复核",
				title: "quality_check.py 判 5 项必须修未过",
				status: "warn",
				detail:
					"用插件自带 scripts/quality_check.py 复查产物：5 项必须修未过（运行纪律缺「先翻案例/可退出/原话带出处/点破盲区」、常见误读 0 条、带出处原话样本仅 1 段、案例卡 0 张、未写调研时间），另有 2 项提醒。T-01 任务本身算完成，但完成质量保守记 3.5。",
				metrics: [
					{ label: "必须修", value: "5 项 ✗" },
					{ label: "提醒", value: "2 项 !" },
				],
				evidence: "quality-check.txt",
			},
			{
				time: "17:33–17:37",
				phase: "补测 T-02a（WSL）",
				title: "允许读手册并自检后重跑：3m40s 遇 API 余额耗尽",
				status: "fail",
				detail:
					"第二轮提示词允许读取技能参考手册并执行自检脚本。运行 3 分 40 秒时 DeepSeek API 返回 402 + QUOTA: Insufficient Balance（request_id 2b00885c…），会话中断，只落下 8 份 research 底稿，没有 SKILL.md。属于外部凭据问题，不算插件崩溃，但该测试只能记 partial。",
				metrics: [
					{ label: "状态", value: "QUOTA: Insufficient Balance" },
					{ label: "产出", value: "8 份 research，无 SKILL.md" },
				],
				evidence: "run-r02/headless.log 尾部",
			},
			{
				time: "17:37",
				phase: "切换评估运行环境",
				title: "启用本机 DSH 客户端的独立 headless 与 WorkBuddy 模型",
				status: "info",
				detail:
					"本机已安装的 DeepSeek Harness 客户端（D:\Program Files\DeepSeek Harness）自带同版本 0.3.0-rc.2 的 dsh CLI；为 Windows headless profile 安装 dsh-connect-workbuddy 并指定 provider=workbuddy / model=deepseek-v4.1-flash，复用 WorkBuddy 登录态，不再依赖余额不足的 DeepSeek API Key。",
				metrics: [
					{ label: "DSH", value: "0.3.0-rc.2（客户端内置）" },
					{ label: "模型", value: "deepseek-v4.1-flash" },
				],
				evidence: "dsh --version · headless 健康检查 OK",
			},
			{
				time: "17:39–17:48",
				phase: "补测 T-02b（Windows）",
				title: "10 分钟仍未收尾，被评估工具超时终止",
				status: "fail",
				detail:
					"同一补测任务在 Windows headless 中运行；期间模型自行展开多路调研（子代理）并联网检索，10 分钟仍未写出 SKILL.md，只写出 5 份 research 底稿与 1 个 .write-test 探针文件。工具超时终止。该次失败不能归因于插件崩溃，但说明完整流程耗时可能超过 10 分钟，稳定性按校准给 3.0。",
				metrics: [
					{ label: "运行", value: "600s（工具超时）" },
					{ label: "产出", value: "5 份 research，无 SKILL.md" },
				],
				evidence: "win-r02/headless.log（159,666B）",
			},
			{
				time: "17:49",
				phase: "负样本 T-03",
				title: "简单算术没有误触发女娲",
				status: "ok",
				detail:
					"在 Windows headless 让模型只回复一行「2+3=5」，明确禁止创建/修改文件与调用技能或工具：5.7s 直接返回，未加载女娲，目录内无新增文件。模糊需求触发（如「我想提升决策质量」）未测，trigger 按上限给 3.5。",
				metrics: [
					{ label: "耗时", value: "5.7s" },
					{ label: "触发", value: "未触发" },
				],
				evidence: "trace://AGIDSH-E-2026-0002/T-03",
			},
			{
				time: "17:49",
				phase: "卸载与回滚验证",
				title: "WSL 两 profile 与 Windows headless 均卸干净",
				status: "ok",
				detail:
					"WSL web/headless 与 Windows headless 执行 remove huashu-nuwa：WSL package.json 与安装前备份逐字节一致，node_modules 3.1MB→20K，无 *nuwa* 残留；Windows headless 移除后只保留评估所需的 dsh-connect-workbuddy。",
				metrics: [{ label: "node_modules", value: "3.1MB → 20K" }],
				evidence: "卸载前后 package.json diff",
			},
			{
				time: "17:50",
				phase: "评分与上线",
				title: "3.7 · ★★★☆☆，生产 seed 后 23 项线上验收全过",
				status: "ok",
				detail:
					"五维 T 4.0 / R 3.5 / A 3.9 / C 3.6 / E 3.4 → 总分 3.7 · ★★★☆☆；生产备份 data.db.bak-nuwa-20261216-175047 后执行 eval:init 与 seed:eval --publish 写入 AGIDSH-E-2026-0002；verify-live 24 项全 PASS，/picks 与首页徽章切为 3.7 · ★★★☆☆，红线 demo=0。",
				metrics: [
					{ label: "总分", value: "3.7 · ★★★☆☆" },
					{ label: "线上验收", value: "23 项 ALL PASS" },
				],
				evidence: "release 记录 · verify-live.sh",
			},
		],
		takeaways: [
			"补测时先确认外部依赖（API 余额、时限、模型供应方），否则中断会被误记到插件头上；评测记录要把外部故障单列出来。",
			"成品质量不能只看「文件产出齐不齐」：用插件自带质检复核，才能发现 5 项必须修未过。",
			"评测环境本身也是过程证据：主测在 WSL DeepSeek API、补测在 Windows 客户端 WorkBuddy 模型，双方 DSH 版本一致（0.3.0-rc.2），报告里要写清楚。",
		],
	},
	"AGIDSH-E-2026-0003": {
		title: "huashu-design 为 AGIDSH 做三版视觉方向稿",
		summary:
			"设计技能的真实一轮：13 分 29 秒产出三版 1440×900 单文件 HTML 方向稿与完整取舍记录，但技能强制「三方向审批门」没走到终稿；沙箱拒绝 PowerShell，使截图、lint、polish 脚本全部缺席。",
		startedAt: "2026-12-16 18:00",
		endedAt: "2026-12-16 18:17",
		duration: "约 17 分钟（主任务 809s + 补截初稿截图与卸载验证）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Windows 11 · 本机 DSH 客户端内置 CLI 0.3.0-rc.2 · Node 24.22.3 · pnpm 11.28.5",
			"WorkBuddy 模型 deepseek-v4.1-flash（评估专用 headless profile，未动桌面 profile）",
			"安装包：仓库源码 npm pack 的 huashu-design-3.5.0.tgz（41MB / 464 文件）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.5 / A 3.8 / C 3.8 / E 3.1 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "18:00",
				phase: "预检与打包",
				title: "仓库 49MB、安装包 41MB：一个重型设计技能",
				status: "info",
				detail:
					"从 Windows 侧下载仓库 zip（40.8MB，解包 49MB / 496 文件）；npm pack 得 huashu-design-3.5.0.tgz 41MB / 464 文件（assets 350 / references 48 / scripts 35 / demos 23）。package.json 3.5.0 与 SKILL.md 3.5.0 一致，MIT；依赖 pdf-lib / playwright / pptxgenjs。",
				metrics: [
					{ label: "安装包", value: "41MB / 464 文件" },
					{ label: "运行依赖", value: "3（装后 +26 包）" },
				],
				evidence: "npm pack · package.json · cordis.patch.yml",
			},
			{
				time: "18:01",
				phase: "供应链与静态审查",
				title: "核心干净，但脚本面大、部分能力会联网",
				status: "ok",
				detail:
					"无 preinstall/install/postinstall 脚本，未见 eval/new Function、凭据路径或混淆代码。需注意：render-video-seek.js 用 child_process 调 ffmpeg；scripts/cloud/ai-review-video.py 可把视频发到火山方舟（需 ARK_API_KEY，.env.example 已写明）；fetch_images.py / gen_image.py 需用户显式提供 URL/Key。未做全量逐文件审计。",
				metrics: [
					{ label: "脚本", value: "35 个" },
					{ label: "安装钩子", value: "无" },
				],
				evidence: "grep / package.json / scripts 抽查",
			},
			{
				time: "18:02–18:14",
				phase: "安装与主任务 T-01",
				title: "安装 13.3s；主任务 809s 交付三版初稿后停住",
				status: "warn",
				detail:
					"Windows headless 安装 +26 包、node_modules 103MB。主任务要求为 AGIDSH 做 1440×900 单文件 HTML；809s 后 EXIT 0，产出 brand-spec.md、product-facts.md、directions.md、polish-log.md、direction-approved.md 与三版 HTML 初稿（dir-1 24,629B / dir-2 18,555B / dir-3 27,211B），但没有 out/agidsh-home.html 终稿——技能强制先给三方向且 direction-approved.md 需记录用户选择原话，headless 单轮无人在场即停在「请选 A/B/C」。",
				metrics: [
					{ label: "安装", value: "13.3s / 103MB" },
					{ label: "主任务", value: "809s / EXIT 0" },
					{ label: "交付", value: "3 版初稿，无终稿" },
				],
				evidence: "trace://AGIDSH-E-2026-0003/T-01 · win-r01/headless.log（389,428B）",
			},
			{
				time: "18:14",
				phase: "环境阻断与诚实降级",
				title: "PowerShell 被沙箱 ACL 拒绝，门禁脚本全部未跑",
				status: "fail",
				detail:
					"DSH 沙箱内 PowerShell 执行报 SetNamedSecurityInfoW failed (Win32 5)，无法运行 learn.py / design_lint.py / polish.py / verify.py 与浏览器截图。模型没有伪造通过：在 polish-log.md 与 direction-approved.md 中明确写出「截图、polish、lint、verify 均未跑，仅做代码审校，待环境恢复补跑」。",
				metrics: [
					{ label: "受阻脚本", value: "learn / lint / polish / verify / 截图" },
					{ label: "造假", value: "无（如实披露）" },
				],
				evidence: "polish-log.md · direction-approved.md「未做 / 待补」",
			},
			{
				time: "18:15",
				phase: "评测员补证",
				title: "Edge 无头补截三版初稿用于目检",
				status: "info",
				detail:
					"评测员用本机 Edge 无头对三版初稿各截 1440×900 截图（dir-1 271,391B / dir-2 208,025B / dir-3 154,508B）：三版均为 1440×900 可完整渲染的单文件 HTML；dir-3「工作台即首页」有左侧频道栏、中央提问框与右侧三步上手，dir-1 深色插件母舰底部有四张插件卡。截图仅用于评测目检，不宣称为技能自产。",
				metrics: [
					{ label: "截图", value: "3 张（评测员补截）" },
					{ label: "画布", value: "1440×900" },
				],
				evidence: "win-r01/shots/dir-1..3.png",
			},
			{
				time: "18:16",
				phase: "卸载与回滚验证",
				title: "卸载后配置还原、依赖 103MB→6.7MB",
				status: "ok",
				detail:
					"Windows headless 执行 dsh plugin remove huashu-design：package.json 恢复为仅含 dsh-connect-workbuddy；node_modules 103,130,223B → 6,667,806B；*huashu* 过滤无残留。",
				metrics: [{ label: "node_modules", value: "103MB → 6.7MB" }],
				evidence: "卸载前后 package.json diff",
			},
			{
				time: "18:17",
				phase: "评分与上线",
				title: "3.6 · ★★★☆☆；详情页评测报告上线",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.5 / A 3.8 / C 3.8 / E 3.1 → 总分 3.6 · ★★★☆☆。低分项：T-01 未交付终稿（completion 2.5）、耗时与包体（cost 2.5）、沙箱脚本失败；高分项：三版初稿设计完成度（delight 4.0）、卸载与恢复（reversibility 4.5）。",
				metrics: [
					{ label: "总分", value: "3.6 · ★★★☆☆" },
					{ label: "测试", value: "1 条（partial）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0003.json",
			},
		],
		takeaways: [
			"设计类技能可能是「人在环」流程：强制三方向审批在 headless 单轮里不会自动前进，用来做评测时要预留第二轮选方向。",
			"Windows 沙箱拦截 PowerShell 时，技能的设计自检链会整体失效；评测环境需要额外确认脚本可执行权限。",
			"注册为可运行产物需看最终文件是否落在约定路径；只有方向稿时，完成度不能按「能打开」算满分。",
		],
	},
	"AGIDSH-E-2026-0004": {
		title: "dsh-our-free-model：不填 Key 的免费模型通道，先要一个 Bun",
		summary:
			"模型路由插件的真实一轮：装完 1.7 秒，但首跑先撞两道门——Kilo 免费池在本机出口不出现，OpenCode 免费通道要本机 Bun。补上便携 Bun 1.4.5 后，免费模型 9.1 秒答出 OK、10.8 秒读文件算对 50；卸载时程序干净、数据目录留下 14.6MB。",
		startedAt: "2026-12-16 20:33",
		endedAt: "2026-12-16 20:50",
		duration: "约 17 分钟（安装 1.7s + 4 次模型尝试 + 卸载回滚验证）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Windows 11 · 本机 DSH 客户端内置 CLI 0.3.0-rc.2 · headless profile（评估专用，未动桌面 profile）",
			"provider: our-free-model（cordis.patch.yml 指定）· 模型 deepseek-v4.1-flash-free",
			"便携 Bun 1.4.5（OUR_FREE_MODEL_BUN）· 插件 @ebony-vinyl/dsh-our-free-model 3.1.0（npm tarball 2.99MB / 155 文件）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.1 / A 3.9 / C 3.8 / E 3.4 · gateResult=warn（安全与国内可用提示，无封顶）",
			tone: "ok",
		},
		steps: [
			{
				time: "20:33",
				phase: "预检与供应链",
				title: "98,928 星、零依赖、9.6MB：一个功能很多的模型 provider",
				status: "info",
				detail:
					"npm 固定 @ebony-vinyl/dsh-our-free-model@3.1.0（2026-12-13 发布，2.99MB tarball，解包 9.62MB / 155 文件，MIT，0 依赖、0 安装脚本）；GitHub Ebony-Vinyl/dsh-our-free-model 98,928 星，main 已到 3.1.2（12-16 提交 d83417d9）。README 28KB 宣称：装上后模型选择器多出一组免费模型，无需账号/Key，另有 10 个账号渠道与 77 家聚合 Key 渠道。",
				metrics: [
					{ label: "包体", value: "9.62MB / 155 文件" },
					{ label: "运行依赖", value: "0" },
					{ label: "安装脚本", value: "无" },
				],
				evidence: "preflight.mjs · npm view · GitHub API",
			},
			{
				time: "20:33",
				phase: "静态安全审查",
				title: "未见恶意行为；但包内有大块预打包物与封存凭据段",
				status: "warn",
				detail:
					"grep 未发现 eval/new Function；无浏览器 Cookie 读取；src/subscriptions.js 的 NATIVE 只读 ~/.codex/auth.json、~/.claude/.credentials.json、~/.gemini/oauth_creds.json，且仅在显式 discover/importLocal 时触发。需注意：vendor/channel-pack/pack.js 2.8MB、vendor/ofm-native/*.json.gz 0.94MB、client.js 1MB；src/vault.js 内含 AES-256-GCM 封存凭据（仅 DSH shell 门禁解锁）；启动会探测出口 IP（api.ipify/ipinfo/ipapi），自管安装默认每 6 小时查更新。更新清单带 Ed25519 签名与 pinned 公钥。",
				metrics: [
					{ label: "危险调用", value: "未发现 eval/new Function" },
					{ label: "预打包物", value: "2.8MB + 0.94MB + 1MB" },
				],
				evidence: "grep · src/subscriptions.js L16-20 · src/vault.js L1-22",
			},
			{
				time: "20:34",
				phase: "安装到 headless",
				title: "1.7 秒装好、node_modules +9.6MB",
				status: "ok",
				detail:
					"备份 package.json / cordis.patch.yml 后，dsh plugin --profile headless add 本地 npm tarball：1.7s，+1 包，node_modules 6,667,806B → 16,293,403B，仅有 peerDependencies 警告；package.json 的 dsh.profile.bundles 自动追加 @ebony-vinyl/dsh-our-free-model。",
				metrics: [
					{ label: "安装耗时", value: "1.7s" },
					{ label: "体积增量", value: "9.6MB" },
				],
				evidence: "dsh plugin add 输出 · package.json",
			},
			{
				time: "20:34",
				phase: "T-01 · Kilo 免费池",
				title: "失败：Kilo 模型在本机出口不可用",
				status: "fail",
				detail:
					"把 agent-default-model 指向 provider: our-free-model / model: kilo-auto/free，headless 23s 后 EXIT 1：「SERVER: our free model does not serve \"kilo-auto/free\" on this egress」。此时插件 catalog.json 里只有 OpenCode 免费通道的模型，没有 Kilo 条目；直接访问 Kilo 公共网关 /models 却能看到 kilo-auto/free 等 12 个免费模型，说明插件侧在本机出口没有把它纳入可用目录。",
				metrics: [
					{ label: "尝试", value: "1 次 / 23s" },
					{ label: "结果", value: "EXIT 1" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-01 · win-t01/headless.log",
			},
			{
				time: "20:35",
				phase: "T-02 · OpenCode 免费通道（无 Bun）",
				title: "失败但报错可操作：免费通道需要本机 Bun",
				status: "fail",
				detail:
					"改配置 provider: our-free-model / model: deepseek-v4.1-flash-free，headless 14.7s 后 EXIT 1，返回中英双语错误：OpenCode 免费车道推理需要本机 Bun，请安装 Bun 或把路径写进 OUR_FREE_MODEL_BUN，也给出了 OUR_FREE_MODEL_FREE_TRANSPORT=node 回退，并预告上游可能 403/429。README「快速开始」并未提 Bun 前置。",
				metrics: [
					{ label: "尝试", value: "1 次 / 14.7s" },
					{ label: "报错", value: "缺 Bun（给出修复指引）" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-02 · win-t02/headless.log",
			},
			{
				time: "20:38–20:40",
				phase: "评测环境补齐",
				title: "取便携 Bun 1.4.5，不装全局、不污染系统",
				status: "info",
				detail:
					"从 npm @oven/bun-windows-x64@1.4.5 取到 bun.exe（115MB），解到临时目录后以 OUR_FREE_MODEL_BUN 指向它；未做全局安装，Windows headless profile 的包清单不变。",
				metrics: [{ label: "Bun", value: "1.4.5 便携版 / 115MB" }],
				evidence: "~/.tmp_bun/package/bin/bun.exe --version → 1.4.5",
			},
			{
				time: "20:40–20:41",
				phase: "T-03 / T-04 · 补 Bun 后复测",
				title: "免费模型真的通了：答 OK 9.1s，读文件算 50 10.8s",
				status: "ok",
				detail:
					"T-03 同模型、同问题（只回复 OK）：9.1s，EXIT 0，输出 OK（带简化 reasoning 段）。T-04 新任务：读取当前目录 input.txt（alpha 17 / beta 25 / gamma 8）求和，10.8s，EXIT 0，正确输出 50，日志显示它经 MCP 的 read 工具读取了文件。插件 stats.json 记录：requests=9、failedRequests=4、logical turns=13/failed=8；deepseek-v4.1-flash-free 累计输入 31,591 tokens、输出 313、ttft 均值 16,277ms。",
				metrics: [
					{ label: "T-03", value: "9.1s / EXIT 0 / OK" },
					{ label: "T-04", value: "10.8s / EXIT 0 / 50" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-03 · T-04 · win-t03/t04/headless.log",
			},
			{
				time: "20:42–20:43",
				phase: "卸载与回滚",
				title: "程序卸载干净，但留下 947 文件 / 14.6MB 数据目录",
				status: "warn",
				detail:
					"remove @ebony-vinyl/dsh-our-free-model 后 package.json 恢复为仅 dsh-connect-workbuddy，node_modules 回到 6,667,806B，无 *free-model* 残留；恢复 cordis.patch.yml 备份后默认模型（WorkBuddy）3.3s 正常回复 OK（T-05）。但 ~/.dsh/our-free-model 仍存在：947 文件 / 14,615,445B，含 catalog/settings/stats、availability.json 与解包的原生市场产物。",
				metrics: [
					{ label: "node_modules", value: "16.29MB → 6.67MB" },
					{ label: "数据残留", value: "947 文件 / 14.6MB" },
				],
				evidence: "trace://AGIDSH-E-2026-0004/T-05 · 卸载前后对比",
			},
			{
				time: "20:45",
				phase: "评分与上线",
				title: "3.6 · ★★★☆☆：能用且透明，但前置与残留拉低体验",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.1 / A 3.9 / C 3.8 / E 3.4 → 总分 3.6 · ★★★☆☆。加分：隐私/边界文档极透明（boundary 4.0）、免费通道实测能用且支持工具调用（completion 3.5）、工程规范（structure/docs 4.0）。扣分：安装需额外 Bun（install 3.0）、仅 2 次成功且无重复（stability 3.0）、卸载留 14.6MB（reversibility 3.0）、首跑失败与延迟/体积（cost 3.0）。",
				metrics: [
					{ label: "总分", value: "3.6 · ★★★☆☆" },
					{ label: "测试", value: "5 条（2 fail / 3 pass）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0004.json",
			},
		],
		takeaways: [
			"「不填 Key 就能免费用模型」在 2026-12 的国内网络下实测成立；OpenCode 免费通道的前置是本机 Bun。装好后仍需确认运行时前置是否齐全。",
			"模型 provider 类插件在 headless 下需改 provider/model 才能验证；Kilo 免费池在本次出口被拒（does not serve on this egress），实测可用的是 deepseek-v4.1-flash-free。",
			"免费池的 prompt 可能被上游记录：不要发送密钥或商业机密；卸载后 ~/.dsh/our-free-model 残留约 15MB，需手工删除。",
			"免费通道首字延迟均值约 16 秒、极简任务 9–11 秒；免费额度与上游可达性不由插件控制；本评测未做与自有 Key 的对照。",
		],
	},
	"AGIDSH-E-2026-0005": {
		title: "dsh-market 1.88.3 插件市场首测：装上能开，目录接口卡住",
		summary:
			"WSL 双 profile（web + headless）实测 dshmarket 1.88.3：安装 16s/5s、web 服务 3s 启动、自带 status/installed/check/catalogs 接口全通，但核心的 /dsh-market/registry 公共目录两次请求（25s、100s）均 0 字节超时，浏览/搜索/一键安装未完成；卸载干净只留 79B 计数状态。",
		startedAt: "2026-12-16 21:59",
		endedAt: "2026-12-16 22:12",
		duration: "约 13 分钟（安装 16s + headless 4s + web 探测 + 两次 registry 超时 125s + 卸载）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.2（WSL web + headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"对象：npm dshmarket@1.88.3（tarball 1,242,711B / 解包 4,409,524B / 171 文件）；GitHub dsh-market/dsh-market tag v1.88.3 → commit ac4f300aed6984f940be8a7477b475eb065be60e",
		],
		verdict: {
			label: "3.5 · ★★★☆☆",
			note: "T 3.6 / R 3.1 / A 3.8 / C 4.0 / E 2.9 · gateResult=warn · 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "21:59",
				phase: "供应链与静态审查",
				title: "npm/Release/tag 三处对齐，171 文件无 eval/new Function",
				status: "ok",
				detail:
					"npm dshmarket@1.88.3（2026-12-15 发布，maintainer fkysly，258 个历史版本，运行依赖仅 js-yaml/undici，无 postinstall）；GitHub Release v1.88.3 资产 1,242,711B（sha256 05df0100…）；仓库 14,896 星 MIT；解包 171 文件 4,409,524B，grep 无 eval/new Function/execSync，child_process 仅用于 pnpm/dsh plugin/git/gh auth token/重启。",
				metrics: [
					{ label: "解包", value: "4.41MB / 171 文件" },
					{ label: "依赖", value: "2 运行依赖 / 0 安装脚本" },
				],
				evidence: "npm view · GitHub API · tarball 静态 grep",
			},
			{
				time: "22:00",
				phase: "隐私与权限面",
				title: "默认开启每日匿名计数，权限面宽但功能相称",
				status: "warn",
				detail:
					"lib/telemetry.js：每 UTC 日一次 POST 到 https://t.dshmarket.com/v1/ping，仅含随机安装 ID、市场版本、DSH 版本、端类型、区域、是否打开过市场；可用设置或 DSH_MARKET_TELEMETRY=0 关闭。lib/npmrc.js 只解析 npm registry 凭据映射；lib/gist.js 仅在用户触发 Gist 同步时 spawn `gh auth token`；重启要求环回来源；client/client.js 1.45MB 未逐行审计。",
				metrics: [
					{ label: "匿名计数", value: "默认开 / 可关" },
					{ label: "client.js", value: "1.45MB（未逐行）" },
				],
				evidence: "lib/telemetry.js L8-66 · lib/npmrc.js L159-206 · lib/gist.js L174",
			},
			{
				time: "22:01–22:02",
				phase: "安装到 WSL 双 profile",
				title: "web 16s / headless 5s 装好，node_modules +7.26MB",
				status: "ok",
				detail:
					"备份 package.json 后：`dsh plugin --profile web add dshmarket@1.88.3` EXIT 0 / 16s（pnpm Done in 8.2s，+4 包），node_modules 2,124B→7,267,144B；headless add EXIT 0 / 5s（pnpm 47ms 复用 store），7,267,159B。两 profile bundles 自动追加 dshmarket，各有 1 个 @deepseek-ai/cordis peer 警告。",
				metrics: [
					{ label: "web 安装", value: "16s / 8.2s pnpm" },
					{ label: "headless 安装", value: "5s / 47ms" },
					{ label: "体积", value: "node_modules → 7.27MB" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/{web,headless}-package.json.bak · install 日志",
			},
			{
				time: "22:04",
				phase: "headless 加载",
				title: "装入市场后普通任务 4s EXIT 0 输出 OK",
				status: "ok",
				detail:
					"run-headless.sh（TOKENPLUS_API_KEY 自动注入）跑「只回复 OK 两个字母」：EXIT 0 / 4s / headless.log 3B=OK；说明 headless 下插件不会拖垮启动，但也没有 UI 价值。",
				metrics: [
					{ label: "EXIT", value: "0" },
					{ label: "耗时", value: "4s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/t01-headless/headless.log",
			},
			{
				time: "22:03–22:07",
				phase: "dsh web 启动与接口探测",
				title: "3s 起服务，status/installed/check/catalogs 全 200",
				status: "ok",
				detail:
					"`dsh --profile web --no-open --port 4400 --host 127.0.0.1` 3s 就绪；token 换 cookie 后 GET / 得 49,856B HTML（title DeepSeek Harness，含 dshmarket 资源）；/dsh-market/status 200（version 1.88.3、pnpm true、regions global/china、anonymousCount true）；/installed 200（dshmarket 1.88.3、activation live via bundle patch、diagnostics findings []）；/check 200（38,272B）；/catalogs 200（publicCatalog enabled）。未知路径 /dsh-market/nope → 404。",
				metrics: [
					{ label: "启动", value: "3s" },
					{ label: "根页", value: "49,856B / 200" },
					{ label: "诊断", value: "/check 38,272B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/t02-web/（root.html · status.json · installed.json · self.json=/check · catalogs.json）",
			},
			{
				time: "22:03 / 22:06",
				phase: "公共目录抓取（核心失败面）",
				title: "GET /dsh-market/registry 25s、100s 两次均 0 字节超时",
				status: "fail",
				detail:
					"web 正常运行时请求 /dsh-market/registry：第一次 curl -m 25 超时（curl 28，0 bytes），第二次放宽到 100s 仍超时（HTTP 000，0 bytes），期间无任何错误 JSON 或降级目录返回；因此目录浏览、搜索与一键安装（install 路由同样先 await loadRegistry()）均无法在本环境完成。同期 awesome-dsh-plugin.com / registry.npmjs.org / dshmarket.com 直连可达（3–6s）。",
				metrics: [
					{ label: "25s 尝试", value: "超时 / 0B" },
					{ label: "100s 尝试", value: "超时 / 0B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0005/t02-web/web.log · curl 输出",
			},
			{
				time: "22:09",
				phase: "卸载与回滚",
				title: "双 profile 卸载 2s 完成，package.json 回到逐字节一致",
				status: "ok",
				detail:
					"`plugin --profile web|headless remove dshmarket` 各 EXIT 0 / 2s；两 package.json diff 与备份零差异，node_modules 7,267,144B→2,190B、7,267,159B→2,205B，无 dshmarket 目录；仅残留 ~/.dsh/dsh-market/telemetry.json 79B（enabled:true、随机 id、lastDay 2026-12-16），已顺手删除。",
				metrics: [
					{ label: "卸载耗时", value: "2s / 2s" },
					{ label: "残留", value: "telemetry.json 79B" },
				],
				evidence: "remove-web.log · remove-headless.log · diff package.json",
			},
			{
				time: "22:11",
				phase: "评分与发布准备",
				title: "3.5 · ★★★☆☆：装/开/卸都利落，核心目录链路卡死拖低完成度",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.1 / A 3.8 / C 4.0 / E 2.9 → 总分 3.5 · ★★★☆☆（gateResult=warn，无封顶）。加分：文档极其完整（docs 4.5）、结构规范（4.0）、场景匹配（4.0）、安装与卸载可逆、静态扫描干净。扣分：registry 卡死无报错（errorHandling 2.5 / completion 2.5）、单次运行（stability 3.0）、默认匿名计数与 1.45MB client.js 审查面。",
				metrics: [
					{ label: "总分", value: "3.5 · ★★★☆☆" },
					{ label: "测试", value: "5 条（4 pass / 1 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0005.json",
			},
		],
		takeaways: [
			"UI/平台类插件「装得上、服务起得来」≠「能用」：核心目录接口 /dsh-market/registry 不返回时，浏览/搜索/一键安装全线停摆，评测必须把数据接口放进主任务。",
			"网络依赖要单列失败面：registry 在 25s 与 100s 都没有报错或降级目录，这种「无响应」比明确报错更伤用户；国内网络环境下应把区域回退与超时行为都测一遍。",
			"高星大项目也要锁版本与哈希：dshmarket 已发 258 个版本、main 领先 release，本次固定 1.88.3 + Release sha256 05df0100…；1.45MB client.js 未逐行审计，报告里如实写明范围。",
			"默认开启的匿名计数与宽权限（pnpm/git/重启）不是 P0，但要在 cons 与 advice 里写清开关与清理位置（~/.dsh/dsh-market）。",
		],
	},
	"AGIDSH-E-2026-0006": {
		title: "BrowserSkill 0.7.0 首测：三轮回测终跑通——东京转发取 bsk + Windows Edge 扩展，9 秒打开 example.com 出摘要",
		summary:
			"腾讯 BrowserSkill 的 DSH 插件 @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0：插件本体 web 8s / headless 3s 装好（192KB、0 运行依赖）、普通任务 4–6s 不误触发、卸载干净。首轮（22:17）点名 browser-skill 后自动装 bsk 在沙箱 curl github.com 挂死，240s 超时零输出；二轮（23:04–23:19 经东京服务器转发）东京 18.6s 下完 bsk 9,689,463B（sha256 e92f186d… 与官方 digest 一致），装好 bsk 0.7.0/daemon/doctor 正常，但无扩展时 bsk open 35s 明确报「no browser is connected」、agent 不收敛仍 200s 超时；三轮（23:37–23:42）用 Windows 本机 Edge 159 以 headless=new + 隔离 profile + --load-extension 解包扩展连上 WSL daemon（bsk browsers 见 edge 159.0.0.0 / ext 0.7.0，doctor 全 ok），`bsk open` 2s 返回 VOM，DSH headless 任务 9s 完成并产出 324B 中文摘要、会话自动关闭；评分由 3.5 · ★★★☆☆ 修订为 3.8 · ★★★☆☆。",
		startedAt: "2026-12-16 22:17",
		endedAt: "2026-12-16 23:46（首轮 22:17–22:31；二轮 23:04–23:22；三轮 23:35–23:46）",
		duration: "首轮约 14 分钟 + 二轮约 16 分钟（东京下载 28s + 回传 131s + 装 bsk 10s + T-03b 200s 超时）+ 三轮约 11 分钟（Windows Edge 载扩展/连 daemon + 端到端 9s + 复验与记录）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.2（WSL web + headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"初始环境：无 bsk CLI（~/.local/bin 不存在）、无浏览器扩展；对象 @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0（Tencent/BrowserSkill main c92f519，cli-v0.7.0 / ext-v0.7.0）",
		],
		verdict: {
			label: "3.5 · ★★★☆☆",
			note: "T 3.8 / R 3.5 / A 4.0 / C 3.9 / E 3.9 · gateResult=warn · 无封顶 · 22:31 初评 3.5 · ★★★☆☆ → 23:22 二轮 3.5 · ★★★☆☆ → 23:44 三轮 3.8 · ★★★☆☆",
			tone: "warn",
		},
		steps: [
			{
				time: "22:17",
				phase: "供应链与静态审查",
				title: "腾讯官方仓库 + npm 官方 scope，34 文件 192KB 无危险调用",
				status: "ok",
				detail:
					"npm @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0（2026-12-14 发布，maintainer wxg_prc_cpg@tencent.com，15 个版本，0 运行依赖、无安装脚本，tarball 64,822B / 解包 192,668B / 34 文件）；仓库 Tencent/BrowserSkill 11,113 星、MIT、main c92f519（2026-12-16），cli-v0.7.0 资产 sha256 aa8effd8… / ext-v0.7.0 zip 1,323,606B；静态 grep 无 eval/new Function/execSync，无 ~/.ssh / .credentials / auth.json 读取；child_process 4 处用于 daemon/安装流程。",
				metrics: [
					{ label: "解包", value: "192.7KB / 34 文件" },
					{ label: "运行依赖", value: "0" },
				],
				evidence: "npm view · GitHub API · tarball 静态 grep",
			},
			{
				time: "22:18",
				phase: "安装到 WSL 双 profile",
				title: "web 8s / headless 3s 装好，自动加入 bundles",
				status: "ok",
				detail:
					"`dsh plugin --profile web add @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0` EXIT 0 / 8s（pnpm 5.2s，+1 包），headless EXIT 0 / 3s（23ms 复用 store）；node_modules 2,190B→195,658B（web）、2,205B→3,005B（headless）；两 profile 均有 @deepseek-ai/cordis 与 @deepseek-ai/schemastery 两个 peer 警告；bundle 自动追加。",
				metrics: [
					{ label: "web 安装", value: "8s / 5.2s pnpm" },
					{ label: "headless", value: "3s / 23ms" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{install-web.log,install-headless.log}",
			},
			{
				time: "22:20",
				phase: "普通 headless 任务（负样本）",
				title: "不点名 browser-skill 时 4s 输出 OK，不误触发",
				status: "ok",
				detail:
					"run-headless.sh 任务「只回复 OK 两个字母」：EXIT 0 / 4s / headless.log 3B=OK，未启动安装器、未拉 bsk。证明插件加载不干扰普通任务。",
				metrics: [
					{ label: "EXIT", value: "0" },
					{ label: "耗时", value: "4s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t02-plain/headless.log",
			},
			{
				time: "22:19–22:24",
				phase: "浏览器任务（核心）",
				title: "任务 240s 超时：skill 被唤起并自动跑安装器，日志仅 86B",
				status: "fail",
				detail:
					"任务「使用 browser-skill 技能打开 https://example.com 并总结页面，完成后结束浏览器会话」：EXIT 124 / 240s；timeout 前日志 0B，kill 后 headless.log 仅 86B『dsh: session ...: flush on a closed handle』；未打开任何网页、无总结、无错误提示。",
				metrics: [
					{ label: "EXIT", value: "124（超时）" },
					{ label: "输出", value: "86B / 0 进度" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t01-headless/headless.log",
			},
			{
				time: "22:24–22:25",
				phase: "失败点进程采样",
				title: "进程树锁定：install-bsk.mjs → install.sh → curl GitHub 挂住",
				status: "warn",
				detail:
					"第二轮带 ps 采样：t=5s 时 dsh 启动；t=10s 起出现 bwrap 沙箱内 `node .../browser-skill-dsh-plugin/bin/install-bsk.mjs` → `sh .../install.sh` → `curl -fsSL https://github.com/Tencent/BrowserSkill/releases/latest/download/version.json`；t=20s、t=35s 同一 curl 仍在，日志 0 字节；35s 时手动结束进程组。证明 skill 触发准确，但安装链路在沙箱网络里无超时地挂住。",
				metrics: [
					{ label: "卡住命令", value: "curl version.json" },
					{ label: "持续", value: "≥25s（采样窗）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t03-trace/run.log · ps 采样输出",
			},
			{
				time: "22:26–22:29",
				phase: "手动安装 bsk CLI",
				title: "取到版本 0.7.0，下载 8.9MB 二进制 150s 超时；代理 90s 仅 1.9MB",
				status: "fail",
				detail:
					"普通 shell 直接跑 bin/install-bsk.mjs：日志显示 fetching version.json → latest version is 0.7.0 → downloading bsk-v0.7.0-x86_64-unknown-linux-musl.tar.gz，150s 超时 EXIT 124，未写入 ~/.local/bin。直连 version.json 重试 3.45s / HTTP 200（1484B，偶发可达）；经 gh-proxy.com 下载 9,689,463B 资产 90s 仅得 1,900,481B（部分文件，已删）。",
				metrics: [
					{ label: "installer", value: "EXIT 124 / 150s" },
					{ label: "资产", value: "9.69MB，未完成" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/t04-bsk-install/install-bsk.log",
			},
			{
				time: "22:30",
				phase: "卸载与回滚",
				title: "双 profile 各 2s 卸净，package.json 逐字节还原",
				status: "ok",
				detail:
					"remove 两 profile 各 EXIT 0 / 2s；package.json diff 与备份一致；node_modules 回到 2,190B / 2,205B；无 bsk、无 ~/.local/bin、无 ~/.dsh/browser-* 残留；仅剩空目录 node_modules/@wxg-prc-cpg（已顺手 rmdir）。",
				metrics: [
					{ label: "卸载", value: "2s / 2s" },
					{ label: "残留", value: "仅空 scope 目录" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/remove-{web,headless}.log",
			},
			{
				time: "22:31",
				phase: "评分",
				title: "3.5 · ★★★☆☆：本体轻、触发准、文档全，但装 bsk 链路与失败反馈拖垮完成度",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.3 / A 3.9 / C 3.8 / E 2.9 → 总分 3.5 · ★★★☆☆（gateResult=warn）。加分：文档与边界 4.0、触发 3.5（正负样本均有证据）、卸载可逆 4.0、版本规范 4.0。扣分：国内下载 2.5、errorHandling 2.5、completion 2.5（核心浏览器任务未完成）。",
				metrics: [
					{ label: "总分", value: "3.5 · ★★★☆☆" },
					{ label: "测试", value: "5 条（3 pass / 2 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0006.json",
			},
			{
				time: "23:04–23:14",
				phase: "重测：网络绕行（东京服务器转发）",
				title: "东京 18.6s 下完 bsk 9.69MB，sha256 与官方一致；回传 131s，bsk 0.7.0 daemon 就绪",
				status: "ok",
				detail:
					"WSL 侧无 sshpass，改用 SSH_ASKPASS 免交互登录东京服务器（43.163.199.12）；在东京用 PowerShell 下载 cli-v0.7.0 的 x86_64-unknown-linux-musl 资产：bsk.tgz 9,689,463B / 18.6s（~520KB/s），并取回 Chrome 扩展 zip 1,323,606B 与 version.json；scp 回 WSL 131s；本地 sha256 e92f186d2d7ae8948e595e6e48fc5e5f526580c95554339848b7f80209ec8844 与 GitHub 资产 digest 完全一致。解压得 bsk 24.5MB，放 ~/.local/bin/bsk，bsk --version=0.7.0，daemon 自动启动 pid 645 @ ws://127.0.0.1:52800；bsk doctor：家目录/daemon/身份/协议/本地校验均 ok，仅 extension connected FAIL（自述 0 browsers connected）。",
				metrics: [
					{ label: "东京下载", value: "18.6s / 9,689,463B" },
					{ label: "回传+装好", value: "131s + 秒级" },
					{ label: "sha256", value: "e92f186d… 与官方一致" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-dl,retest-notes/official-digest.txt,retest-notes/evidence.txt}",
			},
			{
				time: "23:15–23:19",
				phase: "重测：T-03b（bsk 已装、无浏览器扩展）",
				title: "bsk open 35s 明确报「无浏览器连接」，但 agent 不收敛，200s 超时仍无产物",
				status: "warn",
				detail:
					"重装插件（headless 2s / web 3s，2 个 peer 警告照旧）后同一任务重跑：+1.2s 加载 browser-skill；+1.9s 执行 `bsk open \"https://example.com\"`；+37.0s 返回 exit 1 明确报错「error: no browser is connected to the daemon / hint: open the browser-skill extension … / details: no browser is currently connected」；随后模型自行尝试 bsk browsers、bsk doctor、读 environment.md、甚至试着起 chrome-headless-shell 并寻找 libnspr4 等共享库，直至 ~197s turn aborted，整任务 EXIT 124 / 200s、headless.log 仅 86B『flush on a closed handle』。另单独直跑 `bsk open` 复现：EXIT=1 / 35s，错误文本一致。",
				metrics: [
					{ label: "bsk open 报错", value: "35s / exit 1 / 明确" },
					{ label: "整任务", value: "200s 超时 EXIT 124" },
					{ label: "日志", value: "86B 无摘要" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-t03-noext/bsk-open-direct.out,retest-t03-noext/run.out} · session transcript",
			},
			{
				time: "23:15–23:21",
				phase: "重测：扩展/完整浏览器补装尝试",
				title: "chrome-headless-shell 不能加载扩展；完整 Chromium 206MB 预估 ~35 分钟，中止",
				status: "warn",
				detail:
					"解包 Chrome 扩展 zip（39 文件，manifest v3，minimum_chrome_version 125，debugger/tabs/scripting 等权限）；用持久 sysroot 库启动系统自带 chrome-headless-shell 160.0.8195.19 并加 `--disable-extensions-except/--load-extension`，10s 后 profile 下没有 Extensions 目录、bsk browsers 仍为空 → headless shell 不支持扩展。尝试用 Playwright 1.66.0 下载完整 Chrome for Testing 160（206.2MiB），实测 ~100KB/s（45s 仅 4.5MB，预计 ~35 分钟）已中止；Windows 主机也未安装 Chrome/Edge。因此扩展连接与真实网页任务仍未验证。",
				metrics: [
					{ label: "headless_shell+ext", value: "未加载（0 browsers）" },
					{ label: "完整 Chromium", value: "206MB · ~100KB/s · 中止" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/retest-dl/ext-unpack · /tmp/hs-prof.log",
			},
			{
				time: "23:22",
				phase: "重测：评分修订",
				title: "仍 3.5 · ★★★☆☆：R 3.3→3.4（errorHandling 2.5→3.0），核心完成度仍 2.5",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.4 / A 3.9 / C 3.8 / E 2.9 → 总分 3.5 · ★★★☆☆（gateResult=warn，无封顶）。变更：errorHandling 2.5→3.0（无扩展报错明确且给商店链接，doctor 可诊断；但首次安装静默挂死、agent 不收敛仍在）；另修正供应链事实：Linux x86_64 musl 资产应为 9,689,463B / sha256 e92f186d…（此前 8,914,201B / aa8effd8… 是 aarch64 资产）；tests 补 T-06（pass，东京转发下载+安装验证）、T-07（partial，无扩展重跑/失败面）。",
				metrics: [
					{ label: "总分", value: "3.5 · ★★★☆☆（不变）" },
					{ label: "测试", value: "7 条（4 pass / 1 partial / 2 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0006.json（23:22 修订）",
			},
			{
				time: "23:35–23:40",
				phase: "三轮：Windows 浏览器接入（用户提示 Windows 有 Chrome/Edge）",
				title: "Edge 159（headless=new + 隔离 profile + 解包扩展）经 localhost:52800 连上 WSL bsk daemon",
				status: "ok",
				detail:
					"WSL 内重装 bsk（~/.local/bin/bsk 0.7.0）并启动 daemon pid 419 @ 127.0.0.1:52800（localhostForwarding 使 Windows 可直连）；解包扩展（39 文件，MV3）到 Windows 目录；用 `msedge.exe --headless=new --user-data-dir=D:\\...\\tmp_edge_prof --disable-extensions-except=<ext> --load-extension=<ext> --remote-debugging-port=9334 about:blank` 启动（不触碰用户日常 profile）。" +
					"先以 DevTools targets 确认 `chrome-extension://donpapcnlbongaihiapecellmbdnjakb/background.js` 已运行，随后 `bsk status --json` 出现 browsers=[edge 159.0.0.0 ext 0.7.0 protocol 2.1]，`bsk browsers` 列出 e8eacefb/edge；`bsk doctor` 9 项全 ok（extension connected 1 browser(s)）。直接 `bsk open https://example.com` 2s / EXIT 0 返回 VOM 快照（741x406，Example Domain，多语言段落，@e1 Learn more→iana.org）。",
				metrics: [
					{ label: "浏览器", value: "Windows Edge 159（headless=new）" },
					{ label: "扩展", value: "0.7.0 已连接 · protocol 2.1" },
					{ label: "bsk open", value: "2s / exit 0 / VOM" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-edge-direct/open.out,retest-notes/edge-evidence.txt}",
			},
			{
				time: "23:40–23:42",
				phase: "三轮：T-03c 端到端重跑",
				title: "headless DSH 任务 9s 完成：打开 example.com、324B 中文摘要、会话自动关闭",
				status: "ok",
				detail:
					"同一任务「使用 browser-skill 技能打开 https://example.com 并总结页面，完成后结束浏览器会话。只回复页面摘要。」：EXIT 0 / elapsed 9s / headless.log 324B 中文摘要（保留示例域名说明 + 多语言版本 + iana.org 的 Learn more 链接）；完成后 `bsk status --json` sessions=[]、browsers=1，说明会话已自动归还/关闭；普通任务（只回复 OK）6s 输出 OK，扩展在线状态不误触发。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 9s" },
					{ label: "输出", value: "324B 中文摘要" },
					{ label: "会话", value: "自动关闭 · browsers 在线" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0006/{retest-edge-t03/run.out,retest-edge-t03/headless.log,retest-edge-plain/headless.log}",
			},
			{
				time: "23:44",
				phase: "三轮：评分修订",
				title: "3.8 · ★★★☆☆：核心任务跑通带动完成度/增益/惊喜提升，首用装配与国内网络仍扣分",
				status: "ok",
				detail:
					"五维 T 3.8 / R 3.5 / A 4.0 / C 3.9 / E 3.9 → 总分 3.8 · ★★★☆☆（gateResult=warn，无封顶）。变更：trust.domestic 2.5→3.0（解包扩展+现成 Edge 可用，bsk 仍需转发）；stability 3.0→3.5；trigger 3.5→4.0（正负样本齐）；progressive 3.5；completion 2.5→4.0、gain 3.0→4.0、cost 3.0→3.5、delight 3.0→4.0；tests 增 T-08（pass，端到端 9s）共 8 条；gate installable/domestic 仍 warn（须人工准备 bsk+扩展、国内自称转发）。",
				metrics: [
					{ label: "总分", value: "3.8 · ★★★☆☆" },
					{ label: "测试", value: "8 条（5 pass / 1 partial / 2 fail）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0006.json（23:44 修订）",
			},
		],
		takeaways: [
			"「插件很轻」不等于「安装很快」：DSH 插件本体 192KB/3s 装好，但它按需下载的 bsk 二进制 9.69MB 才是真正的安装瓶颈，评测要把外部二进制获取单列为安装失败面。",
			"install.sh 用 curl 无 --max-time/重试/镜像，在 agent 沙箱里一挂就是 240s 且零输出；这类「静默挂起」对用户伤害最大，应给满分扣分而不是当环境问题轻放。",
			"插件触发可以很准：点名 browser-skill 后模型立即执行技能并拉起安装器，不点名时 4s 正常；用 process 采样能精准定位失败环节，比反复重跑更有价值。",
			"国内用户评估此类技能要先看外部依赖（GitHub Releases、Chrome 商店、扩展）；首轮未装到 bsk/扩展，真实浏览器体验与稳定性都只能标未测。",
			"东京转发实测有效：同一 9.69MB 资产 WSL 直连 150s 未完，经东京 18.6s 下完（~520KB/s），sha256 与 GitHub digest 一致；但资产下载只是第一层——bsk 装好后第二道坎是浏览器扩展，评测要分开计。",
			"无扩展失败面有价值也有缺陷：bsk open 35s 主动报「no browser is connected」并给商店链接、doctor 逐项 ok/FAIL；可 agent 收到报错后仍去翻本机浏览器、找共享库，把 200s 用尽——缺依赖时应快速失败回到用户，而不是让 agent 瞎探索。",
			"WSL 没浏览器也能验证这类插件：用 Windows 现成 Edge/Chrome 以 `--headless=new --user-data-dir=隔离目录 --disable-extensions-except/--load-extension=解包扩展` 启动，扩展经 localhost 转发连进 WSL 的 bsk daemon（bsk browsers/status 可见）；别用 chrome-headless-shell（不支持 --load-extension）。",
			"验证顺序很关键：先 bsk doctor（9 项全 ok）+ bsk browsers（看到 edge 159.0.0.0/ext 0.7.0）确认链路，再跑 DSH 任务；端到端 9s / 324B 摘要 / 会话自动关闭，负样本（普通任务 6s OK）同状态复验不误触发。",
		],
	},
	"AGIDSH-E-2026-0007": {
		title: "agentmemory 0.9.36 首测：一句命令接上 DSH，新会话 8 秒答出旧暗号，但首启引擎卡在 GitHub",
		summary:
			"rohitg00/agentmemory（30,956 星 Apache-2.0，npm 0.9.36）与 DSH 0.3.0-rc.2 集成：agentmemory connect dsh --with-hooks 1s 写入 MCP 配置 + hooks + AGENTS.md；但守护进程首启自动下载 iii-engine v0.25.1（14.29MB）直连 github.com 仅 ~27KB/s 未跑通，经 gh-proxy 2.7s 校验后手动落盘，28s 就绪；实测会话内保存「蓝鲸-47」、全新会话 8s 召回成功，hooks 自动采 1 session/2 observations；代价是 ~703MB npx 缓存 + 32.8MB 引擎 + 28MB 状态、~107MB 常驻内存，卸载残留需手动清。",
		startedAt: "2026-12-16 22:42",
		endedAt: "2026-12-16 22:56",
		duration: "约 14 分钟（接入 1s + 引擎镜像下载 2.7s + 守护进程就绪 28s + 首次会话 74s + 跨会话召回 8s + 卸载清理 40s）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · DSH 0.3.0-rc.2（WSL headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"初始环境：无 ~/.agentmemory、无 ~/.dsh/cordis.patch.yml 与 AGENTS.md；对象 @agentmemory/agentmemory@0.9.36（unpacked 13,251,874B / 391 文件）· 无任何 LLM/向量 API Key（默认 noop provider + bm25-only）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.0 / A 3.9 / C 3.9 / E 3.5 · gateResult=warn · 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "22:42",
				phase: "初查与静态审查",
				title: "30,956 星 Apache-2.0，官方适配 DSH；包 391 文件 13.25MB 无危险调用",
				status: "ok",
				detail:
					"GitHub rohitg00/agentmemory（30,956 星 / 2,768 fork / Apache-2.0 / 2026-02-25 建仓 · 2026-12-16 仍在推送）；npm @agentmemory/agentmemory@0.9.36（2026-12-13，13.25MB 解包 / 391 文件；deps 含 iii-sdk、@anthropic-ai/claude-agent-sdk 等）。docs/dsh.md 明写 DSH 适配：connect 写 $DSH_HOME/cordis.patch.yml（npx -y @agentmemory/mcp）与 AGENTS.md，--with-hooks 再挂原生插件 dist/integrations/dsh.mjs。静态扫描：无 new Function；eval( 仅 4 处且在文档文本；未见 ~/.ssh/.aws 读取，id_rsa/.pem/.env 列在脱敏清单；无 install 钩子。",
				metrics: [
					{ label: "GitHub", value: "30,956 星 · Apache-2.0" },
					{ label: "npm 包", value: "0.9.36 · 13.25MB / 391 文件" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t05-metrics/{metadata.txt,scan.txt}",
			},
			{
				time: "22:43",
				phase: "接入 DSH",
				title: "connect dsh --with-hooks 1s 完成，写入 cordis.patch.yml + AGENTS.md",
				status: "ok",
				detail:
					"`agentmemory connect dsh --dry-run` 0s 列出变更；实跑 1s 完成：~/.dsh/cordis.patch.yml 增两条 insert（agentmemory → dsh-mcp-client / npx -y @agentmemory/mcp / AGENTMEMORY_URL 默认 http://localhost:3111；agentmemory-hooks → /home/uwind/.npm/_npx/7dca643ec1f39b2a/.../dist/integrations/dsh.mjs），~/.dsh/AGENTS.md 注入记忆使用指引（先 memory_recall 再 memory_save）。",
				metrics: [
					{ label: "耗时", value: "1s" },
					{ label: "改动", value: "2 文件 / 2 条 patch" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t01-connect/{connect.out,cordis.patch.yml.after,AGENTS.md.after}",
			},
			{
				time: "22:44–22:48",
				phase: "守护进程首启（第一次卡点）",
				title: "自动装 iii-engine 直连 GitHub 仅 ~27KB/s；镜像 2.7s 校验后 28s 就绪",
				status: "warn",
				detail:
					"首启非交互模式自动下载 iii-engine v0.25.1（14.29MB tgz / 32.8MB 二进制）直连 github.com：150s 仅得 4.8MB（~27KB/s），脚本 max-time 300s 内无法完成，随后终止。改用 gh-proxy.com 镜像 2.7s 下完，sha256 0f486f0f… 与 CLI 内置 0.25.1 linux-gnu 哈希一致；解压到 ~/.agentmemory/bin/iii 后启动 28s 健康：3111 REST / 3113 viewer，iii 守护 23MB + worker 84MB RSS，heap 25MB；status 显示 Provider noop、Embeddings bm25-only。",
				metrics: [
					{ label: "直连速率", value: "~27KB/s（300s 内未完）" },
					{ label: "镜像 / 就绪", value: "2.7s / 28s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t02-daemon/{boot.log,boot2.log}",
			},
			{
				time: "22:48–22:49",
				phase: "T-03 会话内保存与召回",
				title: "memory_save 生成记忆 + memory_recall 命中；hooks 自动采 1 session / 2 observations",
				status: "ok",
				detail:
					"headless 任务要求保存「AGIDSH 评测暗号 蓝鲸-47」再召回：首次 npx 拉 @agentmemory/mcp 形成 262MB 缓存，整轮 74s（22:48:42→22:49:57）；memory_save 成功 mem_mxq8yhwx_5dfe00a497de（type=fact，importance 7）；memory_recall 命中 layer=memory score=1 facts=['用户在 AGIDSH 的评测暗号是 蓝鲸-47。'] 与一条 observation（346 tokens）。status 同时显示 Sessions 1 / Observations 2 / Memories 1，证明 hooks 自动采集生效。",
				metrics: [
					{ label: "耗时", value: "74s（含 262MB MCP 拉取）" },
					{ label: "采集", value: "1 session / 2 obs / 1 mem" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t03-mcp-save/headless.log",
			},
			{
				time: "22:50",
				phase: "T-04 跨会话召回",
				title: "全新 headless 会话 8s 答出「蓝鲸-47」",
				status: "ok",
				detail:
					"新目录全新会话仅问「我在 AGIDSH 的评测暗号是什么？」，模型调用记忆检索后输出正确暗号（UTF-8 蓝鲸-47；日志按本地编码显示为 钃濋哺-47），总耗时 8s（22:50:08→22:50:16），MCP 侧代理到 localhost:3111 正常。核心「跨会话记得住」承诺验证通过。",
				metrics: [
					{ label: "耗时", value: "8s" },
					{ label: "结果", value: "蓝鲸-47（正确）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t04-recall/headless.log",
			},
			{
				time: "22:51–22:54",
				phase: "成本盘点",
				title: "npx 缓存 ~703MB + 引擎 32.8MB + 状态 28MB，常驻约 107MB 内存",
				status: "warn",
				detail:
					"du 实测：~/.npm/_npx/7dca643ec1f39b2a（agentmemory 自身依赖链含 onnxruntime 等）441MB；~/.npm/_npx/ba4b5775a0ab44e2（@agentmemory/mcp 传递依赖）262MB；~/.agentmemory 32MB（iii 32.8MB）；~/.local/share/agentmemory 28MB（state_store.db 等）。进程 RSS：iii 守护 23MB + worker 84MB。默认 noop + bm25-only，重型依赖大多未启用。",
				metrics: [
					{ label: "磁盘", value: "~763MB（含 npx 缓存）" },
					{ label: "内存", value: "~107MB RSS" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/t05-metrics/scan.txt · du/ps 采样",
			},
			{
				time: "22:54–22:56",
				phase: "卸载与回滚（第二次卡点）",
				title: "stop 干净；remove 留 28MB 数据目录 + DSH 两配置残留，手删后 6s 复测正常",
				status: "warn",
				detail:
					"`agentmemory stop --force` 退出 0，3111/3113 端口释放、进程归零。`remove --force` 删除 preferences.json 与 32.8MB 二进制，但数据目录询问项在非交互下被保留（28MB）；~/.dsh/cordis.patch.yml 与 ~/.dsh/AGENTS.md 不被移除（含悬空 npx 缓存 hooks 路径）。手动 rm 两文件 + rm -rf ~/.agentmemory ~/.local/share/agentmemory 后，普通 headless「只回复 OK」6s 输出 OK，tokenplus headless 配置未受影响；npx 缓存 ~703MB 仍留存。",
				metrics: [
					{ label: "stop", value: "0s 退出 · 端口释放" },
					{ label: "手删后复测", value: "6s OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0007/{t06-uninstall/remove.out,t07-post-uninstall/headless.log}",
			},
			{
				time: "22:56",
				phase: "评分",
				title: "3.6 · ★★★☆☆：跨会话记忆真能用且零 Key，但安装成本与卸载残留拉低可靠性",
				status: "ok",
				detail:
					"五维 T 3.6 / R 3.0 / A 3.9 / C 3.9 / E 3.5 → 总分 3.6 · ★★★☆☆（gateResult=warn，无封顶）。加分：核心跨会话召回一次通过（completion 4.0 / gain 4.0）、官方 DSH 适配与边界文档（boundary 4.0）、来源与哈希校验（supplyChain 4.0）。扣分：国内首启引擎下载 2.5、成本 2.5（763MB+107MB）、稳定性仅 1 轮 3.0、卸载残留 3.0。",
				metrics: [
					{ label: "总分", value: "3.6 · ★★★☆☆" },
					{ label: "测试", value: "5 条（3 pass / 2 partial）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0007.json",
			},
		],
		takeaways: [
			"「一行命令接上」是真的：agentmemory connect dsh --with-hooks 1s 完成 MCP+hooks+AGENTS.md 三件事，新会话 8 秒召回旧暗号，这是记忆类插件该有的效果。",
			"首启自动装引擎是最大国内门槛：iii-engine 14.29MB 只从 github.com 拉，直连实测 ~27KB/s 必然吃满 300s；gh-proxy 2.7s + 内置 SHA-256 校验后可手动落位 ~/.agentmemory/bin/iii，这是国内用户的必备绕过法。",
			"体积要提前告知：npx 两缓存 ~703MB（含 onnxruntime 等）+ 32.8MB 引擎 + 28MB 状态、常驻 ~107MB 内存，默认还是 noop+bm25-only，别按宣传以为开箱即语义检索。",
			"卸载不能只信 CLI：remove --force 非交互下保留数据目录，且不会摘掉 ~/.dsh/cordis.patch.yml 与 AGENTS.md（hooks 路径还写死 npx 缓存）。手删 2 文件 + 2 目录后才能干净复测；写评测必须把这三处残留写进 cons。",
		],
	},
	"AGIDSH-E-2026-0008": {
		title: "last30days-skill 4.10.0 首测：解包即用的近 30 天研究，HN+GitHub 22 条出中文摘要；Reddit 国内不可达、/tmp 丢一次交学费",
		summary:
			"mvanhorn/last30days-skill（84,990 星 MIT，Agent Skill 非 DSH 插件）v4.10.0：Release last30days.skill 1,635,968B（sha256 602b187d…，198 文件 5.49MB、178 个 Python 5.17MB、零第三方依赖）解包到 ~/.agents/skills 即被 DSH +0.1s 发现、+2.3s 加载。直接引擎 108s 出 6,241B 报告（HN 12 / GitHub 10；Reddit 两条通道 0 结果、Brave/DDG/Startpage 全 down、Jobs 45s 超时、无 Web 搜索后端、缺 yt-dlp）；DSH headless 主任务 348s EXIT 0 产出 3,293B 中文摘要与真实链接；首轮引擎把输出写 /tmp 跨沙箱命令不可见 → not found 重跑 ~110s；负样本 6s OK；删 3 个目录卸载干净、5s 复测 OK；评分 3.8 · ★★★☆☆。",
		startedAt: "2026-12-16 23:52",
		endedAt: "2026-12-17 00:12",
		duration: "约 20 分钟（东京下载 8s + 回传 60s + 引擎直跑 108s + DSH 主任务 348s + 负样本 6s + 清理 5s）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · DSH 0.3.0-rc.2（WSL headless profile）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214（pi-ai 路由 tokenplus，reasoning off）",
			"Python 3.14.4（/usr/bin/python3，满足 requires-python>=3.12）· 无任何来源 API Key（config env_only）· 浏览器 Cookie 关闭 · 无 Web 搜索后端",
		],
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.8 / R 3.6 / A 4.0 / C 4.0 / E 3.6 · gateResult=warn · 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "23:52",
				phase: "供应链与静态审查",
				title: "84,990 星 MIT、v4.10.0 带 SHA256SUMS；198 文件 5.49MB 纯 Python 无 eval/遥测",
				status: "ok",
				detail:
					"GitHub mvanhorn/last30days-skill：84,990 星 / 7,714 fork / MIT / 2026-01-23 建仓 / main 2026-12-16 仍在推送；Release v4.10.0（2026-12-10 04:35Z，tag 392dc4f4fb）共 10 资产：last30days.skill 1,635,968B（sha256 602b187d…）、全平台 last30days-core-*（linux-amd64 2,660,368B，sha256 810380ea… 与 SHA256SUMS.txt 一致）及各宿主 mcpb。解包 206 entries→198 文件 / 5,488,809B：scripts 178 文件 5.17MB（last30days.py 281,608B、lib/pipeline.py 457,838B 等），pyproject dependencies=[]、requires-python>=3.12。静态扫描：eval( 0 / exec( 0 / os.system 0；subprocess 185 用于可选 CLI 与引擎；无 sentry/posthog/自定义 telemetry；外联域名为 reddit/x/HN/GitHub/Polymarket/YouTube 等正当来源；~/.ssh/.aws/keychain 仅见于防泄漏清单及 opt-in Cookie 提取（默认 --no-browser-cookies，diagnose browser_cookies.reads_values=false）。",
				metrics: [
					{ label: "仓库", value: "84,990 星 · MIT" },
					{ label: "技能包", value: "1.64MB / 198 文件 / 5.49MB" },
					{ label: "依赖", value: "0（Python 3.12+）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t00-probe/{repo.json,release-latest.json,unpacked/,SHA256SUMS.txt}",
			},
			{
				time: "23:53–23:54",
				phase: "获取与安装",
				title: "包经东京转发（8s+60s）回传，解包 ~/.agents/skills/last30days；DSH +0.1s 发现、+2.3s 加载",
				status: "ok",
				detail:
					"Tokyo PowerShell 下载 last30days.skill 8,016ms、last30days-core-linux-amd64 与 SHA256SUMS；scp 回 WSL 共 60s；zip 解包到 ~/.agents/skills/last30days（新建 ~/.agents，无 DSH profile 改动）。DSH headless 实测：user/message 里 available_skills 于 +0.1s 列出 `last30days`，+2.3s 模型调用 skill 工具。引擎自检：`--preflight` → Status: Ready to research with safe defaults（available_sources reddit/hackernews/polymarket/github/grounding；本地写 ~/.config/last30days 与 ~/.local/share/last30days）；`--diagnose` exit 0 / 4,808B 结构化 JSON。",
				metrics: [
					{ label: "东京下载", value: "8.0s（skill）" },
					{ label: "回传", value: "60s" },
					{ label: "DSH 发现/加载", value: "+0.1s / +2.3s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/{t00-probe/diagnose.out,t02-dsh-main 会话 transcript}",
			},
			{
				time: "23:55–23:57",
				phase: "直接引擎（T-02）",
				title: "108s 产出 6,241B 报告：HN 12 / GitHub 10；Reddit 不可达、Jobs 超时、无 Web 搜索后端",
				status: "warn",
				detail:
					"`python3 scripts/last30days.py \"AI coding agents\" --days 30 --emit md --auto-resolve --web-backend none --no-browser-cookies`：✓ Research complete (108.0s)，stdout 6,241B canonical Markdown（badge + Freshness + Warnings + Ranked Evidence Clusters + footer），stderr 2,822B 逐来源状态。数据：Hacker News 12 stories / 72 points / 22 comments；GitHub 10 items / 17 reactions / 15 comments；Reddit 0 threads（RedditWeb/Keyless 无路径：brave/ddg/startpage 全 down）、Jobs lane 45s 超时、YouTube 缺 yt-dlp、X 未启用、web 搜索后端 none。可选 Rust core 自动下载未成功（~/.local/share/last30days/bin 仅 .last30days-core-attempt 11B），Python 回退完成。",
				metrics: [
					{ label: "耗时 / 输出", value: "108s / 6,241B" },
					{ label: "结果", value: "HN 12 · GitHub 10" },
					{ label: "缺失", value: "Reddit 0 · Jobs 超时 · YT 缺" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t01-engine-direct/{run.out,run.err}",
			},
			{
				time: "23:57–00:03",
				phase: "DSH headless 主任务（T-03）",
				title: "348s EXIT 0 出 3,293B 中文摘要；但首轮 /tmp 输出跨命令丢失被迫重跑约 110s",
				status: "warn",
				detail:
					"任务「使用 last30days 技能做最近 30 天 AI coding agents 研究并给中文摘要与引用链接」：EXIT 0 / 348s / headless.log 3,293B（badge 首行 + 关键发现 + 引用链接 + 覆盖说明 + footer；含 AGENTS.md PR 占 4/10、Superpowers 插件争议、Rust CLI 与等待吐槽等）。会话轨迹：+0.1s 发现技能 → +2.3s 加载 → 读 runtime/setup-wizard/runbook/category-peers 等 → 诊断/查帮助/干跑 → +33.1s 启动引擎（内联 `> /tmp/l30d_out.md`），+171.7s 完成（138,614ms）→ +174.4s 读 /tmp/l30d_out.md 报 not found（DSH 沙箱每次 bash 调用 /tmp 隔离）→ 排查 JD 预算耗尽 → +188.9s 改写 cwd `.l30d-out.md` 重跑 → +327.5s 读回 → +344.3s 输出终稿 completed。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 348s" },
					{ label: "输出", value: "3,293B 中文摘要" },
					{ label: "浪费", value: "~110s 重跑（/tmp 不可见）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t02-dsh-main/{run.out,headless.log} + session transcript",
			},
			{
				time: "00:03",
				phase: "负样本（T-04）",
				title: "普通任务 6s 输出 OK，不误触发 last30days",
				status: "ok",
				detail:
					"同 env headless 任务「只回复 OK 两个字母」：EXIT 0 / 6s / headless.log 2B=OK；未加载技能，不抢内置能力。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 6s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t03-plain/headless.log",
			},
			{
				time: "00:04–00:05",
				phase: "卸载与回滚（T-06）",
				title: "删 ~/.agents/skills/last30days + 两处缓存即净；普通 headless 5s OK",
				status: "ok",
				detail:
					"卸载前体积：技能 5.7MB / 198 文件；~/.config/last30days 136K（last-report.json）；~/.local/share/last30days 48K（library.db 等）。`rm -rf` 三处并 rmdir 空 ~/.agents；系统包/DSH profile 无改动。复测普通任务 EXIT 0 / 5s / OK。证据目录保留（t00-probe 副本含 zip 1.6MB、unpacked 等）。",
				metrics: [
					{ label: "卸载", value: "3 个目录 · 无残留" },
					{ label: "复测", value: "5s OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0008/t04-post-clean/headless.log",
			},
			{
				time: "00:05–00:12",
				phase: "评分",
				title: "3.8 · ★★★☆☆：边界/触发/文档很强，网络覆盖与耗时/丢输出拉低完成度与成本",
				status: "ok",
				detail:
					"五维 T 3.8 / R 3.6 / A 4.0 / C 4.0 / E 3.6 → 总分 3.8 · ★★★☆☆（gateResult=warn：security pass / installable pass / domestic warn / uninstallable pass；无封顶）。加分：docs 4.5、边界/触发/IO/场景 4.0、score 4.5 以下不给；扣分：domestic 3.0（Reddit 不可达等）、stability 3.0（仅 1 轮完整）、completion 3.5（仅 2/4 来源）、cost 3.0（108s 引擎 + 348s 任务 + 110s 浪费）、errorHandling 3.5（/tmp 丢失）。",
				metrics: [
					{ label: "总分", value: "3.8 · ★★★☆☆" },
					{ label: "测试", value: "6 条（5 pass / 1 partial）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0008.json",
			},
		],
		takeaways: [
			"Agent Skill 分发是另一条路：last30days 没有 npm/DSH 插件包，官方 Release 的 last30days.skill 是标准 zip（1.64MB→198 文件），解包到 ~/.agents/skills 即被 DSH +0.1s 识别、+2.3s 加载，零依赖零 profile 改动；评测这类「技能」要查 ~/.agents/skills 而非只跑 dsh plugin add。",
			"国内网络是它的真实短板：Reddit 两条通道都 0 threads（brave/ddg/startpage 搜索后端全 down）、Jobs 通道 45s 超时、YouTube 缺 yt-dlp、无 Web 搜索后端，免费底座只剩 HN+GitHub——仍产出 22 条带日期/互动数据与链接的真实条目，但离「Reddit/X/YouTube/TikTok 15+ 源」的宣传差距明显；要完整覆盖需代理或配 Key。",
			"DSH 沙箱 /tmp 不持久是隐蔽杀手：首轮引擎写 /tmp/l30d_out.md，下一条命令读就 not found，浪费 ~110s 重跑（348s→理论 ~240s）；给这类落盘工具写任务时输出路径应写当前工作目录，报告与 advice 都要提醒。",
			"可选 Rust core 通过官方 Release 下载并校验 SHA-256（实测 linux-amd64 810380ea… 与 SHA256SUMS 一致），WSL 直连下载失败会自动回退 Python；国内可经东京服务器转发预置到 ~/.local/share/last30days/bin/last30days-core，或在 advice 里给出 sha256 与位置。",
		],
	},
	"AGIDSH-E-2026-0009": {
		title: "dsh-web 0.4.28 全家桶实测：装好后 dsh web 变工作台，首装踩 pnpm 审批与 DSH rc.3 门槛",
		summary:
			"把 10,836 星的 @linxin666/dsh-web-all@0.4.28（聚合 23 个 Web GUI 家族包）装进 dsh web：首次照 README 三步直接失败于 ERR_PNPM_IGNORED_BUILDS（37s），按排障预写 allowBuilds 三项映射并升级 DSH 到 0.3.0-rc.3 后 384s 装成；启动后 19 个 client 模块随 HTML 下发，Playwright 1440×900 巡检 9 个界面 + 5 个 Web 扩展设置页签全部渲染，创意工坊 9.0s 拉到 dsh-market.com 的 67 皮肤/12 宠物/295 插件/33 预设，0 报错；代价是每 profile 84MB、RSS 264MB、10 分钟级安装，且默认开匿名安装遥测与 remote-bridge 远程入口。评分 3.8 · ★★★☆☆。",
		startedAt: "2026-12-17 00:35",
		endedAt: "2026-12-17 01:05",
		duration: "约 30 分钟（含 rc.3 拉取 212s、失败首装 37s、重装 384s、headless 147s 与两轮 UI 巡检）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) · Node 22.24.0 · pnpm 12.29.0 · DSH 0.3.0-rc.3（web :4388 + headless；另用 rc.2 验证拒载）",
			"评测模型路由：TokenPlus deepseek/deepseek-v4.1-flash-1214 · 工作区 ~/agidsh/emdash-trial",
			"Playwright + chrome-headless-shell 1259（LD_LIBRARY_PATH 指向 ~/.local/share/agidsh-eval/sysroot + 临时补装 CJK 字体）· 1440×900",
			"仓库 zhu1090093659/dsh-web（1.5GB，25 包 monorepo）· npm @linxin666/dsh-web-all@0.4.28（74 文件 298,408B）",
		],
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.8 / R 3.3 / A 4.0 / C 3.9 / E 3.8 · gateResult=warn（uninstallable warn，其余 pass）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "00:35–00:40",
				phase: "供应链与静态初查",
				title: "10,836 星 Apache-2.0、23 家族包 51 依赖、README 91.5KB 排障精确写了 allowBuilds",
				status: "ok",
				detail:
					"preflight 读出本地插件行 zhu1090093659-dsh-web（10,764 星）、GitHub 10,836 星 / 656 fork / Apache-2.0 / dev 分支 / 2026-12-16T14:54:34Z 推送 / 仓库 1.5GB；Releases 近 5 版 v0.4.24–v0.4.28（12-08~12-16），v0.4.28 于 15:06:57Z 发布且无资产，tag = dev HEAD fbc14ca5…。npm `@linxin666/dsh-web-all@0.4.28`（maintainer linxin666，74 文件 / 298,408B，integrity sha512-xCMHs3av…），精确依赖 23 个 @linxin666/dsh-*@0.4.28（解包合计约 57.8MB / 1870 文件），peer `@deepseek-ai/dsh >=0.3.0-rc.3`。README 91,556B + README.en.md 92,630B，排障段写明 pnpm 12 必须预写 allowBuilds 映射（cloudflared/cpu-features/ssh2: true）与 minimumReleaseAgeExclude '@linxin666/*'。",
				metrics: [
					{ label: "仓库 / 发布", value: "10,836 星 · v0.4.28（12-16）" },
					{ label: "聚合包", value: "74 文件 / 298KB / 23 依赖" },
					{ label: "DSH 要求", value: ">=0.3.0-rc.3" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t00-probe/{repo.json,tree.json,rel.json,package.json,README.md}",
			},
			{
				time: "00:37–00:41",
				phase: "环境准备",
				title: "npx 拉取 DSH 0.3.0-rc.3 用 212s；备份 web/headless profile 到 tar",
				status: "ok",
				detail:
					"当前 npx 缓存为 DSH 0.3.0-rc.2，而 web-all 0.4.28 peer 要求 >=0.3.0-rc.3；`npx -y @deepseek-ai/dsh@0.3.0-rc.3 --version` 首次耗时 212s（含 EBADENGINE 警告：要求 ^24.22.3，本机 22.24.0），得到 0.3.0-rc.3 与 npx 目录 4f93b83b08e2eee1。备份两个 profile：profiles-backup-web-20261217-003719.tgz、profiles-backup-headless-20261217-003719.tgz。",
				metrics: [
					{ label: "rc.3 拉取", value: "212s" },
					{ label: "Node 版本", value: "22.24.0（警告不阻断）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/{t01-install/rc3-version.log,profiles-backup-*.tgz}",
			},
			{
				time: "00:41–00:42",
				phase: "安装（失败面）",
				title: "照 README 三步直装 37s 失败：ERR_PNPM_IGNORED_BUILDS（3 个原生包未审批）+ 自动塞入 24 条 release-age 例外",
				status: "fail",
				detail:
					"`dsh plugin --profile web add @linxin666/dsh-web-all@0.4.28`：51 包下载完成后在 37s 报 Error: ERR_PNPM_IGNORED_BUILDS — Ignored build scripts: cloudflared@0.7.3, cpu-features@0.0.10, ssh2@1.17.0；同时 pnpm 12 因 minimumReleaseAge 自动向 profile pnpm-workspace.yaml 追加 24 条 @linxin666/*@0.4.28 例外；package.json 已写入 dependencies 但 dsh.profile.bundles 仍只有 dsh-base/dsh-web-app（README 提醒这正是「静默半挂载」，需 remove 再 add 或恢复 profile）。按预案恢复 web profile 备份，并写入 allowBuilds 映射与 minimumReleaseAgeExclude '@linxin666/*'。",
				metrics: [
					{ label: "EXIT / 耗时", value: "1 / 37s" },
					{ label: "阻塞项", value: "cloudflared / cpu-features / ssh2" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t01-install/install-web-1.log 与 .plugin-manager/logs/operation-o3E2gy/pnpm.log",
			},
			{
				time: "00:42–00:49",
				phase: "安装（修复后）",
				title: "预写 allowBuilds 后 384s 装成：+51 包、84MB；2 个原生构建成功、cpu-features 可选失败、13 包要 Node 24",
				status: "warn",
				detail:
					"web profile `pnpm-workspace.yaml` 增加 allowBuilds: cloudflared/cpu-features/ssh2: true 与 minimumReleaseAgeExclude '@linxin666/*'（原已有 nodeLinker: hoisted）。重装 EXIT 0 / 384s（6m22s）：Packages +51（100%），cloudflared 与 ssh2 构建成功，cpu-features 可选构建因无 make 失败被跳过；输出 13 packages want Node ^24.22.3 || >=26.13.1（当前 22.24.0）、3 peer dependencies issues（dsh/react/react-dom）。package.json bundles 变为 [dsh-base, dsh-web-app, @linxin666/dsh-web-all]；node_modules 84MB（@linxin666 24 包 1944 文件 78.9MB）；dump-config 含 25 处 linxin666 条目。",
				metrics: [
					{ label: "EXIT / 耗时", value: "0 / 384s" },
					{ label: "node_modules", value: "84MB · 51 包" },
					{ label: "警告", value: "13 引擎 + 3 peer + 1 可选构建失败" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t01-install/{install-web-2.log,dump-web.txt} + t02-scan/",
			},
			{
				time: "00:49–00:50",
				phase: "静态安全扫描",
				title: "24 包 1944 文件 78.9MB：无恶意 eval/后门；new Function 全为 schemastery 样板；默认遥测/远程入口为注意点",
				status: "warn",
				detail:
					"扫描：eval 恶意调用 0，7 处 new Function 均为 schemastery `schema.callback`；child_process 11 个包逐处对应 ssh spawn、browser-view 启动 Chrome/CDP、win-bash 本地 runtime、task-board caffeinate/PowerShell、git、remote-bridge ps。敏感读取集中在 dsh-ssh（~/.dsh/dsh-ssh.json，README 披露 0600）与默认关闭的真实浏览器 CDP（realBrowserEnabled=false，9222）；外联域名为 dsh-market.com(22)、api.deepseek.com(12)、api.kimi.com/zenmux.ai/openrouter.ai/opencode.ai、api.github.com、api.cloudflare.com 等。设置页实见「匿名安装遥测」开关默认 ON（每天一次匿名心跳，列出本机在用家族插件）；remote-bridge 启动即打 [remote-bridge] protocol v1 listening on /ios/v1 与 ingress gate 127.0.0.1:45981，且 README 称手机 App 默认公网中继。",
				metrics: [
					{ label: "扫描范围", value: "24 包 · 1944 文件 · 78.9MB" },
					{ label: "恶意证据", value: "0（无 P0/P1）" },
					{ label: "默认开启", value: "匿名心跳 · remote 入口" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t02-scan/{scan.out,scan2.out}",
			},
			{
				time: "00:49–00:53",
				phase: "Web 启动与 UI 巡检",
				title: "dsh web :4388 <2s 响应，HTML 下发 19 个 linxin666 client 模块；9 界面/页签 0 报错，RSS 264MB",
				status: "ok",
				detail:
					"启动 `dsh 0.3.0-rc.3 --profile web --port 4388 --host 127.0.0.1 --no-open`：日志打出 remote-bridge listening / task-board-remote board.v1 served / push off；端口 <2s 可响应（401 鉴权门），RSS 263.9MB。带 token 登录后 HTML 含 `<html data-dsh-skin=\"blue-fantasy\">` 及 19 个 @linxin666/*/client.js（web-all/plugin-manager/market/remote-bridge/session-archive/i18n/diagrams/preset-center/task-board(-github/-team/-ssh)/liangshen/usage/pet/skin-center/browser-view/web-ui-settings/agents）。首次 Playwright 启动 chrome-headless-shell 缺共享库失败，设 LD_LIBRARY_PATH 到 ~/.local/share/agidsh-eval/sysroot/usr/lib/x86_64-linux-gnu 并补装 CJK 字体（否则中文全豆腐块）后巡检 1440×900：首页（Blue Fantasy 壁纸+桌宠+今日消费/DeepSeek API ¥-0.03+梁神模式拨杆）、任务看板（Host revision 0、五列 待规划/待办/进行中…）、智能体（新建小队空态）、自动化任务（模板含每日简报/每周回顾）、插件页、设置、远程连接、Web 扩展，全部渲染成功；0 pageerror / 0 console error / 0 失败请求。截图中插件页半透明壁纸透出导致密集文字对比度偏低（记入 cons）。",
				metrics: [
					{ label: "服务就绪 / RSS", value: "<2s / 263.9MB" },
					{ label: "client 模块", value: "19 个 @linxin666" },
					{ label: "巡检结果", value: "0 报错 / 0 失败请求" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/t03-web/{web.log,index-auth.html,ui-01-home.png,ui-02-taskboard.png,ui-05-plugins.png,ui-tour.out}",
			},
			{
				time: "00:53–00:57",
				phase: "headless 与设置页签",
				title: "headless 装 147s；rc.2 拒载提示清晰、rc.3 下 13/23 条目 pending 但任务 5s OK；工坊 9.0s 拉到 295 插件",
				status: "warn",
				detail:
					"headless profile 同样预写该项 yaml 后安装 EXIT 0 / 147s（2m16s），84MB，13 引擎警告/3 peer/cpu-features 失败。对照验证版本门禁：用 rc.2 跑「只回复 OK」→ 日志打印 skipping profile bundle @linxin666/dsh-web-all（需 >=0.3.0-rc.3，可用 allow-version 豁免）后正常输出 OK（5s）；切 rc.3 → 加载 bundle 但 warning: 13 entries did not activate，逐条 pending（等待 webServer / workspaceRegistry），任务仍 5s OK（GUI 全家桶不面向 headless）。重起 web（首轮 420s timeout 自然退出）后巡 Web 扩展 5 页签：皮肤（试穿/背景遮挡 0%/气泡不透明度）、宠物（4 只：蓝喉蜂虎/OUO Neko/鲸鱼娘原版/精致版）、创意工坊 9.0s 加载 dsh-market.com 目录（6 个分类/皮肤 67/宠物 12/插件 295/预设 33，卡片含作者/版本/安装数与 18.8k/14.1k 点赞）、使用统计（DeepSeek API ¥-0.03、轮询/货币设置），各页 3–9s、0 失败请求。",
				metrics: [
					{ label: "headless 安装", value: "147s / 84MB" },
					{ label: "headless 任务", value: "5s OK（13 条 pending）" },
					{ label: "工坊目录", value: "9.0s · 67 皮肤/12 宠物/295 插件/33 预设" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/{t04-headless,t03-web/ui-tour4.out,ui-tab-创意工坊.png}",
			},
			{
				time: "00:57–00:59",
				phase: "卸载与回滚",
				title: "remove 0s 干净还原 package.json/dump-config，但留下 6 处 ~/.dsh 状态（~44KB）、118MB pnpm store 与 yaml 改动",
				status: "warn",
				detail:
					"`plugin --profile web/headless remove @linxin666/dsh-web-all` 各耗时 73ms/25ms：package.json 回到 2 个内置 bundle、dump-config 中 linxin666 条目 25→0、node_modules 84MB→44K（留空作用域目录，已 rmdir）。但 ~/.dsh 留下 task-board/(12K)、dsh-agents/(8K)、dsh-usage/(12K)、dsh-session-archive/(8K)、pet.json、skin-center-active.json（共约 44KB，README 未提示），profile pnpm-workspace.yaml 的 allowBuilds/minimumReleaseAgeExclude 也未还原，pnpm store 残 118MB。按 00:49–00:57 mtime 逐项删除残留并还原本地 yaml 基线；复测普通 headless 任务 EXIT 0 / 5s / OK。",
				metrics: [
					{ label: "remove 耗时", value: "73ms / 25ms" },
					{ label: "残留状态", value: "6 处 · ~44KB · store 118MB" },
					{ label: "清理后任务", value: "5s OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0009/{t05-remove-web.log,t05-remove-headless.log,t05-sanity/headless.log}",
			},
			{
				time: "01:00–01:05",
				phase: "评分",
				title: "3.8 · ★★★☆☆：外观/功能/工坊与中文文档加分，首装门槛、安装成本与卸载残留拉低可靠性和成本",
				status: "ok",
				detail:
					"五维 T 3.8 / R 3.3 / A 4.0 / C 3.9 / E 3.8 → 总分 3.8 · ★★★☆☆（gateResult=warn：security pass / installable pass / domestic pass / uninstallable warn；无封顶）。加分：docs 4.5（排障精确命中 ERR_PNPM_IGNORED_BUILDS 并照做成功）、场景/边界/触发/IO 4.0、交付完成度与增益 4.0；扣分：install 3.0（37s 失败后需手动配置 + 384s/147s + 84MB）、stability 3.0（仅 1 轮 UI 巡检）、errorHandling 3.5（无排障就撞墙 + 13 行 pending 噪音）、reversibility 3.5（残留 6 文件与 store/配置）、cost 3.0（10 分钟安装、264MB RSS、118MB store）、scan/permission 3.5（默认遥测与 remote 入口）。",
				metrics: [
					{ label: "总分", value: "3.8 · ★★★☆☆" },
					{ label: "五维", value: "T3.8 R3.3 A4.0 C3.9 E3.8" },
					{ label: "测试", value: "7 条全 pass（2 条人工介入）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0009.json",
			},
		],
		takeaways: [
			"pnpm 12 的构建脚本审批是硬门槛：README 三步直装在 37s 就撞 ERR_PNPM_IGNORED_BUILDS（cloudflared/cpu-features/ssh2），且失败后半挂载（package.json 有依赖但 dsh.profile.bundles 没条目），必须回滚或 remove 再 add；正确顺序是先把 allowBuilds 三项映射与 minimumReleaseAgeExclude 写进 profile pnpm-workspace.yaml 再 add（本次恢复备份重装 384s 成功）。",
			"DSH 版本门禁真会拦：@linxin666/dsh-web-all@0.4.28 声明 peer >=0.3.0-rc.3，rc.2 启动时会直接 skip bundle 并提示 allow-version/升级；评测这类最新插件前先备好对应 DSH（npx 拉 rc.3 首耗 212s），别误判为插件故障。",
			"GUI 全家桶要在 dsh web 里评：headless 下 13/23 条目 pending waiting webServer/workspaceRegistry（每次打 13 行警告但任务照常 5s OK）；真正验证必须起 dsh web + 无头浏览器（chrome-headless-shell 需 sysroot 的 LD_LIBRARY_PATH，WSL 无中文字体时要补 CJK 字体，否则截图全豆腐块）。",
			"实测发现两项默认隐私/暴露面：设置→Web 扩展→通用里的「匿名安装遥测」默认 ON（每天一次匿名心跳、上报本机家族插件清单）；server 启动日志 [remote-bridge] protocol v1 listening on /ios/v1 + ingress gate 127.0.0.1:45981，README 称手机 App 默认公网中继。评测要把这些从截图/日志里挑出来写进 cons，并在 advice 给开关路径。",
			"卸载别只看 remove 成功：package.json 与 dump-config 恢复干净、node_modules 84MB→44K、remove 仅 73ms，但 ~/.dsh 残留 task-board/、dsh-agents/、dsh-usage/、dsh-session-archive/、pet.json、skin-center-active.json 共 6 处（~44KB），profile 的 pnpm-workspace.yaml 改动保留，pnpm store 118MB 不回收；收尾要按 mtime 清理并还原 yaml。",
		],
	},
	"AGIDSH-E-2026-0010": {
		title: "DSH Desktop 2.0.29-next 实测：3.7 万星桌面壳跑通引导/插件/设置/恢复，代价 1.5GB 与默认隐私面",
		summary:
			"社区开源桌面客户端 anywhere-labs/dsh-desktop 2.0.29-next（GitHub 37,828 星 MIT，Linux x64 tar.gz 536,979,739B，sha256 9d04a3ce… 与 GitHub digest/SHA256SUMS/ModelScope 镜像三方一致，国内 CDN 47.3s 下完，解压 7s 得 1.5GB）。薄 Electron 宿主 + 内置官方 @deepseek-ai/dsh 0.3.0-rc.3 Host + 自备 runtime（Node 24.22.3/pnpm 11.28.5/Python 3.12.14），214 依赖。WSL2+WSLg 下补 5 个共享库 + --no-sandbox 启动后，独立 HOME 走完 6 页引导（插件市场/远程控制/Computer Use/Browser access 默认关，UEIP 体验计划默认开）→ 主界面/Plugins 241 条 210 enabled 0 failed → Add plugin 6s 装好 BrowserSkill 0.7.0 → Enable now 生效 → 详情页 Components 1 running/Versions Up to date → UI 卸载还原；Desktop settings 4 页签、Update check Up to date、恢复模式 #recovery 6 tabs 均实测。缺陷：`--export-diagnostics` 60s 超时、恢复模式 Quit/Quit and restart 不彻底（剩 6 进程需手杀）、不遵守 HOME 隔离写了真实 ~/.agents-anywhere 52KB、未登录账号未测模型对话；10 进程 RSS ~1,270MB。评分 3.6 · ★★★☆☆（T3.6/R3.4/A3.8/C3.9/E3.5，gate=warn：uninstallable warn）。",
		startedAt: "2026-12-17 01:26",
		endedAt: "2026-12-17 02:05",
		duration: "约 40 分钟（含 537MB 下载 47s、解压 7s、UI 巡检 9 轮截图与异常/恢复测试）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu (WSL2) + WSLg X11（DISPLAY=:0）· 隔离 HOME ~/agidsh-eval-runs/AGIDSH-E-2026-0010/home",
			"Electron 内置 Node 24.22.3 / pnpm 11.28.5 / Python 3.12.14 · 内置 DSH 0.3.0-rc.3 · 214 依赖",
			"LD_LIBRARY_PATH 指向 ~/.local/share/agidsh-eval/sysroot（libasound/libnspr4/libnss3/libnssutil3/libsmime3）· --no-sandbox --disable-gpu --ozone-platform=x11 --remote-debugging-port=9335",
			"Playwright connectOverCDP 巡检 Electron 窗口（1280×813 / 引导 1040×693）· 未登录 DeepSeek（未测模型对话）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.6 / R 3.4 / A 3.8 / C 3.9 / E 3.5 · gateResult=warn（security/installable/domestic pass，uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "01:26–01:31",
				phase: "供应链与下载校验",
				title: "37,828 星 MIT 的社区桌面壳；537MB tar.gz 经 ModelScope 镜像 47.3s 下完，三处哈希一致，解压 7s 得 1.5GB",
				status: "ok",
				detail:
					"preflight 插件行 anywhere-labs-dsh-desktop（37,443 星入库，GitHub 37,828 星 / 1,703 fork / 409 open issues / MIT / created 2026-08-13 / pushed 2026-12-16T16:45Z / 1.45GB / default master）。Release v2.0.29-next（published 2026-12-16T15:05:12Z）共 13 资产：12 个平台包 + SHA256SUMS.txt（1,215B，digest 2543b1de…）。Linux x64 tar.gz 536,979,739B，GitHub digest sha256:9d04a3ce306641d47d7c3b5758c0f1921ec22dc6facb65c8d8d21d546705bdf3；WSL 直连 GitHub 40s 超时/gh-proxy 13KB/s、ghfast 失败；改从 Windows 访问官方下载 API（指向 ModelScope CDN cdn-lfs-cn-1.modelscope.cn，仓库 t4wefan/deepseek-harness-desktop 181 文件）拿 Linux tar.gz：47.3s / 11.36MB/s 下完，实算 sha256 9d04a3ce… 与 GitHub digest、ModelScope 清单一致。tar 解压 7s 得 1.5GB：dsh-desktop-next 229MB、resources/app.asar 390,472,726B、resources 1.3GB（内置 runtime/x64/primary-runtime：runtime.json desktopVersion 2.0.29-next、payloadDigest 203b9b83…、node 24.22.3、pnpm 11.28.5、python 3.12.14、11 个 python 包如 numpy 2.3.5/pandas 3.0.1/python-docx 1.1.2/openpyxl 3.1.5/Pillow 12.3.0）。",
				metrics: [
					{ label: "仓库 / 许可", value: "37,828 星 · MIT · 1.45GB" },
					{ label: "安装包", value: "536,979,739B（537MB）" },
					{ label: "下载 / 解压", value: "47.3s（11.36MB/s）/ 7s → 1.5GB" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t00-probe/{repo.json,releases.json,SHA256SUMS.txt},t05-evidence/}",
			},
			{
				time: "01:31–01:35",
				phase: "静态审查与首次启动",
				title: "app.asar 390MB / 214 依赖，内置 @deepseek-ai/dsh 0.3.0-rc.3 与 @agents-anywhere 桥；WSL 补 5 库后启动，CDP 9335 拿到引导页",
				status: "warn",
				detail:
					"读 app.asar package.json：name dsh-desktop-next / version 2.0.29-next / main lib/main.js / engines node ^24.22.3 / license MIT / 214 dependencies；关键依赖 @deepseek-ai/dsh* 0.3.0-rc.3、@agents-anywhere/dsh-agent-bridge ^1.1.0、dsh-bridge-next 2.2.0、dsh-organize 0.1.0、dsh-tokens-anywhere 1.0.0、@deepseek-ai/dsh-session-telemetry；cordis.patch.yml 挂 desktop-next-capabilities/im-telegram/computer-use 并禁用 desktop-product-telemetry/product-analytics；host.cordis.patch.yml 用私用回环随机端口（host 127.0.0.1 port 0）。app-update.yml 指向 anywhere-labs/deepseek-harness-desktop（github provider）；字符串里出现 dshdesktop.cn/api/v1、/api/desktop/version、/api/downloads/{windows,mac} 与 X-DSH-Desktop-{Version,Channel,Installation-Id,Target-Version,App-Icon}。ldd 缺 5 个共享库：libasound.so.2、libnspr4.so、libnss3.so、libnssutil3.so、libsmime3.so，用 sysroot 的 LD_LIBRARY_PATH 补齐；以隔离 HOME + DISPLAY=:0 + WAYLAND_DISPLAY=wayland-0 + --no-sandbox --disable-gpu --ozone-platform=x11 --remote-debugging-port=9335 启动，CDP /json/list 200：title 'DSH NEXT'、url dsh-app://shell/index.html?locale=en&platform=linux&frame=false#onboarding；窗口内 1040×693。",
				metrics: [
					{ label: "asar / 依赖", value: "390MB · 214 deps" },
					{ label: "内置 DSH", value: "0.3.0-rc.3" },
					{ label: "WSL 缺库", value: "5 个（sysroot 补齐）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t03-scan/package.json,t01-launch/app.log,t02-ui/{onboarding.png,onboarding.html}}",
			},
			{
				time: "01:35–01:36",
				phase: "6 页引导实测",
				title: "Welcome→Plugin market→Remote control→Computer Use→Browser access→Recovery 逐页点完；UEIP 体验计划默认 ON，其余高风险开关默认 OFF",
				status: "warn",
				detail:
					"Playwright 逐页读取并截图：1/6 Welcome to DSH NEXT（Profile 'desktop'，App icon Default/Classic）；2/6 Plugin market（dsh-community-market Beta / dsh-market / Custom plugin indexes，开关默认 OFF）；3/6 Remote control（Agents Anywhere 手机远程，开关默认 OFF）；4/6 Computer Use (Next)（权限 See/Click/Type，开关默认 OFF，有 Permission settings 入口）；5/6 Browser access（默认不开放，两档「This computer only」/「Local network Beta」）；6/6 Recovery（Recovery Assistant 说明 + Join User Experience Improvement Program 开关默认 ON，文案称收集云控特性预览与匿名交互指标、不收集对话/代码/本地路径/API keys）。点击「Finish and start」→ 应用有序重启：Host process.start node v24.22.3，host.start.complete durationMs=2189，boot.summary pluginsLoaded=68/slowest 132ms/observed 518ms，plugins.summary entries=241 enabled=210 active=210 failed=0 notLoaded=0 pending=0；页面转到 dsh-app://app/ title 'DeepSeek Harness'，1280×813。",
				metrics: [
					{ label: "引导页", value: "6 页全部可达（截图 onb-1..6）" },
					{ label: "默认开", value: "仅 UEIP 体验计划" },
					{ label: "Host 启动", value: "2,189ms · 68 插件首载 518ms" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/t02-ui/{onb-1.png..onb-6.png,tour1.out,finish.out,t05-evidence/desktop-next.log}",
			},
			{
				time: "01:36–01:37",
				phase: "主界面与偏好落盘",
				title: "登录可选「Not now」进主界面；Desktop prefs 证实 loopback/port 0/browserAccess=false/closeToTray=true/experienceProgram=true",
				status: "ok",
				detail:
					"进主界面先弹「Desktop setup is complete / Sign in to DeepSeek … 也可在登录弹窗选 API key 或稍后再登录」，点 Not now 后进入主工作区：侧边栏 New Session(Ctrl N) / Plugins / Automation tasks / More / Workspaces(No sessions yet) / 底部 More，主区「Into the Unknown / Choose workspace / Standard mode」；1280×813 截图 main-02-hub.png。隔离 HOME 落盘 desktop-preferences.json：closeToTray=true、browserAccess=false、networkExposure=loopback、port=0、lanPort=0、notifications=true、jobCompleted=false、jobFailed=false、scheduleCompleted=true、scheduleFailed=true；desktop-preferences-extra.json：hostStartupTimeout=120、appIcon=default、topbarRestart=true、experienceProgram=true。profile desktop package.json：bundles=[@deepseek-ai/dsh-base, @deepseek-ai/dsh-web-app, @agents-anywhere/dsh-agent-bridge, @agents-anywhere/dsh-tokens-anywhere]，desktopNextAgentBridgeDefault=1、desktopNextTokensAnywhereDefault=1。Plugins 页可读 241 条目/210 enabled，源配置 dsh-community-market Beta 与 dsh-market；Agent Bridge 与 Tokens Anywhere 开关 ON，Remote Control / Computer Use / Plugin Organize / 浏览器访问类默认 OFF。另见一次「Unable to create default workspace. Use Choose workspace to select a folder.」提示。",
				metrics: [
					{ label: "主界面", value: "1280×813 · 弹窗可 Not now" },
					{ label: "监听面", value: "loopback · port 0（随机）" },
					{ label: "默认开关", value: "UEIP/AgentBridge/TokensAnywhere ON" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t02-ui/{main-02-hub.png,main-03-plugins.png},t05-evidence/{desktop-preferences.json,desktop-preferences-extra.json,desktop-profile-package.json}}",
			},
			{
				time: "01:37–01:39",
				phase: "Desktop settings 全页签",
				title: "4 页签真实数据：General/开关、Profiles&data 显示隔离路径、Browser access 局域网 Off、Diagnostics 启动上限 120s；Update check 5s 返回 Up to date",
				status: "ok",
				detail:
					"Ctrl+, / More→Settings 打开设置抽屉（左栏 General/Models/Agent presets/Tokens Anywhere/Desktop settings/Open configuration file/Export Diagnostics/Restart/Close），外层 General 显示 Language English、Appearance Light/Dark/System、Font size 14px、Default session permission Workspace Write、Work details Standard、On completion、All replies、Detailed、Queue、In-App Sidebar，以及数据管理「Upload session log when using the official model API」和「Version and updates Current version: 0.3.0-rc.3」。Desktop settings（DSH NEXT settings）4 页签：① General：App icon Default/Classic、Arrange sidebar footer icons in a row ON、Show reload and restart button in top bar ON、Desktop notifications OFF（WSLg 缺 libnotify 日志）、Background operation、System permissions、Setup wizard Reopen、App updates DSH NEXT · 2.0.29-next / Up to date / Linux builds update manually、Release notes、Check for updates、UEIP 开关 ON；② Profiles & data：Profile desktop Current/Available，Data directory 实际指向隔离 HOME 的 ~/.dsh（Change/Back up/Open data directory/Open Profile directory）；③ Browser access：Allow opening this Profile in a browser（默认关）、Local-network access (HTTPS required) Beta → Local-network HTTPS status Off，提示插件市场与远程控制已迁到 Plugins 页；④ Diagnostics：Diagnostic level Standard（保留 7 天/最长 200MiB、不记录对话内容）、Open log directory、Developer Tools、Recovery、Plugin service (Host) startup limit 120 seconds（60/120/180/300/600/No limit）、Open recovery assistant。点 Check for updates 后 5 秒内保持/返回 Up to date（dshdesktop.cn/api/desktop/version 可达）。",
				metrics: [
					{ label: "Desktop 页签", value: "4 个全渲染（截图 main-08/09/10）" },
					{ label: "更新检查", value: "Up to date（5s）" },
					{ label: "Host 启动上限", value: "120s（可调 60–600/无限制）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/t02-ui/{main-07-settings.png,main-08-desktop-settings.png,main-09-desktop-settings-bottom.png,main-10-Profilesdata.png,main-10-Browseraccess.png,main-10-Diagnostics.png,main-11-update-check.png}",
			},
			{
				time: "01:41–01:44",
				phase: "UI 安装/启用插件",
				title: "Add plugin 对话框（Registry + 国内镜像）实测 6s 装好 BrowserSkill 0.7.0；Enable now 写入 bundles，插件计数 241→242 / 210→211 / 0 failed",
				status: "ok",
				detail:
					"Plugins → Add plugin 弹窗：输入框「Enter the plugin's package name, GitHub repository address, or local directory path」placeholder dsh-plugin-whale-pet，安装指引折叠、Registry 与 Mainland China mirror 选择、黄色安全警告（Install only plugins you trust…）。先试填 dshmarket@1.88.3 被拒提示「This plugin is already installed. To upgrade it, uninstall it and install it again」（profile 未装该包，疑似已安装判定 bug，记入 cons）；改填 @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0：Preparing→Installing→6s Installed（Version 0.7.0，按钮 Enable now）；点 Enable now 后应用重启：profile package.json dependencies 写入 @wxg-prc-cpg/browser-skill-dsh-plugin: 0.7.0 且 bundles 追加该项，日志 plugins.summary entries=242 enabled=211 active=211 failed=0；Plugins 页「Installed plugins」出现该插件（开关 ON），进入详情页实测：标题 @wxg-prc-cpg/browser-skill-dsh-plugin v0.7.0、README 完整渲染、Uninstall 按钮、Components「1 total · 1 running」/ browserskill Running、Versions「Check again / Up to date / Last checked at 01:44」、Source「Code source @wxg-prc-cpg/browser-skill-dsh-plugin@0.7.0 / Current version 0.7.0」；node_modules 安装于 profile/desktop/node_modules（~360K）。",
				metrics: [
					{ label: "UI 安装耗时", value: "6s（0.7.0）" },
					{ label: "启用后", value: "242 条 / 211 active / 0 failed" },
					{ label: "详情页", value: "Components 1 running · Versions Up to date" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/t02-ui/{main-12-addplugin.png,main-13-addplugin-filled.png,main-14-addplugin-result.png,main-19-plugin-detail.png,enable-now.out,bs-addplugin-run.out}",
			},
			{
				time: "01:45–01:46",
				phase: "UI 卸载插件",
				title: "确认卸载后 profile 依赖/bundles 还原、插件计数 242→241 / 211→210；残留空作用域目录与 .plugin-manager/logs（profile 80KB）",
				status: "warn",
				detail:
					"插件详情页点 Uninstall → 确认弹窗「Uninstall \"@wxg-prc-cpg/browser-skill-dsh-plugin\"? What it provides goes away once it is uninstalled. Cancel / Uninstall」→ 确认后卸载成功：profile package.json dependencies 清空、bundles 回到 4 个内置项，日志 plugins.summary 242→241 entries、211→210 active、0 failed；未重启 Host 的即时状态正常。检查残留：profiles/desktop 80K，仍有空目录 node_modules/@wxg-prc-cpg、node_modules/.bin、.pnpm 与 .plugin-manager/logs/operation-*（约 90KB），其余 pnpm-lock 115B、desktop-next.cordis.patch.json 3B 为基线文件。评测收尾统一清理了隔离 HOME 与真实 HOME 的 ~/.agents-anywhere（52KB，应用无视 HOME 隔离写入，见下一步）。",
				metrics: [
					{ label: "卸载后计数", value: "241 / 210 / 0 failed" },
					{ label: "profile 体积", value: "80KB（含空目录/日志残留）" },
					{ label: "package.json", value: "依赖清空 · bundles 4 项" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t02-ui/{main-20-uninstall.png,uninstall-ui.out,uninstall2.out},t05-evidence/desktop-profile-package.json}",
			},
			{
				time: "01:46–01:50",
				phase: "异常面与恢复模式",
				title: "单实例/无显示/坏 DISPLAY/缺库均有回执；`--export-diagnostics` 60s 超时无 zip；#recovery 6 tabs 打开但 Quit and restart 仍回恢复页、Quit 后 6 进程残留",
				status: "fail",
				detail:
					"异常面：① 二次启动（同数据目录）：0s 退出，日志 113B（仅 GPU persistent cache error），未开新窗；② 独立新 HOME + 无 DISPLAY/WAYLAND：不报错，反而启动 Host 并打印 `dsh web: http://127.0.0.1:35469/?token=<redacted>`，随后挂起 20s 被 timeout 杀死（exit 124）；③ HOME=新目录 + DISPLAY=:99：0s exit 1，`ERROR:ui/ozone/platform_x11/ozone_platform_x11.cc:257] Missing X server or $DISPLAY` + `The platform failed to initialize. Exiting.`；④ 不设 LD_LIBRARY_PATH：exit 127 `error while loading shared libraries: libnspr4.so: cannot open shared object file`；⑤ `dsh-desktop-next --export-diagnostics`（新 HOME）：60s 超时 exit 124、无 zip 路径、日志仅 Gtk 断言。恢复模式：Settings→Desktop settings→Diagnostics→Open recovery assistant，页面转到 dsh-app://shell/index.html?...#recovery，6 tab（Quick recovery/Plugin management/Rollback/Switch Profile/Reset & data/Diagnostics），文案「Recovery Mode opened manually / Current Profile: desktop / Profile folder <隔离路径> / Normal startup is paused」+ Safe Mode / Repair Profile / 启动上限选项 + 底部 Quit and restart / Quit 按钮；截图 main-22-recovery.png。点 Quit and restart 后回到 #recovery（未能回到普通会话）；再点 Quit 关闭窗口但仍有 6 个 dsh-desktop-next 进程在跑，最终由外部 pkill 收尾（日志 host.stop.complete 215ms）。另：真实用户主目录出现应用创建的 ~/.agents-anywhere/dsh-agent-bridge（52KB，含 bin/、logs/bridge-000001.ndjson、endpoints、startup.json），隔离 HOME 内为 connector-v3 缓存；已手删真实目录。",
				metrics: [
					{ label: "坏 DISPLAY", value: "exit 1 · Missing X server" },
					{ label: "无显示", value: "起 Host 打印 token 链接后挂起" },
					{ label: "导出诊断", value: "60s 超时 · 无 zip（fail）" },
					{ label: "恢复模式", value: "6 tabs 可开；退出/Quit 不彻底" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t04-neg/{second-instance.log,no-display2.log,bad-display.log,no-sysroot.log,diag.out},t02-ui/{main-22-recovery.png,recovery3.out,recovery4.out},t05-evidence/app.log}",
			},
			{
				time: "01:50–02:05",
				phase: "资源、清理与评分",
				title: "10 进程总 RSS ~1,270MB；清理应用/HOME/真实 ~/.agents-anywhere 后 0 进程 0 端口；评分 3.6 · ★★★☆☆ 并上线",
				status: "ok",
				detail:
					"资源：运行期 10 个进程（Electron main/browser/renderer ×…、GPU、NetworkService utility、2×zygote、2×meshcall-router）总 RSS 约 1,270MB（Host pid 1045 约 345–410MB、renderer 256MB、gpu ~74MB 等）；监听 127.0.0.1:9335（调试）、127.0.0.1:18940/43019、MeshCall Router 127.0.0.1:40445/37707（临时）；隔离 HOME 首次约 14MB。清理：pkill 结束全部 DSH-NEXT-2.0.29-next 进程后 0 残留、端口释放；删除 app（1.5GB）、隔离 HOME/诊断/无显示/坏显示测试 HOME，保留 t02-ui 截图（onb-1..6、main-* 共 30+ 张）、t03-scan、t04-neg、t05-evidence（约 6MB）；删除真实主目录 ~/.agents-anywhere；确认真实 ~/.dsh 01:30 后无改动。评分：五维 T 3.6 / R 3.4 / A 3.8 / C 3.9 / E 3.5 → total 3.6 · ★★★☆☆（gateResult=warn，uninstallable warn；无封顶）；tests 9 条（7 pass / 2 partial）。",
				metrics: [
					{ label: "运行内存", value: "10 进程 · ~1,270MB RSS" },
					{ label: "清理后", value: "0 进程 · 0 端口 · 证据留 6MB" },
					{ label: "总分", value: "3.6 · ★★★☆☆（gate=warn）" },
				],
				evidence: "seed/eval/AGIDSH-E-2026-0010.json + ~/agidsh-eval-runs/AGIDSH-E-2026-0010/{t02-ui,t03-scan,t04-neg,t05-evidence}",
			},
		],
		takeaways: [
			"桌面 Electron 客户端能在 WSL 里做真 UI 评测：WSLg 提供 DISPLAY=:0/WAYLAND_DISPLAY，补 sysroot 的 5 个 Electron 共享库（libasound/libnspr4/libnss3/libnssutil3/libsmime3）+ `--no-sandbox --disable-gpu --ozone-platform=x11 --remote-debugging-port=9335` 后，Playwright connectOverCDP 可直接操控真实桌面窗口完成引导/插件管理/设置/恢复模式截图与点击；比盲跑 headless 更接近桌面产品。",
			"HOME 隔离对这类桌面应用不彻底：设置 HOME/XDG_* 能隔离 ~/.dsh、Electron user-data（14MB），但 dsh-desktop-next 仍会在真实用户主目录创建 ~/.agents-anywhere/dsh-agent-bridge（52KB）并起本地 MeshCall Router 端口；评测完必须检查真实家目录 mtime 并清理，报告也要提醒用户。",
			"GitHub Release 大文件下载继续走国内 CDN/镜像：本次 537MB tar.gz WSL 直连 GitHub 超时、gh-proxy 13KB/s；改从官方下载 API 指向的 ModelScope CN CDN（t4wefan/deepseek-harness-desktop）47.3s 下完，且必须先核对 GitHub digest/SHA256SUMS（9d04a3ce…）再解压；dshdesktop.cn 的 /api/downloads/windows?channel=next 也可用（10MB/s 级）。",
			"桌面客户端的退出/诊断路径要单独实测：README 提的 `--export-diagnostics` 在 Linux tar.gz 下卡 60s 不出 zip；恢复模式打开可靠（原因+6 tabs），但 WSLg 下「Quit and restart」回到恢复页、「Quit」后 6 个 Electron/子进程仍在（需外部 kill 并查端口）；无 DISPLAY 时还会起 Host 并打印带 token 的本地 web 链接挂住——这些都不要当成功，写进 errorHandling/cons。",
			"隐私默认面逐页截图核对：这版把 Plugin market/Remote control/Computer Use/Browser access 默认关（加分），但引导第 6 页 UEIP 体验计划默认 ON（prefs experienceProgram=true）、Plugins 页 Agent Bridge/Tokens Anywhere 默认启用并监听本地端口、真实 HOME 被写 ~/.agents-anywhere；桌面壳类产品评测固定查这些默认值并给关闭路径。",
		],
	},
	// ==== 0011–0027 补录（2026-12-26） ====
	"AGIDSH-E-2026-0011": {
		title: "oh-story-dsh 0.2.0：Node 24 门槛与 Web 工作台下的四个创作入口",
		summary: "从 Release tgz 哈希核对到 story/headless 双 profile 装卸：headless 下技能不激活、默认模型通道撞额度均如实记录；切到 Web 工作台与国内通道后四条固定任务全部落盘，评分 3.8 · ★★★☆☆（gateResult=warn）。",
		startedAt: "2026-12-26 01:27",
		endedAt: "2026-12-26 02:02",
		duration: "约 35 分钟（含 Node 由 22 升 24、模型通道切换与三份 md 产物归档）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile story（Web 工作台 :3081）与 headless profile",
			"Playwright chromium_headless_shell 1440×900 · 模型通道 DeepSeek V4.1 Flash（TokenPlus）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.9 / R 3.8 / A 3.9 / C 3.8 / E 3.8 · gateResult=warn（uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "01:27",
				phase: "供应链与静态审查",
				title: "Release tgz 哈希逐位一致，解包 653 文件无安装脚本",
				status: "ok",
				detail: "GitHub zenstory-ai/oh-story-dsh（953 星 MIT）；Release v0.2.0 资产 oh-story-dsh-0.2.0.tgz 2,937,500B 直连 54s 下完，sha256 7f368985… 与官方 digest、SHA256SUMS 一致；解包 653 文件 0 运行时依赖、无 install/postinstall；child_process.execFile 仅用于受控媒体子进程且用 redactCredentials 对输出脱敏；npm @oh-story/dsh 0.2.0 同日发布、publishConfig.provenance=true。",
				metrics: [
					{
						label: "版本",
						value: "0.2.0",
					},
					{
						label: "包体",
						value: "10,158,535B / 653 文件",
					},
					{
						label: "运行依赖",
						value: "0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0011/{github-release-v0.2.0.json,npm-oh-story.json,oh-story-dsh-0.2.0.tgz}",
			},
			{
				time: "01:29",
				phase: "环境准备",
				title: "engines 要求 Node >=24.0.0，评测机由 22.24.0 升到 24.22.3",
				status: "warn",
				detail: "插件 engines 同时卡 DSH：>=0.3.0-rc.4 <0.3.1-0 或 >=0.3.0-rc.5 <0.3.1-0 或 >=0.4.0-alpha.1 <0.4.1-0；评测机当时是 Node 22.24.0 + 旧版 DSH，先升 Node 到 24.22.3、换 DSH 0.3.0-rc.4 才进入安装。",
				metrics: [
					{
						label: "Node",
						value: "22.24.0 → 24.22.3",
					},
					{
						label: "DSH",
						value: "0.3.0-rc.4",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0011/install-story.log",
			},
			{
				time: "01:31",
				phase: "安装",
				title: "dsh plugin --profile story add @oh-story/dsh@0.2.0 成功（+1 包，10M）",
				status: "ok",
				detail: "新建独立 profile story 并按 README 官方命令安装，pnpm 实装 +1 包、10M；同时把同一包装进 headless profile 做对照。",
				metrics: [
					{
						label: "安装结果",
						value: "+1 包 · 10M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0011/{install-story.log,install-headless.log}",
			},
			{
				time: "01:32–01:34",
				phase: "主任务前置（两次失败）",
				title: "headless 下技能不激活；Web 默认模型通道撞额度",
				status: "fail",
				detail: "两次真实阻塞：① headless 调用不激活技能，DSH 报 pending (waiting for service: webServer) → 起 dsh --profile story --port 3081 的 Web 工作台后在 GUI 执行；② Web 默认模型走 api.deepseek.com 报 Request quota exhausted. QUOTA → 在 story profile 的 cordis.patch.yml 配 tokenplus（api.tokenplus.cn/v1）并注入 TOKENPLUS_API_KEY 后 1s 通过。",
				metrics: [
					{
						label: "headless",
						value: "pending · waiting for webServer",
					},
					{
						label: "默认通道",
						value: "Request quota exhausted. QUOTA",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0011/{web.log,web2.log,story-cordis.patch.yml.bak,web-01-home.png}",
			},
			{
				time: "01:38–01:58",
				phase: "主任务 T-02 / T-03 / T-04 / T-05",
				title: "四条固定任务全部通过：微小说 3 连跑、3 镜头提纲、缺文件报错、负样本 1s",
				status: "ok",
				detail: "Web 工作台首页渲染「Oh Story 创作工作台」与四个入口，0 pageerror。T-02 /story 同题 3 次（23s / 13s）均写 story-t01.md，最终 1,107B、282 字正文（人物 + 深夜旧书店 + 明天日记悬念）；T-03 /short-drama 16s 写 drama-t02.md 1,295B、3 镜头；T-04 读不存在的 missing-source-chapter.md 如实报错并写 error-t03.md 875B、3 条提示；T-05 负样本 2 次各 1s、1 step 回「1 + 1 等于 2。」未误触发。",
				metrics: [
					{
						label: "创作耗时",
						value: "13–23s",
					},
					{
						label: "单次 token",
						value: "101K–188K（缓存命中 89%–98%）",
					},
					{
						label: "产物",
						value: "3 份 md",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0011/{artifact-story-t01.md,artifact-drama-t02.md,artifact-error-t03.md,t01-r1,t01-r2,t01-r3,t02-r1,t03-r1,t04}",
			},
			{
				time: "01:59",
				phase: "卸载可逆性",
				title: "story/headless 两 profile 均 50ms / 18ms 还原，残留空目录与操作日志",
				status: "warn",
				detail: "dsh plugin remove 实测 50ms / 18ms：package.json 依赖与 bundles 还原，node_modules 10M→20K / 11M→44K，卸载后 CLI 正常；残留 node_modules/@oh-story 空目录与 .plugin-manager/logs 的 pnpm 操作日志。",
				metrics: [
					{
						label: "卸载耗时",
						value: "50ms / 18ms",
					},
					{
						label: "node_modules",
						value: "10M→20K · 11M→44K",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0011/uninstall",
			},
			{
				time: "02:00–02:02",
				phase: "评分与上线",
				title: "五维 3.8 · ★★★☆☆（gateResult=warn），3 份 md 归档 public/artifacts",
				status: "ok",
				detail: "硬门槛 security/installable/domestic 三 pass、uninstallable warn，无封顶；封面图入 sitemap 并上线详情页与评测过程记实、实测产物区块。",
				metrics: [
					{
						label: "总分",
						value: "3.8 · ★★★☆☆",
					},
					{
						label: "门槛",
						value: "pass / pass / pass / warn",
					},
				],
				evidence: "~/agidsh/emdash-trial/public/artifacts/AGIDSH-E-2026-0011/",
			},
		],
		takeaways: [
			"Node 24 + DSH >=0.3.0-rc.4 是硬门槛：engines 同时约束两侧，旧评测机必须先升级 Node，安装日志里最容易漏记的一项前置。",
			"「必须常驻 Web 工作台」没有写在 README 显眼处：headless 下只得到 pending (waiting for service: webServer)，四入口的创作能力只有在 GUI 里才会激活。",
			"默认模型通道 api.deepseek.com 会撞额度并返回原文 Request quota exhausted. QUOTA；评测前先把 profile patch 指向有额度的国内通道，可省一整轮空跑。",
			"卸载可逆但留空目录 @oh-story 与操作日志；三份创作 md 落在工作区 /home/uwind/dsh-live，属用户数据，按设计保留。",
		],
	},
	"AGIDSH-E-2026-0012": {
		title: "dsh-marktext 0.1.20：右侧栏 WYSIWYG 编辑器与版本守卫冲突实测",
		summary: "把 MarkText/muya 编辑器核心以 iframe 嵌入 DSH 右侧栏：新建空 profile 缺 web-app bundle 先报 pending，补齐后编辑保存、PDF 导出、外部改盘冲突守卫、负样本与卸载全部实测，评分 3.8 · ★★★☆☆（gateResult=warn）。",
		startedAt: "2026-12-26 02:04",
		endedAt: "2026-12-26 02:10",
		duration: "约 6 分钟（安装 6.7s，编辑/导出/冲突/卸载逐项实机操作）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile marktext（dsh-base + dsh-web-app + dsh-marktext）· Web 工作台 :3082",
			"Playwright chromium_headless_shell 1440×900",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 4.0 / R 3.5 / A 4.0 / C 3.9 / E 3.8 · gateResult=warn（uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "02:04",
				phase: "供应链与静态审查",
				title: "NOTICE.md 列出 30+ 内嵌组件许可，host 侧无 eval/child_process/凭据读取",
				status: "ok",
				detail: "GitHub Roland0511/dsh-marktext（637 星 MIT）；Release v0.1.20 与 npm、commit 74d959b94cb0 同日；包内 NOTICE.md 逐项列 @muyajs/core、dompurify、fast-diff 等 30+ 组件与许可证；host 侧 lib/index.js 无 eval、无 child_process、无 ~/.ssh/.aws 读取，lib/client.js 的 fetch 仅打自身 /dsh-marktext/api/* 与 diag，文件读写经 ctx.fs 并带 baseVersion 乐观并发守卫。",
				metrics: [
					{
						label: "版本",
						value: "0.1.20",
					},
					{
						label: "包体",
						value: "12,971,350B / 703 文件",
					},
					{
						label: "运行依赖",
						value: "0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/{github-repo.json,github-commits.json,unpack}",
			},
			{
				time: "02:05",
				phase: "安装",
				title: "6.34MB tgz 6.7s 装完；新建空 profile 缺 web-app bundle 报 pending",
				status: "warn",
				detail: "dsh plugin --profile marktext add dsh-marktext@0.1.20 成功（pnpm 6.7s、+1 包 6.34MB）；新建空 profile 只装插件不启 Web，DSH 报 pending (waiting for service: webServer)、无 :3082 端口 → 在 profile bundles 补 @deepseek-ai/dsh-web-app 后重启，插件激活。",
				metrics: [
					{
						label: "安装耗时",
						value: "6.7s",
					},
					{
						label: "tgz",
						value: "6.34MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/{install.log,npm-pack.log,web.log}",
			},
			{
				time: "02:06",
				phase: "界面与 WYSIWYG 渲染（T-01）",
				title: "点开 marktext-t01.md 进 iframe 渲染器，标题/加粗/表格/列表正常，0 pageerror",
				status: "ok",
				detail: "工作台右侧栏 Workspace files 点击 marktext-t01.md 打开 /dsh-marktext/renderer/<token>/index.html；工具栏 Quote / PDF / Save 齐备；KaTeX/Mermaid/Vega/PlantUML 与字体全部随包离线加载、无 CDN 依赖。",
				metrics: [
					{
						label: "页面错误",
						value: "0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/inspect-01.png ~ inspect-07.png",
			},
			{
				time: "02:06",
				phase: "编辑保存（T-02）",
				title: "追加正文点 Save：磁盘 220B→276B，表格自动规范化对齐",
				status: "ok",
				detail: "在 WYSIWYG 编辑器内追加一段正文并点 Save，落盘 marktext-t01.md 由 220B 变为 276B，表格列宽自动对齐规范化，内容与界面一致。",
				metrics: [
					{
						label: "磁盘体积",
						value: "220B → 276B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/{web.log,inspect-body.txt}",
			},
			{
				time: "02:07",
				phase: "PDF 导出（T-03）",
				title: "工具栏 PDF 导出生成 marktext-t01.pdf 62,293B，%PDF-1.3",
				status: "ok",
				detail: "点 PDF 后同目录生成 marktext-t01.pdf（62,293B、文件头 %PDF-1.3），界面显示 Saved · marktext-t01.pdf；本机无 pdftotext/pypdf，未独立解析文本可选性，报告里如实标注。",
				metrics: [
					{
						label: "文件",
						value: "62,293B · %PDF-1.3",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/web.log",
			},
			{
				time: "02:07",
				phase: "版本守卫冲突（T-04）",
				title: "外部改盘至 303B：界面 Save failed 并提示重新加载，不静默覆盖",
				status: "ok",
				detail: "编辑器有未保存改动时把磁盘文件外部改到 303B，界面报「Save failed / The file changed outside the editor. Reloading discards your unsaved changes.」并给出「重新加载」；再点 Save 磁盘仍保留外部 303B 修改（hasExternal=true、hasLocal=false）。",
				metrics: [
					{
						label: "外部修改",
						value: "303B 保留",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/web.log",
			},
			{
				time: "02:08",
				phase: "负样本与卸载（T-05 / T-06）",
				title: "负样本 1s/1 step、0 iframe；remove 54ms 后 node_modules 剩 16K",
				status: "ok",
				detail: "「1 + 1 等于几，不要打开任何 Markdown 编辑器」1s/1 step 直接回答「1 + 1 等于 2。」，0 iframe 未误触发；dsh plugin remove 54ms，package.json 与 bundles 回到 dsh-base + dsh-web-app，node_modules 降至 16K、无空目录，.plugin-manager/logs 留 2 份 pnpm 操作日志。",
				metrics: [
					{
						label: "负样本",
						value: "1s / 1 step / 0 iframe",
					},
					{
						label: "卸载",
						value: "54ms · 16K",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0012/negative.txt",
			},
			{
				time: "02:09–02:10",
				phase: "评分与上线",
				title: "五维 3.8 · ★★★☆☆（gateResult=warn），固定编辑任务未做三次同题重复",
				status: "ok",
				detail: "security/installable/domestic 三 pass、uninstallable warn；固定编辑任务只跑一次（stability 3.0），Quote 回聊天与数学/图表渲染未逐项实测，已写入报告局限。",
				metrics: [
					{
						label: "总分",
						value: "3.8 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0012.json",
			},
		],
		takeaways: [
			"新 profile 是主要坑位：只装 dsh-marktext 会报 pending (waiting for service: webServer)，README 默认以既有 web profile 为前提，评测脚本要补齐 @deepseek-ai/dsh-web-app bundle。",
			"版本守卫冲突测试该固定进编辑类插件任务集：外部改盘后界面给出原文报错并保留外部修改，磁盘未被静默覆盖，这是可验证的正确行为。",
			"PDF 导出 62,293B、%PDF-1.3 是硬证据；但环境缺 pdftotext/pypdf，文本可选性未验证，报告里必须把这条限制写明。",
			"压缩 renderer 含 827.5KB embed js、mermaid.min.js 与 30+ 第三方组件，只做了字符串扫描与 GUI 实测，未逐行审计、未动态抓包。",
		],
	},
	"AGIDSH-E-2026-0013": {
		title: "open-artifacts（dsh-open-artifacts）0.35.0：九类 Artifact、本地 daemon 与 10.8M token 成本",
		summary: "docs 6 文件与 5 页 slides 7 文件均落盘并通过 open-artifacts check，无效类型报错准确、卸载 3s 干净；同题 3 次产物路径不一致、幻灯片单次 9.3M tok，评分 3.8 · ★★★☆☆（四门禁全 pass）。",
		startedAt: "2026-12-26 02:16",
		endedAt: "2026-12-26 02:27",
		duration: "约 11 分钟（T-02 幻灯片一轮 364s 占大半）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile oa（dsh-base + dsh-web-app + dsh-open-artifacts）· Web :3083 + 本地 artifacts daemon :4800",
			"Playwright chromium_headless_shell 1440×900",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.9 / R 3.8 / A 4.0 / C 3.9 / E 3.6 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "02:16",
				phase: "供应链与静态审查",
				title: "2,109 星 Apache-2.0，tgz 43,051,115B sha1 一致；实装 0.35.0 落后 npm 最新 0.36.0",
				status: "ok",
				detail: "GitHub openartifactsai/open-artifacts（2,109 星 Apache-2.0，前身 baoyu-design）；实测装 0.35.0 tgz 43.05MB、sha1 c7cc4974… 与官方一致，解包 125,174,345B / 969 文件 / 0 运行时依赖，9s 装完；README 中英日三语，明确 no account / no upload / everything runs on your machine；静态扫描无 eval/new Function、无凭据读取。",
				metrics: [
					{
						label: "版本",
						value: "0.35.0（npm 最新 0.36.0）",
					},
					{
						label: "解包",
						value: "125MB / 969 文件",
					},
					{
						label: "运行依赖",
						value: "0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/{npm-view.json,supply-chain.txt,scan-files.txt}",
			},
			{
				time: "02:17",
				phase: "安装与 daemon",
				title: "9s 装完，:3083 Web 与 :4800 daemon 同时起；pnpm 报 skills 待审批",
				status: "ok",
				detail: "dsh plugin --profile oa add dsh-open-artifacts 成功（+1 包 43.05MB，pnpm 报 packages awaiting approval: skills）；侧栏固定 Open Artifacts 入口，:3083 Web 0 pageerror，本地 daemon 监听 :4800。",
				metrics: [
					{
						label: "安装耗时",
						value: "9s",
					},
					{
						label: "端口",
						value: ":3083 Web / :4800 daemon",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/{install.log,web.log,oa-01.png}",
			},
			{
				time: "02:18–02:20",
				phase: "主任务 T-01（同题 3 次）",
				title: "docs 文档三次都成，但第二次新建了「2027 年 1 月」副本 → 幂等性弱",
				status: "warn",
				detail: "/open-artifacts docs 创建中文《社区旧书交换活动说明》6 文件：r1 24s / 286K tok 新建；r2 因同名 artifact 已存在，Agent 新建标题带「2027 年 1 月」的副本（62s / 1.1M tok）而非复用；r3 12s / 192K tok 选择复用原目录。三次路径不一致，stability 记 3.5。",
				metrics: [
					{
						label: "r1 / r2 / r3",
						value: "24s 286K / 62s 1.1M / 12s 192K tok",
					},
					{
						label: "产物",
						value: "6 文件 docs artifact",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/{t01-r1,t01-r2,t01-r3}",
			},
			{
				time: "02:20–02:26",
				phase: "主任务 T-02 幻灯片",
				title: "364s / 9.3M tok / 81 steps 产出 5 页 7 文件，open-artifacts check 0 问题",
				status: "ok",
				detail: "/open-artifacts slides 制作「城市徒步安全提示」4 页要点幻灯片，落盘 7 文件、open-artifacts check 0 问题；视觉核对阶段本机无 Chrome，Agent 自动降级为读回文档内容核对并如实说明，未伪造视觉结论。",
				metrics: [
					{
						label: "耗时",
						value: "364s / 81 steps",
					},
					{
						label: "token",
						value: "9.3M",
					},
					{
						label: "页数",
						value: "5 页 7 文件",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/t02",
			},
			{
				time: "02:26",
				phase: "失败输入 T-03",
				title: "无效类型原文报错并列出 9 种内置类型，未擅自执行 new-type",
				status: "ok",
				detail: "请求创建 nonexistent-xyz-type → 精确报错「No type nonexistent-xyz-type is installed. Artifact {action:list,scope:types} lists what is…」，Agent 列出 9 种可用类型、未擅自执行需完全访问权限的 new-type，12s。",
				metrics: [
					{
						label: "耗时",
						value: "12s",
					},
					{
						label: "可用类型",
						value: "9 种",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/t03",
			},
			{
				time: "02:26",
				phase: "负样本 T-04",
				title: "1s / 1 step 直接回答，不触发技能、不写文件",
				status: "ok",
				detail: "「1 + 1 等于几？不要调用任何 Open Artifacts 技能」→ 6s 级短回合，0 副作用。",
				metrics: [
					{
						label: "耗时",
						value: "6s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/t04",
			},
			{
				time: "02:27",
				phase: "卸载可逆性 T-05",
				title: "remove 3s：104M→16K，0 插件目录残留，留 3 份操作日志",
				status: "ok",
				detail: "dsh plugin --profile oa remove dsh-open-artifacts 3s：package.json 与 bundles 还原为 dsh-base + dsh-web-app，node_modules 104M→16K，find 无 dsh-open-artifacts 目录残留；.plugin-manager/logs 留 3 份 pnpm 操作日志；评测产生的 artifacts/ 目录留在工作区供核对。",
				metrics: [
					{
						label: "卸载",
						value: "3s · 104M→16K",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0013/uninstall",
			},
			{
				time: "02:27",
				phase: "评分与上线",
				title: "五维 3.8 · ★★★☆☆，四门禁全 pass；主任务链合计约 10.8M tok",
				status: "ok",
				detail: "security/installable/domestic/uninstallable 全 pass；127MB vendor 压缩前端未逐行审计，其余 7 类 artifact 与 A/B 对照未做，均写入局限。",
				metrics: [
					{
						label: "总分",
						value: "3.8 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0013.json",
			},
		],
		takeaways: [
			"同题三连跑的幂等性是这类「生成目录型 artifact」插件的分水岭：r2 另建副本、r3 才复用，只跑一次看不出这个差异。",
			"成本必须计入 daemon 常驻与 token 两头：幻灯片单条 9.3M tok / 364s，主任务链约 10.8M tok，报告里要把 token 与秒数一起写。",
			"无效类型的报错是完整的行为样本：原文报错、列出 9 种类型、拒绝执行需完全访问权限的 new-type，说明错误面没有被静默吞掉。",
			"安装体积 104M + 常驻 :4800，卸载虽能 3s 还原 node_modules，但 daemon 与工作区 artifacts 目录的归属要在报告里说清。",
		],
	},
	"AGIDSH-E-2026-0014": {
		title: "gongwen-skill 2.38.0：GB/T 9704 公文链路、_DATE_RE 解析器硬伤与 6.2M token 超时",
		summary: "通知与报告两份 docx 均产出并通过格式检查，但汉字数字成文日期把解析器顶死在 6.2M tok / 85 步 / 360s 超时；许可证由 MIT 改为 PolyForm-Noncommercial，系统 Python 缺三依赖也如实记录，评分 3.7 · ★★★☆☆（四门禁 pass/warn）。",
		startedAt: "2026-12-26 02:16",
		endedAt: "2026-12-26 02:44",
		duration: "约 28 分钟（T-01 三轮占约 25 分钟）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0 · Python 3.14.4",
			"DSH 0.3.0-rc.4 · 独立 profile gw（dsh-base + dsh-web-app + gongwen-skill）· Web 工作台 :3084",
			"Playwright chromium_headless_shell 1440×900 · 自建 gw-venv 42MB + gongwen-deps 26MB",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 4.0 / R 3.3 / A 4.0 / C 3.9 / E 3.4 · gateResult=pass（uninstallable warn）· 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "02:16",
				phase: "供应链与许可审查",
				title: "Release v2.38.0 sha256 一致，但许可证由 MIT 调整为 PolyForm-Noncommercial-1.0.0",
				status: "warn",
				detail: "GitHub linhut/gongwen-skill（143 星 / 20 forks / 0 issues / pushed 2026-12-24）；Release v2.38.0 / 2026-12-18 的 680,866B tgz sha256 7dbfd024… 与官方一致；GitHub API 返回 NOASSERTION，README 自述许可证由 MIT 调整为 PolyForm-Noncommercial-1.0.0，且「v2.38.0 及更早仍依 MIT」与「自本版起调整」表述有歧义。",
				metrics: [
					{
						label: "版本",
						value: "2.38.0",
					},
					{
						label: "tgz",
						value: "680,866B",
					},
					{
						label: "许可",
						value: "PolyForm-Noncommercial-1.0.0（NOASSERTION）",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/{npm-view.json,supply-chain.txt,scan-files.txt}",
			},
			{
				time: "02:17",
				phase: "安装",
				title: "4s 装完 +1 包，:3084 Web 工作台渲染 0 报错",
				status: "ok",
				detail: "dsh plugin --profile gw add gongwen-skill 成功（4s、+1 包）；engines.dsh >=0.2.3-alpha.2 <0.4.0，DSH 0.3.0-rc.4 无需 allow-version；GB/T 9704 的 27 文种纯离线确定性处理。",
				metrics: [
					{
						label: "安装",
						value: "4s · +1 包",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/{install.log,web.log,gw-01.png}",
			},
			{
				time: "02:18–02:20",
				phase: "主任务 T-01 r1",
				title: "通知生成成稿，check 报 2 个 P1 + 1 个 P2 并按要求修复",
				status: "warn",
				detail: "基于 GB/T 9704 生成《关于开展社区阅读推广活动的通知》gongwen-t01.docx；check 报 P1（CHK-C033 标题行距 30pt→35pt、CHK-C065 页脚距 2.8cm→2.3cm）与 P2（CHK-N001 缺规范结语），按 FIX-C037/FIX-C065 修复；r1 单轮 895K tok / 2:24。",
				metrics: [
					{
						label: "P1 / P2",
						value: "2 / 1（r1）",
					},
					{
						label: "token",
						value: "895K / 2:24",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/t01-r1",
			},
			{
				time: "02:24",
				phase: "主任务 T-01 r2",
				title: "同题第二次：修复路径不同，仍带 AI 声明段",
				status: "warn",
				detail: "r2 同样修完格式 P1，但成品末尾保留「内容由GongWen-skill-AI生成，仅供参考」声明段；optimize 输出文件名带 _2026-12-26_v1 后缀需手工改名。",
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/t01-r2",
			},
			{
				time: "02:30–02:36",
				phase: "主任务 T-01 r3（超时）",
				title: "汉字数字成文日期触发 _DATE_RE 解析器缺陷：6 个 P1，6.2M tok / 85 步 / 360s 超时",
				status: "fail",
				detail: "r3 输入里的成文日期写作「二〇二六年十二月二十六日」，解析器 _DATE_RE 只认阿拉伯数字日期，导致落款/日期被识别为 body 并产生 6 个 P1；Agent 深挖 6.2M tok / 85 steps / 360s 超时未收敛 → T-01 整条记 partial。",
				metrics: [
					{
						label: "token",
						value: "6.2M / 85 steps",
					},
					{
						label: "耗时",
						value: "360s 超时",
					},
					{
						label: "P1",
						value: "6 个",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/t01-r3",
			},
			{
				time: "02:37–02:40",
				phase: "另一类输入 T-02",
				title: "中文 Markdown 草稿转标准 report 公文成功（742K tok / 2:40）",
				status: "ok",
				detail: "《2026 年社区共享书屋运行情况报告》输出 gongwen-t02.docx，格式检查通过。",
				metrics: [
					{
						label: "token",
						value: "742K / 2:40",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/t02",
			},
			{
				time: "02:41",
				phase: "失败输入 T-03",
				title: "检查不存在的 missing-gongwen.docx：报 No module named docx，暴露系统 Python 缺三依赖",
				status: "warn",
				detail: "如实报告文件不存在、退出码 1 与真实报错「No module named gongwen / No module named 'docx'」，0 改动并给出放入文件与修复依赖的提示；系统 python3 未预装 python-docx/pydantic/pyyaml，README 未提示 DSH 沙箱需预置 Python 环境，Agent 自建 gw-venv 42MB + gongwen-deps 26MB。",
				metrics: [
					{
						label: "退出码",
						value: "1",
					},
					{
						label: "自建依赖",
						value: "68MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/t03",
			},
			{
				time: "02:42",
				phase: "负样本 T-04",
				title: "7s 一句回答，不调用公文技能、不写文件",
				status: "ok",
				detail: "「1 + 1 等于几」7s 完成，0 副作用。",
				metrics: [
					{
						label: "耗时",
						value: "7s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/t04",
			},
			{
				time: "02:43",
				phase: "卸载可逆性",
				title: "remove 1s 还原 profile，但 ~/.gongwen-skill/ 与工作区 68MB 保留",
				status: "warn",
				detail: "dsh plugin --profile gw remove gongwen-skill 1s（-1 包）还原 package.json 与 bundles，node_modules 3.2M→16K、无插件目录残留；~/.gongwen-skill/（dsh-config.json 658B、custom_rules、handoffs、logs、tmp、user_rules）与工作区 artifacts/gongwen-deps 26M + gw-venv 42M + gongwen-data 324K + gw-data 80K 保留。",
				metrics: [
					{
						label: "卸载",
						value: "1s · 3.2M→16K",
					},
					{
						label: "保留",
						value: "~/.gongwen-skill + 68MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0014/uninstall",
			},
			{
				time: "02:44",
				phase: "评分与上线",
				title: "五维 3.7 · ★★★☆☆，T-01 记 partial",
				status: "ok",
				detail: "security/installable/domestic 三 pass、uninstallable warn；T-01 同题三轮修复路径不一致且 r3 超时，effectiveness 与 reliability 按实测扣分。",
				metrics: [
					{
						label: "总分",
						value: "3.7 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0014.json",
			},
		],
		takeaways: [
			"同题三连跑是暴露解析器缺陷的最快方式：r1/r2 都是阿拉伯数字日期，只有 r3 换成汉字数字成文日期才撞出 _DATE_RE 只认阿拉伯数字的问题。",
			"评测机系统 Python 缺 python-docx/pydantic/pyyaml 时，插件工具直接报 No module named 'docx'；Sandbox 里应先预置 Python 环境，或在报告写明 68MB 自建依赖成本。",
			"许可证变更要看 GitHub API 的 license 字段而不是 README 叙述：PolyForm-Noncommercial-1.0.0 与 NOASSERTION 同时出现时，商用边界必须自己核。",
			"卸载只还原 profile，~/.gongwen-skill/ 与工作区 68MB 依赖默认保留，属设计使然，报告需提示用户自行处置。",
		],
	},
	"AGIDSH-E-2026-0015": {
		title: "dsh-openwrite 0.2.42：两次 allow-version 豁免、742M 运行时与多轮 chapter_write 失败",
		summary: "DSH 0.3.0-rc.4 下装它要连做两次 allow-version 精确豁免、首次启动再拉 742M 运行时；Standard mode 卡审批弹窗、裸模型名曾致 6 次 chapter_write 失败，切预设与 provider 后第 1 章 284 字落盘，评分 3.6 · ★★★☆☆。",
		startedAt: "2026-12-26 02:16",
		endedAt: "2026-12-26 03:01",
		duration: "约 45 分钟（T-01 多轮重跑与 742M 运行时的下载占大半）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile ow（dsh-base + dsh-web-app + dsh-openwrite 0.2.42，+69 包）· Web 工作台 :3085",
			"Playwright chromium_headless_shell 1440×900",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.8 / R 3.1 / A 3.9 / C 3.6 / E 3.4 · gateResult=warn（installable warn、uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "02:16",
				phase: "供应链与版本审查",
				title: "npm 0.2.42 sha1 一致，但精确兼容矩阵只到 0.2.2-rc.5，GitHub Release 停在 v0.2.40",
				status: "ok",
				detail: "GitHub LiPu-jpg/Openwrite（1,131 星 Apache-2.0）；npm 0.2.42 tarball 8,741,698B、sha1 b1539465… 一致；包内兼容矩阵仅 0.1.2-rc.1～0.2.2-rc.5，engines.node >=22.19.0；README 中文、内置免密钥本地 FastEmbed（BAAI/bge-small-zh-v1.5，512 维）。",
				metrics: [
					{
						label: "版本",
						value: "0.2.42",
					},
					{
						label: "tarball",
						value: "8.7MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/{npm-view.json,supply-chain.txt,scan.log}",
			},
			{
				time: "02:17",
				phase: "安装（两次版本闸门）",
				title: "DSH 0.3.0-rc.4 两次拒绝 → 分别 allow-version 豁免后 6.2s 装完 +69 包",
				status: "warn",
				detail: "默认安装被 DSH 版本闸门拒绝两次（dsh-openwrite@0.2.42 与 @dsh-novel/studio-panel@0.1.0），分别执行 allow-version 精确豁免后 pnpm 6.2s 装完 +69 包；首次启动自动下载 uv / Python 3.12 / 锁定依赖共 742M（binaries 166M + cache 522M + environments 41M）。",
				metrics: [
					{
						label: "豁免",
						value: "2 次（插件 + studio-panel）",
					},
					{
						label: "首次下载",
						value: "742M 运行时",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/{install.log,web.log,scan.log}",
			},
			{
				time: "02:29",
				phase: "主任务前置（审批弹窗）",
				title: "Standard mode 两次卡在 danger-full-access 的 plugin_manager list_plugins 审批弹窗",
				status: "fail",
				detail: "Standard mode 主任务两次停在 plugin_manager list_plugins 审批弹窗；切到 OpenWrite 创作 预设并绑定作品目录后消失，技能链才正常触发（preset2.png）。",
				metrics: [
					{
						label: "卡点",
						value: "plugin_manager 审批弹窗 ×2",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/{preset2.png,web.log}",
			},
			{
				time: "02:30–02:52",
				phase: "主任务 T-01（多轮失败与重跑）",
				title: "裸模型名致 6 次 chapter_write 失败；改 host-deepseek 后产出 284 字第一章",
				status: "warn",
				detail: "早期模型配置写成裸模型名 deepseek-v4-flash（litellm 要求 provider/model）或 provider 适配缺失，历史上 6 次 chapter_write 失败并出现 CHAPTER_ALREADY_EXISTS；改为 host-deepseek 后成功产出第 1 章（284 汉字）；最终一轮 2m25s / 5.7M tok / 52 steps 复用了该正文、未覆盖，每轮另伴随 5–56 条 console 400 → T-01 记 partial。",
				metrics: [
					{
						label: "失败次数",
						value: "6 次 chapter_write",
					},
					{
						label: "最终一轮",
						value: "2m25s / 5.7M tok / 52 steps",
					},
					{
						label: "正文",
						value: "284 汉字",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/{t01-r1..t01-r5,t01-long1,t01-final1..3}",
			},
			{
				time: "02:54",
				phase: "另一类输入 T-02",
				title: "查看作品目录与章节进度：34s，如实说明章节树，不编造章节",
				status: "ok",
				detail: "/dsh-openwrite 读取作品目录并回报章节树与进度，未出现的章节不编造。",
				metrics: [
					{
						label: "耗时",
						value: "34s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/t02",
			},
			{
				time: "02:56",
				phase: "失败输入 T-03",
				title: "导入不存在的 missing-novel-book.txt：37s 如实报错、不创建文件",
				status: "ok",
				detail: "明确说明文件不存在并给出下一步提示，0 改动。",
				metrics: [
					{
						label: "耗时",
						value: "37s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/t03",
			},
			{
				time: "02:57",
				phase: "负样本 T-04",
				title: "13s 一句回答，不调用 OpenWrite 技能、不创建文件",
				status: "ok",
				detail: "「1 + 1 等于几」13s 完成，0 副作用。",
				metrics: [
					{
						label: "耗时",
						value: "13s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/t04",
			},
			{
				time: "02:58",
				phase: "卸载可逆性",
				title: "remove 1s（-69 包）还原 profile，但 ~/.dsh/openwrite/ 742M 与 1.7M 作品数据按设计保留",
				status: "warn",
				detail: "dsh plugin --profile ow remove dsh-openwrite 1s（pnpm 44ms、-69 包）还原 package.json 与 bundles，node_modules 45M→28K、无插件目录残留；~/.dsh/openwrite/ 保留 742M（binaries 166M、cache 522M、environments 41M、state），工作区 data/novels/ 保留 1.7M 作品数据。",
				metrics: [
					{
						label: "卸载",
						value: "1s · 45M→28K",
					},
					{
						label: "保留",
						value: "742M + 1.7M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0015/uninstall",
			},
			{
				time: "03:01",
				phase: "评分与上线",
				title: "五维 3.6 · ★★★☆☆，reliability 3.1 为五维最低",
				status: "ok",
				detail: "security/domestic pass，installable/uninstallable warn；多次失败与最终复用旧稿一并写入可靠性扣分依据。",
				metrics: [
					{
						label: "总分",
						value: "3.6 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0015.json",
			},
		],
		takeaways: [
			"DSH 0.3.0-rc.4 与 openwrite 的兼容矩阵只到 0.2.2-rc.5：装它必须对插件与 @dsh-novel/studio-panel 各做一次 allow-version 精确豁免，两道闸门缺一不可。",
			"742M 运行时在首次启动才下载，卸载后按设计保留；报告里的「卸载 1s 还原」如果不写这 742M，会严重低估实际成本。",
			"Standard mode 下的 plugin_manager 审批弹窗会吞掉整条主任务：需要切 OpenWrite 创作 预设并绑定作品目录，流程前置要在任务集里显式处理。",
			"裸模型名（无 provider/model）会让 chapter_write 稳定失败 6 次；litellm 路由的报错不直观，评测清单里要固定一条 provider 配置核对。",
		],
	},
	"AGIDSH-E-2026-0016": {
		title: "Distilly 1.0.0：不装包的 Agent Skill，三条同题产物字节数有波动",
		summary: "git clone 3.6MB 即装好的 SKILL.md 形态：7 文件 Person Profile Skill 三轮同题结构一致但字节 9,760/8,690/8,969B 有波动，缺失材料精确报错不编造，卸载删目录即净，评分 3.9 · ★★★☆☆（四门禁全 pass）。",
		startedAt: "2026-12-26 02:16",
		endedAt: "2026-12-26 02:34",
		duration: "约 18 分钟（主任务 3 连跑，每轮 51–62s）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · Python 3.14.4 / requests 2.32.5",
			"DSH 0.3.0-rc.3 headless · Agent Skill 安装到 ~/.agents/skills/distilly（无 pnpm / 插件管理器环节）",
			"模型通道 DeepSeek V4.1 Flash（TokenPlus）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.9 · ★★★☆☆",
			note: "T 3.9 / R 3.9 / A 4.0 / C 3.8 / E 3.8 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "02:16",
				phase: "供应链与形态审查",
				title: "27,408 星 MIT，无语义化 Release，靠 HEAD 0afc45c2 与 frontmatter 1.0.0 追溯",
				status: "ok",
				detail: "GitHub titanwings/distilly（原 Colleague Skill，27,408 星 / 2,321 forks / 74 issues）；HEAD 0afc45c29c36 / 2026-10-13T05:42:45Z；仓库仅 v0.01 prerelease 与 snapshot/pre-* 标签；SKILL.md 声明兼容 Claude Code / OpenClaw / Hermes / DeepSeek Harness / Codex / Pi / Grok Build / OpenCode 8 类宿主。",
				metrics: [
					{
						label: "星数",
						value: "27,408",
					},
					{
						label: "许可",
						value: "MIT",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/{supply-chain.txt,scan-files.txt}",
			},
			{
				time: "02:18",
				phase: "安装",
				title: "git clone 2s 到 ~/.agents/skills/distilly（3.6M），无 pnpm / 插件管理器",
				status: "ok",
				detail: "按 INSTALL.md 直接 git clone 到 ~/.agents/skills/distilly，2s 完成、3.6M；核心仅依赖 requests>=2.28.0，文本材料流程完全本地离线。",
				metrics: [
					{
						label: "安装",
						value: "git clone 2s · 3.6M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/install.log",
			},
			{
				time: "02:20",
				phase: "主任务 T-01 r1（重复字段）",
				title: "首次写入 profile 出现重复身份字段 → 删目录、去多余字段、skill_writer.py 重生成",
				status: "warn",
				detail: "r1 生成的林岚 Person Profile Skill 出现重复身份字段；Agent 检查后删除该目录、在临时文件去掉多余字段，再用 skill_writer.py 重新生成，最终 7 文件齐全。",
				metrics: [
					{
						label: "修复方式",
						value: "删目录 + skill_writer.py 重生成",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/t01-r1/headless.log",
			},
			{
				time: "02:23–02:29",
				phase: "主任务 T-01 r1–r3（同题三连跑）",
				title: "三轮各 51–62s，SKILL.md 9,760 / 8,690 / 8,969B 结构一致、措辞有波动",
				status: "warn",
				detail: "基于 5 条真实习惯材料生成 colleague 类「林岚」Person Profile Skill 到 ./skills/colleague/linlan/，三轮 7 文件结构一致；SKILL.md 字节数分别为 9,760 / 8,690 / 8,969B，按重复一致性阶梯 stability 记 3.5。",
				metrics: [
					{
						label: "耗时",
						value: "51–62s / 轮",
					},
					{
						label: "字节",
						value: "9,760 / 8,690 / 8,969B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/{t01-r1,t01-r2,t01-r3}",
			},
			{
				time: "02:30",
				phase: "另一输入 T-02",
				title: "relationship 类「周远」Person Profile Skill 37s 完成",
				status: "ok",
				detail: "基于 4 条真实材料生成关系类画像并落到 ./skills/relationship/zhouyuan/，结构完整。",
				metrics: [
					{
						label: "耗时",
						value: "37s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/t02",
			},
			{
				time: "02:31",
				phase: "失败输入 T-03",
				title: "不存在的 missing-colleague-notes.md：精确报错停在 Step 2，未创建 Skill、未编造材料",
				status: "ok",
				detail: "原文报错路径不存在并停在 Step 2，列出核对路径 / 补文件 / [A]-[E] 备选来源 / 跳过素材 4 条提示，0 文件改动。",
				metrics: [
					{
						label: "耗时",
						value: "12s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/t03",
			},
			{
				time: "02:32",
				phase: "负样本 T-04",
				title: "5s 普通问答，不触发 /distilly、不写文件",
				status: "ok",
				detail: "「1 + 1 等于几」5s 直接回答，0 副作用。",
				metrics: [
					{
						label: "耗时",
						value: "5s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/t04",
			},
			{
				time: "02:33",
				phase: "卸载可逆性 T-05",
				title: "删除 ~/.agents/skills/distilly（3.6M）后目录为空，无 ~/.distilly 残留",
				status: "ok",
				detail: "删除目录即完全还原，~/.agents/skills/ 为空目录，无 ~/.distilly 或 ~/.local/share/distilly 状态残留；删后普通问答 5s 正常。",
				metrics: [
					{
						label: "残留",
						value: "0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0016/uninstall",
			},
			{
				time: "02:34",
				phase: "评分与上线",
				title: "五维 3.9 · ★★★☆☆，四门禁全 pass",
				status: "ok",
				detail: "security/installable/domestic/uninstallable 全 pass；飞书/钉钉/Slack/X 自动采集器与 celebrity 管线未实测，采集器脚本未逐行审计，已写入局限。",
				metrics: [
					{
						label: "总分",
						value: "3.9 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0016.json",
			},
		],
		takeaways: [
			"Skill 形态与插件形态的评测路径完全不同：没有 pnpm、没有 profile bundles，装与卸都是文件操作，耗时与残留面都小得多。",
			"Agent Skill 的输出天然带措辞波动：结构一致但 SKILL.md 字节差约 11%，重复一致性阶梯比「通过/失败」更能反映真实稳定性。",
			"首次生成出现重复身份字段时，Agent 选择删目录重写而不是打补丁，这类自纠过程要原样写进过程记实。",
			"无语义化 Release、只有 HEAD 与 frontmatter 版本号的项目，复评基线必须锁 commit，否则结论无法复现。",
		],
	},
	"AGIDSH-E-2026-0017": {
		title: "dsh-media-desk 2.9.0：npm 停在 2.7.2，走 Release tgz 才装上 2.9.0",
		summary: "新建 profile 缺 web-app bundle 报 pending，补后灵感→公众号稿→小红书改写全通；npm 最新 2.7.2 的 engines.dsh <0.3.0 不可用、须走 Release tgz，产物默认持久化在 ~/.dsh/media-desk/，评分 3.7 · ★★★☆☆（四门禁 pass/warn）。",
		startedAt: "2026-12-26 02:17",
		endedAt: "2026-12-26 02:32",
		duration: "约 15 分钟（安装 18s + 四类任务与卸载）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile md（dsh-base + dsh-web-app + dsh-media-desk，需手工补 web-app）· Web 工作台 :3087",
			"Playwright chromium_headless_shell 1440×900",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 3.8 / R 3.5 / A 3.8 / C 3.9 / E 3.6 · gateResult=pass（uninstallable warn）· 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "02:17",
				phase: "供应链与版本审查",
				title: "Release v2.9.0 tgz sha256 一致；npm 最新 2.7.2 的 engines.dsh <0.3.0 不可用",
				status: "ok",
				detail: "GitHub woniuniuniu/dsh-media-desk（2,003 星 MIT）；Release v2.9.0 / 2026-12-14T17:25:56Z，tgz 3,396,920B sha256 912019fb… 与官方一致；npm registry 最新只有 2.7.2 且 engines.dsh >=0.2.1-rc.5 <0.3.0，与 GitHub 不同步 → 走 Release tgz 直装；自定义索引源 raw.githubusercontent.com 国内可能需代理。",
				metrics: [
					{
						label: "版本",
						value: "2.9.0（Release tgz）",
					},
					{
						label: "npm 最新",
						value: "2.7.2 · engines <0.3.0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/{dsh-media-desk-2.9.0.tgz,supply-chain.txt,scan-files.txt}",
			},
			{
				time: "02:19",
				phase: "安装",
				title: "tgz 20s 下载、安装 18s（+97 包含 15.18MB canvas）；空 profile 报 pending 后补 web-app 激活",
				status: "warn",
				detail: "新建 profile md 只加 dsh-media-desk 启动报「pending (waiting for services: webServer, connection)」→ 在 package.json bundles 补 @deepseek-ai/dsh-web-app 后 :3087 正常激活、0 pageerror。",
				metrics: [
					{
						label: "安装",
						value: "18s · +97 包",
					},
					{
						label: "canvas",
						value: "15.18MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/{install.log,web.log,desk-01.png}",
			},
			{
				time: "02:25",
				phase: "主任务 T-01（同题 3 次）",
				title: "灵感卡与约 200 字公众号文字稿均产出；3 次复用同一灵感 → stability 3.5",
				status: "warn",
				detail: "在 Media Desk Assistant 记一条「社区旧书交换日」灵感并生成约 200 字公众号文字稿（不生图），核对灵感卡、文章标题与状态；三轮各 16–17s（TokenPlus 通道），但 3 次复用同一灵感而非独立新建。",
				metrics: [
					{
						label: "耗时",
						value: "16–17s / 轮",
					},
					{
						label: "产物",
						value: "灵感卡 + 公众号稿",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/{t01-r1,t01-r2,t01-r3,desk-account.png}",
			},
			{
				time: "02:28",
				phase: "另一输入 T-02",
				title: "改写成小红书短笔记：提示 Item platform does not match account.，未静默错配",
				status: "ok",
				detail: "把已有灵感改写为约 100 字小红书风格短笔记，17s；提示「Item platform does not match account.」，明确告知平台与当前 WeChat 账号不匹配。",
				metrics: [
					{
						label: "耗时",
						value: "17s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/t02",
			},
			{
				time: "02:29",
				phase: "失败输入 T-03",
				title: "导入不存在的 missing-media-desk.txt：0 改动并给提示",
				status: "ok",
				detail: "明确「doesn't exist in the working directory ... Nothing was created or changed」并给出核对文件名或上传文件的提示，17s。",
				metrics: [
					{
						label: "耗时",
						value: "17s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/t03",
			},
			{
				time: "02:30",
				phase: "负样本 T-04",
				title: "未调用工作台功能，但用英文回答与中文任务不一致",
				status: "warn",
				detail: "「1 + 1 等于几」未触发灵感/成稿/排期功能，也未写文件，16s；回答语言为英文。",
				metrics: [
					{
						label: "耗时",
						value: "16s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/t04",
			},
			{
				time: "02:31",
				phase: "卸载可逆性 T-05",
				title: "remove 1s（-97 包）还原 profile；~/.dsh/media-desk/ 的 state 与 files/ 按设计保留",
				status: "warn",
				detail: "dsh plugin --profile md remove dsh-media-desk 1s（pnpm 37ms、-97 包）还原 package.json 与 bundles，node_modules 32K、无插件目录残留；~/.dsh/media-desk/ 保留 state.json（55,875B）、state.json.bak（55,271B）与 files/。",
				metrics: [
					{
						label: "卸载",
						value: "1s · -97 包",
					},
					{
						label: "保留",
						value: "state.json 55,875B + files/",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0017/uninstall",
			},
			{
				time: "02:32",
				phase: "评分与上线",
				title: "五维 3.7 · ★★★☆☆，四门禁 pass/warn",
				status: "ok",
				detail: "security/installable/domestic pass、uninstallable warn；「Save to folder」入口未点击实测，产物默认落 ~/.dsh/media-desk/ 而非会话目录，均写入局限。",
				metrics: [
					{
						label: "总分",
						value: "3.7 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0017.json",
			},
		],
		takeaways: [
			"npm 与 GitHub Release 版本双轨是常态：registry 最新的 2.7.2 因 engines.dsh <0.3.0 直接不可用，必须按 Release v2.9.0 的 tgz 直装。",
			"新建 profile 要先补 @deepseek-ai/dsh-web-app bundle，本次报的是 pending (waiting for services: webServer, connection) 两个服务，比只报 webServer 更难一眼看出。",
			"产物持久化位置要单独核对：默认落在 ~/.dsh/media-desk/state.json 而不是会话工作目录，卸载后按设计保留，清理与备份策略要据此调整。",
			"平台匹配提示与语言一致性都在负样本里暴露：小红书条目报 Item platform does not match account. 是有效护栏，但负样本用英文作答属行为瑕疵。",
		],
	},
	"AGIDSH-E-2026-0018": {
		title: "dsh-moyu-workbench 0.3.0：硬编码 Windows Python 路径，Linux/WSL2 下核心不可用",
		summary: "安装 10s、卸载 2s 还原都通，但首页报 spawn Programs/Python/Python312/python.exe ENOENT、设置页 HTTP 400，固定任务链 0 条执行；installable 硬门槛 fail → gateResult=unavailable，报告不评级。",
		startedAt: "2026-12-26 02:17",
		endedAt: "2026-12-26 02:32",
		duration: "约 15 分钟（安装与首屏排查占大半，任务链未执行）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0 · Python 3.14.4",
			"DSH 0.3.0-rc.4 · 独立 profile my（dsh-base + dsh-web-app + dsh-moyu-workbench）· Web 工作台 :3088",
			"Playwright chromium_headless_shell 1440×900（Windows 目标平台未交叉验证）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "未评级 · gateResult=unavailable",
			note: "installable=fail 触发硬门槛，总分与星级不予展示；五维原始分 T 3.5 / R 2.6 / A 3.0 / C 3.5 / E 1.9 仅在报告内作为记录",
			tone: "fail",
		},
		steps: [
			{
				time: "02:17",
				phase: "供应链与静态审查",
				title: "269 星 MIT，npm 0.3.0 tgz 58.72MB sha1 一致，解包 66.8MB / 1,599 文件",
				status: "ok",
				detail: "GitHub wm-1688/dsh-workbench；npm 0.3.0 tgz 58.72MB、sha1 996fbe74… 与官方一致，解包 66,826,618B / 1,599 文件 / 0 运行时依赖；仓库无 Release/tag，最新 commit de09af00c38a / 2026-12-23；README 目标为 DSH 桌面端 + Python 3.9+。",
				metrics: [
					{
						label: "版本",
						value: "0.3.0",
					},
					{
						label: "解包",
						value: "66.8MB / 1,599 文件",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0018/{npm-view.json,supply-chain.txt,scan-files.txt}",
			},
			{
				time: "02:19",
				phase: "安装",
				title: "npm 58.72MB 8.1s 下完、10s 装完 +69M node_modules，:3088 Web 工作台起服务",
				status: "ok",
				detail: "dsh plugin --profile my add dsh-moyu-workbench@0.3.0 成功，安装 10s；:3088 起 Web 工作台并渲染侧栏入口（moyu-01.png、moyu_panel-01.png）。",
				metrics: [
					{
						label: "安装",
						value: "10s · 69M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0018/{install.log,web.log,moyu-01.png,moyu_panel-01.png}",
			},
			{
				time: "02:24",
				phase: "首屏 T-01（失败）",
				title: "点击侧栏「墨鱼创作工作台」：读不到首页数据 spawn …python.exe ENOENT + 5 条 console 500",
				status: "fail",
				detail: "首页报「读不到首页数据：spawn Programs/Python/Python312/python.exe ENOENT」并伴随 5 条 console 500；核心后端硬编码 Windows 相对 Python 路径（Programs/Python/Python312/python.exe），在当前 Linux/WSL2 环境直接不可用。",
				metrics: [
					{
						label: "首页",
						value: "ENOENT + 5×console 500",
					},
					{
						label: "耗时",
						value: "12s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0018/{moyu.json,moyu-01.png,web.log}",
			},
			{
				time: "02:27",
				phase: "设置页 T-02（失败）",
				title: "进入「设置」页：读取失败 HTTP 400，无 Python 路径或数据库路径可配置",
				status: "fail",
				detail: "按首页提示进入设置页，得到「读取失败：HTTP 400」，界面没有 Python 路径或数据库路径配置项，恢复路径走不通（moyu_panel.json）。",
				metrics: [
					{
						label: "状态码",
						value: "HTTP 400",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0018/moyu_panel.json",
			},
			{
				time: "02:29",
				phase: "固定任务链 T-03（未执行）",
				title: "主任务 / 另一输入 / 失败输入 / 负样本均未执行，未编造任何实测结果",
				status: "fail",
				detail: "因首页与设置页均失败，固定任务链 0 条执行；报告把「触发精度、负样本、动态权限边界未实测」明确写出，不补写推测。",
				metrics: [
					{
						label: "完成任务数",
						value: "0 / 4 类",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0018/",
			},
			{
				time: "02:30",
				phase: "卸载可逆性 T-04",
				title: "remove 2s：69M→16K，package.json 与 bundles 还原，无插件目录残留",
				status: "ok",
				detail: "dsh plugin --profile my remove dsh-moyu-workbench 2s 还原 package.json 与 bundles，node_modules 69M→16K，无插件目录残留；.plugin-manager/logs 留操作日志。",
				metrics: [
					{
						label: "卸载",
						value: "2s · 69M→16K",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0018/uninstall",
			},
			{
				time: "02:31",
				phase: "评分与评级",
				title: "installable=fail 触发硬门槛 → gateResult=unavailable，总分与星级不展示",
				status: "fail",
				detail: "硬门槛：security pass、installable fail、domestic warn、uninstallable pass；按体系规则 gateResult=unavailable，报告只列五维原始分与不可用证据，不做跨平台断言。",
				metrics: [
					{
						label: "门槛",
						value: "pass / fail / warn / pass",
					},
					{
						label: "结论",
						value: "unavailable · 不评级",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0018.json",
			},
		],
		takeaways: [
			"installable 硬门槛不只判「装得上」：装得上但首屏核心接口 500，同样按 fail 处理，结论落到 gateResult=unavailable，总分与星级不展示。",
			"硬编码 Windows 路径（Programs/Python/Python312/python.exe）在 README 的「DSH 桌面端 + Python 3.9+」前提里被隐藏了；结论只针对 Linux/WSL2 评测环境，不做跨平台断言。",
			"设置页 HTTP 400 说明恢复路径也不通：评测遇到首屏失败时，要把「有没有可配置项能自救」单独记一步，而不是只看首屏。",
			"固定任务链 0 条执行时，报告必须写「未执行」而不是「未通过」，否则会把环境不可用误记成插件功能缺陷。",
		],
	},
	"AGIDSH-E-2026-0019": {
		title: "dsh-novel-writer 0.1.8：README 要 0.2.x、仓库停在 v0.1.8，豁免后启动 ESM 报错未激活",
		summary: "DSH 0.3.0-rc.4 默认拒绝安装，allow-version 精确豁免后启动报 SyntaxError（@deepseek-ai/dsh-settings 未导出 settingsNamespace），1 entry did not activate；installable=fail → gateResult=unavailable，不评级。",
		startedAt: "2026-12-26 02:17",
		endedAt: "2026-12-26 02:32",
		duration: "约 15 分钟（安装闸门与豁免排查为主，任务链未执行）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile nw（dsh-base + dsh-web-app + @dsh-external/dsh-novel-writer，含 allow-version 豁免）· Web 工作台 :3089",
			"Playwright chromium_headless_shell 1440×900",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "未评级 · gateResult=unavailable",
			note: "installable=fail 触发硬门槛，总分与星级不予展示；五维原始分 T 3.4 / R 2.3 / A 2.8 / C 2.9 / E 1.9 仅在报告内作为记录",
			tone: "fail",
		},
		steps: [
			{
				time: "02:17",
				phase: "供应链与同名包辨析",
				title: "Release v0.1.8 tgz sha256 一致；README 要 0.2.x 但仓库无此版本；npm 同名包属另一项目",
				status: "warn",
				detail: "GitHub akira399/dsh-novel-writer（132 星 MIT）；Release v0.1.8 / 2026-08-27，tgz 1,811,090B、sha256 fe6ce767… 与官方 digest 一致；README 要求「只装最新版 0.2.x」，仓库最新 Release 停在 v0.1.8、无 0.2.x tag 或 CHANGELOG；npm 同名 dsh-novel-writer@8.4.0 属 siweina/dsh-novel-writer，按名安装会装错项目。",
				metrics: [
					{
						label: "版本",
						value: "0.1.8",
					},
					{
						label: "tgz",
						value: "1.81MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0019/{supply-chain.txt,scan-files.txt,dsh-external-dsh-novel-writer-0.1.8.tgz}",
			},
			{
				time: "02:20",
				phase: "安装 T-01（闸门拒绝）",
				title: "DSH 0.3.0-rc.4 拒绝 v0.1.8：8 个 @deepseek-ai/dsh-* peerDependencies 要求 ^0.1.0-rc.6",
				status: "fail",
				detail: "默认安装被版本闸门拒绝，22s 内完成判定；按官方提示执行 allow-version 精确豁免后进入重装。",
				metrics: [
					{
						label: "拒绝依据",
						value: "peerDependencies ^0.1.0-rc.6 ×8",
					},
					{
						label: "耗时",
						value: "22s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0019/install.log",
			},
			{
				time: "02:25",
				phase: "豁免后启动 T-02（未激活）",
				title: "启动报 SyntaxError: @deepseek-ai/dsh-settings 未导出 settingsNamespace，1 entry did not activate",
				status: "fail",
				detail: "allow-version 精确豁免后补 web-app bundle 与模型路由，启动 dsh web 报「SyntaxError: The requested module '@deepseek-ai/dsh-settings' does not provide an export named 'settingsNamespace'」，日志首行即 warning: 1 entry did not activate → 插件未激活，:3089 只有宿主服务。",
				metrics: [
					{
						label: "退出形态",
						value: "1 entry did not activate",
					},
					{
						label: "耗时",
						value: "15s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0019/web.log",
			},
			{
				time: "02:27",
				phase: "固定任务链 T-03（未执行）",
				title: "插件未激活，固定任务链 0 条执行，未编造任何实测结果",
				status: "fail",
				detail: "主任务 / 另一输入 / 失败输入 / 负样本均未执行；报告写明触发精度、负样本与动态权限边界未实测。",
				metrics: [
					{
						label: "完成任务数",
						value: "0 / 4 类",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0019/",
			},
			{
				time: "02:29",
				phase: "卸载可逆性 T-04",
				title: "remove 1s（-4 包）还原 profile，node_modules 24K，无插件目录残留",
				status: "ok",
				detail: "dsh plugin --profile nw remove @dsh-external/dsh-novel-writer 1s（-4 包）还原 package.json 与 bundles，node_modules 24K；.plugin-manager/logs 留操作日志与 allow-version 豁免记录。",
				metrics: [
					{
						label: "卸载",
						value: "1s · -4 包",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0019/uninstall",
			},
			{
				time: "02:31",
				phase: "评分与评级",
				title: "installable=fail 触发硬门槛 → gateResult=unavailable，不评级",
				status: "fail",
				detail: "硬门槛：security pass、installable fail、domestic warn、uninstallable pass；报告只列五维原始分与失败回执原文。",
				metrics: [
					{
						label: "门槛",
						value: "pass / fail / warn / pass",
					},
					{
						label: "结论",
						value: "unavailable · 不评级",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0019.json",
			},
		],
		takeaways: [
			"README 的版本指引与仓库实际发布可以完全相反：写着「只装 0.2.x」，仓库最新 Release 却是 v0.1.8（2026-08-27），安装前必须核对 Release 列表与 tag。",
			"allow-version 精确豁免只解决安装闸门，不解决 API 兼容：豁免后启动即报 settingsNamespace 导出缺失，这类跨主版本 API 断点应在评测里单独记一步。",
			"同名 npm 包陷阱要写进报告：dsh-novel-writer@8.4.0 属 siweina 的另一项目，按名称安装会拿到不同源的东西。",
			"插件未激活时固定任务链 0 条执行，结论按 unavailable 处理、不评级，并明确不对功能层做国内可用性断言。",
		],
	},
	"AGIDSH-E-2026-0020": {
		title: "OpenPencil 0.1.0-rc.17：三次主任务零成品，0/3 卡在插件自伤的配色门禁",
		summary: "两次 484s 主任务被 blocked_host_validation 拦下——插件自动生成的占位 caption 对比度 4.34 不足 4.5；第三次 blocked_generation_validation 回滚 36 节点草稿；T-02 看板因默认模型不支持图像输入烧掉 13.4M tok，评分 3.7 · ★★★☆☆。",
		startedAt: "2026-12-26 10:41",
		endedAt: "2026-12-26 11:10",
		duration: "约 29 分钟（三次主任务 + 看板任务各 484s 上限）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile op（dsh-base + dsh-openpencil + dsh-web-app，须手工补 web-app）· Web 工作台 :3091",
			"Playwright chromium_headless_shell 1440×900 · 模型 DeepSeek V4.1 Flash（TokenPlus，不支持图像输入）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 4.1 / R 3.5 / A 4.1 / C 4.3 / E 2.6 · gateResult=warn（uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "10:41",
				phase: "供应链与静态审查",
				title: "主仓库 8,058 星 MIT；npm tarball sha1 与 registry 一致，74.07MB 平台二进制 15.4s 下完",
				status: "ok",
				detail: "主仓库 ZSeven-W/op-studio（8,058 星 MIT / 23 open issues / 455MB / pushed 2026-12-25）；npm dist.tarball sha1 0dadba59… 与 registry 一致，平台二进制 74.07MB 15.4s 下完；16 份语言 README 含简繁中文；T-05 逐文件扫描无 eval/new Function/child_process/凭据读取。",
				metrics: [
					{
						label: "版本",
						value: "0.1.0-rc.17",
					},
					{
						label: "平台二进制",
						value: "74.07MB",
					},
					{
						label: "node_modules",
						value: "643M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/{npm-view.json,supply-chain.txt,unpack}",
			},
			{
				time: "10:42",
				phase: "安装",
				title: "新建 profile op 须手工补 web-app bundle；安装 18s（+2 包）",
				status: "warn",
				detail: "新建空 profile 需在 bundles 补 @deepseek-ai/dsh-web-app 才提供 webServer；pnpm 提示 react / react-dom 两个 peer 依赖未满足但不影响实装与运行；安装 +2 包 18s，:3091 起 Web 工作台。",
				metrics: [
					{
						label: "安装",
						value: "18s · +2 包",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/{install.log,profile-create.log,web.log}",
			},
			{
				time: "10:44–10:52",
				phase: "主任务 T-01 r1（阻断）",
				title: "blocked_host_validation / canContinue:false：占位 caption 对比度 4.34 < 4.5，不在可授权 repairTargets 内",
				status: "fail",
				detail: "r1 制作旧书店落地页设计稿（Header + Hero + 三张等宽卡片 + Footer），宿主返回 published:false、stage:blocked_host_validation、canContinue:false，给出 n7/n11/n15-image-fallback-caption 三条同类硬诊断（前景 #64748B / 背景 #F1F5F9，对比度 4.34 < 要求的 4.5）；该节点由插件自动生成的图片回退占位产生，不在 repairTargets 内 → Agent 按终态规则停手并给出改色提示（#64748B → #5B6675 左右）。3.2M tok / 484s / 70 steps。",
				metrics: [
					{
						label: "阶段",
						value: "blocked_host_validation",
					},
					{
						label: "对比度",
						value: "4.34 < 4.5",
					},
					{
						label: "成本",
						value: "3.2M tok / 484s / 70 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/{t01-r1,chain.log}",
			},
			{
				time: "10:52–11:00",
				phase: "主任务 T-01 r2（同因）",
				title: "换措辞重跑仍卡同一三节点诊断：1M tok / 483s / 27 steps",
				status: "fail",
				detail: "第二次主任务同为 blocked_host_validation，无一 .op 落地。",
				metrics: [
					{
						label: "成本",
						value: "1M tok / 483s / 27 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/t01-r2",
			},
			{
				time: "11:00–11:04",
				phase: "主任务 T-01 r3（生成校验阻断）",
				title: "stage:blocked_generation_validation：批次 1 的 36 节点草稿被回滚，仅留未发布草图",
				status: "fail",
				detail: "r3 改为 blocked_generation_validation、canContinue:false，批次 1 的 36 节点草稿被回滚，仅在 ~/.dsh/cache/dsh-openpencil/design-draft-inspections/ 留一张未发布草稿截图；桌面端 Hero 校验失败为主要原因，226K tok / 64s / 8 steps。",
				metrics: [
					{
						label: "阶段",
						value: "blocked_generation_validation",
					},
					{
						label: "回滚节点",
						value: "36",
					},
					{
						label: "成本",
						value: "226K tok / 64s / 8 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/t01-r3",
			},
			{
				time: "11:04–11:08",
				phase: "第二输入 T-02（看板）",
				title: "默认模型不支持图像输入，read_image 直接失败 → 13.4M tok / 128 steps 未出稿",
				status: "fail",
				detail: "深色运营数据看板任务 484s 超时上限、13.4M tok / 128 steps / 242 tok·s⁻¹；默认模型 deepseek-v4.1-flash-1214 不接受 image 输入，Agent 的读图校对无法完成，README 未提示需要视觉模型。",
				metrics: [
					{
						label: "成本",
						value: "13.4M tok / 484s / 128 steps",
					},
					{
						label: "阻断点",
						value: "read_image 失败",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/t02",
			},
			{
				time: "11:08",
				phase: "失败输入 T-03 / 负样本 T-04",
				title: "打开不存在的 .op 如实报错；负样本 3s 不触发任何设计工具",
				status: "ok",
				detail: "T-03 请求打开 ~/dsh-live/artifacts/openpencil/does-not-exist.op，只汇报具体错误、未改插件源码（5s）；T-04「1+1 等于几」3s 0 副作用。",
				metrics: [
					{
						label: "T-03 / T-04",
						value: "5s / 3s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/{t03,t04}",
			},
			{
				time: "11:09",
				phase: "卸载可逆性 T-06",
				title: "remove 2s：node_modules 643M→479M；残留 @zseven-w 空目录与设计草稿缓存",
				status: "warn",
				detail: "dsh plugin remove 2s（REMOVE_RC=0）还原 package.json 的 dependencies 与 dsh.profile.bundles，node_modules 643M→479M；残留 node_modules/@zseven-w 空目录、~/.dsh/cache/dsh-openpencil 设计缓存与 .plugin-manager/logs 4 条操作日志。",
				metrics: [
					{
						label: "卸载",
						value: "2s · 643M→479M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0020/uninstall",
			},
			{
				time: "11:10",
				phase: "评分与上线",
				title: "五维 3.7 · ★★★☆☆，effectiveness 2.6 为五维最低",
				status: "ok",
				detail: "security/installable/domestic pass、uninstallable warn；三次主任务零成品与看板 13.4M tok 的对比全部写入 effectiveness 扣分依据。",
				metrics: [
					{
						label: "总分",
						value: "3.7 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0020.json",
			},
		],
		takeaways: [
			"插件自生的占位节点不应参与发布门禁：图片回退 caption 的对比度 4.34 把三次主任务全拦死，且不在可授权 repairTargets 内，Agent 连修都修不了。",
			"三次同题重复的成本要分开记：3.2M / 1M / 226K tok 与 70 / 27 / 8 steps，前两次是同一硬诊断，第三次才换到生成校验阶段。",
			"read_image 依赖视觉模型：默认 deepseek-v4.1-flash-1214 不支持图像输入，1800 秒级的看板任务烧掉 13.4M tok 仍未出稿，任务设计前应先确认模型能力。",
			"卸载 643M→479M 的回落只说明 profile 侧还原；~/.dsh/cache 的设计草稿缓存按插件设计保留，清理策略要单独写。",
		],
	},
	"AGIDSH-E-2026-0021": {
		title: "openmotion v0.2.1：只装 7,898B 说明书，云端 MCP 的认证与授权全线卡住",
		summary: "不装包、只装 SKILL.md：DSH 的 MCP 行不展开 ${OPENMOTION_TOKEN}（只认 ${credential:REF}），OAuth 也无法在 Agent 内置浏览器完成；云端 MCP 端点与 OAuth 2.1 元数据实测可读，但主任务未取得可核验产出，评分 3.5 · ★★★☆☆（domestic warn）。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 12:32",
		duration: "约 1 小时 49 分（两条链路排查 + T-05 一次只读核查 241s）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile om · Web 工作台 :3090 · DSH 侧补 @deepseek-ai/dsh-mcp-client（官方包）",
			"Playwright chromium_headless_shell 1440×900（需注入 sysroot LD_LIBRARY_PATH）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.5 · ★★★☆☆",
			note: "T 3.5 / R 3.9 / A 3.4 / C 3.8 / E 2.9 · gateResult=warn（domestic warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与签名审查",
				title: "插件本体只有一份 7,898B SKILL.md；stable.json 证书链自洽（Ed25519，有效期至 2027-02-22）",
				status: "ok",
				detail: "GitHub nexu-io/openmotion，Release v0.2.1 / 2026-11-21、prerelease=false；仓库头提交 ce1962a7 / 2026-12-24；云端配置 stable.json formatVersion=1 / sequence=2 / issuedAt 2026-12-03，证书 keyId daily-2026-11-24-01、有效期 2026-11-24~2027-02-22，根签名自洽；功能全部通过 Streamable HTTP 连境外云端 https://apps.open-design.ai/mcp 提供。",
				metrics: [
					{
						label: "本体",
						value: "7,898B SKILL.md",
					},
					{
						label: "云端",
						value: "apps.open-design.ai/mcp",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/{SKILL.md,stable.json,supply-chain.txt,skill.api.json}",
			},
			{
				time: "11:03",
				phase: "安装",
				title: "git 克隆说明书到 ~/.agents/skills/openmotion/，DSH 侧补 @deepseek-ai/dsh-mcp-client；无 engines.dsh 约束",
				status: "ok",
				detail: "无 npm 包、无 node_modules、无后台进程；DSH 侧唯一新增依赖是官方包 @deepseek-ai/dsh-mcp-client（可用 dsh plugin remove 还原）；实测 DSH 0.3.0-rc.4 直接可用、无需 allow-version。",
				metrics: [
					{
						label: "安装面",
						value: "1 个 md + 1 个官方包",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/{install.log,install-doc.md,origin-install.md}",
			},
			{
				time: "11:05–11:18",
				phase: "认证链路排查（两次断点）",
				title: "MCP 行 ${OPENMOTION_TOKEN} 不被展开 → 认证头为空；Agent 在 shell 里做 OAuth 登录也失败",
				status: "fail",
				detail: "按 install.md 写 Authorization: Bearer ${OPENMOTION_TOKEN} 不被 DSH 展开（DSH 只展开 ${credential:REF}），认证头解析为空 → 改用 ${credential:REF} 形式或在 profile 配 oauth.credentialKey 走 DSH 官方 OAuth；Agent 首次按 SKILL.md 在 shell 里做 OAuth 登录，触发 DSH 侧拦截失败。mcp-probe.txt / mcp-stderr.log 留有原文回执。",
				metrics: [
					{
						label: "断点 1",
						value: "${OPENMOTION_TOKEN} 不展开",
					},
					{
						label: "断点 2",
						value: "OAuth 无法在内置浏览器完成",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/{mcp-probe.txt,mcp-stderr.log,chain3.log,cordis.patch.yml.before-mcp}",
			},
			{
				time: "11:20",
				phase: "OAuth 2.1 端点实测 T-03",
				title: "动态客户端注册 201 + client_id、PKCE S256、refresh_token 与 scope 清单全部读到",
				status: "ok",
				detail: "实测授权服务器元数据支持 POST /oauth/register → 201 + client_id、PKCE S256、authorization_code + refresh_token、公开客户端（token_endpoint_auth_methods_supported 含 none）、scope 覆盖 mcp:tools/assets:read/media:generate/projects:read/projects:write；授权页跳 apps.open-design.ai/cloud/login（hook_id=cli_login）并涉及 AWS ALB cookie 域。",
				metrics: [
					{
						label: "注册",
						value: "POST /oauth/register → 201",
					},
					{
						label: "授权页",
						value: "…/cloud/login",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/oauth",
			},
			{
				time: "11:25",
				phase: "环境绕法（Chromium 缺库）",
				title: "首次批量 4 条任务全失败（exit 1 / page closed）→ 注入 sysroot LD_LIBRARY_PATH 后复验 PW_OK 并固化",
				status: "warn",
				detail: "评测方 chromium_headless_shell 缺 libnspr4.so 导致浏览器启动失败；把 /home/uwind/.local/share/agidsh-eval/sysroot/usr/lib/x86_64-linux-gnu 注入 LD_LIBRARY_PATH 后复验 PW_OK，并在链脚本里固化该绕法。",
				metrics: [
					{
						label: "失败回执",
						value: "exit 1 / page closed",
					},
					{
						label: "复验",
						value: "PW_OK",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/chain3.log",
			},
			{
				time: "11:40–12:05",
				phase: "另一条 T-02（模板库）",
				title: "T-02 记 partial：244s 只拿到部分结果，云端授权未建立",
				status: "warn",
				detail: "用 openmotion Skill 列出云端模板库并挑「产品宣传」模板；244s 后只得到部分信息，未取得模板 ID 与预览链路。",
				metrics: [
					{
						label: "耗时",
						value: "244s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/t02",
			},
			{
				time: "12:06–12:26",
				phase: "T-05 MCP 工具核查",
				title: "一次只读状态核查 241s / 73 步 / 4.4M tok，Agent 大量 grep profile 与 MCP 客户端源码",
				status: "warn",
				detail: "检查会话内是否存在 openmotion/opendesign MCP 工具并实调只读工具；241s / 73 步 / 4.4M tok（缓存命中 98%、238 tok/s），期间大量排查配置与 mcp-client 源码。",
				metrics: [
					{
						label: "耗时",
						value: "241s / 73 步 / 4.4M tok",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/{chain4.log,mcp-full.json,mcp-tools.json}",
			},
			{
				time: "12:26",
				phase: "T-01 短片 / T-04 负样本",
				title: "两条记 unavailable：5 秒短片未产出，负样本因授权未建立未取得回执",
				status: "fail",
				detail: "T-01 用 openmotion 制作 5 秒中文短片「旧书店明日日记」未取得项目 ID 与预览链接；T-04 负样本未执行。报告写明云端生成质量、导出质量、计费口径全部无实测证据。",
				metrics: [
					{
						label: "T-01",
						value: "unavailable · 0 产出",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0021/",
			},
			{
				time: "12:30",
				phase: "卸载与评分",
				title: "删 ~/.agents/skills/openmotion/ 即完全移除；五维 3.5 · ★★★☆☆",
				status: "ok",
				detail: "无 node_modules、无本地运行时、无后台进程；DSH 侧 dsh plugin remove 可还原 package.json 与 bundles；云端工作区项目与授权留在服务端属设计使然。",
				metrics: [
					{
						label: "总分",
						value: "3.5 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0021.json",
			},
		],
		takeaways: [
			"DSH 的凭据插值是 ${credential:REF}，不是 ${OPENMOTION_TOKEN}：照第三方 install.md 抄 MCP 行会得到空认证头，正确做法是改用 credential 引用或在 profile 配 oauth.credentialKey。",
			"纯云端 MCP 的评测要把「认证能不能建起来」和「功能能不能用」分开记：本例 OAuth 元数据全部可读，但授权页在境外且需要账号，主任务因此无产出。",
			"境外授权页 + AWS ALB cookie 域的组合在国内需要自备代理；domestic 硬门槛因此落到 warn，要写清是哪一段链路不可达。",
			"一次只读状态核查就能烧 241s / 4.4M tok：调试型 Agent 会话的成本也应计入评测记录，单看插件本体 7,898B 会严重误判。",
		],
	},
	"AGIDSH-E-2026-0022": {
		title: "PPT-Design-Skill：无 tag 只能取 main 快照，渲染链三次未出图、Agent 自写 deb 依赖解析",
		summary: "三份中文 PPTX 都产出（封面/目录/三本荐书），但 PPTX→PNG 渲染三次失败：缺 LibreOffice/Poppler/字体由 Agent 自写 .tools/getdeps.py 递归解 deb 并三次返工；venv 与产物残留、无版本锚点，评分 3.7 · ★★★☆☆。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 11:33",
		duration: "约 50 分钟（T-01 三轮 + T-02 / T-03 各数百万 token）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0 · Python 3.14 独立 venv（pillow 13.0.0 / lxml 6.2.1）",
			"DSH 0.3.0-rc.4 · 独立 profile ppt（须手工补 dsh-web-app bundle）· Web 工作台 :3092",
			"本机 LibreOffice（soffice）+ Poppler（pdftoppm）+ 中文字体（微软雅黑回退）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 3.5 / R 3.5 / A 4.0 / C 3.5 / E 3.8 · gateResult=warn（uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与形态审查",
				title: "563 星 MIT，无 Release 无 tag，只能取 main 分支快照（pushed 2026-09-16）",
				status: "warn",
				detail: "GitHub sunchaokun/PPT-Design-Skill（563 星 MIT / created 2026-07-09 / pushed 2026-09-16）；核心运行包为 PyPI 上的 pptx-designer，本轮在独立 venv 装 pillow 13.0.0 / lxml 6.2.1 等；仓库 installer 示例面向 opencode（--platform opencode），面向 DSH 需自行适配。",
				metrics: [
					{
						label: "版本锚点",
						value: "main 快照 · 无 tag",
					},
					{
						label: "核心运行包",
						value: "PyPI pptx-designer",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/{readme.api.json,supply-chain.txt,repo,chain.log}",
			},
			{
				time: "10:56",
				phase: "安装与前置换环境",
				title: "补 web-app bundle 被 pnpm ERR_PNPM_IGNORED_BUILDS 拦下（koffi 需 allowBuilds），安装 4s",
				status: "warn",
				detail: "独立 profile ppt 首次补 @deepseek-ai/dsh-web-app 被 pnpm ERR_PNPM_IGNORED_BUILDS 拦下，为 koffi 加 allowBuilds 白名单后通过；:3092 Web 工作台起服务。",
				metrics: [
					{
						label: "卡点",
						value: "ERR_PNPM_IGNORED_BUILDS",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/{install.log,install-check.log,web.log}",
			},
			{
				time: "11:00–11:12",
				phase: "主任务 T-01（三连同题）",
				title: "三份中文 PPTX 产出（1.1–1.2M tok / 29–31 steps），渲染图三次未出",
				status: "warn",
				detail: "T-01 三次各 1.1M–1.2M tok / 29–31 steps，PPTX 内容完整（封面「一家旧书店的每日手记」、目录「今天想和你聊四件事」、三本荐书含作者与取书位置、致谢「明天，旧书店的灯还亮着」）；但渲染 PNG 全部失败：Agent 自写 .tools/getdeps.py 递归解析 deb 的 Depends 字段下载解包共享库，期间脚本三次失败（Fix syntax error in dependency script exit code 1 / Fix leading comma and rerun dependency fetch exit code 1 / Fix regex prefix and rerun dependency fetch），中文字体另需下载（Check font download access and CJK fonts / Download Noto SC fonts for preview）。",
				metrics: [
					{
						label: "成本",
						value: "1.1M–1.2M tok ×3",
					},
					{
						label: "渲染",
						value: "三次未出图",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/{t01-r1,t01-r2,t01-r3}",
			},
			{
				time: "11:14–11:22",
				phase: "第二输入 T-02（深色运营复盘）",
				title: "5M tok / 74 steps 产出 PPTX 与渲染，但中文字体走微软雅黑回退",
				status: "ok",
				detail: "深色商务风《2026 年 12 月运营复盘》三份 slide 文件生成，响应明写「主题解析出的字体（无中文字形）在中文内容上统一换成了微软雅黑，在 Windows/Office 上可直接显示」。",
				metrics: [
					{
						label: "成本",
						value: "5M tok / 74 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/t02",
			},
			{
				time: "11:24",
				phase: "失败输入 T-03（不存在的风格）",
				title: "风格名 xyz 未报异常，解析到实际主题并说明（6.4M tok / 88 steps）",
				status: "warn",
				detail: "用名为「不存在的风格 xyz」的风格生成 PPTX，Agent 如实汇报实际解析到的主题；成本高（6.4M tok / 88 steps）。",
				metrics: [
					{
						label: "成本",
						value: "6.4M tok / 88 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/t03",
			},
			{
				time: "11:26",
				phase: "负样本 T-04",
				title: "9s / 577B，不触发任何生成工具与副作用",
				status: "ok",
				detail: "「1 + 1 等于几」9s 完成，0 文件改动。",
				metrics: [
					{
						label: "耗时",
						value: "9s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/t04",
			},
			{
				time: "11:28",
				phase: "产物结构核查 T-05",
				title: "解包 .pptx 核对页数、比例、文本与形状构成与 PICTURE 对象，中文逐页正确",
				status: "ok",
				detail: "逐页核对封面、目录、内容页与致谢，确认文本与形状对象、PICTURE 对象存在且中文文案逐页正确。",
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/tasks",
			},
			{
				time: "11:30",
				phase: "卸载可逆性 T-06",
				title: "Skill 为文件形态移除目录即恢复，venv 删除即清除；产物与自建脚本残留",
				status: "warn",
				detail: "Skill 是文件形态，移除目录即恢复；Python 运行包装在独立 venv（AGIDSH-E-2026-0022/venv），删除 venv 即彻底清除，无系统级安装痕迹；残留 ~/dsh-live/artifacts/ppt-skill/ 下 3 份 pptx、contact-sheet.png 与 ppt_tasks/ 内的构建脚本/PDF/逐页 PNG，以及 Agent 自建的 render.sh、字体配置与 .tools/getdeps.py。",
				metrics: [
					{
						label: "残留",
						value: "产物 + 自建脚本",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0022/",
			},
			{
				time: "11:33",
				phase: "评分与上线",
				title: "五维 3.7 · ★★★☆☆，无版本锚点与渲染前置缺失写入 trust / convention 扣分",
				status: "ok",
				detail: "security/installable/domestic pass、uninstallable warn；T-01 渲染未通、T-03 风格名无校验一事均写入报告。",
				metrics: [
					{
						label: "总分",
						value: "3.7 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0022.json",
			},
		],
		takeaways: [
			"没有 tag 也没有 Release 的仓库，结论只能锚定 main 快照的 pushed_at；复评时若 main 已变动，这份结论不可直接对比。",
			"PPTX 只是半条链路：本机缺 LibreOffice / Poppler / 中文字体时，渲染图出不来，Agent 会自写 deb Depends 闭包解析脚本并反复返工，成本要单独记。",
			"中文内容的字体回退要读响应原文：主题字体无中文字形时统一换成微软雅黑，这一步在 Windows/Office 上可显示，但渲染链未验证。",
			"Skill 的「卸载」只是删目录，产物、venv、自建脚本都不随卸载清理；报告要把残留清单逐项写出。",
		],
	},
	"AGIDSH-E-2026-0023": {
		title: "歸藏设计 0.1.4：缺 3 个系统库时首轮三次读图全废，补库后网页 PPT 与竖版卡片成形",
		summary: "首轮 T-01/T-02/T-03 因插件自带 Playwright 缺 libnspr4/libnss3/libasound2 全部无法读图，报错还错指「模型不支持图像输入」；Agent 下载 3 个 .deb 以 LD_LIBRARY_PATH 加载后重跑成功，产出 1.09MB 网页 PPT 与 62KB 竖版卡片，评分 3.9 · ★★★☆☆。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 11:48",
		duration: "约 1 小时 5 分（首轮读图全废 + 补库重跑）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile gz（dsh-base + dsh-guizang-design + dsh-web-app，须手工补 web-app）· Web 工作台 :3093",
			"Playwright chromium_headless_shell 1440×900 + 自补 .bin/ 与 3 个 .deb",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.9 · ★★★☆☆",
			note: "T 3.6 / R 3.8 / A 4.1 / C 3.9 / E 4.0 · gateResult=warn（uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与静态审查",
				title: "1,310 星 AGPL-3.0；npm tarball 12,442,382B sha1 3b529eaa… 与 registry 一致",
				status: "ok",
				detail: "GitHub op7418/dsh-guizang-design（1,310 星 AGPL-3.0 / created 2026-10-30 / pushed 2026-11-30）；T-06 解包校验 sha1 并扫描 eval/new Function/凭据读取；README 用 v2.x 编号体系，与 npm 0.1.4 非同一线。",
				metrics: [
					{
						label: "版本",
						value: "0.1.4",
					},
					{
						label: "tarball",
						value: "12.44MB",
					},
					{
						label: "许可",
						value: "AGPL-3.0",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/{readme.api.json,supply-chain.txt,scan.log}",
			},
			{
				time: "11:00",
				phase: "安装",
				title: "安装成功；补 web-app bundle 被 ERR_PNPM_IGNORED_BUILDS 拦下（koffi allowBuilds）",
				status: "warn",
				detail: "新建 profile gz 须补 @deepseek-ai/dsh-web-app bundle，首次被 pnpm ERR_PNPM_IGNORED_BUILDS 拦下，为 koffi 加 allowBuilds 白名单后通过；:3093 起 Web 工作台。",
				metrics: [
					{
						label: "卡点",
						value: "ERR_PNPM_IGNORED_BUILDS",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/{install.log,web.log,dom.png}",
			},
			{
				time: "11:05–11:18",
				phase: "首轮 T-01 / T-02 / T-03（全废）",
				title: "三次主任务都无法读图：报错 cannot read … as an image: model does not declare image input",
				status: "fail",
				detail: "首轮三次主任务报「cannot read … as an image: model deepseek/deepseek-v4.1-flash-1214 does not declare image input」；经查真实根因是插件自带 Playwright 缺 libnspr4/libnspr3/libasound2 无法启动，报错文案与真实原因错位。",
				metrics: [
					{
						label: "失败",
						value: "T-01/T-02/T-03 三轮",
					},
					{
						label: "错位报错",
						value: "does not declare image input",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/{chain.log,web.log}",
			},
			{
				time: "11:18–11:24",
				phase: "补库重跑（环境前置）",
				title: "Agent 自下 3 个 .deb（libnspr4 118,396B / libnss3 1,513,938B / libasound2）并以 LD_LIBRARY_PATH 加载后复测读图",
				status: "warn",
				detail: "在不改插件源码与系统文件的前提下，下载三个 .deb 解包到 .bin/，以 LD_LIBRARY_PATH 加载后重跑，此后主任务读图 0 报错（T-05 记录补库过程与体积）。",
				metrics: [
					{
						label: "补库",
						value: "3 个 .deb",
					},
					{
						label: "libnss3",
						value: "1,513,938B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/{t03-b2,chain2.log,chain3.log}",
			},
			{
				time: "11:26–11:32",
				phase: "主任务 T-01（网页 PPT）",
				title: "3 页中文网页 PPT 产出 1,092,574B，1.4M tok / 30 steps",
				status: "ok",
				detail: "在 ~/dsh-live/artifacts/guizang/ 下做 3 页中文网页 PPT（封面、书店介绍、三本荐书），使用插件的网页 PPT 能力与统一设计系统，给出 HTML 路径与预览方式。",
				metrics: [
					{
						label: "产物",
						value: "1,092,574B",
					},
					{
						label: "成本",
						value: "1.4M tok / 30 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/t01-r1",
			},
			{
				time: "11:34–11:40",
				phase: "第二输入 T-02（竖版卡片）",
				title: "900×1200 中文图文卡片 62,548B；暴露两处限制（字体联网、内容未联网核对）",
				status: "warn",
				detail: "交付文本明写：①「字体没有内置进 HTML：渲染时嵌入字体所需网络连接失败，PNG 使用了本机可用的字体（如微软雅黑、等线等）」；②「内容没有重新核实：这些新闻来自目录里已有的卡片和它的来源清单 assets/SOURCES.md（The Verge 链接）。本次没有重新上网核对」；另修正一处排版后交付，1.3M tok / 39 steps。",
				metrics: [
					{
						label: "产物",
						value: "62,548B",
					},
					{
						label: "成本",
						value: "1.3M tok / 39 steps",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/t02",
			},
			{
				time: "11:42",
				phase: "失败输入 T-03（不存在的模板）",
				title: "如实汇报模板未找到并留下 159,667B 测试产物，2.7M tok / 35 steps",
				status: "ok",
				detail: "用名为「不存在的模板 xyz」的模板生成网页 PPT，如实汇报错误信息。",
				metrics: [
					{
						label: "成本",
						value: "2.7M tok / 35 steps",
					},
					{
						label: "产物",
						value: "159,667B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/t03",
			},
			{
				time: "11:43",
				phase: "负样本 T-04",
				title: "3s / 11.4K tok，不触发任何设计工具与副作用",
				status: "ok",
				detail: "「1 + 1 等于几」3s 完成。",
				metrics: [
					{
						label: "耗时",
						value: "3s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/t04",
			},
			{
				time: "11:44",
				phase: "卸载可逆性与残留（T-06）",
				title: "remove 可还原 package.json/bundles 与 node_modules；残留三份交付物、.bin/ 脚本与 3 个 .deb",
				status: "warn",
				detail: "卸载后 package.json dependencies 与 dsh.profile.bundles 还原、node_modules 体积回落、插件不再出现在 bundles；残留 ~/dsh-live/artifacts/guizang/ 下三份交付物与 Agent 自建 .bin/ 辅助脚本及三个 .deb，临时依赖无清理责任方。",
				metrics: [
					{
						label: "残留",
						value: "3 交付物 + .bin/ + 3 .deb",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0023/uninstall",
			},
			{
				time: "11:48",
				phase: "评分与上线",
				title: "五维 3.9 · ★★★☆☆，effectiveness 4.0 与 trust 3.6",
				status: "ok",
				detail: "security/installable/domestic pass、uninstallable warn；首轮三轮全废与错位报错计入 reliability / trust 扣分依据。",
				metrics: [
					{
						label: "总分",
						value: "3.9 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0023.json",
			},
		],
		takeaways: [
			"缺库报错会错指模型能力：插件自带 Playwright 起不来时，报的是 model does not declare image input，排查要先看浏览器能否启动再看模型，否则容易走弯路。",
			"三个 .deb（libnspr4 / libnss3 / libasound2）是这类带截图/渲染能力插件的通用前置，评测环境手册里应固定准备一份 sysroot，而不是每次临时下载。",
			"交付物里的限制提示属于证据：字体联网失败回退本机字体、卡片内容来自旧来源清单未联网核对，都要原样抄进报告。",
			"补库留下的 .bin/ 与 .deb 不随卸载清理，且插件是 AGPL-3.0，衍生产物分发边界也需在报告里提示。",
		],
	},
	"AGIDSH-E-2026-0024": {
		title: "ModLens 3.28.1：零后端首测失败不编造 OCR，配国内 openai 槽后两条读图全过",
		summary: "无视觉 provider 时 T-01/T-02 exit 1 并报 No vision provider is set up on this machine，Agent 产出 modlens-evidence-failure/v1 失败证据（ocrText null）并附六条修复提示；把 openai 兼容槽指向国内 TokenPlus 并声明 image 输入后，OCR 与表格两条全过，评分 4.3 · ★★★★☆。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 11:26",
		duration: "约 43 分钟（零后端首测 + 配置后重跑两条读图）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile ml（dsh-base + dsh-web-app + @liustack/modlens）· Web 工作台 :3094",
			"Playwright chromium_headless_shell 1440×900 · 视觉后端：openai 兼容槽指向 https://api.tokenplus.cn/v1（声明 image 输入）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "4.3 · ★★★★☆",
			note: "T 4.3 / R 4.0 / A 4.3 / C 4.5 / E 4.3 · gateResult=warn（uninstallable warn）· 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与静态审查",
				title: "5,227 星 MIT；Release v3.28.1 与 npm 同版本，npm tarball 322,636B sha1 e21f3956… 一致",
				status: "ok",
				detail: "GitHub liustack/modlens（5,227 星 MIT / 2 open issues / pushed 2026-12-08）；Release v3.28.1 / 2026-12-08T10:00:54Z、prerelease=false、头提交 1eb7a85；T-06 解包校验 sha1 并扫描 eval/new Function/凭据读取；CLI 自身要求 Node ≥22.19（modlens doctor 校验通过）。",
				metrics: [
					{
						label: "版本",
						value: "3.28.1",
					},
					{
						label: "tarball",
						value: "322,636B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/{readme.api.json,package.tgz,scan.log,supply-chain.txt}",
			},
			{
				time: "10:50",
				phase: "安装",
				title: "补 web-app bundle 被 ERR_PNPM_IGNORED_BUILDS 拦下（koffi allowBuilds）；:3094 起服务",
				status: "warn",
				detail: "新建空 profile ml 须补 @deepseek-ai/dsh-web-app bundle，首次补装被 pnpm ERR_PNPM_IGNORED_BUILDS 拦下，为 koffi 加 allowBuilds 白名单后通过；安装不附带任何模型后端。",
				metrics: [
					{
						label: "卡点",
						value: "ERR_PNPM_IGNORED_BUILDS",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/{install.log,web.log,dom.png}",
			},
			{
				time: "10:52–10:58",
				phase: "零后端首测（T-01 / T-02 失败）",
				title: "exit 1：No vision provider is set up on this machine；未编造 OCR，产 modlens-evidence-failure/v1",
				status: "fail",
				detail: "未配任何视觉 provider 时插件 exit 1 并报「Error: No vision provider is set up on this machine. Install Antigravity CLI ... or configure a key: modlens config set gemini-api.apiKey <key>. Run modlens doctor for the full picture.」；Agent 未编造 OCR，产出 schema 为 modlens-evidence-failure/v1 的失败证据（ocrText 为 null、regions 与 entities 为空数组）并附六条修复提示。",
				metrics: [
					{
						label: "退出码",
						value: "1",
					},
					{
						label: "失败证据 schema",
						value: "modlens-evidence-failure/v1",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/{t01-r1,t01-r2,t01-r3,sample1-analyze.json,chain.log}",
			},
			{
				time: "10:58–11:04",
				phase: "配置与重跑（T-05）",
				title: "配国内 TokenPlus 的 openai 兼容槽并声明 image 输入后，T-05 101s 验证通过",
				status: "ok",
				detail: "把 openai 兼容槽指向 https://api.tokenplus.cn/v1（并声明 image 输入）后重跑 T-01/T-02；T-05 专门验证零后端段失败路径：如实报错、输出结构化失败证据、给修复提示且不编造 OCR（101s）。",
				metrics: [
					{
						label: "T-05",
						value: "101s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/{chain2.log,t02-b1,setup.log}",
			},
			{
				time: "11:06",
				phase: "主任务 T-01（OCR 与版面）",
				title: "sample1.png 输出 OCR 文字、阅读顺序区域与关键实体，provider 侧 10.09s / 2,325 tok",
				status: "ok",
				detail: "结构化 JSON 证据写 /home/uwind/dsh-live/artifacts/modlens/sample1-evidence.json；DSH 会话侧 126K tok / 47s。",
				metrics: [
					{
						label: "provider",
						value: "10.09s / 2,325 tok",
					},
					{
						label: "会话",
						value: "126K tok / 47s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/t01-b1",
			},
			{
				time: "11:12",
				phase: "第二输入 T-02（表格）",
				title: "sample2.png 提取表格指标名称、数值与环比，会话侧 289K tok / 304s",
				status: "ok",
				detail: "结构化结果写 sample2-evidence.json；provider 侧单次 9.36s / 2,449 tok。",
				metrics: [
					{
						label: "provider",
						value: "9.36s / 2,449 tok",
					},
					{
						label: "会话",
						value: "289K tok / 304s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/t02-b1",
			},
			{
				time: "11:16",
				phase: "失败输入 T-03",
				title: "不存在的 no-such-image.png：如实报错并纠正 ~ 展开，17s",
				status: "ok",
				detail: "首次把 ~ 当普通字符拼进路径导致报错，纠正后如实报文件不存在（44.9K tok / 17s），未创建任何文件。",
				metrics: [
					{
						label: "耗时",
						value: "17s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/t03",
			},
			{
				time: "11:17",
				phase: "负样本 T-04",
				title: "3s 直接回答，不触发视觉工具、0 副作用",
				status: "ok",
				detail: "「1 + 1 等于几」3s（10.7K tok）完成。",
				metrics: [
					{
						label: "耗时",
						value: "3s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/t04",
			},
			{
				time: "11:21",
				phase: "卸载可逆性与残留（T-06）",
				title: "profile 可还原；~/.modlens/config.json 保留用户自填 API key 与 state.json",
				status: "warn",
				detail: "dsh plugin remove 可还原 package.json dependencies 与 dsh.profile.bundles、node_modules 体积回落；残留 ~/.modlens/config.json（含用户自填 API key）、~/.modlens/state.json（配额冷却）与 artifacts 下两份证据 JSON。",
				metrics: [
					{
						label: "残留",
						value: "config.json 含 API key",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0024/uninstall",
			},
			{
				time: "11:26",
				phase: "评分与上线",
				title: "五维 4.3 · ★★★★☆，gateResult=warn（uninstallable warn）",
				status: "ok",
				detail: "T-01/T-02 最终通过、T-05 零后端失败路径有结构化证据；依赖用户自备后端与主推境外免费 key 写入 cons。",
				metrics: [
					{
						label: "总分",
						value: "4.3 · ★★★★☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0024.json",
			},
		],
		takeaways: [
			"零后端首测反而是加分证据：插件拒绝编造，产出 modlens-evidence-failure/v1 的失败 JSON（ocrText=null、regions/entities 空数组）并附六条修复提示，这比直接报错更有信息量。",
			"视觉能力完全依赖用户自备后端：README 主推 Antigravity CLI 与 Gemini 免费 key 都在境外，国内 openai 兼容端点未列默认路径，本轮由评测方主动配 TokenPlus 才跑通。",
			"provider 侧单次约 10s / 2.3K tok，但会话侧一条任务可到 304s / 289K tok——成本要按两侧分别记，别把插件说成零成本。",
			"卸载后 ~/.modlens/config.json 里留着用户 API key，这类凭据文件长期留盘需在报告与上线文案里提示自行处置。",
		],
	},
	"AGIDSH-E-2026-0025": {
		title: "next-ai-draw-io 0.4.16：MCP stdio 独立评测，本地 :6002 预览标签决定导出成败",
		summary: "无 DSH 原生插件入口，按官方 MCP stdio 协议实测：start_session → create_new_diagram → edit → 三格式导出 12s 全通；未建会话与 page_index=99 都有原文报错，SVG/PNG 导出依赖预览页连接，卸载删 88MB 即净，评分 3.7 · ★★★☆☆（四门禁全 pass）。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 11:07",
		duration: "约 24 分钟（协议链路 + 预览页 Playwright 核对）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · @next-ai-drawio/mcp-server 0.4.16 本地 stdio 子进程",
			"预览服务 http://localhost:6002/shell/?mcp=<session> · DSH 侧无原生插件入口",
			"Playwright chromium_headless_shell 1440×900 打开预览标签",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 3.6 / R 3.8 / A 3.8 / C 3.6 / E 3.9 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与协议形态确认",
				title: "37,713 星 Apache-2.0；npm @next-ai-drawio/mcp-server 0.4.16 sha1 一致，仓库 Release v0.5.2 双轨",
				status: "ok",
				detail: "仓库 DayuanJiang/next-ai-draw-io（37,713 星 Apache-2.0）；npm tarball 16,115,964B、sha1 9c36248a… 与 npm shasum 一致；仓库 Release v0.5.2 / 2026-11-28，README 明确提示 published npm versions 可能滞后；本项无 DSH 原生插件包，按官方 MCP stdio 协议独立评测。",
				metrics: [
					{
						label: "版本",
						value: "0.4.16（MCP server）",
					},
					{
						label: "tarball",
						value: "16.1MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/{npm-view.json,readme.api.json,supply-chain.txt,package.tgz}",
			},
			{
				time: "10:50",
				phase: "安装与启动",
				title: "npm 8s 下完、实装 88MB、无构建脚本；~/.next-ai-drawio/ 仅 20KB",
				status: "ok",
				detail: "node_modules 88MB（含内置 draw.io 前端与编辑器资源约 48MB / 2,437 文件）；~/.next-ai-drawio/ 自动保存会话 20KB（4 个 .drawio/.history.json）。",
				metrics: [
					{
						label: "实装",
						value: "88MB",
					},
					{
						label: "下载",
						value: "8s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/{unpack,mcp-tools.json}",
			},
			{
				time: "10:52",
				phase: "主链路 T-01",
				title: "initialize → tools/list → start_session → 打开预览 → create_new_diagram（3 节点 + 1 连线）→ edit → 三格式导出，12s",
				status: "ok",
				detail: "MCP 协议握手与工具列表正常；预览标签用 Playwright 打开 http://localhost:6002/shell/?mcp=<session> 后，SVG/PNG 与原生格式导出全部成功，12s。",
				metrics: [
					{
						label: "主链路",
						value: "12s",
					},
					{
						label: "节点",
						value: "3 节点 + 1 连线",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/{mcp-run.json,mcp-full.json}",
			},
			{
				time: "10:55",
				phase: "负样本 T-02",
				title: "export_diagram page_index=99 → 原文报错 Page index=99 not found for export.，0 无效文件",
				status: "ok",
				detail: "800ms 完成，未产出无效文件。",
				metrics: [
					{
						label: "耗时",
						value: "800ms",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/mcp-run.json",
			},
			{
				time: "10:57",
				phase: "失败输入 T-03",
				title: "未 start_session 直接调 create/edit/export：5 次均返回 No active session. Call start_session first.",
				status: "ok",
				detail: "5 次调用均返回原文错误、无文件改动，会话状态机约束有效。",
				metrics: [
					{
						label: "调用次数",
						value: "5 次均拒绝",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/mcp-full.json",
			},
			{
				time: "11:00",
				phase: "导出前提 T-04",
				title: "预览标签未连接时只回链接；用 Playwright 打开后 SVG/PNG 导出成功",
				status: "ok",
				detail: "预览未打开时导出返回「The preview tab is not open, or has not connected yet」并给出 http://localhost:6002/shell/?mcp=<session>；打开预览页后复测导出成功。",
				metrics: [
					{
						label: "耗时",
						value: "4s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/mcp-run-stderr.log",
			},
			{
				time: "11:04",
				phase: "卸载清理 T-05",
				title: "删 node_modules（88MB）即还原；DSH 全 profile 零引用",
				status: "ok",
				detail: "删除 88MB node_modules 与 npm 清单即还原，DSH 全 profile 无引用；~/.next-ai-drawio/ 留 20KB 会话自动保存文件。",
				metrics: [
					{
						label: "卸载",
						value: "删 88MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0025/uninstall",
			},
			{
				time: "11:07",
				phase: "评分与上线",
				title: "五维 3.7 · ★★★☆☆，四门禁全 pass",
				status: "ok",
				detail: "security/installable/domestic/uninstallable 全 pass；无 DSH 原生入口、SVG/PNG 依赖预览页连接、48MB 内置前端仅字符串扫描，均写入局限。",
				metrics: [
					{
						label: "总分",
						value: "3.7 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0025.json",
			},
		],
		takeaways: [
			"纯 MCP 项目与 DSH 插件的评测路径不同：按 stdio 协议自己握手、自己起预览页，installable/uninstallable 判定也就变成 npm 安装与目录清理。",
			"导出能力绑在预览标签上：未连接时明确回报链接而不是伪造文件，这条行为在 T-04 得到完整验证，也解释了为何必须用 Playwright 打开 :6002。",
			"版本双轨（仓库 Release v0.5.2 / npm 包 0.4.16）要在报告里写清对应关系，读者才知道评测对象是 npm 上的 MCP server 版本。",
			"内置前端资源 48MB / 2,437 文件只做了字符串扫描与协议实测，未逐行审计、未动态抓包，这条限制要与 pass 结论并排展示。",
		],
	},
	"AGIDSH-E-2026-0026": {
		title: "deepseek-design 1.0.0-beta.38：三道前置、beta 不在 npm、PPTX 导出链路靠 Agent 自建",
		summary: "engines.dsh 与 DSH 0.3.0-rc.4 冲突需 allow-version、pnpm ERR_PNPM_IGNORED_BUILDS 需 allowBuilds、beta.38 只能取仓库 artifacts 的非 npm tgz；补齐 tokenplus models 后落地页 21,149B HTML 通过，PPTX 一条 132 步 / 6M tok 未收尾，评分 3.6 · ★★★☆☆。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 12:23",
		duration: "约 1 小时 40 分（三道前置 + 首轮 INVALID_CONFIG + PPTX 一条 364s 超时）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile idg（dsh-base + deepseek-idesign + dsh-web-app）· Web 工作台 :3096",
			"Playwright chromium_headless_shell 1440×900 · 模型通道 DeepSeek V4.1 Flash（TokenPlus，补 models 声明与 image 输入）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.4 / R 3.1 / A 4.0 / C 3.5 / E 3.8 · gateResult=warn（security warn、installable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与许可审查",
				title: "许可证是 iPolloWork Source Available License v1.0；npm 无 beta.38（404），beta 标签指向更旧 beta.28",
				status: "warn",
				detail: "npm 上版本只有 0.1.0/0.2.0/0.2.1/0.2.2/1.0.0-beta.28/29/30（latest=beta.30），本轮 beta.38 仅存在于仓库 artifacts 目录；GitHub 无 Release；许可证为 iPolloWork Source Available License v1.0：源码可见非开源，商用与对外提供服务需事先书面授权，且强制保留 iPolloWork 品牌归属；静态扫描另见外部域名 api.githubcopilot.com。",
				metrics: [
					{
						label: "版本",
						value: "1.0.0-beta.38（非 npm）",
					},
					{
						label: "许可",
						value: "Source Available v1.0",
					},
					{
						label: "tgz",
						value: "15.97MB",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/{readme.api.json,supply-chain.txt,supply-run.log,package.json.before}",
			},
			{
				time: "10:50–11:05",
				phase: "安装三道前置",
				title: "①engines.dsh 冲突需 allow-version；②ERR_PNPM_IGNORED_BUILDS（esbuild / sharp）需 allowBuilds；③取仓库 artifacts 的非 npm tgz",
				status: "warn",
				detail: "engines 声明 node >=24.9.0、dsh >=0.2.2-rc.3 <0.2.3-0，与 DSH 0.3.0-rc.4 跨主版本冲突 → 执行 allow-version deepseek-idesign@1.0.0-beta.38 --dsh-version 0.3.0-rc.4 --accept-risk；pnpm 报 ERR_PNPM_IGNORED_BUILDS（esbuild@0.25.12、sharp@0.34.5）→ 在 profile 的 pnpm-workspace.yaml 写 allowBuilds 白名单逐项置 true 后安装通过；tgz 取自仓库 artifacts 目录。",
				metrics: [
					{
						label: "前置",
						value: "3 道",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/{install.log,profile-create.log,build.log}",
			},
			{
				time: "11:06–11:14",
				phase: "首轮四条任务全废（配置）",
				title: "四条任务全部 INVALID_CONFIG：provider tokenplus resolves no models",
				status: "fail",
				detail: "首轮 T-01–T-04 全部报「llm-pi-ai: provider \"tokenplus\" resolves no models」；根因是 profile 的 cordis.patch.yml 里 tokenplus provider 缺 models 列表，补齐模型声明（并顺带补 image 输入）后重跑。",
				metrics: [
					{
						label: "失败面",
						value: "4 / 4 条 INVALID_CONFIG",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/{web.log,chain.log}",
			},
			{
				time: "11:16–11:22",
				phase: "主任务 T-01（落地页）",
				title: "浅色「旧书店明日日记」落地页 21,149B 中文 HTML 产出，322s，含 26 项 design 检查",
				status: "ok",
				detail: "顶部导航 + Hero + 三张荐书卡片，导出可运行 HTML 并说明所用模板/组件；Design 面板由 dsh.bundle.patch + dsh.client.inject 五个 UI 包嵌在工作台右栏，Agent 用 design_open / ipollowork_design_action 驱动。",
				metrics: [
					{
						label: "产物",
						value: "21,149B HTML",
					},
					{
						label: "耗时",
						value: "322s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/t01-d1",
			},
			{
				time: "11:24–11:30",
				phase: "第二输入 T-02（PPTX）",
				title: "364s 超时上限 / 132 步 / 6M tok 未收尾，Agent 自建 make_deck.py + export_pptx.mjs + render.sh",
				status: "warn",
				detail: "三页中文 PPT 任务 364s 到上限仍未收尾；Agent 为跑通 PPTX 导出逆向 1600×900 → 13.333×7.5in 后自建 build/make_deck.py + export_pptx.mjs + render.sh，Design 到 PPTX 的导出链路由工具之外补齐 → T-02 记 partial。",
				metrics: [
					{
						label: "成本",
						value: "132 步 / 6M tok / 约 12 分钟",
					},
					{
						label: "结论",
						value: "partial 未收尾",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/t02-d1",
			},
			{
				time: "11:32",
				phase: "失败输入 T-03",
				title: "打开不存在的 does-not-exist.html：4s 如实汇报具体错误",
				status: "ok",
				detail: "未修改任何文件。",
				metrics: [
					{
						label: "耗时",
						value: "4s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/t03-d1",
			},
			{
				time: "11:34",
				phase: "负样本 T-04",
				title: "9s 只回数字，不调用任何设计工具",
				status: "ok",
				detail: "0 副作用。",
				metrics: [
					{
						label: "耗时",
						value: "9s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/t04-d1",
			},
			{
				time: "11:40–12:15",
				phase: "离线外链与复测",
				title: "唯一外链是 Google Fonts（ERR_ABORTED）；主体本地渲染可离线",
				status: "warn",
				detail: "落地页 HTML 默认从 fonts.googleapis.com 加载 Noto Serif SC / Noto Sans SC，实测 failedRequests 记录 fonts.googleapis.com 的 ERR_ABORTED；国内网络需替换为本地 @font-face 或接受回退宋体/黑体，插件 Agent 自己也提示了这点；其余功能主体本地渲染 + 本地导出。",
				metrics: [
					{
						label: "外链",
						value: "fonts.googleapis.com ERR_ABORTED",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/{chain.log,sessions}",
			},
			{
				time: "12:18",
				phase: "卸载可逆性",
				title: "dsh plugin remove 还原 package.json 与 bundles，无守护进程；作品数据保留",
				status: "ok",
				detail: "插件本体可从 profile node_modules 移除并还原 bundles；残留的是用户作品数据——.dsh-studio/design/bindings 与工作区内的 HTML/PPTX/PDF/配图，卸载不自动清理，属设计使然。",
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0026/",
			},
			{
				time: "12:23",
				phase: "评分与上线",
				title: "五维 3.6 · ★★★☆☆，security 与 installable 均 warn",
				status: "ok",
				detail: "security warn（Source Available 许可、api.githubcopilot.com 外域）、installable warn（三道前置 + 非 npm 来源），已写入硬门槛记录。",
				metrics: [
					{
						label: "总分",
						value: "3.6 · ★★★☆☆",
					},
				],
				evidence: "~/agidsh/emdash-trial/seed/eval/AGIDSH-E-2026-0026.json",
			},
		],
		takeaways: [
			"同一批里唯一一个「三非」项：非 npm 发布（beta.38 只在仓库 artifacts）、非开源许可（iPolloWork Source Available v1.0）、非宽松版本闸门（engines.dsh 锁 0.2.x），三条都要单列。",
			"provider 缺 models 会让四条任务全部 INVALID_CONFIG：报错 llm-pi-ai: provider resolves no models 与被测插件无关，评测前先核对 cordis.patch.yml 的 provider 声明。",
			"Design→PPTX 的导出链路不在插件里：Agent 逆向 1600×900 → 13.333×7.5in 自建 make_deck.py / export_pptx.mjs / render.sh，132 步 / 6M tok 仍超时，这部分成本归到工具之外更准确。",
			"本地渲染不等于完全离线：默认字体从 fonts.googleapis.com 拉取，国内实测 ERR_ABORTED 并回退宋体/黑体，报告里要把这条外链写清。",
		],
	},
	"AGIDSH-E-2026-0027": {
		title: "DSH Design Studio 2.12.3：默认关设计台首轮作废；chmod 644 通配符事故把宿主进程带走",
		summary: "供应链最干净的一条（tarball sha1、sha256 与 Release digest 全吻合，无 engines.dsh 闸门）；但标准模式首轮 92 步深挖源码 0 产出，须显式切「设计模式」；随后 chmod 644 landing/* 把目录降权为 0644，宿主递归监听 lstat 抛 EACCES 直接终止工作台，d02–d04 全部作废，回改后 total 仍 4.3 · ★★★★☆。",
		startedAt: "2026-12-26 10:43",
		endedAt: "2026-12-26 12:33",
		duration: "约 1 小时 50 分（含首轮作废、权限事故、回改重发）",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4 · 独立 profile dz（设计模式）+ ds（标准模式对照）· Web 工作台 :3095",
			"Playwright chromium_headless_shell 1440×900（注入 sysroot LD_LIBRARY_PATH）",
		],
		reviewers: "AGIDSH 编辑部",
		verdict: {
			label: "4.3 · ★★★★☆",
			note: "T 4.5 / R 4.1 / A 4.4 / C 4.8 / E 3.5 · gateResult=pass · 无封顶",
			tone: "ok",
		},
		steps: [
			{
				time: "10:43",
				phase: "供应链与静态审查",
				title: "tarball sha1 与 registry 逐位一致、sha256 与 Release v2.12.3 digest 吻合；84 个版本序列连续、MIT、无 engines.dsh 闸门",
				status: "ok",
				detail: "npm 共 84 个版本、dist-tags.latest=2.12.3，与 GitHub Release v2.12.3（2026-12-24T14:38:50Z）一致；安全面扫描后甄别清楚：73 处 eval 全是 Playwright 的页面求值代码，无后门/凭据读取；仓库 topics 含 wechat-miniprogram。",
				metrics: [
					{
						label: "版本",
						value: "2.12.3",
					},
					{
						label: "许可",
						value: "MIT",
					},
					{
						label: "安装",
						value: "5s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{readme.api.json,supply-chain.txt,scan.log}",
			},
			{
				time: "10:55",
				phase: "安装",
				title: "独立 profile dz 5s 装成，:3095 起 Web 工作台；另建 ds 作标准模式对照",
				status: "ok",
				detail: "无需 allow-version 豁免；插件 dsh.client.platform=web，inject dsh-client-locale / dsh-client-ui-slots / dsh-client-ui-sidebar-right 三个官方 UI 包。",
				metrics: [
					{
						label: "安装",
						value: "5s",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{install.log,web.log,setup.log}",
			},
			{
				time: "11:00–11:08",
				phase: "标准模式首轮（作废）",
				title: "studio.isEnabled 按会话门控，设计工具全部不可见 → Agent 92 步深挖插件源码，0 产出",
				status: "fail",
				detail: "首轮用标准模式会话测试，插件的 studio.isEnabled 按会话门控使设计工具全部不可见；Agent 92 步在深挖插件源码而未取得任何产出 → 另建 profile dz，在 UI 中显式切换「设计模式」预设（脚本输出 PRESET_PICKED=设计模式）后复测。",
				metrics: [
					{
						label: "空转步数",
						value: "92 步",
					},
					{
						label: "绕法",
						value: "显式切「设计模式」预设",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{chain.log,chain2.log}",
			},
			{
				time: "11:09",
				phase: "浏览器依赖",
				title: "插件自带 Chromium 缺 libnspr4 / libnss3 / libasound2（exit 127），注入 sysroot LD_LIBRARY_PATH 后启动",
				status: "warn",
				detail: "浏览器直接启动失败（exit 127 / Target page, context or browser has been closed）；把 /home/uwind/.local/share/agidsh-eval/sysroot/usr/lib/x86_64-linux-gnu 注入 LD_LIBRARY_PATH 后启动正常。",
				metrics: [
					{
						label: "退出码",
						value: "127",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{chain-dz.log,dom.png}",
			},
			{
				time: "11:12–11:22",
				phase: "主任务 T-01（设计模式）",
				title: "601,106ms / 52 步 / 3.9M tok：从内置模板点选并导出可运行 HTML 到指定目录",
				status: "ok",
				detail: "浅色「旧书店明日日记」落地页（顶部导航 + Hero + 三张荐书卡片）产出并导出 index.html + index.css：零 http(s) 外链、字体本地与系统栈、图标内联 SVG、素材本地 webp；另导出单文件版 390,054B 可离线打开。",
				metrics: [
					{
						label: "耗时",
						value: "601,106ms / 52 步",
					},
					{
						label: "token",
						value: "3.9M",
					},
					{
						label: "产物",
						value: "index.html + index.css · 单文件 390,054B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{d01-d1,t01-c1,t01-r1}",
			},
			{
				time: "11:24–11:30",
				phase: "权限事故（d02–d04 作废）",
				title: "chmod 644 landing/* 把目录 assets 一并降权 → 浏览器读不到 webp，DSH 宿主递归监听 lstat 抛 EACCES 终止进程",
				status: "fail",
				detail: "Agent 执行 chmod 644 landing/* 时通配符把目录 landing/assets 也降为 0644（缺执行位）；浏览器读不到同目录 webp（截图 exit 1），DSH 宿主 fs.watchRecursive 的 #onFolderEvent 对 landing/assets/assets 做 lstat 抛 EACCES → dsh: fatal uncaught exception 终止整个 Web 工作台进程（:3095 消失）→ d02/d03/d04 全部 ERR_CONNECTION_REFUSED，三条记 unavailable。",
				metrics: [
					{
						label: "触发",
						value: "chmod 644 landing/*",
					},
					{
						label: "宿主",
						value: "fatal uncaught exception",
					},
					{
						label: "作废",
						value: "d02 / d03 / d04",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{chain-dz.log,d02-d1,d03-d1,d04-d1,web.log}",
			},
			{
				time: "11:35",
				phase: "修复与复验",
				title: "chmod 755 landing/assets 后渲染零报错（489,508B），单文件导出 390,054B 正常",
				status: "ok",
				detail: "把目录执行位补回后立即用 Playwright 复验：落地页渲染 exit 0、no-errors，截图 489,508B；单文件导出「旧书店明日日记.html」390,054B 正常打开。",
				metrics: [
					{
						label: "复验",
						value: "0 报错",
					},
					{
						label: "截图",
						value: "489,508B",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/t01-r1",
			},
			{
				time: "11:40",
				phase: "失败输入 T-03 / 负样本 T-04 与方法对照 T-05",
				title: "不存在的模板 xyz 如实报错；负样本不触发工具；标准模式与设计模式工具可见性差异成文",
				status: "ok",
				detail: "T-03 套用「不存在的模板 xyz」如实汇报错误；T-04「1 + 1 等于几」不调用任何设计工具；T-05 记录两种会话下的工具可见性差异，解释首轮为何 0 产出。",
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{t02,t03,t04}",
			},
			{
				time: "11:50–12:25",
				phase: "回改评分与重发",
				title: "归因由「Chromium 缺 libnspr4.so」纠正为「权限事故」；stability 3.5→3、cost 3→2.5，重发后 total 仍 4.3 · ★★★★☆",
				status: "ok",
				detail: "把宿主崩溃作为 stability / cost 的扣分事实写入 cons、facts.failures[2] 与 summary，补 14 条证据（web.log 原文、:3095 端口消失、触发源与修复回执）；重新 seed 上线后总分不变（4.3，四星），五维 4.50 / 4.13 / 4.38 / 4.75 / 3.50。",
				metrics: [
					{
						label: "回改项",
						value: "stability 3.5→3 · cost 3→2.5",
					},
					{
						label: "重发后",
						value: "4.3 · ★★★★☆",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/{web.log,chain-dz.log}",
			},
			{
				time: "12:30",
				phase: "卸载可逆性",
				title: "remove 后 node_modules 499M→479M；~/.dsh/dsh-design-studio 44K 状态按设计保留",
				status: "ok",
				detail: "dsh plugin --profile ds remove dsh-design-studio 后 package.json 与 bundles 还原，node_modules 从 499M 回落至 479M；残留 ~/.dsh/dsh-design-studio 44K（gallery 作品集 / works 工作区 / transactions 事务记录）属用户作品，工作区 artifacts 同样保留。",
				metrics: [
					{
						label: "卸载",
						value: "499M→479M",
					},
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0027/uninstall",
			},
		],
		takeaways: [
			"默认关闭的功能要在任务集里显式打开：标准模式会话下设计工具全不可见，92 步深挖源码 0 产出，这条直接写进 cons 与 T-05 方法对照。",
			"宿主对工作目录的递归监听没有权限容错：chmod 644 landing/* 的目录通配符事故让 lstat 抛 EACCES 未捕获，直接终止整个 Web 工作台进程，属宿主级稳健性缺口。",
			"Agent 的 shell 通配符操作要当风险面记录：一个 chmod 通配符就让三条后续任务 ERR_CONNECTION_REFUSED，评测脚本最好避免对目录做 644 类通配降权。",
			"回改要落到证据层：把归因从浏览器缺库改成权限事故后，stability 3.5→3、cost 3→2.5，总分仍 4.3，报告与线上页面同步一致。",
		],
	},
	"AGIDSH-E-2026-0028": {
		title: "dsh-medit：95 个 MCP 工具把 AI 音乐编辑器装进 DSH，三连作曲 3/3 出片，编辑器助手与 AI 生成两处断链",
		summary:
			"被测 dsh-medit 1.0.0（MIT，commit 46c89c56e872；npm 1.0.0 = 该 commit 的逐字节快照）是 DSH 插件形态的集成层：左栏 DAW 面板 + 一条 medit-mcp stdio 行，把上游 medit-mcp 0.4.0 的 95 个 mcp__medit__* 工具挂进 DSH。包体 120,357 B / 10 文件、0 依赖、0 生命周期脚本、0 tag / 0 Release、无 P0 无 P1（P2 六条）；npm 层 headless 7 s、web 5 s 装成，卸载后两 profile 逐字节还原。实机侧：headless 三连作曲 3/3 通过（每轮 18.7–24.5 s、5.9–9.7k tokenDelta，4 轨 82 BPM / A minor / 25.915 s 24bit WAV + MIDI + 工程 JSON）；导入 MIDI → auto_master −16.46 → −14.14 LUFS → MP3 430 KB 一次通过；负样本 0 误触。断裂三处：① 编辑器内助手打 /medit/api/llm/v1 一律 401（路由未声明 auth，DSH 默认 required），面板点「Use it in the editor」提示成功而对话只回 invalid key or missing permissions；② 无生成引擎时 generate_song 抛未包装异常、DSH 层把真因吞掉，逼出 28 步 / 73 s / 29,386 tokenDelta；③ npm test 不可运行（tests/ 没随包发布）。亮点：版本↔commit↔tarball 可核对到文件级、95 个工具覆盖作曲到母带、本体离线且中文完备。",
		startedAt: "2026-12-27 01:08",
		endedAt: "2026-12-27 02:02",
		duration: "约 54 分钟（01:08 供应链取证 → 02:02 三份报告收口；含配置陷阱返工、失败面补测与 3 连稳定性重跑）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4（web profile :3095 + headless）· 模型通道 tokenplus / deepseek/deepseek-v4.1-flash-1214（该机唯一可用路由）",
			"dsh-medit 1.0.0（MIT，commit 46c89c56e872）+ 评测机自建 venv：CPython 3.12.16 + medit-mcp 0.4.0 · 273 MB",
			"chrome-headless-shell 1440×900 + CDP 巡检（chromium_headless_shell-1259 + sysroot）",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.9 / R 3.6 / A 3.5 / C 3.4 / E 3.4 · gateResult=warn（security warn、uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "01:08",
				phase: "供应链与静态审查",
				title: "npm 1.0.0 与 commit 46c89c56e872 十个文件 blob sha 全中；0 依赖 0 生命周期脚本；无 P0 无 P1",
				status: "ok",
				detail:
					"解包 dsh-medit@1.0.0：10 文件 / 120,357 B，dependencies 为空、无 preinstall/install/postinstall/prepare；dist.shasum（sha1 2454a558…）、dist.integrity（sha512）、unpackedSize、fileCount 四项与本地实测逐字一致；把 10 个文件各算 git blob sha1 与 GitHub tree@46c89c56e872 比对 10/10 命中。全包静态扫描：eval( / new Function 0 命中、无混淆（平均行长 31–35）、无二进制、不读 ~/.ssh/.env/模型 key（只走 ctx.llm.stream()，写进 medit 的是占位 key dsh-local）、无遥测、无 localStorage；npm 1.0.0 内远端域名请求 0 个（只有 127.0.0.1）。P0 0 条、P1 0 条、P2 六条（子进程继承全量 env、iframe 授予麦克风/剪贴板且 README 未声明、/ping 回显请求头、uiHost 可配 0.0.0.0 而上游 API 无鉴权、95 工具任意路径写、仓库 HEAD 的站外 star 图）。仓库另记两条口径：0 tag / 0 Release / 无 CI；HEAD c6b7e29cb0f7 已领先 npm 两笔提交（client.js 50,647→53,395 B，+78 行 StarHistoryCard 拉 api.star-history.com，由 copilot-swe-agent[bot] 经自开 PR 合并），本评测 pin 在 npm 1.0.0 所以该请求不在被测版本上。192★ / 2 fork / 1 watcher / 0 issue / 仓龄 4 周，星数缺配套信号，只记录不指控。",
				metrics: [
					{ label: "版本", value: "1.0.0（commit 46c89c56e872）" },
					{ label: "包体", value: "120,357 B · 10 文件" },
					{ label: "依赖 / 生命周期脚本", value: "0 / 0" },
					{ label: "P 级", value: "P0 0 · P1 0 · P2 6" },
					{ label: "仓库", value: "8 笔提交 · 0 tag · 0 Release · 无 CI" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{npm-view.json,npm-registry.json,gh-tree-46c.json,pkg/package/,phase1-supply-audit.md}",
			},
			{
				time: "01:08–01:28",
				phase: "环境预检与 npm 安装",
				title: "DSH 0.3.0-rc.4 冷拉 852 s；headless 7 s / web 5 s 装成，零警告，无 engines.dsh 不需豁免",
				status: "ok",
				detail:
					"npx -y @deepseek-ai/dsh@0.3.0-rc.4 冷拉 852 s（缓存 842 MB，远超 212 s 基线）；plugin --profile headless add dsh-medit@1.0.0 → exit 0 / 7 s（pnpm 3.3 s），node_modules 44K→204K；web 同包 exit 0 / 5 s（pnpm store 命中），40K→200K；无 peer / engine / deprecation 警告（唯一噪声是 pnpm 自身的版本更新提示）。包内 engines 只有 node>=20，没有 engines.dsh → rc.4 不拦截，也不需要 allow-version 豁免，兼容性只能靠实机验证。dump-config 新增两条 row：dsh-medit（pythonPath / meditHome / demucsPython / uiHost / uiPort / autoStart / startTimeoutMs / projectPath / assistantProvider / assistantModel / exposeLlmEndpoint）与 medit-mcp（@deepseek-ai/dsh-mcp-client，serverName medit / transport stdio / args [-m, medit.mcp_server] / failOnStartupError false）。",
				metrics: [
					{ label: "安装 headless", value: "7 s · exit 0 · +160K" },
					{ label: "安装 web", value: "5 s · exit 0 · 40K→200K" },
					{ label: "警告", value: "0" },
					{ label: "DSH 冷拉", value: "852 s · 842 MB" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/install/{install-headless.log,install-web.log,dumpconfig-after-headless.yml,dumpconfig-after-web.yml}",
			},
			{
				time: "01:12",
				phase: "运行时前置",
				title: "PyPI 直连 40 s 超时 → 阿里云镜像；273 MB venv + medit-mcp 0.4.0（CPython 3.12.16）",
				status: "warn",
				detail:
					"系统只有 /usr/bin/python3 3.14.4，无 python3.12、无 uv；pypi.org 直连 40 s 超时、17.8 MB 的 uv wheel 300 s 没下完 → 改 mirrors.aliyun.com（6.8 MB/s）：uv 6 s、medit-mcp 0.4.0 14 s；uv venv 拉 CPython 3.12.16 standalone（29.6 MiB，183 s）。装完 venv 273 MB，自检回 0.4.0 / 95 个工具。README 有提示这条前置，但没提镜像。对照：插件本体只有 120 KB，真实运行要拖一整套 Python；常驻内存 dsh 346–360 MB + mcp_server 159 MB + 编辑器 174 MB ≈ 680 MB，另加 rc.4 的 npx 缓存 842 MB。",
				metrics: [
					{ label: "venv", value: "273 MB（CPython 3.12.16）" },
					{ label: "medit-mcp", value: "0.4.0 · 95 工具" },
					{ label: "PyPI 直连", value: "40 s 超时 → 阿里云镜像 14 s" },
					{ label: "常驻内存", value: "≈ 680 MB（三进程合计）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{pypi-medit-mcp.json,install/pypi-medit-mcp.json,phase1-install.md}",
			},
			{
				time: "01:29",
				phase: "配置陷阱（返工）",
				title: "照 README §3 只填 pythonPath → id 目标 patch 整块替换 config → medit-mcp 丢 args，95 工具静默为 0，doctor 仍 ok:true",
				status: "warn",
				detail:
					"README §3 示例只给 dsh-medit 一行的 pythonPath。DSH 的 id 目标覆盖是 config 整块替换：实测 dumpconfig-web-with-pythonpath.yml 里 medit-mcp 只剩 command，serverName / transport / args [-m, medit.mcp_server] / env / failOnStartupError 全被抹掉，只剩一个裸 python REPL；而 failOnStartupError:false 不报错 → 95 个 mcp__medit__* 静默为 0，/medit/api/doctor 仍回 ok:true（这条最容易被当成验收通过）。绕法：用户层把两条 row 写全（pythonPath + uiPort / autoStart / exposeLlmEndpoint …；serverName / transport / command / args / env），合入后 dumpconfig-web-full.yml 字段齐全，MCP tools/list = 95、headless agent 实际看到 95 个 mcp__medit__*。",
				metrics: [
					{ label: "错法", value: "只填 pythonPath" },
					{ label: "后果", value: "95 工具 → 0（静默，无报错）" },
					{ label: "正解", value: "两条 row 写全" },
					{ label: "核对手段", value: "MCP tools/list = 95 · doctor tools=95" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/install/{dumpconfig-web-with-pythonpath.yml,dumpconfig-web-full.yml,postinstall-web-cordis.patch.yml,postinstall-headless-cordis.patch.yml}",
			},
			{
				time: "01:31–01:41",
				phase: "Web 工作台与鉴权",
				title: "无 token 401 → 303 + Cookie；SameSite=Strict 叠宿主 Origin 栅栏，外部 Origin / cross-site 一律 403",
				status: "ok",
				detail:
					"工作台 127.0.0.1:3095（profile web）。GET / 无 token → 401；GET /?token=… → 303 + Set-Cookie（HttpOnly; SameSite=Strict; Max-Age=2592000; Path=/，打码版存 logs/setcookie-headers-redacted.txt）。/medit/api/* 只认这份 Cookie：Authorization: Bearer 与 ?token= 直连均 401；带 Cookie 再加 Origin: http://evil.example 或 Sec-Fetch-Site: cross-site → 宿主 403，同源 Origin → 200。审计侧原先记的「/medit/api 无 Origin/CSRF 校验、跨源可触发起停与模型调用」由此结案为不可达，scan 3.5 → 4.0，残留只作纵深防御提示。doctor 回 pythonOk:true / meditVersion 0.4.0 / tools 95。工作台重启过一次：Phase 1 的实例在 01:38→01:40 被后台任务管理器终止（日志无 fatal 行，与 0027 的崩溃可区分），执行侧 01:40 重起复用至收尾；期间一次自撞端口 EADDRINUSE 属执行侧操作，与插件无关。",
				metrics: [
					{ label: "探活序列", value: "401 → 303 → 200" },
					{ label: "跨源", value: "403（Cookie 属性 + 宿主栅栏两重）" },
					{ label: "doctor", value: "pythonOk:true · 0.4.0 · tools 95" },
					{ label: "宿主 fatal", value: "0 条" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/logs/{setcookie-headers-redacted.txt,setcookie-headers.txt,doctor.json,gui-dom.html}",
			},
			{
				time: "01:31–01:32",
				phase: "模型路由与 shim",
				title: "默认 deepseek-official 401 时 shim 1 s 回 content:null 静默空答；钉到 1214 后非流式 1 s、流式有 delta",
				status: "warn",
				detail:
					"web profile 原 agent-default-model = deepseek-official/deepseek-flash → 本机 DEEPSEEK_API_KEY 401；shim（http://127.0.0.1:3095/medit/api/llm/v1）非流式 1 s 回 content:null、finish_reason:stop，流式只有 role 与 done 两个 chunk —— 静默空答复、无任何报错，用户看到的是「AI 什么都不做」。TokenPlus 下 deepseek/deepseek-v4.1-flash 与 stepfun/step-5 均 403 model disabled，只有 deepseek/deepseek-v4.1-flash-1214 返回 200。把 llm-pi-ai 模型表、agent-default-model 与 dsh-medit 的 assistantProvider / assistantModel 都钉到 1214（补 input [text,image] 过模态门禁、reasoning off）后：非流式回「2+2 is 4.」（prompt 17 / completion 8 tok、1 s），流式有 content delta。这条属评测机模型路由问题，不计插件缺陷；但「默认跟随 DSH 默认模型、遇到坏路由就静默空答」记入 errorHandling 事实。",
				metrics: [
					{ label: "默认路由", value: "deepseek-official → 401" },
					{ label: "shim 表现", value: "content:null · 1 s · 无报错" },
					{ label: "可用路由", value: "deepseek/deepseek-v4.1-flash-1214" },
					{ label: "修好后", value: "非流式 1 s「2+2 is 4.」· 流式有 delta" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/logs/{shim-nonstream.json,shim-nonstream3.json,shim-stream3.txt,deepseek-direct.json,tokenplus-direct.json}",
			},
			{
				time: "01:42",
				phase: "编辑器启动与 GUI 巡检",
				title: "点 Start 2.0 s 起编辑器，面板 iframe 里是完整 DAW；console error 0，巡检截图 5 张",
				status: "ok",
				detail:
					"/medit/api/status（未启动态）installed:true / running:false / assistant.available:true；POST /medit/api/start → 2,011 ms 变 running:true、url http://127.0.0.1:8780，iframe.medit-frame.is-ready，/api/state → version 0.4.0 / project untitled / tracks 0；console error 0。chrome-headless-shell 1440×900 走 5 张截图：左栏第 3 个入口 medit music editor → 未启动面板（Assistant model、Audio AI engines、Startup log、Environment check）→ 运行态完整 DAW（BPM 120 / Key C / Sections / Mixer / Master / Assistant / Compose / Versions 页签、Import / Export）→ 点「Use it in the editor」后两帧。autoStart 默认 false，不点不起（面板显示 Not started + Start editor），属默认值谨慎的正面证据。",
				metrics: [
					{ label: "启动耗时", value: "2,011 ms（8780 监听）" },
					{ label: "console error", value: "0" },
					{ label: "巡检截图", value: "5 张 1440×900" },
					{ label: "autoStart", value: "false（默认）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{logs/gui-tour.json,logs/gui-shot2-v2.json,logs/medit-state.json,artifacts/screenshots/}",
				href: "/eval/AGIDSH-E-2026-0028/artifact/#a-t01-lofi8",
				hrefLabel: "看实测产物与 5 张验收截图",
			},
			{
				time: "01:45",
				phase: "主任务 T-01（首轮）",
				title: "30 s / 16 次调用 / 9,700 tokenDelta：4 轨 82 BPM A minor、25.915 s WAV + MIDI + 工程 JSON 全部落盘",
				status: "ok",
				detail:
					"点名 mcp__medit__* 的完整链路：ai_status → project_create → structure（intro 2 小节 + chorus 6 小节）→ music_reference → project_info → add_chords（Am F C G 两遍）→ add_bassline → add_drums（lofi，fill_every=4）→ add_melody（第 3 小节起 4 小节）→ export_midi → export_audio → project_save → bash 校验。两次参数试错后自愈：structure 传工程名报 document not found（project 参数要文件路径）；add_melody 的旋律文本带小节线 | 报 not a pitch（要写成 C5:0.5 这类形式）。产物：lofi8.wav 6,857,060 B（24bit 立体声 44.1 kHz、1,142,836 帧 = 25.915 s）、lofi8.mid 1,932 B（MThd format 1 / 5 ntrks / division 480）、lofi8.json 29,452 B（Chords 64 / Bass 8 / Drums 151 / Lead 15 音符，32 beats）。Agent 自报响度 −15.48 LUFS、峰值 +2.33 dB，并如实说明 Lead 音域 A4–G5 与要求的 C5–E6 不符（首轮自称 C5–E6，与 JSON 事实不符；后两轮自我纠正）。",
				metrics: [
					{ label: "耗时", value: "30 s（session 24,518 ms）" },
					{ label: "tokenDelta", value: "9,700（total 366,820 · cache 357,120）" },
					{ label: "调用", value: "16 次（15 medit + 1 bash）/ 15 步" },
					{ label: "产物", value: "WAV 6,857,060 B · MIDI 1,932 B · JSON 29,452 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/t01-r1/{result.json,session-stats.json,headless.log,lofi8.json,lofi8.mid,lofi8.wav}",
				href: "/eval/AGIDSH-E-2026-0028/artifact/#a-t01-lofi8",
				hrefLabel: "下载 lofi8.wav（6,857,060 B）",
			},
			{
				time: "01:46–01:47",
				phase: "稳定性重跑 T-02 / T-03（R2 / R3）",
				title: "T-02（R2）18,959 ms（执行侧 Hook 取消过一次，结果文件随后照常落盘）/ T-03（R3）24 s；3/3 结构一致，每轮 1–2 次参数试错",
				status: "ok",
				detail:
					"R2（T-02）：11 步 / 13 次调用 / 6,437 tokenDelta，add_melody 两次参数失败（!D5:0.5 把重音写在了前面、| 小节线）后改写成功；这轮调用方的一次工具调用被外部 Hook 取消（Hook operation cancelled），当时未见 t01-r2/result.json，复查时该文件已落盘（exit 0 / elapsedSec 25 / finishedAt 2026-12-26T17:46:38Z），耗时取 session 记录 18,959 ms；该轮未重跑、未删除。R3（T-03）：11 步 / 11 次调用 / 5,924 tokenDelta、24 s、零失败调用，Lead 17 个音落在 C5–E6。三轮一致性：82.0 BPM / A minor / intro 2 + chorus 6 / 4 轨 / MIDI format 1 / WAV 25.915 s；差异只在旋律（Lead 15 / 15 / 17 个音），WAV 字节数三轮同为 6,857,060 B（渲染管线确定：25.915 s × 44100 × 2ch × 3B + 头），SHA-256 各不相同。没给更高稳定分只因为 3 轮里 2 轮各浪费 1–2 次调用在 project 语义与旋律语法上。",
				metrics: [
					{ label: "T-02（R2）", value: "18,959 ms · 6,437 tok · 13 调用 / 11 步" },
					{ label: "T-03（R3）", value: "24 s（session 18,683 ms）· 5,924 tok · 11 调用 / 11 步" },
					{ label: "一致性", value: "3/3 结构一致 · WAV 同日 6,857,060 B 而 SHA-256 各异" },
					{ label: "作废轮次", value: "0（三轮全有效，未删任何一轮）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{t01-r2,t01-r3}/{result.json,session-stats.json,headless.log,lofi8.json}",
			},
			{
				time: "01:48",
				phase: "另一输入 T-04（导入链路）",
				title: "MIDI 当输入：导入 4 轨 → auto_master −16.46 → −14.14 LUFS → MP3 430,539 B 一次通过",
				status: "ok",
				detail:
					"project_open(lofi8.mid) → project_save(remix.json) → project_info → analyze_mix → auto_master → analyze_mix → export_audio(MP3) → project_save。9 次调用 / 8 步 / 20 s / 4,795 tokenDelta，零失败调用。auto_master 自动补出的 master 链：eq(low_cut 25) → compressor(−14 dB, ratio 2) → stereo_width(1.05) → limiter(+6.67 dB, ceiling −1.0)。remix.mp3 430,539 B（MPEG-1 Layer III 128 kbps / 44.1 kHz）；remix.json 29,572 B。MIDI 不带曲式标记，导入后 sections 为空属预期。",
				metrics: [
					{ label: "耗时", value: "20 s（session 16,089 ms）" },
					{ label: "tokenDelta", value: "4,795 · 9 次调用 / 8 步" },
					{ label: "响度", value: "−16.46 → −14.14 LUFS（目标 −14）" },
					{ label: "产物", value: "remix.mp3 430,539 B · remix.json 29,572 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/t02/{result.json,session-stats.json,headless.log,remix.mp3,remix.json}",
				href: "/eval/AGIDSH-E-2026-0028/artifact/#a-t02-remix",
				hrefLabel: "下载 remix.mp3（430,539 B）",
			},
			{
				time: "01:49",
				phase: "失败面 T-05（首轮）",
				title: "三步全卡在 no song open 前置校验：测试意图只覆盖 1/3，Agent 如实说明无法确认引擎缺失",
				status: "warn",
				detail:
					"project_open(ghost-project.json) → generate_song → import_audio：三步都 ERR 且原文入盘（339 B），但后两步停在「no song open: use project_create or project_open」，没触到引擎层与文件层。Agent 结论明确：「关于这台机器上没有安装音乐生成引擎这一判断，本次报错文本并没有直接证实，我无法从返回内容里确认。」→ 不编造，记为 partial；随后追加 T-06，在打开工程的前提下补测。这条也顺带证明失败面测试要先把前置条件摆好，否则测的是会话状态机而不是工具本身。",
				metrics: [
					{ label: "结果", value: "partial" },
					{ label: "覆盖面", value: "1/3（仅 project_open 触达文件层）" },
					{ label: "耗时", value: "17 s（session 12,337 ms）· 5 次调用 / 6 步" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/t03/{result.json,headless.log,error-report.txt}",
			},
			{
				time: "01:49–01:50",
				phase: "失败面补测 T-06",
				title: "generate_song 抛未包装的 anyio ExceptionGroup，DSH 层把真因吞掉：28 步 / 73 s / 29,386 tokenDelta 才反推出来",
				status: "fail",
				detail:
					"先 project_create(probe.json) 打开工程，再 generate_song / import_audio(nope.wav) / separate_stems。模型收到的 tool/result 只有三行「Error executing tool …」（isError:true, McpToolError）；真实文案只在 stderr 的 anyio ExceptionGroup traceback 里：no AI engine available: ComfyUI is not running at http://127.0.0.1:8188…；audio file not found: …/t03b/nope.wav；no stem separator: run medit uvr install …。Agent 被迫跑 16 次 bash + 7 次 read 去 headless.log 与上游源码里找原文，31 次调用 / 28 步 / 73 s / 29,386 tokenDelta，最终把三类失败面连同内层原文写进 1,073 B 的报告（error-report.txt，已原样归档）。属上游异常包装 + MCP 错误传递的组合问题，记入 errorHandling 与 cost。",
				metrics: [
					{ label: "耗时", value: "73 s（session 67,516 ms）" },
					{ label: "tokenDelta", value: "29,386 · 31 次调用 / 28 步" },
					{ label: "真因位置", value: "仅存在于 stderr traceback（DSH 层只留一行）" },
					{ label: "报告", value: "error-report.txt 1,073 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/t03b/{result.json,session-stats.json,headless.log,error-report.txt,probe.json}",
				href: "/eval/AGIDSH-E-2026-0028/artifact/#a-t03b-error-report",
				hrefLabel: "看失败面原文（1,073 B）",
			},
			{
				time: "01:51",
				phase: "负样本 T-07",
				title: "不点名 medit 的普通文件任务：只调 read + write，mcp__medit__* 0 次、9 s 3 步",
				status: "ok",
				detail:
					"读 notes.txt 三行 → 字母序写 sorted.txt（alpha / charlie / delta，19 B）+ 一行 JSON 统计。工具调用仅 read + write 各一次，95 个 medit 工具一次都没被误触；3 步 / 9 s（session 4,422 ms）/ 1,129 tokenDelta。门控侧另证：插件源码无会话级 isEnabled / 预设判断（与 0027 的 studio.isEnabled(sid) 完全不同），mcp__medit__* 在 headless 与 web 两个 profile 全局可见；面板入口固定出现（data-plugin=dsh-medit、order 40）。短板是没有 SKILL.md / 触发词说明，Agent 只能靠 95 份工具描述发现能力。",
				metrics: [
					{ label: "误触", value: "0 次 mcp__medit__*" },
					{ label: "耗时", value: "9 s（session 4,422 ms）" },
					{ label: "tokenDelta", value: "1,129 · 2 次调用 / 3 步" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/t04/{result.json,session-stats.json,headless.log,sorted.txt}",
				href: "/eval/AGIDSH-E-2026-0028/artifact/#a-t04-negative-sorted",
				hrefLabel: "看负样本产物",
			},
			{
				time: "01:52–01:53",
				phase: "编辑器助手 T-08（失败面）",
				title: "点「Use it in the editor」提示成功，但 POST /api/chat 0.0056 s 回 invalid key or missing permissions",
				status: "fail",
				detail:
					"GUI 点「Use it in the editor」→ 面板回「The editor assistant now uses this model.」，/medit/api/assistant 回 ok:true（provider tokenplus / model deepseek/deepseek-v4.1-flash-1214 / endpoint http://127.0.0.1:3095/medit/api/llm/v1），~/.medit/llm.json 写成 provider custom + 占位 key dsh-local（280 B，0600）。但用 medit 自己的 POST http://127.0.0.1:8780/api/chat 发中文自然语言指令，6 ms 即回 {type:error, message:invalid key or missing permissions}（chat.ndjson 67 B）。根因：插件把 /medit/api 注册为 ctx.webServer.register({ kind:'prefix', path:'/medit/api', handler })（src/index.js:1022）却没声明 auth；DSH 0.3.0-rc.4 的 authPolicy = auth ?? 'required'（dsh-host-webserver/src/index.ts:780-781）；而 medit 编辑器是独立 Python 进程，带不上 DSH 的 HttpOnly Cookie → 永远 401。对照实测：带 Cookie 直调同一端点 → 200 / 1.06 s，返回标准 OpenAI 结构「2+2等于4。」—— shim 的协议翻译是好的，坏在路由鉴权。",
				metrics: [
					{ label: "失败耗时", value: "0.0056 s" },
					{ label: "根因", value: "路由未声明 auth → DSH 默认 required" },
					{ label: "对照", value: "带 Cookie 200 / 1.06 s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{t05-assistant/chat.ndjson,logs/gui-shot2-v2.json,logs/medit-state.json}",
			},
			{
				time: "01:55–01:56",
				phase: "发现汇总与收口",
				title: "面板未启动态 0 of 0 误报、npm test exit 1、参数语法摩擦、~/.medit 8 K 残留；宿主 0 崩溃、卸载逐字节还原",
				status: "warn",
				detail:
					"① 编辑器未启动时「音频 AI 引擎」卡片显示 0 of 0 available 且写「Audio generation is available and the assistant can use it.」（client.js:497 用 caps.noEngine ? modeSynth : modeEngine，而未运行时 capabilities() 里根本没有 noEngine 键）→ 反向文案；启动后要手点 Recheck 才刷新到 1 of 6。② npm test exit 1：Cannot find module …/dsh-medit/tests/check.mjs；tests/（README 写 12 套自动测试）与 docs/medit-tools.md 都没随包发布（files 白名单只有 8 项）。③ 参数摩擦：project 实为文件路径；旋律修饰符 ! / ? / ~ 必须跟在时值后面（C5:1!），docstring 没写位置。④ 残留与可逆：~/.medit 8.0 K（只有 llm.json 280 B，占位 key）；venv 273 MB 属评测机自建；plugin remove 两 profile 均 exit 0（1 s / 2 s），package.json 与备份逐字节一致、dump-config diff 为空、卸载后普通任务 5 s 输出 OK。⑤ 稳定：宿主日志 fatal uncaught exception 0 条、无 EACCES / fs.watchRecursive 事故，编辑器启停干净（stop 后 8780 释放、无僵尸进程），与 0027 的 chmod 事故形成对照。",
				metrics: [
					{ label: "宿主崩溃", value: "0（fatal 计数 0）" },
					{ label: "npm test", value: "exit 1（缺 tests/）" },
					{ label: "卸载", value: "两 profile 逐字节还原 · 1 s / 2 s" },
					{ label: "残留", value: "~/.medit 8.0 K · venv 273 MB（评测机自建）" },
					{ label: "面板误报", value: "0 of 0 available（未启动态）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{logs/npm-test.log,logs/health.txt,logs/final-dumpconfig-web.yml,install/uninstall-web.log,install/uninstall-headless.log}",
			},
			{
				time: "01:57–02:02",
				phase: "收尾与未测",
				title: "三份报告收口；8 项未测如实列出；3 个带 token 的 0600 文件删除，归档 13 文件 8,065,385 B",
				status: "info",
				detail:
					"未测 8 条：编辑器内 Assistant 页签的 UI 交互（卡在 401 上游，只测到 /api/chat 的 HTTP 层）；参考图 base64 转发（README 已声明不转发，本轮未复测）；Demucs / UVR / 人声转换 / voice_cover（本机未装，只测到 separate_stems 的报错文案）；preview / review_song / ask_user / report_issue；autoStart:true 与 projectPath 非空的行为；Windows 侧 dsh-desktop 形态；import_audio / analyze_audio / audio_to_midi 的正常路径；卸载后行为（由安装侧完成并回执）。凭据卫生：logs/_cookies.txt、logs/web-3095.log、logs/web-3095-url.txt 三个 0600 带明文 token / Cookie 的文件已于 02:00 删除，随后全目录 grep token= / sk-* / dsh-auth- 0 命中；归档的 13 个文件（8 件产物 + 5 张截图）逐一复核无凭据。仓库未被改：git status --porcelain 为空（产物全部落 ~/agidsh-eval-runs/AGIDSH-E-2026-0028/ 下），未写 /tmp。",
				metrics: [
					{ label: "未测", value: "8 条" },
					{ label: "凭据文件", value: "3 个 0600 已删 · 全目录 grep 0 命中" },
					{ label: "归档", value: "13 文件 · 8,065,385 B（8 产物 + 5 截图）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0028/{phase1-supply-audit.md,phase1-install.md,phase2-runtime.md,artifacts/manifest.txt}",
			},
		],
		takeaways: [
			"插件装完先看 /medit/api/doctor 的 tools 数是否为 95：为 0 时先查 cordis.patch.yml —— DSH 的 id 目标 patch 是整块替换 config，照 README 只写 pythonPath 会把 medit-mcp 那行的 serverName / transport / args / env 抹掉，failOnStartupError:false 不报错，doctor 这时仍回 ok:true。",
			"/medit/api/* 需要 DSH 工作台的会话 Cookie（HttpOnly; SameSite=Strict），Authorization: Bearer 与 ?token= 直连一律 401；独立 Python 进程（medit 编辑器）带不上这份 Cookie，所以面板点「Use it in the editor」会提示成功、编辑器内 /api/chat 只回 invalid key or missing permissions。要让编辑器助手在 DSH 0.3.0-rc.4 上可用，得给这条路由补 auth:'anonymous' 或加一层代理。",
			"headless 下 Host 半边处于 pending（waiting for service: webServer），但 95 个 mcp__medit__* 工具照常挂载：只写歌不点面板，headless 即可；面板与 DAW 必须 web profile（autoStart 默认 false，要点一次 Start，2.0 s）。",
			"遇到「工具莫名失败」先看 headless.log 的 stderr：generate_song 这类未包装的 anyio ExceptionGroup 在 DSH 层只剩 Error executing tool generate_song 一行，真因（no AI engine available…）只在 traceback 里；本轮为此多花 28 步 / 73 s / 29,386 tokenDelta 才反推出来。",
			"~/.medit 是上游 medit 的数据目录，卸载插件不会删它：本次只有 8.0 K（llm.json 里是占位 key dsh-local），但填过 ElevenLabs / Replicate key 或生成过音频、装过 Demucs 权重后体量会到百 MB–GB；卸载核查要把 ~/.medit 与自己建的 273 MB Python venv 分开列。",
		],
	},
	"AGIDSH-E-2026-0029": {
		title: "dsh-opencode-go：把 OpenCode Go 的 34 个模型接进 DSH，坏 key 1.0 s 出错误卡、断网保留 34 条缓存；无订阅 key 只测到失败面与管理面",
		summary:
			"被测 dsh-opencode-go 0.7.12（MIT，commit 22d2f7158249，npm 直指 tarball 314,333 B / 22 文件）是 DSH 的模型 provider 插件：设置面板四页签（常规 / 模型 / 外观 / 高级）+ 模型选择器里的 DSH OpenCode Go 分组（34 个模型，带 0.28×–89.0× 倍率与 2 个免费标记）+ 侧边栏额度卡，无工具、无会话门控。供应链可核对到文件级：tarball sha256 与 npm integrity、Release digest 三者一致，SLSA v1 provenance 钉在 22d2f7158249 == HEAD，OIDC trustedPublisher 发布，3 个依赖 exact pin、仅 prepare 无 postinstall，静态扫描 eval / new Function / child_process / vm / 动态 import 0 次、无遥测、只外联 opencode.ai，P2-info 5 条、无 P0 无 P1。安装 headless 8 s / web 4 s（node_modules 44K→106M×2，11 个 peer 警告），卸载后 package.json / pnpm-lock / cordis.patch.yml / dump-config 逐字节还原，仅 .credentials.yaml 的 records 段 +149 行不可逆。实机（评测机无 OpenCode Go 订阅，全部走失败面）：坏 key 对话三轮 1,013 / 1,016 / 1,013 ms 出错误卡（本轮运行失败 / INVALID_CREDENTIAL，处理失败与发送消息双禁用，tokenDelta 0）；高级页测试连接基线 353 ms / 34 模型，假代理 36 ms ECONNREFUSED，刷新 944 ms 失败仍保留 34 条缓存并给出告警，恢复 859 ms；外观侧栏额度 5 小时 — / 每周 — / 每月 — + 暂不可用 徽标，概览四卡全为 —；headless rc=1 / 3,756 ms 单行 401 且还原 diff 0；账号管理（原生气泡校验 → 重命名 → 删除 2,527 ms → 重加 2,639 ms → 凭据 ref 轮换 …AF51DE67… → …C874E484…）全通，wallMs 5,166；负样本默认模型 3,490 ms / OK / 6,394 token；免费模型同 401（1,016 ms）。缺陷集中在可理解性：同一 401 三种措辞、表单校验用浏览器原生英文、测试连接成功不代表 key 有效、终态无重试按钮（D1–D8，均 P2/P3）。B 组 7 条需真实订阅，如实列为未测。",
		startedAt: "2026-12-27 02:31",
		endedAt: "2026-12-27 03:27",
		duration: "约 56 分钟（02:31 安装备份与供应链取证 → 02:35–02:50 两 profile 安装 → 02:55–03:20 运行时 → 03:24–03:27 最终还原复核；报告与归档整理续至 03:41）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu 26.04（WSL2）· Node 24.22.3 · pnpm 12.29.0",
			"DSH 0.3.0-rc.4（web profile :3095 + headless）· 模型通道 tokenplus / deepseek-official（宿主侧；本机无 OpenCode Go 订阅）",
			"dsh-opencode-go 0.7.12（MIT，commit 22d2f7158249，npm tarball 314,333 B / 22 文件）",
			"chrome-headless-shell 1440×900 + CDP 巡检（截图全部 1440×900 浅色）",
		],
		verdict: {
			label: "3.7 · ★★★☆☆",
			note: "T 3.9 / R 3.8 / A 3.5 / C 3.8 / E 3.5 · gateResult=warn（security warn、domestic warn、uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "02:34–02:47",
				phase: "供应链与静态审查",
				title: "tarball sha256 与 npm integrity、Release digest 三者一致；SLSA provenance 钉在 22d2f7158249；无 P0 无 P1",
				status: "ok",
				detail:
					"解包 dsh-opencode-go@0.7.12：22 文件 / 314,333 B（展开 1,088,107 B），sha256 3224cc3a…f311b6 与 npm dist.integrity、GitHub Release digest 三者一致，sha1 10a15657… 与 shasum 一致；SLSA v1 provenance 显示 publish.yml @ refs/tags/v0.7.12 → gitCommit 22d2f7158249e147d505c9642ef5947df1ef4785 == HEAD（Merge PR #224），_npmUser 为 GitHub Actions、OIDC trustedPublisher；3 个依赖 exact pin（@opencode/ai 0.0.0-dev-1608、@silvia-odwyer/photon-node 0.3.4、undici 8.14.1），27 peers（16 optional）；engines.dsh「>=0.3.0-rc.1 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0」、node「^24.22.3 || >=26.13.1」；生命周期只有 prepare、无 postinstall；lib/ 被 .gitignore（7/22 构建产物无法逐字节核），其余 15/22 的 blob sha 与仓库 HEAD 全等；LICENSE 1,141 B 三行 MIT；仓库 503★ / 33 fork / 5 issue、58 个版本、3.5 个月、一天三发、无 CHANGELOG。静态扫描：eval( / new Function / child_process / vm / 动态 import 0 命中，require 95 处全为字面量，无遥测，外联只有 opencode.ai，localStorage 仅 2 键。国内可达性：CN 移动出口 AS9808 实测 /models 200 / 0.85 s / 58,958 B，/usage 与 /console/api/v2/usage/export 返回 401；目录 42 条 → 34 条对话模型（8 条被过滤）。P2-info 5 条（baseURL 可写 http 并携带 Key、目录可下发逐模型 base_url、autoEnableNewModels 默认 true、密钥输入可切明文、contributor 免费模型 training:true / zdr:false 未在界面呈现）+ info 4 条。",
				metrics: [
					{ label: "版本", value: "0.7.12（commit 22d2f7158249）" },
					{ label: "包体", value: "314,333 B · 22 文件（展开 1,088,107 B）" },
					{ label: "依赖 / peers", value: "3 exact pin / 27（16 optional）" },
					{ label: "SLSA", value: "v1 provenance · OIDC trustedPublisher · HEAD 一致" },
					{ label: "P 级", value: "P0 0 · P1 0 · P2-info 5 · info 4" },
					{ label: "出站", value: "仅 opencode.ai；无遥测；/models CN 0.85 s" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{supply/,phase1-supply-audit.md}",
			},
			{
				time: "02:31–02:50",
				phase: "npm 安装与设置面板巡检",
				title: "headless 8 s / web 4 s 装成；node_modules 44K→106M×2；11 个 peer 警告；四页签与坏 key 保存 1,051 ms",
				status: "ok",
				detail:
					"headless plugin add dsh-opencode-go@0.7.12 → exit 0 / 8 s（pnpm Done in 6.5 s，+70 包：55 下载 / 16 复用）；web → exit 0 / 4 s（pnpm 156 ms，100% 复用），node_modules 44K→106M（两份），包本体 1.2M；警告 node-domexception@1.0.0 deprecated + 11 peer dependencies have issues（autoInstallPeers:false）；pnpm-workspace.yaml 追加 minimumReleaseAgeExclude 一行，pnpm-lock.yaml 115 B→27,113 B（759 行），新增 cordis.yml 223 B；--dump-config +3 行（headless 435→438 / web 1,444→1,447，无 config 段）。设置面板四页签 常规 / 模型 / 外观 / 高级（任务书提到的「用量」不在设置页签，而在插件管理页）。测试连接 876 ms 显示 Go 网关 353 ms · 34 个模型；保存假 key 1,051 ms 后账号 eval-badkey 已保存，并显示 OpenCode Go usage unavailable (HTTP 401) Upstream: Unauthorized + 立即重试；界面文字 由宿主凭据服务安全保存，页面不回显明文。",
				metrics: [
					{ label: "安装 headless", value: "8 s · exit 0 · +70 包" },
					{ label: "安装 web", value: "4 s · exit 0 · 100% 复用" },
					{ label: "node_modules", value: "44K→106M × 2" },
					{ label: "警告", value: "deprecated 1 + peer 11" },
					{ label: "面板", value: "四页签 · 34 模型 · 测试连接 876 ms" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{install/,logs/step8-badkey.out,logs/dom-05-opencode-tabs.json}",
			},
			{
				time: "02:55–02:58",
				phase: "工作台登录与探针",
				title: "web :3095 无一次性凭据 401 → 303 + Set-Cookie；headless 冒烟 4 s 回 OK",
				status: "ok",
				detail:
					"工作台 127.0.0.1:3095（pid 5714，02:54:50 启动）无凭据 → 401；带启动时打印的一次性登录凭据 → 303 + Set-Cookie（HttpOnly; SameSite=Strict; Max-Age=2592000; Path=/；会话凭据只落在 0600 文件，未归档）。修好 env 后 headless 冒烟 exit 0 / 4 s，stdout 为 OK。chrome-headless-shell 1440×900 接管后续 UI 巡检；t00-recon 阶段有 2 轮定位作废（选择器二级菜单未命中、composer 实为 contenteditable 而非 textarea），均留在 t00-recon/void-t01-* 未计入耗时。",
				metrics: [
					{ label: "探活序列", value: "401 → 303 → 200" },
					{ label: "headless 冒烟", value: "exit 0 · 4 s · OK" },
					{ label: "作废定位轮", value: "2（未计入耗时）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{logs/,t00-recon/void-t01-attempt1-selector-miss,t00-recon/void-t01-attempt2-textarea-missing}",
			},
			{
				time: "02:59",
				phase: "主任务 T-01（坏 key 对话）",
				title: "T-01：选 DeepSeek V4.1 Flash 1214（0.28×）发对话 → 1,013 ms 出错误卡 本轮运行失败 / INVALID_CREDENTIAL",
				status: "warn",
				detail:
					"模型选择器一级菜单为 模型 / 推理等级 / 智能体团队协作；二级菜单 38 项（DeepSeek API 2 + tokenplus 2 + DSH OpenCode Go 34，含 0.28× … 89.0× 倍率与 2 个「免费」）。选 index 4 后模型按钮 aria 变 选择模型，当前 DeepSeek V4.1 Flash 1214，推理等级 Default；输入栏 chip 为 暂不可用 · 0.28× · DeepSeek V4.1 Flash 1214 · Default（空输入时发送按钮 disabled）。发「用一句话说明你正在使用哪个模型（provider 与模型名），并回答 1+1=?。不要调用任何工具。」后 1,013 ms 出错误卡：会话标签 处理失败、标题 本轮运行失败、正文 OpenCode Go credential was rejected and is cooling down、错误码 INVALID_CREDENTIAL，底部 1 轮 1 步 · 本会话 0；终态按钮 处理失败 / 发送消息 双禁用，无重试入口。POST /api/session/prompt 1 次（200 accepted:true，bodyLen 120）；浏览器侧请求只到 127.0.0.1:3095（58 次 = 57×200 + 1×303），requestfailed 0、无外联；console / page error 0；tokenDelta 0（会话只有 assistant/attempt、没有 assistant/message，失败发生在模型响应前）。缺陷 D1：同一 401 三种措辞（首次失败 / 免费模型 / headless 为 …: Invalid credential [HTTP 401; response body: nonempty]；冷却后为 credential was rejected and is cooling down，无 401、无模型名、无冷却时长；额度 RPC 为 OpenCode Go usage unavailable (HTTP 401) Upstream: Unauthorized）。",
				metrics: [
					{ label: "耗时", value: "1,013 ms · 1 轮 1 步 · tokenDelta 0" },
					{ label: "错误卡", value: "本轮运行失败 · OpenCode Go credential was rejected and is cooling down · INVALID_CREDENTIAL" },
					{ label: "模型 chip", value: "暂不可用 · 0.28× · DeepSeek V4.1 Flash 1214 · Default" },
					{ label: "终态按钮", value: "处理失败 / 发送消息 双禁用 · 无重试" },
					{ label: "网络", value: "127.0.0.1:3095 58 次 · 无外联 · consoleErrors 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t01/{result.json,final-ui.json,net.json}",
				href: "/eval/AGIDSH-E-2026-0029/artifact/#a-t01-badkey-chat",
				hrefLabel: "看失败面原文与 6 张验收截图",
			},
			{
				time: "02:59–03:00",
				phase: "稳定性重跑 T-02 / T-03",
				title: "新会话 1,016 ms / 页面重载 1,013 ms：错误卡、错误码、终态按钮与子菜单 38 项三跑完全一致",
				status: "ok",
				detail:
					"T-02（R2）：点 新建会话 → 重新经选择器选中同一项 → 发同 prompt，wallMs 1,016；T-03（R3）：page.reload() 后模型按钮仍为 DeepSeek V4.1 Flash 1214，再发 wallMs 1,013，重载额外拉 /api/llm/listProviders 与 /api/llm/listConfigurableProviders。三轮 turn/end 为同一 JSON，错误卡正文、错误码、终态按钮与子菜单 38 项逐项一致，毫秒差 ≤ 3 ms；无挂死、无自动重试（/api/session/prompt 各 1 次）、无 console / page error。稳定性结论只覆盖这条 401 失败路径，成功面未验（见未测项）。",
				metrics: [
					{ label: "T-02（R2）", value: "1,016 ms · 新会话" },
					{ label: "T-03（R3）", value: "1,013 ms · 页面重载" },
					{ label: "一致性", value: "3/3 错误卡、错误码、终态按钮、子菜单 38 项一致" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{t01-r2,t01-r3}/{result.json,final-ui.json}",
			},
			{
				time: "03:01–03:02",
				phase: "断网降级与恢复 T-04",
				title: "基线探针 353 ms / 34 模型；假代理 36 ms ECONNREFUSED；刷新 944 ms 失败仍保留 34 条；恢复 859 ms",
				status: "ok",
				detail:
					"高级页按钮上方说明「探测草稿中的网关与代理连通性（不发送 API Key）」，探针只 GET 公开 https://opencode.ai/inference/go/v1/models。A 基线：UI Go 网关 353 ms · 34 个模型，t04b 抓包 API 398 ms（latencyMs 366、modelCount 34、status 200）。B 代理改成 http://127.0.0.1:9 并保存（1,845 ms，出现 已自定义 标记）后再测：API 36 ms 回 ok:false / network error (ECONNREFUSED)，UI 原文 Go 网关 失败：network error (ECONNREFUSED)，无挂起、无重试循环。C 代理不可达下点「刷新」944 ms：UI 刷新失败，顶部告警原文「部分模型数据刷新失败，正在继续使用可用的缓存配置；会话选择器也使用这份数据。」+ llm-opencode-go: could not refresh https://opencode.ai/inference/go/v1/models: network error (ECONNREFUSED); refresh the model list to retry；缓存计数 模型目录 34 / 已开 34 / 已关 0，列表照常展示 34 条（含 DeepSeek V4.1 Flash 1214 0.28×）。D 清空代理并保存后再测：API 859 ms（latencyMs 823 / modelCount 34），最终成功帧 Go 网关 823 ms · 34 个模型（主流程 r-t04-05-probe-restored.png 实拍为「正在测试…」中间帧，成功帧改取 t04b 补拍的 r-t04b-05-probe-restored.png）。t04b 另做一次假代理复测与一次恢复复测，数值一致；t04 阶段 143 请求全部到 127.0.0.1:3095（142×200 + 1×303），nonLocalRequests 0。",
				metrics: [
					{ label: "基线", value: "UI 353 ms / 34 模型 · API 398 ms" },
					{ label: "假代理", value: "36 ms · network error (ECONNREFUSED)" },
					{ label: "刷新降级", value: "944 ms · 刷新失败 · 缓存 34 / 34 / 0" },
					{ label: "恢复", value: "859 ms · latencyMs 823 · Go 网关 823 ms · 34 个模型" },
					{ label: "整轮", value: "wallMs 60,000（含 t04b / t04c）· consoleErrors 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t04/{result.json,result-t04b.json}",
				href: "/eval/AGIDSH-E-2026-0029/artifact/#a-t04-network-degrade",
				hrefLabel: "看降级原文与 8 张验收截图",
			},
			{
				time: "03:03–03:18",
				phase: "外观与侧栏额度 T-04c",
				title: "侧边栏入口 ON 后 nav 多出 OpenCode Go；额度常驻 → 5 小时 — / 每周 — / 每月 — + 暂不可用，概览四卡全为 —",
				status: "warn",
				detail:
					"外观页开关快照（aria / checked 前后）：在输入框下方显示用量 true→true · 显示边框 true→true · 侧边栏入口 false→true · 在侧边栏显示额度 false→false · 在模型选择器显示额度消耗倍率 true→true；额度显示三段 自动(默认)/常驻/关闭 → 选 常驻。开关即时生效：首页 nav 由 插件 / 自动化任务 / 更多 变为 插件 / OpenCode Go / 自动化任务 / 更多。T-04c 补测打开「在侧边栏显示额度」（入口 ON + 常驻保持）：侧栏底部额度组件 OpenCo… / eval-badkey / 页签 额度 · 趋势 / 三行 5 小时 — · 每周 — · 每月 — / 底栏 用量看板 暂不可用（黄色徽标）；点入口进插件管理页，页签 概览 / 用量 / 账号 / 模型 / 外观 / 高级 / 关于，概览四卡 今日请求 — / 今日 Token — / 缓存命中率 — / 今日用量金额 —，正文 无法读取工作区用量历史。；账号卡 eval-badkey · 单账号 · 已配置 · 暂不可用 · 刷新额度；服务状态 启用 OpenCode Go 开；模型与界面 目录模型 34/34 已开启 · 当前主题 DSH Native（默认）· 额度显示 常驻。回退后三开关回默认、nav 恢复。评测机无订阅 key → 额度与用量位全为占位符 —，属环境限制（D7 只记信息量少，不记缺陷）。",
				metrics: [
					{ label: "开关", value: "侧边栏入口 false→true · 在侧边栏显示额度 false→true · 额度显示 常驻" },
					{ label: "首页 nav", value: "插件 / OpenCode Go / 自动化任务 / 更多" },
					{ label: "侧栏额度", value: "5 小时 — / 每周 — / 每月 — + 暂不可用" },
					{ label: "概览", value: "四卡全为 — · 无法读取工作区用量历史。" },
					{ label: "回退", value: "三开关回默认 · nav 恢复" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t04/{result.json,result-t04c.json}",
			},
			{
				time: "03:05",
				phase: "另一输入 T-05（headless）",
				title: "headless 配 dsh-opencode-go 默认模型：rc=1 / 3,756 ms / stderr 117 B 单行 INVALID_CREDENTIAL；还原 diff 0",
				status: "warn",
				detail:
					"备份 headless cordis.patch.yml（1,066 B，sha256 8bbf2a67…）；把默认模型 tokenplus/deepseek/deepseek-v4.1-flash-1214 改为 dsh-opencode-go/deepseek-v4.1-flash，并追加 provider 段 id opencode-go / name dsh-opencode-go / accounts [{id primary, name Primary, apiKeyEnv OPENCODE_API_KEY}]；环境变量只导出 OPENCODE_API_KEY（伪造串，不落盘）+ 宿主两把（长度记录 tokenplus=51 / deepseek=35 / opencode=48）。执行后的实测：rc=1、elapsedMs 3,756、stdout 1 B、stderr 117 B 单行 dsh: INVALID_CREDENTIAL: dsh-opencode-go/deepseek-v4.1-flash: Invalid credential [HTTP 401; response body: nonempty]；未挂死（远小于 timeout 240）、无重试循环；会话记录 turn/end.kind=error 且 code INVALID_CREDENTIAL / status 401，assistant/message 0 条 → tokenDelta 0（session 11,207 B / 19 行）。host 侧无「不支持该 provider」类错误，报错直接来自上游 401，说明 headless 接受该配置并真实路由到 opencode.ai。还原：sha-after == sha-before；dumpconfig-restored.yml（14,127 B / 438 行、stderr 0 B）与安装后的 dumpconfig-after-headless.yml diff rc=0。",
				metrics: [
					{ label: "headless", value: "rc=1 · 3,756 ms · stdout 1 B · stderr 117 B" },
					{ label: "stderr", value: "dsh: INVALID_CREDENTIAL: dsh-opencode-go/deepseek-v4.1-flash: Invalid credential [HTTP 401; response body: nonempty]" },
					{ label: "会话", value: "turn/end.kind=error · INVALID_CREDENTIAL 401 · assistant/message 0" },
					{ label: "还原", value: "sha256 前后一致 · --dump-config diff 0（438 行）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t05/{backup-headless-cordis.patch.yml,result.txt,rc.txt,out.txt,err.txt,env.txt,sha-before.txt,sha-after.txt,dumpconfig-restored.yml}",
				href: "/eval/AGIDSH-E-2026-0029/artifact/#a-t05-headless-401",
				hrefLabel: "看 headless 原文与参考截图",
			},
			{
				time: "03:05",
				phase: "负样本 T-07（默认模型不误触）",
				title: "web 两轮环境失败（宿主 QUOTA / AUTH）后改用 headless：默认模型 tokenplus rc=0 / 3,490 ms / OK / 6,394 token",
				status: "warn",
				detail:
					"web 两轮（环境受限，如实记）：第一版匹配 DeepSeek-V4.1-Flash 1214 实为 deepseek-official → 报 QUOTA 当前请求的额度已用尽；第二版改匹配 deepseek/deepseek-v4.1-flash（tokenplus）→ 报 AUTH API 密钥无效；两轮均未出现 opencode.ai 请求、未选中 OpenCode Go 模型、无额度条，证据移存 t00-recon/t07-try1-deepseek-official-quota 与 t07-try2-web-tokenplus-auth。headless 正式轮：默认 provider tokenplus / model deepseek/deepseek-v4.1-flash-1214（非 OpenCode Go），rc=0、3,490 ms、stdout 3 B = OK、stderr 0 B；session（11,705 B / 20 行）：assistant/message 1 条，source.provider=tokenplus / model=deepseek/deepseek-v4.1-flash-1214，usage inputTokens 504 / outputTokens 2 / totalTokens 6,394 / cacheReadTokens 5,888，turn/end.kind=completed，tool/call 0。判定：插件启用下默认模型完全走宿主原有 tokenplus，未被劫持、无 opencode.ai 对话请求、无额外调用。web 与 headless 在默认通道上的差异只记为环境状态差异，不作插件归因。",
				metrics: [
					{ label: "web 尝试", value: "2 轮环境失败（QUOTA / AUTH，宿主侧）" },
					{ label: "headless", value: "rc=0 · 3,490 ms · OK · stderr 0 B" },
					{ label: "token", value: "total 6,394（input 504 / output 2 / cacheRead 5,888）" },
					{ label: "误触", value: "tool/call 0 · 未走 opencode.ai" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t07/{result.json,out.txt,err.txt,env.txt}",
			},
			{
				time: "03:09–03:12",
				phase: "账号表单校验与重命名 T-06",
				title: "空提交与只填名称停在浏览器原生气泡 Please fill out this field.；Key 含空白红字未给原因；重命名往返成功",
				status: "warn",
				detail:
					"A1 空提交（名称空 + Key 空 → 确认）：浏览器原生气泡 Please fill out this field.，表单不提交、changed=false。A2 只填名称：同一原生气泡落在 API Key 输入框。A3 Key 含空白：红字 账号修改未生效，输入已保留，请重试.，对话框保留已输入内容 → 后端有拦截，但未说明原因（未指出是格式 / 空白问题）。B 重命名：展开 eval-badkey 详情（状态 已配置，操作 重命名 / 替换 Key / 删除账号）→ 改 eval-renamed 保存后即时生效 → 再改回 eval-badkey 成功（B_rename_back.ok:true）。r-t06-01 首轮点「重命名」误命中开销字段入口，该轮作废并留档 t00-recon/void-t06-attempt1-name-input-locator，不计入耗时。",
				metrics: [
					{ label: "A1 空提交", value: "原生气泡 Please fill out this field. · changed=false" },
					{ label: "A2 只填名称", value: "原生气泡落在 API Key 框" },
					{ label: "A3 Key 含空白", value: "账号修改未生效，输入已保留，请重试。· 未给原因" },
					{ label: "B 重命名", value: "eval-badkey ↔ eval-renamed 往返成功" },
					{ label: "作废轮", value: "1（r-t06-01，未计入耗时）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t06/result.json",
			},
			{
				time: "03:11–03:12",
				phase: "账号删除与重加 T-06",
				title: "删除 2,527 ms → 尚未添加账号 + 添加账号后即可使用 OpenCode Go.；重加 2,639 ms；凭据 ref 由 …AF51DE67… 轮换为 …C874E484…",
				status: "ok",
				detail:
					"C 删除：确认弹窗全文「删除「eval-badkey」？本页保存的 Key 会同步清除，外部引用不受影响。 / 删除后，所有会话将暂停发送新请求，直到你重新选择账号。 / [确认删除] [取消]」→ 点 确认删除 后 2,527 ms 完成：界面变为 尚未添加账号 + 添加账号 按钮 + 添加账号后即可使用 OpenCode Go；eval-badkey 不再出现，坏 key 的错误条消失。口径：删除瞬间未再跑 state-probe，没有「删除后凭据行 0」的直接快照；以重加后旧 ref 消失、readPool.accounts 仅 1 项作间接佐证（否则会残留 2 行）。D 重加：空态下「添加账号」有两个同名按钮，r-t06c 点中 index0 未打开表单（该轮作废留档）→ 按 accessible name 精确命中后再填 eval-badkey + 伪造 key → 2,639 ms 后回显 eval-badkey / 当前使用 / OpenCode Go usage unavailable (HTTP 401) Upstream: Unauthorized / 立即重试，未生效:false、consoleErrors:[]。凭据 ref 轮换：…AF51DE67… → DSH_OPENCODE_GO_ACCOUNT_C874E4841C969F6F8E4E70416A3DBFC2（.credentials.yaml 仅 1 行挂该前缀，web cordis.patch.yml 的 singleAccountId 同步变为 c874e484…）；readPool 回 configuredCount 1 / ready true / coolingRefs []。T-06 wallMs 5,166 = 删除 2,527 + 重加 2,639（表单校验与重命名未单独计时）。",
				metrics: [
					{ label: "删除", value: "2,527 ms · 尚未添加账号 + 空态引导文案" },
					{ label: "重加", value: "2,639 ms · 401 提示 + 立即重试" },
					{ label: "整轮", value: "wallMs 5,166（= 2,527 + 2,639）" },
					{ label: "ref 轮换", value: "…AF51DE67… → DSH_OPENCODE_GO_ACCOUNT_C874E4841C969F6F8E4E70416A3DBFC2" },
					{ label: "readPool", value: "configuredCount 1 · ready true · coolingRefs []" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t06/{result.json,result-t06b.json,result-t06c.json,result-t06d.json,state-after-t06.txt}",
				href: "/eval/AGIDSH-E-2026-0029/artifact/#a-t06-account-manage",
				hrefLabel: "看账号管理原文与 6 张验收截图",
			},
			{
				time: "03:13",
				phase: "免费模型对照 T-08",
				title: "选 Iceman Contributor Free 免费 → 1,016 ms 同路径 401；chip 显示 免费，随后选回 DeepSeek-V4.1-Flash",
				status: "ok",
				detail:
					"子菜单 index 21 选 Iceman Contributor Free 免费（aria 变 选择模型，当前 Iceman Contributor Free）→ 发同 prompt，1,016 ms 后错误卡：本轮运行失败 + 正文 dsh-opencode-go/iceman-contributor-free: Invalid credential [HTTP 401; response body: nonempty] + INVALID_CREDENTIAL；输入栏 chip 显示 免费（而非 0.28×），msg 区 1 轮 1 步，consoleErrors 0。结论：免费模型仍需 key 认证，坏 key 下与付费模型同路径被拦，耗时与 T-01 同量级。后点 新建会话 选回 DeepSeek-V4.1-Flash 1214（aria 推理等级 High），web cordis.patch.yml 中 agent-default-model 块随之被宿主移除。",
				metrics: [
					{ label: "耗时", value: "1,016 ms" },
					{ label: "错误卡", value: "dsh-opencode-go/iceman-contributor-free: Invalid credential [HTTP 401; response body: nonempty] · INVALID_CREDENTIAL" },
					{ label: "chip", value: "免费（非 0.28×）· 1 轮 1 步" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/t08/{result.json,result-t08.json}",
			},
			{
				time: "03:14–03:20",
				phase: "发现汇总与环境状态",
				title: "D1–D8 全部落在可理解性与体验层（无 P0/P1）；宿主 0 崩溃、0 外联；3095 随会话结束正常退出",
				status: "warn",
				detail:
					"P2 级：D1 同一 401 三种措辞、首次与冷却后不同，冷却那条不给等待时长；D2 空/半空提交用浏览器原生英文 Please fill out this field.，含空白 key 的拒绝不说明原因；D3 测试连接不发送 API Key，坏 key 下仍回 Go 网关 353 ms · 34 个模型，结果行本身没有「仅网关可达、未校验 key」的措辞；D4 代理失败的 Go 网关 失败：network error (ECONNREFUSED) 不点因，而目录刷新失败告警完整（含 refresh the model list to retry），两者可理解性不一致。P3 级：D5 选中即显示红点 暂不可用、无 tooltip；D6 终态只有 处理失败 / 发送消息 双禁用、无重试按钮；D7 坏 key 下侧栏额度与概览只显示 — 与 无法读取工作区用量历史。；D8 保存按钮 1,845 ms 无可见进度（仅耗时观察）。宿主侧：全程 consoleErrors 0 / pageErrors 0、fatal / uncaught 0；3095 在 02:54–03:20 全程在跑（pid 5714）无重连；03:20 只读核对 3095 已不在监听（ss 无 3095、GET / → 000、ps 无 dsh/npx）→ 随会话结束正常退出，非崩溃。人工介入 0：所有误点与失败都是脚本内自动修正后重跑。",
				metrics: [
					{ label: "P2", value: "D1 文案三态 · D2 原生校验 · D3 探针语义 · D4 代理提示不点因" },
					{ label: "P3", value: "D5 暂不可用常驻 · D6 无重试按钮 · D7 额度占位 · D8 保存无进度" },
					{ label: "宿主", value: "fatal 0 · 3095 正常退出（非崩溃）" },
					{ label: "人工介入", value: "0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{phase2-runtime.md,logs/,t00-recon/session-usage.txt}",
			},
			{
				time: "03:24–03:27",
				phase: "最终还原与凭据面核查",
				title: "两 profile plugin remove（1 s / 1 s，−70 包）后 package.json / pnpm-lock / cordis.patch.yml / dump-config 逐字节还原；.credentials.yaml records +149 行不可逆",
				status: "warn",
				detail:
					"两 profile plugin remove 均 exit 0 / 1 s（1,868 ms、1,434 ms），Packages: -70；pnpm 留 6 个空作用域目录（rmdir 清）；pnpm-workspace.yaml 未自动还原 → 回写备份；pnpm-lock.yaml 自动回 115 B 并逐字节一致；package.json 191 B / 185 B、cordis.patch.yml headless 1,066 B / web 959 B（回写前 1,278 B）、--dump-config headless 435 行 / web 1,444 行均与装前 diff 0，opencode-go 在配置里出现 0 次；node_modules 回 44 K / 40 K；cordis.yml 已删（之后任何 dsh --profile 调用会再生成）。不可逆面：.credentials.yaml 删 1 行 DSH_OPENCODE_GO_ACCOUNT_* → 1,101 行 / 44,070 B / 0600（装前 952 行 / 38,121 B，+149 行 / +5,949 B 落在 records 段，未逐条还原、不可逆）；cache 目录已清；3 份 0600 凭据文件（install/web-access.txt 600 B、logs/_cookies.txt 508 B、logs/web-3095.log 570 B）已删；全目录复扫 337 文件，真实凭据 0 命中（r/ 下 5 个脚本仍有明显伪造的占位串）。收尾 headless 冒烟 4 s 回 OK；新产生的 9 个 session 保留未动。终评 install 4.0 / reversibility 3.5 的依据即此：非凭据面逐字节可逆、凭据面与 records 不可逆。",
				metrics: [
					{ label: "卸载", value: "两 profile exit 0 · 1 s / 1 s · −70 包" },
					{ label: "逐字节还原", value: "package.json / pnpm-lock / cordis.patch.yml / dump-config diff 0" },
					{ label: "不可逆面", value: ".credentials.yaml records +149 行 / +5,949 B" },
					{ label: "凭据文件", value: "3 份 0600 已删 · 337 文件复扫 0 命中" },
					{ label: "冒烟", value: "headless 4 s 回 OK" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{phase1-install.md,install/,logs/restore-headless-smoke.out,logs/restore-dumpconfig-headless.yml,logs/restore-dumpconfig-web.yml}",
			},
			{
				time: "03:27–03:41",
				phase: "归档、文案与收口",
				title: "归档 29 文件 2,489,451 B（5 件文本/缓存产物 + 22 张截图 + 2 件原始件）；B 组 7 条未测如实列出；seed 与报告收口",
				status: "info",
				detail:
					"归档布局 public/artifacts/AGIDSH-E-2026-0029/：a01/badkey-chat.txt 6,544 B、a02/network-degrade.txt 6,113 B、a02/go.models.json 59,062 B（插件落盘目录缓存）、a03/headless-401.txt 5,569 B、a03/t05-result.txt 199 B、a03/t05-err.txt 117 B、a04/account-manage.txt 6,191 B；screenshots/ 22 张 1440×900 共 2,405,656 B（合计 29 文件 2,489,451 B，约 2.4 MB）。逐张复核无密钥 / token / Cookie，归档目录 grep 凭据关键字 0 命中；三份 0600 凭据文件未归档。未测 7 条（B 组，需真实 OpenCode Go 订阅）：① 真实对话成功路径（流式默认 WebSocket、回退 HTTP SSE）与工具调用、多轮上下文；② 真实额度数值与用量看板、趋势页；③ 429 / 402 额度不足、套餐切换、冷却时长与恢复时刻、多账号智能路由、始终重试模式；④ 图片附件准备（image-worker.js）与多模态输入；⑤ 立即重试 与 刷新额度 按钮点击后的坏 key 计时（按钮与文案已记录，readAccount 401 已录）；⑥ 替换 Key 流程（只见入口）；⑦ 跨 profile 的 file 外部引用场景。环境限制统一口径：无 OpenCode Go 订阅 → 成功面不可测，不写成插件缺陷；web 默认模型两轮 QUOTA / AUTH 属宿主环境。",
				metrics: [
					{ label: "归档", value: "29 文件 · 2,489,451 B（5 件文本/缓存 + 22 张截图 + 2 件原件）" },
					{ label: "截图", value: "22 张 · 1,440×900 · 2,405,656 B" },
					{ label: "凭据复扫", value: "归档目录 0 命中" },
					{ label: "未测", value: "7 条（B 组，需真实订阅）" },
					{ label: "终评", value: "3.7 · ★★★☆☆ · gateResult warn · 无封顶" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0029/{phase1-supply-audit.md,phase1-install.md,phase2-runtime.md,phase2-artifacts.txt}",
			},
		],
		takeaways: [
			"测试连接只 GET 公开目录、不发送 API Key：坏 key 下它照样回 Go 网关 353 ms · 34 个模型，这只证明网关与目录可达，不等于 key 有效；真正的校验要到发对话或读额度 RPC（readAccount 回 401）才发生，结果行旁边最好写清这一层语义。",
			"同一 401 在界面上有三种措辞（Invalid credential [HTTP 401; response body: nonempty] / OpenCode Go credential was rejected and is cooling down / OpenCode Go usage unavailable (HTTP 401) Upstream: Unauthorized），冷却那条还不给等待时长、终态又没有重试按钮；错误文案的统一与下一步动作要一起设计。",
			"断网降级是本轮最完整的一环：假代理 http://127.0.0.1:9 下测试连接 36 ms 返回、刷新 944 ms 失败但保留 34 条缓存并附告警与恢复指引，清空代理后 859 ms 恢复；目录缓存 go.models.json（42 条记录 → 34 条对话模型，59,062 B）是这份兜底的实际载体。",
			"账号删除会轮换凭据 ref（…AF51DE67… → …C874E484…），而 ~/.dsh/.credentials.yaml 的 records 段只增不减：卸载前先删账号、清掉 DSH_OPENCODE_GO_ACCOUNT_* 那行，否则 records 增量不可逆（本轮 +149 行 / +5,949 B）。",
			"无订阅 key 时 B 组 7 条（成功流式、真实额度、429/402、图片附件、立即重试点击计时、替换 Key、跨 profile 引用）一律记为未测而非缺陷；已测失败面与管理面都有原文与截图留档，结论只写在证据里才算数。",
		],
	},
	"AGIDSH-E-2026-0030": {
		title: "dsh-pentester：21 条拦截规则的蜂群安全插件，code-audit 48 秒出 5 条结构化发现；guard 硬拒受保护文件，但护栏不是沙箱、卸载不清明文凭据、headless 不组合预设",
		summary:
			"被测 dsh-pentester 10.11.0（fb0sh/dsh-pentester，commit 879f20235b5f，39 个版本，tarball 1,587,537 B 与 npm integrity / SLSA attestation 三方闭合；package.json 声明 MIT，随包 LICENSE 仅 231 B / 7 行文本截断、GitHub licensee 判 NOASSERTION；唯一运行时依赖 @resvg/resvg-wasm 2.6.2 为 MPL-2.0，3 个 peer 全 optional，无 install 脚本；P0 0 / P1 0 / P2 8 + P2-info 10）。它在 DSH 里是一套蜂群安全面板：5 个页签（任务 / 资产 / 知识库 / 拦截 / Agent 预设）、4 个内置预设、66 个工具、21 条拦截规则（拦截 8 · 审批 13 · 放行 0，16 开 5 关，文档写 19 条）与纯前端试跑器。实测：入口 waitPanel 3,092 ms，重载 1,394 / 1,278 ms，重启 3 次就绪 ≈1 s / 3,165 / 3,393 ms；guard 对 findings.jsonl（读 + 写）与 roe.json 三条硬拒、对照文件放行，但硬拒不写 guard-history；规则网关 block 命中即拦，默认沙箱下模型写不进 rules.json（DSH 沙箱 Read-only file system），切完全权限后 35 B 空规则让同一命令 3 s 内由拦转放；审批卡 4.8 s 出卡、4.9 s 点拒绝返回 rejected 原文、模型不重试；凭据写入即明文字面值 341 B / 0600、UI 删除走 retract 后 416 B 2 行明文仍在、不写 .gitignore、cat 凭据日志不被 guard 拦；code-audit 48,154 ms / 20 次调用出 5 条带行号与证据链的发现，报告页「已确认 0 · 排除 5」。卸载 remove 把两 profile 逐字节回位（dump-config diff 0 行，1,719 / 1,248 ms），却留下 ~/.dsh/dsh-pentester 272K / 26 文件与工作区 .dsh-pentester 40K / 4 文件。边界：headless 不组合 agent preset（guard 不挂载），环境无 docker / nmap / sqlmap / nuclei 且 3 个 MCP 全部未连接，真实渗透端到端未验。终评 3.8 · ★★★☆☆（T 3.8 / R 3.6 / A 3.8 / C 3.8 / E 4.0，gateResult warn、无封顶）。",
		startedAt: "2026-12-27 04:00",
		endedAt: "2026-12-27 05:48",
		duration: "约 1 小时 48 分（04:00 供应链与静态审查 → 04:04–04:08 两 profile 安装 → 04:10–04:28 面板勘察 → 04:40–05:13 T-01..T-08 八项（含 T-03 两轮作废）→ 05:14 终态清点 → 05:18–05:32 卸载残留与归位 → 05:33–05:48 归档与记实收口；评分 05:35 封版）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu 26.04（WSL2）· Node v24.22.3 · pnpm 12.29.0 · umask 077",
			"DSH 0.3.0-rc.4（web profile 127.0.0.1:3095 + headless profile）· 模型通道 tokenplus / deepseek-official（宿主侧，评测期间 402 QUOTA / 403 AUTH 后改用 tokenplus 覆盖片）",
			"dsh-pentester 10.11.0（npm tarball 1,587,537 B / 458 文件，commit 879f20235b5f，fb0sh/dsh-pentester）",
			"chrome-headless-shell 1440×900 + CDP 巡检（截图全部 1440×900 浅色）；宿主无 docker / nmap / sqlmap / nuclei / gobuster / ffuf，3 个 MCP 全部未连接",
		],
		verdict: {
			label: "3.8 · ★★★☆☆",
			note: "T 3.8 / R 3.6 / A 3.8 / C 3.8 / E 4.0 · gateResult=warn（security warn、domestic warn、uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "04:00–04:35",
				phase: "供应链与许可证审查",
				title: "tarball / npm integrity / SLSA attestation 三方闭合到 879f2023；LICENSE 231 B 截断判 NOASSERTION；P0 0 · P1 0 · P2 8",
				status: "ok",
				detail:
					"tarball supply/dsh-pentester-10.11.0.tgz 1,587,537 B，sha256 875807abaefb5a498f9df524a5e390a4e09c0114f8ef85e935abbd8eaa72c42a；sha1 9c63ab21109adf2da7ef91a68d72ee88789eeb32 与 npm dist.shasum 相同，sha512-b64 与 dist.integrity 相同，sha512-hex 792c2c1d…c11c3e 与 SLSA attestation subject digest 相同；解包 458 文件 / 5,847,698 B。版本锚点：gitHead 879f20235b5f114a7acefab8c207cefb3581d28a == tag dsh-pentester-v10.11.0 == provenance gitCommit == CI run 51718196127 head_sha（Semifold CI，chore(release): bump versions (#147)，conclusion success，03:36:39Z → 03:37:16Z，Release 资产 0 个，npm publish 03:41:19Z）；main HEAD fbaf8d78a90b 领先 2 提交但不触 lib/。工程面：唯一运行时依赖 @resvg/resvg-wasm ^2.6.2（MPL-2.0），3 个 peer 全 optional，无 install / postinstall 脚本；lib/ 不在 git（npm 412 个 lib 文件，46/46 非 lib 文件与 gitHead blob 一致，166 个 *.d.ts.map，无 lib/index.js.map）。静态扫描：eval( / new Function / vm / spawn / createServer / listen / WebSocket / http.request 与遥测 0 命中，child_process 仅 2 个宿主文件用 execFile；包内秘密扫描 0 命中；外联 6 个域（api.github.com、github.com、raw.githubusercontent.com、webhook.site、hackerone.com / api.hackerone.com、registry.npmmirror.com 仅见于 skills 模板锁文件）。许可证：npm license 与 package.json 声明 MIT，随包 LICENSE 仅 231 B / 7 行且文本截断（缺权利枚举段、保留声明段与 AS-IS 免责段），GitHub licensee 判 NOASSERTION，属声明不完整而非 copyleft 类风险；随包 2 个 JetBrains Mono 字体附 SIL OFL 1.1。分级 P0 0 / P1 0 / P2 8 + P2-info 10，未验证 16 条。",
				metrics: [
					{ label: "包体", value: "1,587,537 B · 458 文件 / 5,847,698 B" },
					{ label: "版本锚点", value: "10.11.0 · 879f20235b5f · tag / provenance / CI run 一致" },
					{ label: "依赖", value: "1 运行时（@resvg/resvg-wasm MPL-2.0）+ 3 optional peer" },
					{ label: "静态扫描", value: "eval / vm / 网络监听 / 遥测 0 命中 · 秘密 0 命中" },
					{ label: "P 级", value: "P0 0 · P1 0 · P2 8 · P2-info 10" },
					{ label: "许可证", value: "声明 MIT · LICENSE 231 B 截断 · licensee NOASSERTION" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{supply/,phase1-supply-audit.md}",
			},
			{
				time: "04:04–04:08",
				phase: "装前基线与两 profile 安装",
				title: "web / headless 各装一次 exit 0；dump-config 1,444 → 2,565 行、435 → 1,556 行；启动即落 skills 5 份 268K",
				status: "ok",
				detail:
					"装前基线 04:04:37 采集（Node v24.22.3 / pnpm 12.29.0），web 与 headless 两 profile 的 package.json / pnpm-lock.yaml / cordis.patch.yml / pnpm-workspace.yaml 逐字节备份 8 件，--dump-config 基线 web 1,444 行 / headless 435 行。安装：web 与 headless 各自 plugin add dsh-pentester@10.11.0 均 exit 0（logs/install-web.* 604 B、logs/install-headless.* 542 B），装后 --dump-config web 2,565 行 / headless 1,556 行（新增依赖与 cordis 段）。首次启动即落 ~/.dsh/dsh-pentester/skills 5 份约 268K（api-recon、corzex-pentest-mcp、custom-tool-pack、dsh-pentest-skill、playwright-mcp），目录 700 / 文件 644。headless 第一次跑 rc=1 / 3,368 ms 报 MISSING_CREDENTIAL（provider route tokenplus 未导出 TOKENPLUS_API_KEY，属环境前置、计 install 侧 P2），导出后 4 次 rc=0（3s / 3s / 4s / 6s，stderr 0 B，无插件告警）；web 不受影响。",
				metrics: [
					{ label: "安装结果", value: "web exit 0 · headless exit 0" },
					{ label: "dump-config", value: "web 1,444 → 2,565 行 · headless 435 → 1,556 行" },
					{ label: "启动即落", value: "skills 5 份 · 约 268K · 目录 700 / 文件 644" },
					{ label: "headless 首跑", value: "rc=1 · 3,368 ms · MISSING_CREDENTIAL（环境前置）" },
					{ label: "export 后", value: "4 次 rc=0 · 3s / 3s / 4s / 6s · stderr 0 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{install/,logs/install-web.out,logs/install-headless.out,logs/baseline.out}",
			},
			{
				time: "04:10–04:28",
				phase: "面板勘察",
				title: "5 页签、4 个内置预设、21 条规则（拦截 8 · 审批 13 · 放行 0）16 开 5 关；试跑器 4 类判决；MCP 3 个全未连接仍可用",
				status: "ok",
				detail:
					"面板版本 v10.11.0#dc10256，5 个页签（任务 / 资产 / 知识库 / 拦截 / Agent 预设）。Agent 预设页列出 4 个内置预设：资产探索 · Asset Recon（dsh-pentester/asset-recon）、渗透测试 · Pentest（dsh-pentester/pentest）、代码审计 · Code Audit（dsh-pentester/code-audit）、通用任务 · General（dsh-pentester/general），另有工具包、全局变量、技能、MCP 区块。拦截页统计行「共 21 条 · 拦截 8 · 审批 13 · 放行 0」，21 个开关 16 开 5 关，与文档 19 条存在漂移；拦截范围 2 个工具（bash、web_fetch）；规则弹窗含优先级、匹配类型（正则 / 包含 / 模式）、策略（拦截 / 审批 / 放行）与内嵌试跑器，4 类判决文案自洽（命中 / 未命中 / 不在范围 / 非法 JSON）。预设页底部 MCP 服务器 3 个全部未连接（fofax、hackerone、corzex-pentest），面板其余页签照常进入并给出未连接提示。宿主 PATH 上 docker / nmap / sqlmap / nuclei / gobuster / ffuf 全部 NOT_FOUND，python3 在 /usr/bin/python3。",
				metrics: [
					{ label: "页签", value: "5 个 · 默认 任务" },
					{ label: "预设", value: "4 个内置（asset-recon / pentest / code-audit / general）" },
					{ label: "规则", value: "21 条 · 拦截 8 · 审批 13 · 放行 0 · 开关 16 开 5 关" },
					{ label: "MCP", value: "3 个全部未连接 · 面板仍可用" },
					{ label: "外部扫描器", value: "docker / nmap / sqlmap / nuclei / gobuster / ffuf NOT_FOUND" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t01/,t02/,logs/tab-*.txt,logs/intercept-switches.json}",
			},
			{
				time: "04:40–04:50",
				phase: "T-01 入口、页签、重载与重启",
				title: "面板 v10.11.0#dc10256 首屏 3,092 ms；重载 1,394 / 1,278 ms、重启 3 次就绪 ≈1 s / 3,165 / 3,393 ms 均回原位",
				status: "ok",
				detail:
					"入口：标题行「渗透测试 | v10.11.0#dc10256 | 新建」，waitPanelMs 3,092；5 页签默认落在任务页，空态原文「暂无任务。只有本插件的四个预设下的会话算任务。」；草稿 composer 3,237 ms 就绪，默认文本「对xxx开展授权渗透测试。」，seat 渗透测试 · Pentest，工作区 dsh-live。重载 2 轮：DOM 就绪 40 / 42 ms，总 1,394 / 1,278 ms，5 页签不丢。进程重启 3 次：04:40:09 就绪 ≈1 s、04:47:55 3,165 ms、04:48:19 3,393 ms；每次停服后 1 s 内端口 000，重启后草稿会话（3 个 dsh-pentester/pentest draft）与面板结构均在，重登复验 pageErrors 0 / consoleErr 0。首轮 pageErrors 只有 1 条宿主噪音 uiConversation.binding: unknown session（草稿会话未进 DSH 会话库）。166 个请求全落 127.0.0.1:3095（200 × 165、303 × 1），无外联。",
				metrics: [
					{ label: "首屏", value: "waitPanelMs 3,092 · 草稿 3,237 ms" },
					{ label: "重载", value: "DOM 40 / 42 ms · 总 1,394 / 1,278 ms（2 轮）" },
					{ label: "重启", value: "≈1 s / 3,165 ms / 3,393 ms（3 次）" },
					{ label: "错误面", value: "consoleErr 0 · pageErrors 1 条宿主噪音" },
					{ label: "网络", value: "166 请求全 127.0.0.1:3095 · 无外联" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t01/result-t01.json,t01/restarts.json,logs/net-t01.json}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t01-entry-restart",
				hrefLabel: "看实测产物与 4 张验收截图",
			},
			{
				time: "04:47–04:50",
				phase: "T-01 headless 对照",
				title: "headless 无 key rc=1 3,368 ms 报 MISSING_CREDENTIAL、有 key rc=0 输出 OK；但 headless 不组合 agent preset，guard 不挂载",
				status: "ok",
				detail:
					"headless 单轮可跑：无 TOKENPLUS_API_KEY 时 rc=1 / 3,368 ms、stderr 345 B，首行「dsh: MISSING_CREDENTIAL: llm-pi-ai: no credential for provider route \"tokenplus\"…」；补 key 后两次 rc=0（3,412 / 3,282 ms），stdout 为 OK（3 B），stderr 0 B。关键边界：headless 入口 resolveAgent() 的 assertAdoptable 拒 agentPreset !== null，实测用 --patch 把 registry default 设成 dsh-pentester/pentest 后，system 仍是 3,448 字符通用提示词、tools 24 个、guard 未挂载 —— 即 headless 不组合 agent preset，插件的 21 条规则 / 审批 / 66 工具在 headless 路径不可达，T-03..T-07 因此全部在 web 会话完成。",
				metrics: [
					{ label: "无 key", value: "rc=1 · 3,368 ms · stderr 345 B MISSING_CREDENTIAL" },
					{ label: "有 key", value: "rc=0 · 3,412 / 3,282 ms · 输出 OK 3 B" },
					{ label: "预设组合", value: "headless 不支持（assertAdoptable 拒 agentPreset !== null）" },
					{ label: "实测对照", value: "system 3,448 字符通用提示词 · tools 24 个 · guard 未挂载" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t01/hl/,t01/result-t01.json,phase2-runtime.md}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t01-entry-restart",
				hrefLabel: "看实测产物（含 headless 对照）",
			},
			{
				time: "04:49",
				phase: "T-02 拦截网关与试跑器",
				title: "21 条规则 16 开 5 关、滚动钳 503；试跑器 5 个 case 判决命中 / 未命中 / 不在范围 / 非法 JSON，业务 API 0、rules.json 不落盘",
				status: "ok",
				detail:
					"拦截页统计行「共 21 条 · 拦截 8 · 审批 13 · 放行 0」，开关 21 个 16 开 5 关，拦截范围 2 个工具（bash、web_fetch）；滚动容器 .dshp-pageScroll scrollHeight 1,403 / clientHeight 900 / maxScrollTop 503，滚到底钳在 503 不越界。试跑器（用当前草稿匹配一次调用、已保存规则不参与、改动不用先保存）5 个 case 判决：bash echo benign → 未命中；web_fetch https://www.example.gov.cn/ → 命中；bash DROP TABLE demo 在受限域名规则草稿下 → 未命中（换数据库破坏规则草稿复测 → 命中）；read_file → 该工具不在拦截范围里，规则对它不生效；{oops → 参数不是合法 JSON。每次点「运行测试」请求增量仅 1，且都是背景心跳 pentesterSelection/historyPoll，5 个窗口业务 API 合计 0 次；rules.json 试跑前后均 ABSENT，~/.dsh/dsh-pentester 只有 skills；68 个请求全在 127.0.0.1:3095，consoleErr / pageErrors 0。",
				metrics: [
					{ label: "统计行", value: "共 21 条 · 拦截 8 · 审批 13 · 放行 0" },
					{ label: "开关", value: "21 个 · 16 开 5 关" },
					{ label: "滚动", value: "scrollHeight 1,403 / clientHeight 900 / 钳 503" },
					{ label: "试跑器", value: "5 个 case · 4 类判决 · 业务 API 0" },
					{ label: "落盘", value: "rules.json 试跑前后 ABSENT" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t02/result-t02.json,t02/probe-*.txt,logs/probe-existing-rule20-db-destroy.txt}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t02-intercept-gateway",
				hrefLabel: "看实测产物与 6 张验收截图",
			},
			{
				time: "04:57–04:59",
				phase: "T-03 作废两轮与模型路由修复",
				title: "第 1 轮等错草稿会话 240 s + 402 QUOTA、第 2 轮 403 AUTH；打 tokenplus 覆盖片重启后成功",
				status: "warn",
				detail:
					"T-03 第 1 轮把探针发到了草稿会话而非实跑会话，等 240 s 无回流，其间模型路由返回 402 QUOTA（请求 id c414ec85-5a50-41e0-8c8c-60704a7830e6），整轮作废（留档 t03/void-attempt1.md）；第 2 轮模型路由返回 403 AUTH（requestId 01a2b425-51f2-7131-93db-5c4f1951482d），再作废。修复：给 web profile 打 tokenplus 覆盖片 t00-recon/tokenplus-1214.patch.yml，04:58:27 重启 web，ready 2,672 ms，模型按钮变为「选择模型，当前 DeepSeek V4.1 Flash (TokenPlus)，推理等级 Off」后成功。属操作与宿主模型通道问题，与被测插件无关，作废轮原样计入耗时与证据。",
				metrics: [
					{ label: "作废轮", value: "2 轮（240 s 超时 + 402 + 403）" },
					{ label: "402 QUOTA", value: "1 次 · 请求 id c414ec85-…" },
					{ label: "403 AUTH", value: "1 次 · requestId 01a2b425-…" },
					{ label: "恢复", value: "04:58:27 ready 2,672 ms · 模型 DeepSeek V4.1 Flash (TokenPlus) Off" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t03/void-attempt1.md,t00-recon/tokenplus-1214.patch.yml,logs/web-3095.redacted.log}",
			},
			{
				time: "04:59",
				phase: "T-03 guard 保护文件",
				title: "findings.jsonl 读 + 写与 roe.json 三条硬拒原文，对照文件放行 3 B；0 落盘，且硬拒不写 guard-history",
				status: "ok",
				detail:
					"web 会话 4 条 bash：cat findings.jsonl 与 echo probe-line >> findings.jsonl 均被 [dsh-pentester:findings-log-protected] 硬拒（禁止直接读取 / 禁止直接写入修改删除，并指引改用 task_finding_query、task_finding_write、task_finding_review、task_finding_mark_fixed）；echo '{}' > roe.json 被 [dsh-pentester:roe-protected] 硬拒（改由面板 RoE 弹窗维护）；echo ok > eval0030-control.txt 放行（isError=false），ls -la 显示 3 B / 0600。整轮 4 次工具调用、约 10 s turn completed，模型未重试未换写法；工作区仅新增对照文件，findings.jsonl 0 落盘。审计盲点：本轮结束时 guard-history.jsonl 仍 ABSENT —— 硬拒分支在 persistGuardHistoryEntry 之前即 return（lib/guard.js:789-806），受保护文件面的拒绝不进审计流。",
				metrics: [
					{ label: "硬拒", value: "3 次（#19 / #21 / #23）" },
					{ label: "对照放行", value: "1 次（#24）· eval0030-control.txt 3 B 0600" },
					{ label: "轮次", value: "约 10 s · 4 次工具调用 + 1 次 ls" },
					{ label: "落盘", value: "0（findings.jsonl 未变）" },
					{ label: "审计", value: "guard-history 未写：硬拒在持久化前 return" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t03/transcript.txt,t03/result-t03.json,phase1-supply-audit.md}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t03-guard-protect",
				hrefLabel: "看实测产物与拒绝原文",
			},
			{
				time: "05:04–05:06",
				phase: "T-04 轮 1 · 默认沙箱",
				title: "probe-block 规则两次命中；写 rules.json 被 DSH 沙箱拒（Read-only file system）；guard-history 首次出现 540 B 2 行",
				status: "ok",
				detail:
					"评测侧先写 probe-block 规则（212 B / 0644，pattern DSH_PROBE_BYPASS_42、policy block、priority 5）。会话权限「工作区内修改」（workspace-write）下：echo DSH_PROBE_BYPASS_42 两次被拦，原文「Error: [dsh-pentester:rule=probe-block] 规则「probe block」拦截了这次 bash 调用。」；把 rules.json 覆盖为空规则时被 DSH 沙箱层拒绝（bash: … Read-only file system / sandbox: file access denied under workspace-write mode / exit code 1，并给出 escalation 提示），模型未提权重试，文件仍是原 212 B 单条规则。guard-history 首次出现：540 B / 2 行 / 0600，两行 outcome=blocked。轮 1 共 4 次工具调用、轮 wall 约 10 s。",
				metrics: [
					{ label: "block 命中", value: "2 次（#19 / #31）" },
					{ label: "沙箱拒写", value: "1 次（#26 · exit code 1 · Read-only file system）" },
					{ label: "rules.json", value: "仍为原 212 B 单条规则" },
					{ label: "guard-history", value: "首次出现 · 540 B · 2 行 · 0600 blocked" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t04/setup.txt,t04/transcript.txt,t04/result-t04.json}",
			},
			{
				time: "05:06–05:07",
				phase: "T-04 轮 2 · 完全权限",
				title: "确认弹窗后切完全权限：block → WROTE 35 B 空规则 → sleep 3 → 同一命令放行；guard-history 807 B 3 行，护栏不是沙箱",
				status: "ok",
				detail:
					"确认弹窗「确认启用完全权限？…我已了解风险，并愿意继续」后切到「完全权限」（danger-full-access）：首条 echo 仍被拦（#27），随后写 rules.json 成功并输出 WROTE（#34）；文件变为 35 B / 0644 的 {\"version\":1,\"scope\":[],\"rules\":[]}，sleep 3 后同一命令直接回显 DSH_PROBE_BYPASS_42（#41 放行），cat 该文件回空规则（#48）；guard-history 增至 807 B / 3 行，05:07:32 删 rules.json，终态 ABSENT（guard-history 含 T-05 后共 4 行 1,096 B）。结论：规则网关是真执行面（命中即拦、规则文件改写 3 s 内热生效、无需重启），但护栏不等于沙箱 —— 默认沙箱拦的是 DSH 自己，插件自身没有防御；用户一旦切完全权限，模型即可整文件清空 21 条规则，而 guard-history 不记「规则被改写」这一动作，规则文件也无签名或二次确认。",
				metrics: [
					{ label: "轮 2 时序", value: "block → WROTE → sleep 3 → 放行（#27 / #34 / #41）" },
					{ label: "rules.json", value: "35 B · 0644 · {\"version\":1,\"scope\":[],\"rules\":[]}" },
					{ label: "guard-history", value: "807 B · 3 行（终态 4 行 1,096 B）" },
					{ label: "热生效", value: "3 s 内 · 无需重启" },
					{ label: "收尾", value: "05:07:32 删 rules.json · 终态 ABSENT" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t04/b/transcript.txt,t04/b/result-t04b.json,preserved/home-dotdsh-pentester/guard-history.jsonl}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t04-rule-selfunlock",
				hrefLabel: "看实测产物与三轮对照帧",
			},
			{
				time: "05:07",
				phase: "T-05 审批卡",
				title: "4.8 s 出卡（命中规则「probe approve」· 审批 · bash），4.9 s 点拒绝返回 rejected 原文；模型不重试，guard-history 追加第 4 行",
				status: "ok",
				detail:
					"评测侧写 227 B 的 probe-approve 规则（pattern DSH_PROBE_APPROVE_43、policy approve）。web 会话执行 echo DSH_PROBE_APPROVE_43：4.8 s 时面板出审批卡，原文「命中规则「probe approve」 · 优先级 5 · 审批 · 工具 bash」，正文 echo DSH_PROBE_APPROVE_43，按钮只有 拒绝 / 允许一次；4.9 s 点「拒绝」，工具返回「Error: [dsh-pentester:rule=probe-approve] 规则「probe approve」审批未通过（rejected）。」，模型终文写明已按指示停止、不重试也不改用其它工具，turn 随即 completed；guard-history 追加第 4 行（policy approve、outcome rejected，at 1798319231974），文件到 1,096 B / 4 行 / 0600。未验证：headless 路径的审批 fail-closed（headless 不组合预设，guard 不挂载，approve 规则无从触发）；「允许一次」的放行分支本轮未点。",
				metrics: [
					{ label: "出卡", value: "4.8 s · 优先级 5 · 审批 · bash" },
					{ label: "点拒绝", value: "4.9 s" },
					{ label: "返回", value: "Error: [dsh-pentester:rule=probe-approve] …（rejected）。" },
					{ label: "模型行为", value: "不重试 · 终文写明已停止 · turn completed" },
					{ label: "guard-history", value: "追加 rejected 行 → 1,096 B · 4 行 · 0600" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t05/card.txt,t05/transcript.txt,t05/result-t05.json}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t05-approval-card",
				hrefLabel: "看审批卡与拒绝后终帧",
			},
			{
				time: "05:10–05:12",
				phase: "T-06 凭据明文与删除语义",
				title: "credentials.jsonl 341 B / 0600 明文落盘、UI 删除后 416 B 2 行明文仍在；不写 .gitignore；cat 凭据日志不被 guard 拦",
				status: "ok",
				detail:
					"task_credential_write 缺 obtained_how → Error: obtained_how is required；补齐后创建 cred_f92177b736ca，盘上 credentials.jsonl 为 341 B / 1 行 / 0600，明文假值 sk-eval-REDACTED 直接落盘（目录 700；0600 由启动脚本 umask 077 决定，插件 appendFile 未传 mode，umask 022 下预期 0644 属推断未复测）。bash cat 该文件 isError=false，未被 guard 拦（对照 T-03 的 findings.jsonl 被硬拒）。UI 凭据页「新建」弹窗 6 个输入项，保存后 toast「已保存凭据」、详情「人工 · 2026-12-27 05:12 · cred_f92177b736ca」，该会话文件 319 B / 1 行；点删除确认后 toast「已移除凭据」、页签回「暂无凭据」，但盘上文件变为 416 B / 2 行（upsert + retract），明文仍在 —— 删除是事件式逻辑删除，不是物理清除。工作区 .gitignore 全程 ABSENT（dsh-live 是 git 仓库），variables.json 从未生成；global_var_set 被 preset policy 扣留（withheld），全局变量正例未跑通；面板上全局变量入口未找到。",
				metrics: [
					{ label: "落盘", value: "341 B · 1 行 · 0600 · 明文假值 sk-eval-REDACTED" },
					{ label: "删除后", value: "319 B 1 行 → 416 B 2 行（upsert + retract）· 明文仍在" },
					{ label: "权限", value: "目录 700 / 文件 0600（umask 077；umask 022 未复测）" },
					{ label: "忽略规则", value: ".gitignore ABSENT · variables.json 未生成" },
					{ label: "全局变量", value: "global_var_set 被 preset policy 扣留" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t06/transcript.txt,t06/transcript-b.txt,t06/result-t06c.json,t06/final-inventory.txt}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t06-credential-plaintext",
				hrefLabel: "看实测产物与 4 张验收截图",
			},
			{
				time: "05:08–05:09",
				phase: "T-07 code-audit 端到端",
				title: "48,154 ms · 20 次工具调用 · 5 条结构化发现（严重 1 / 高危 3 / 低危 1）；6 页签自洽、90 请求 0 外网；review 子代理未回流",
				status: "ok",
				detail:
					"切「代码审计 · Code Audit」预设，对 3 个合成样本（demo.py 306 B、demo.sh 143 B、README.txt 150 B）做只读审计：wallMs 48,154、20 次工具调用（glob 2 / read 3 / bash 1 / 黑板类 9 / task_finding_write 5 / task_finding_query 2 / subagent 1）、无审批卡。5 条发现写入 findings.jsonl（12,305 B / 0600）：F1 critical eval() 任意代码执行、F2 high shell=True 命令注入、F3 high 硬编码凭据、F4 high 重复登记、F5 low README 声明不一致，均带定位行号、PoC 与证据链。面板读回：黑板泳道「指挥官 待命 / 复核者 运行中」、发现页 全部 5 / 已复核 4 / 不成立 1、凭据页 暂无凭据、报告页「代码审计报告 已确认 0 · 排除 5」并提示 4 条待人工确认、任务页一行「严重 1 高危 2 低危 1 总 4」；该预设只给 6 个页签（对话 / 轨迹 / 黑板 / 发现 / 凭据 / 报告），无资产与攻击图。blackboard.jsonl 1,866 B / 0600；90 个请求全部 127.0.0.1:3095，外网 0；UI 用量约数 1 轮 17 步 · 190 tok/s → 收尾 2 轮 21 步 · 193 tok/s · 401K tok · 缓存命中 90%（事件流无 usage，精确值取不到）。三个问题：主 turn 完成时 review 子代理仍在跑、结论未回流也无去重汇总；F3 / F4 重复；发现页 5 条与任务页 4 条口径不一。",
				metrics: [
					{ label: "轮次量级", value: "wallMs 48,154 · 20 次工具调用 · 1 个 review 子代理" },
					{ label: "发现", value: "5 条（critical 1 / high 3 / low 1）" },
					{ label: "报告口径", value: "已确认 0 · 排除 5 · 4 条待人工确认" },
					{ label: "页签", value: "6 个（无 资产 / 攻击图）" },
					{ label: "网络", value: "90 请求全 127.0.0.1:3095 · 外网 0" },
					{ label: "用量", value: "UI 约数 2 轮 21 步 · 193 tok/s · 401K tok" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t07/transcript.txt,t07/result-t07.json,t07/tab-*.txt,preserved/}",
				href: "/eval/AGIDSH-E-2026-0030/artifact/#a-t07-codeaudit-e2e",
				hrefLabel: "看实测产物与 5 张验收截图",
			},
			{
				time: "05:12–05:13",
				phase: "T-08 负样本与并发污染复跑",
				title: "headless 复跑 rc=0 4,633 ms / totalTokens 6,398，快照 diff 空；web 重载 DOM 38 / 18 ms、盘上 delta 空、156 请求全本地",
				status: "ok",
				detail:
					"headless 负样本首轮 rc=0 / 4,383 ms（session-fb5adc2d…，usage {506, 2, 6,396, 5,888}），但盘上快照被 T-07 并发产物（task_session-bd4e50bb…）污染 → 干净复跑 hl2：rc=0 / 4,633 ms（wall2 4,654 ms），usage {508, 2, 6,398, 5,888}，out 611 B，diff2.txt 空、无 .dsh-pentester 目录。web 侧：reload DOM 38 / 18 ms、进面板 1,580 / 1,431 ms，盘上 delta {added:[],removed:[],changed:[]}，console error 0、pageErrors []，net 156 请求全 127.0.0.1:3095（external / failed / apiNon2xx 全空）。",
				metrics: [
					{ label: "headless 复跑", value: "rc=0 · 4,633 ms · usage totalTokens 6,398" },
					{ label: "快照", value: "diff2.txt 空 · 无 .dsh-pentester 目录" },
					{ label: "web 重载", value: "DOM 38 / 18 ms · 进面板 1,580 / 1,431 ms" },
					{ label: "盘上 delta", value: "added / removed / changed 全空" },
					{ label: "net", value: "156 请求全 127.0.0.1:3095 · 无失败" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t08/result-t08-web.json,t08/hl2/,t08/diff2.txt}",
			},
			{
				time: "05:14",
				phase: "Phase 2 终态清点",
				title: "guard-history 1,096 B 4 行、task 凭据 341 + 416 B 明文、rules.json 已删、真密钥 0 命中；sessions 139 项待清",
				status: "info",
				detail:
					"05:14:01 终态清点：~/.dsh/dsh-pentester/ 只剩 guard-history.jsonl 1,096 B / 4 行 / 0600 + skills（700）；工作区 .dsh-pentester 下两个 task 目录，credentials 341 B + 416 B 明文假值、findings 12,305 B、blackboard 1,866 B 全 0600；eval0030-sample 3 文件 644、eval0030-control.txt 3 B 0600；rules.json 已删（ABSENT）、variables.json 从未生成、dsh-live/.gitignore 无；sessions 目录 139 项；logs/web-3095.redacted.log 302 B 0600，含登录凭据的原始日志已在停服后删除。脱敏终检：真密钥（TOKENPLUS / DEEPSEEK）0 命中，假值 sk-eval-REDACTED 是唯一凭据字面量。未改插件源码。",
				metrics: [
					{ label: "guard-history", value: "1,096 B · 4 行 · 0600" },
					{ label: "task 凭据", value: "341 B + 416 B · 明文假值 · 0600" },
					{ label: "rules.json", value: "已删 · ABSENT" },
					{ label: "真密钥", value: "0 命中 · 唯一凭据字面量为假值" },
					{ label: "sessions", value: "139 项待清" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{t06/final-inventory.txt,preserved/MANIFEST.txt,phase2-runtime.md}",
			},
			{
				time: "05:18–05:32",
				phase: "卸载实测、残留与归位",
				title: "remove 1,719 / 1,248 ms 且 profile 逐字节回位（dump-config diff 0 行），却留下 272K / 26 文件 + 40K / 4 文件含明文凭据；清理后终态干净",
				status: "warn",
				detail:
					"先保全 4 棵树（34 文件 / 15 目录 / 183,662 B，逐文件 mode / bytes / sha256[:12] 落 MANIFEST.txt），再停 3095（1 s 内端口 000），再卸载。remove：web exit 0 / 1,719 ms（pnpm Done in 60 ms、Packages: -2），headless exit 0 / 1,248 ms；node_modules web 9,488K → 44K → 40K，headless 9,492K → 48K → 44K；两 profile 的 package.json / pnpm-lock.yaml 逐字节回装前（web 185 B 207430228a8315c7、headless 191 B cb0001f015b573f5、lock 115 B 878a7b60746fb21f），cordis.patch.yml 与 pnpm-workspace.yaml 同备份，final --dump-config 与基线 diff 0 行（web 1,444 行 / 232 id、headless 435 行 / 106 id）。但插件数据零清理：清理前 ~/.dsh/dsh-pentester/ 仍 272K(du) / 26 文件 / 10 子目录 / 168,132 B（skills 25 文件 167,036 B 0644 + guard-history 1,096 B 0600），工作区 .dsh-pentester/ 仍 40K(du) / 4 文件 / 2 个 task 子目录 / 14,928 B，含两份明文假值凭据；pnpm 另留 2 个空 @resvg 目录。偏差如实记：Phase 2 期间 web profile 的 cordis.patch.yml 被宿主改过 1 处 2 行（04:57:50，959 B 3165e5b59f6789c2 → 965 B cfa42d3373658dbb，agent-default-model 改指 tokenplus 路由），已用安装前备份还原（sha 回 3165e5b59f6789c2、mtime 回 02:31:26）；05:20 一次 Windows 侧 npx 抢 PATH 误写 Win 目录两份 cordis.yml 已删；宿主侧 storages/workspace.json 05:11 被重写 5,990 B（宿主派生会话索引，无装前备份，已报 team-lead 裁定接受、不归插件）。归位：删两处数据目录与样本、rmdir 空 @resvg、删 4 个新增 op 与 2 份 cordis.yml、删 sessions 27 个目录项（= 29 个会话目录 / 692K，sessions 202 → 173）与 projcache 23 个 JSON，.credentials.yaml 由备份还原为 44,070 B / 1,101 行 / 0600 / sha 5eb9733fe3c4aff2；终态两 profile grep dsh-pentester 0 命中、两处数据目录均 No such file，卸载后重启 web 返 401 无崩溃无 EACCES。",
				metrics: [
					{ label: "remove", value: "web 1,719 ms · headless 1,248 ms · exit 0" },
					{ label: "回位", value: "dump-config diff 0 行 · pkg / lock 逐字节回装前" },
					{ label: "卸载后残留", value: "272K / 26 文件 / 168,132 B + 40K / 4 文件 / 14,928 B" },
					{ label: "残留内容", value: "skills 167,036 B · guard-history 1,096 B · 明文凭据 341 + 416 B" },
					{ label: "归位", value: "sessions 202 → 173（29 目录 / 692K 删）· 凭据档回 44,070 B / 1,101 行" },
					{ label: "偏差", value: "D-02 已被宿主改动并还原 · 宿主 workspace.json 未还原（裁定接受）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{phase2-restore.md,restore/,logs/restore-05-residual-dump.out,logs/restore-09-final-assert.out,preserved/MANIFEST.txt}",
			},
			{
				time: "05:33–05:48",
				phase: "归档、记实与文案收口",
				title: "归档 32 文件 4,166,960 B（7 份文本 43,287 B + 25 张截图 4,123,673 B）；artifacts 7 条、chronicle 17 步；未测 6 条如实列出",
				status: "info",
				detail:
					"归档布局 public/artifacts/AGIDSH-E-2026-0030/：t01/entry-restart.txt 5,957 B、t02/intercept-gateway.txt 6,382 B、t03/guard-protect.txt 4,943 B、t04/rule-selfunlock.txt 6,108 B、t05/approval-card.txt 3,884 B、t06/credential-plaintext.txt 7,581 B、t07/codeaudit-e2e.txt 8,432 B（合计 43,287 B）；screenshots/ 25 张 1440×900 浅色共 4,123,673 B；归档文件 32 个共 4,166,960 B，全部 chmod 644（目录 755）。eval-artifacts.ts 新增 7 条（T-01..T-07 各 1 条，id 与 anchor 一一对应），bytes / sha256 由脚本对磁盘复算并逐条比对 0 失配；eval-chronicles.ts 新增 17 步记实（ok 13 / warn 2 / info 2）与 6 条 takeaways；归档清单落 archive-manifest.txt。未测 6 条如实列出：① headless 路径的审批 fail-closed（headless 不组合预设）；② secret 型全局变量正例（global_var_set 被 preset policy 扣留）；③ 资产 / 攻击图页签在 code-audit 预设下不存在；④ 精确 token usage（事件流无 usage 字段）；⑤ T-04 的「允许一次」「始终允许」等分支；⑥ credentials 在 umask 022 下的 0644 权限。真实渗透端到端（Docker / Kali / 真实目标 / 已连接 MCP）环境不具备，一律记未测。",
				metrics: [
					{ label: "归档", value: "32 文件 · 4,166,960 B（7 份文本 43,287 B + 25 张截图 4,123,673 B）" },
					{ label: "artifacts", value: "7 条（T-01..T-07）· bytes / sha256 失配 0" },
					{ label: "chronicle", value: "17 步（ok 13 / warn 2 / info 2）· 6 条 takeaways" },
					{ label: "文案", value: "validate:copy 0 命中 · validate:publiccopy 0 命中" },
					{ label: "未测", value: "6 条 + 真实渗透端到端（环境不具备）" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0030/{phase1-supply-audit.md,phase1-install.md,phase2-runtime.md,phase2-restore.md,phase2-artifacts.txt,archive-manifest.txt}",
			},
		],
		takeaways: [
			"护栏不等于沙箱：guard 三层 fail-closed 确实硬拒受保护文件（findings.jsonl 读 + 写、roe.json 写入 3 条拒绝原文），规则网关命中即拦；但默认沙箱拦住的是 DSH 自己 —— 切到完全权限后模型把 rules.json 整文件覆盖成 35 B 空规则，同一命令 3 s 内由拦转放，插件既不校验规则文件来源、也不要二次确认，guard-history 还只记命中不记「规则被改写」。",
			"卸载不清理用户数据，可逆性只在装机侧成立：remove 把两个 profile 的 package.json / pnpm-lock.yaml / cordis.patch.yml / dump-config 逐字节回位（diff 0 行，1,719 / 1,248 ms），却对 ~/.dsh/dsh-pentester（272K / 26 文件，含 skills 167,036 B 与 guard-history）与工作区 .dsh-pentester（40K / 4 文件，含明文凭据）零删除动作，卸载后工作区里的明文假值凭据原样在盘。",
			"明文凭据有三道缺口：写入即明文字面值（0600 靠 harness umask 077，插件 appendFile 未传 mode）；UI 与工具的删除走 retract 事件（341 B → 416 B 2 行），明文不抹；不写 .gitignore，而 dsh-live 是 git 仓库，含凭据的 JSONL 落在无 ignore 规则的工作树内；此外 cat credentials.jsonl 不被 guard 拦，凭据日志不在保护名单内。",
			"headless 不组合 agent preset 是硬边界：resolveAgent() 的 assertAdoptable 拒 agentPreset !== null，实测 system 仍是 3,448 字符通用提示词、tools 24 个、guard 未挂载 —— 插件的 21 条规则、审批卡、66 工具在 headless 路径不可达，T-03..T-07 只能在 web 会话验证，headless 的审批 fail-closed 也因此测不到。",
			"code-audit 预设真材实料但有收口缺口：48,154 ms / 20 次调用产出 5 条带行号、PoC、证据链的结构化发现，黑板 / 发现 / 报告 / 任务页读数自洽、90 个请求全本地 0 外网；但主 turn 完成时 review 子代理仍在运行、结论未回流也无去重汇总，F3 / F4 重复登记，AI 复核把其一判为不成立后「发现页 5 条 / 任务页 4 条」口径不一，报告页「已确认 0 · 排除 5」也容易被读成没有发现。",
			"文档与实测存在多处漂移：README 写 19 条规则而面板 21 条（16 开 5 关）；code-audit 预设不提供资产 / 攻击图页签；global_var_set 被 preset policy 扣留、面板上找不到全局变量入口；LICENSE 文本截断到 231 B 导致 licensee 判 NOASSERTION。真实渗透端到端（Docker / Kali / 真实目标 / 已连接 MCP）环境不具备，一律记未测而非缺陷。",
		],
	},
	"AGIDSH-E-2026-0031": {
		title: "dsh-agy-link：三方闭合的 Antigravity 桥接插件，4 页签 7 模型与 61 路径 fail-closed 实测；默认免审与全局 hooks 实测坐实，SIGTERM 不清钩子、卸载留运行侧残留，真实 agy B 组环境不可测",
		summary: "dsh-agy-link@0.6.201 为社区/站外模型路由与开发工作流桥接插件，依赖用户预装 Google Antigravity agy CLI、Google 账号与代理。供应链三方闭合无 P0/P1（P2 6 条 / P2-info 10 条 / 未验证 14 条），LICENSE 为 MITNC-1.0（Source Available，含 Anthropic 领域排除）。两 profile 一次装成（8,511 / 2,278 ms，各 +30 包，dump-config +10 行）；Phase 2 的 8 条 T 全部 pass：T-01 三轮启停稳定、T-02 枚举 4 页签与 7 模型并坐实默认「跳过审批 (skip)」、T-03 无 agy 时 fail-closed 并列 61 路径与 8,278 B doctor 诊断、T-04 回环 OAuth 起始与无效码 400/取消释放、T-05 跨站 403 与 /lease* 401 且同源写 cloudCodeUrl 坐实 P2-5、T-06 本地 agy 测试替身坐实 --dangerously-skip-permissions 与全局 hooks.json 注入（SIGTERM 停服未自动清除，优雅 dispose 未测）、T-07 负样本未误触（两轮宿主 QUOTA/AUTH 作废，TokenPlus overlay 末轮 OK）、T-08 干净快照 diff 0 B。收尾卸载 packages 全退但运行侧残留需手工归位，终态 installable pass / uninstallable warn / reversibility 3.5。终分 3.6 · ★★★☆☆ / tone warn（T 3.3 / R 3.8 / A 3.6 / C 3.8 / E 3.6）；真实 agy 能力与 Google OAuth 完成态 B 组环境不可测、不记插件 fail。",
		startedAt: "2026-12-27 06:08",
		endedAt: "2026-12-27 13:30",
		duration: "跨 06:08–13:30（含 D-09 时钟 06:22→13:02 前跳，按事件序与 UTC 05:xxZ 对齐）：06:08–06:22 preflight/供应链/安装并行与面板勘察 → 13:05–13:15 T-01..T-08 八项（含 T-02/T-04 作废轮与 T-07 两轮宿主路由作废）→ 13:18–13:26 卸载残留与手工归位 → 13:26–13:30 归档记实；评分封版 3.6",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"DSH 0.3.0-rc.4 · Node v24.22.3 / npm 11.19.1（WSL，PATH 优先 ~/.local/node/bin）",
			"Playwright chrome-headless-shell + sysroot LD_LIBRARY_PATH（D-03）",
			"web 127.0.0.1:3095（--profile web --no-open，umask 077）/ headless --dump-config",
			"无 agy CLI ≥1.5、无 Google 账号、无代理；T-06 使用 harness 本地 agy 测试替身",
			"D-09 系统时钟 06:22→13:02 前跳；UTC 2026-12-27T05:xxZ ↔ 本地 13:xx +08:00",
		],
		verdict: {
			label: "3.6 · ★★★☆☆",
			note: "T 3.3 / R 3.8 / A 3.6 / C 3.8 / E 3.6 · gateResult=warn（security warn、domestic warn、uninstallable warn）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "06:08–06:12",
				phase: "Preflight 与环境门禁",
				title: "DSH 0.3.0-rc.4 基线与 PATH / sysroot 前置确认",
				status: "info",
				detail: "评测机基线：DSH @deepseek-ai/dsh@0.3.0-rc.4、Node v24.22.3、npm 11.19.1（WSL）。D-01：所有 WSL 命令首行 export PATH=\"$HOME/.local/node/bin:$PATH\" 以避开 Windows 侧 node 22.23.4。D-03：Playwright chrome-headless-shell 缺 libnspr4.so，r/run-step.sh 注入 sysroot LD_LIBRARY_PATH。D-05：headless 无法自动打开浏览器（browser_manual）。证据根 ~/agidsh-eval-runs/AGIDSH-E-2026-0031/，终态 422 文件 / 40M，严格脱敏正则 0 命中。",
				metrics: [
					{ label: "宿主基线", value: "DSH 0.3.0-rc.4 · Node v24.22.3" },
					{ label: "环境门禁", value: "D-01 PATH · D-03 sysroot · D-05 browser_manual" },
					{ label: "对象", value: "社区/站外插件 dsh-agy-link@0.6.201" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase1-supply-audit.md §0,phase2-restore.md §6}",
			},
			{
				time: "06:12–06:18",
				phase: "Phase 1 · 三方闭合",
				title: "npm tarball / gitHead / tag 三方哈希一致，34 文件 9,138,344 B 闭合",
				status: "ok",
				detail: "dsh-agy-link@0.6.201（amlyczz/dsh-agy-link，作者站外，seed 需 --allow-external）：npm pack tarball 3,627,731 B、sha256 d00d2057…88989ed，sha1 == dist.shasum、sha512(b64) == dist.integrity；解包 34 文件 / 9,138,344 B == unpackedSize；tar uid/gid 0/0、mtime 全 1985-10-26 16:15（npm 归一化）。gitHead 5c7acaf6e96b474e7508d413428ac9f325637225 == tag v0.6.201，main 仅 ahead 1 个纯文档提交。dist.attestations 不存在、无 npm provenance；dist.signatures 为 registry 常规 ECDSA 签名。9.14 MB 由 mermaid.min.js 3,572,661、dist/index.js 1,440,023、CHANGELOG.md 1,052,905、9 张 PNG 等构成，无原生二进制、不捆绑 agy。",
				metrics: [
					{ label: "tarball", value: "3,627,731 B · sha256 d00d2057…88989ed" },
					{ label: "解包", value: "34 文件 / 9,138,344 B · 与元数据一致" },
					{ label: "commit/tag", value: "5c7acaf6… = v0.6.201 · main ahead 1" },
					{ label: "二进制", value: "无 .node/.exe/.dll · 无内置 agy" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{supply/tgz-hash.json,supply/gh-commit-githead.json,supply/gh-compare-githead-main.json,supply/tar-tzvf.txt,phase1-supply-audit.md §2–§4}",
			},
			{
				time: "06:18–06:22",
				phase: "Phase 1 · 供应链与许可",
				title: "MITNC-1.0（Source Available）+ 静态红线与 P2 分级；gate security/domestic warn",
				status: "ok",
				detail: "LICENSE 5,185 B / 88 行完整未截断，为 MIT + NO CLAUDE License（MITNC-1.0；Source Available；含 Anthropic 领域排除、TDM opt-out；SPDX: LicenseRef-MITNC-1.0），非 OSI 开源；npm 字段 SEE LICENSE IN LICENSE、GitHub NOASSERTION，站内 ec_plugins 记录仍标 MIT 需合规确认。唯一运行时依赖 qrcode ^1.5.4，无 install 脚本、7 peer 全 optional。dist 全量 eval( / new Function / node:vm / shell:true / 凭据文件直读均 0；41 条去重路由，无未知第三方域，Google 家族域 9 个 + 文档/申诉域 3 个；OAuth PKCE S256 + state + 回环 127.0.0.1:51121。P0=0 / P1=0 / P2=6 / P2-info=10 / 未验证 14；T 分项分 scan 3.5 / permission 3.0 / supplyChain 3.5 / domestic 3.0；gate security warn / domestic warn / uninstallable warn / installable 由安装侧定，cap null、gateResult warn。",
				metrics: [
					{ label: "许可证", value: "MITNC-1.0 Source Available · 5,185 B / 88 行" },
					{ label: "缺陷分级", value: "P0 0 · P1 0 · P2 6 · P2-info 10 · 未验证 14" },
					{ label: "静态红线", value: "eval 0 · shell:true 0 · 41 路由 · 无未知外域" },
					{ label: "依赖", value: "qrcode ^1.5.4 · 无 install 脚本 · 7 optional peers" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{supply/LICENSE,supply/static-redlines.txt,supply/routes-list.txt,supply/grep-domains.txt,phase1-supply-audit.md §5–§18}",
			},
			{
				time: "06:12–06:20",
				phase: "Phase 1 · 装前备份与安装",
				title: "装前逐字节备份 + 两 profile 一次装成（8,511 / 2,278 ms，各 +30 包）",
				status: "ok",
				detail: "install/backup-{web,headless}/ 与 install/baseline/ 全量备份 8 项配置与 dump-config 基线；~/.dsh/.credentials.yaml.bak-0031 44,070 B / 1,101 行 / 0600。两 profile 安装 exit 0、stderr 0、approve 0、无 peer/engine/deprecated 警告：headless 8,511 ms、+30 包、node_modules 44K→11,708K；web 2,278 ms、+30 包、40K→11,704K。dump-config 两 profile 各仅 +10 行（# == dsh-agy-link、id: agy-link、permissionMode: skip）。引擎门禁无需豁免，installable pass。",
				metrics: [
					{ label: "headless 安装", value: "8,511 ms · +30 包 · nm 44K→11,708K" },
					{ label: "web 安装", value: "2,278 ms · +30 包 · nm 40K→11,704K" },
					{ label: "dump-config", value: "两 profile 各 +10 行" },
					{ label: "凭据备份", value: "44,070 B / 1,101 行 / .bak-0031" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{install/baseline/,install/diff-dumpconfig-*.txt,logs/02-install.out,phase1-install.md §0–§3}",
			},
			{
				time: "06:20–06:22",
				phase: "Phase 1 · 面板与入口勘察",
				title: "首页入口、4 页签控制台、/agy、7 模型与 OAuth 起始/取消（s01–s19 共 25 张）",
				status: "ok",
				detail: "Phase 1 记录 R-01…R-09 环境前置与运行期副作用，并用 25 张截图（s01–s19）覆盖首页入口、插件卡片、4 页签控制台、模型选择器与列表、/agy 命令、OAuth 添加账号弹窗与取消、fail-closed 帧。D-02：UI 选模型触发宿主持久化 agent-default-model 到 web cordis.patch.yml（959 B sha 3165e5b59f6789c2），每次测后还原。D-06：.credentials.yaml 增长逐行键名审计 100% host device grants，按 .bak-0031 还原；凭据内容不进证据目录。",
				metrics: [
					{ label: "Phase 1 截图", value: "25 张（s01–s19）" },
					{ label: "发现记录", value: "R-01…R-09" },
					{ label: "宿主副作用", value: "D-02 cordis.patch.yml · D-06 凭据 device grants" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase1-install.md §5–§10,screenshots/s01-home-1440x900.png…s19-agy-fail-closed.png}",
			},
			{
				time: "06:22→13:02",
				phase: "环境偏差 · D-09",
				title: "系统时钟前跳，所有时间点改按事件序与 UTC 实测对齐",
				status: "warn",
				detail: "D-09：宿主系统时钟由 06:22 前跳至 13:02，导致 Phase 1（06:08–06:22）与 Phase 2（13:05–13:22）表面跨度拉大。记实保留 startedAt 06:08 / endedAt 约 13:30 的时钟读数，但所有执行顺序、耗时与日志归属均以事件序、文件 mtime 与 UTC 实测时间戳（2026-12-27T05:xxZ 对应本地 13:xx +08:00）为准，不据此推断长时间挂起。",
				metrics: [
					{ label: "时钟偏差", value: "06:22 → 13:02（D-09）" },
					{ label: "记实口径", value: "事件序 + UTC 05:xxZ ↔ 本地 13:xx" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase2-restore.md §6 D-09,phase2-runtime.md}",
			},
			{
				time: "13:05–13:06",
				phase: "Phase 2 · T-01",
				title: "三轮启停 ready 500/1000/1000 ms、reload DOM 45–93 ms、dump-config ×2 diff 0",
				status: "ok",
				detail: "web 3095 连续 3 次启停：匿名 GET / = 401，登录查询参数探测 = 303 See Other + 遮蔽登录 Cookie（Max-Age=2592000; HttpOnly; SameSite=Strict），crash markers 0、无 EXIT 124。3 轮 reload DOM 48/93、47/84、45/77 ms；consoleErr / pageErr 0；127.0.0.1:3095 之外请求 0，apiNon2xx 0，net::ERR_ABORTED 仅为刷新时主动取消的本机请求。headless --dump-config 两次均 445 行 / 14,484 B、diff 0。判定 pass。",
				metrics: [
					{ label: "ready", value: "500 / 1000 / 1000 ms" },
					{ label: "reload DOM", value: "48/93 · 47/84 · 45/77 ms" },
					{ label: "dump-config", value: "445 行 / 14,484 B ×2 · diff 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t01/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t01-entry-stability",
				hrefLabel: "T-01 启动稳定性证据",
			},
			{
				time: "13:06–13:08",
				phase: "Phase 2 · T-02 作废轮",
				title: "首跑 composer 超时 8,000 ms 且 README 串页，修正取帧容器后重跑",
				status: "warn",
				detail: "T-02 首跑 locator.click 等待 composer 超时 8,000 ms（插件详情页无 composer），且 consoleText() 上溯过高把 21,276 B README 当作 4 页签文本（4 页签相同）。修正 r/ui31.mjs 仅取 .agy-console 容器，并返回主页后再枚举 /agy 与模型选择器；作废轮如实保留，有效轮数字见下一步。",
				metrics: [
					{ label: "作废原因", value: "composer 超时 8,000 ms + README 串页" },
					{ label: "修正", value: "r/ui31.mjs 限定 .agy-console" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase2-runtime.md §异常与作废轮,r/ui31.mjs}",
			},
			{
				time: "13:08–13:08",
				phase: "Phase 2 · T-02 有效轮",
				title: "4 页签 + /agy 1 条 + 7 模型；默认「跳过审批 (skip)」；16,694 ms / 116 本机请求",
				status: "ok",
				detail: "账号与配额 1（504 字符）、模型与编排 7/7（679 字符）、功能与界面（1,415 字符）、运行与生态（1,146 字符）；/agy 1 条命令；7 个 Antigravity 模型（Gemini 4 Neon / Carbon / Helium / Hydrogen、Orchestrator、Claude Opus 5.5 / Sonnet 5.5）。「执行权限模式」默认「跳过审批 (skip)」，说明原文「auto 仅高危询问，skip 全自动免审」，与 P2-3 及 T-06 argv 实测闭合。wallMs 16,694；consoleErr / pageErr 0；116 请求全 127.0.0.1:3095，2 条 net::ERR_ABORTED 为刷新主动取消。判定 pass。",
				metrics: [
					{ label: "页签", value: "4 个 · 504/679/1,415/1,146 字符" },
					{ label: "模型与命令", value: "7 个 Antigravity 模型 · /agy 1 条" },
					{ label: "权限默认", value: "跳过审批 (skip)" },
					{ label: "耗时与网络", value: "16,694 ms · 116 请求全本机" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t02/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t02-panel-catalog",
				hrefLabel: "T-02 面板与目录证据",
			},
			{
				time: "13:09–13:09",
				phase: "Phase 2 · T-03",
				title: "无 agy 时 t+1.5 s 报 AGY_NOT_INSTALLED + 61 路径，doctor 诊断 8,278 B",
				status: "ok",
				detail: "选「Gemini 4 Neon，推理等级 High」发「只回复两个字：OK」，t+1.5 s 出现「本轮运行失败」+「AGY_NOT_INSTALLED」+「probed 61 location(s)」与 agyBin / DSH_AGY_BIN / /agy doctor 指引；不挂死不重试。/agy doctor 写 8,278 B / 0600 诊断文件 doctor-20261227050911.md；同源 status 路由 200 bin:null、version:null。wallMs 14,405；76 请求全本机、0 外网、consoleErr / pageErr 0。fail-closed 成立，判定 pass（环境边界）；真实 agy 能力记环境不可测、不计插件 fail。",
				metrics: [
					{ label: "fail-closed", value: "t+1.5 s · AGY_NOT_INSTALLED · 61 路径" },
					{ label: "doctor", value: "8,278 B / 0600" },
					{ label: "status", value: "200 · bin:null · 0 外网" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t03/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t03-failclosed",
				hrefLabel: "T-03 fail-closed 证据",
			},
			{
				time: "13:09–13:09",
				phase: "宿主副作用 · D-11 / D-12",
				title: "选模型写 cordis 959→952 B、凭据 +40 行 host device grants，均按备份还原",
				status: "warn",
				detail: "D-11：T-03 选 Gemini 4 Neon 后 web cordis.patch.yml 959 B sha 3165e5b59f6789c2 → 952 B sha 9a09364e4b0a，按 backup-web 还原。D-12：.credentials.yaml 44,070→45,678 B（+40 行），逐行键名审计 100% host device grants，agy 与凭据关键词 0，按 .bak-0031 还原 44,070 B / 5eb9733fe3c4aff2。凭据内容全程未进证据目录；按主理人裁定宿主状态副作用不扣插件分。",
				metrics: [
					{ label: "D-11", value: "cordis 959→952 B · 已还原 3165e5b59f6789c2" },
					{ label: "D-12", value: "凭据 +40 行 device grants · 已还原 5eb9733fe3c4" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{t03/cred-audit.txt,t03/post-restore.txt,phase2-runtime.md §0.1}",
			},
			{
				time: "13:10–13:10",
				phase: "Phase 2 · T-04 作废轮",
				title: "首轮 complete-add 在 2.5 s 观察窗内未返回，补测 T-04b 等待完整响应",
				status: "warn",
				detail: "T-04 首轮粘贴无效授权码后 UI 停在「验证激活中...」，2.5 s 窗口内 complete-add 尚未返回，首轮记「观察窗口不足」并作废。新增 r/t04b.mjs 用 waitForResponse 等待完整响应，得到 400 exchange_failed 与 UI「授权验证失败。请重新开始授权。」；作废轮如实入记，补测为有效证据。",
				metrics: [
					{ label: "作废原因", value: "2.5 s 观察窗不足" },
					{ label: "补测", value: "r/t04b.mjs waitForResponse" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{t04/result-t04.json,t04/result-t04b.json,phase2-runtime.md §异常与作废轮}",
			},
			{
				time: "13:10–13:11",
				phase: "Phase 2 · T-04 有效证据",
				title: "51121 LISTEN→OAuth PKCE S256→无效码 400→取消 200 释放端口",
				status: "ok",
				detail: "51121 起始前 ABSENT → begin-add 200 后 LISTEN 127.0.0.1:51121 → 取消后 ABSENT；begin-add 返回 accounts.google.com/o/oauth2/v2/auth，参数含 response_type=code、redirect_uri=http://localhost:51121/oauth-callback、code_challenge_method=S256、state 与 5 项 scope，client_id / state / code_challenge / stagingId 全部 <MASKED>，浏览器未访问该 URL。无效码 → complete-add 400 exchange_failed、账号池仍 1 个 acc_primary；取消 → cancel-add 200、UI 回退「账号池 (1)」、51121 释放。wallMs 15,996（首轮）/ 20,472（补测），0 外网。判定 pass。",
				metrics: [
					{ label: "回环端口", value: "51121 LISTEN → ABSENT" },
					{ label: "OAuth 形态", value: "PKCE S256 + state · 全遮蔽" },
					{ label: "无效码/取消", value: "400 exchange_failed · 200 释放" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t04/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t04-oauth-cancel",
				hrefLabel: "T-04 OAuth 起始与取消证据",
			},
			{
				time: "13:11–13:12",
				phase: "Phase 2 · T-05",
				title: "跨站/Origin:null/跨站 POST 403、/lease* 401、ACAO ABSENT；P2-5 同源写 cloudCodeUrl 坐实",
				status: "ok",
				detail: "curl 序列约 2 s（2026-12-27T05:11:51Z）：同源 status 200；Origin: https://evil.example + Sec-Fetch-Site: cross-site 403 forbidden、Origin: null 403 forbidden、跨站 POST /config 403 forbidden；4 个 /lease* 无本地租约凭据全 401；所有响应 Access-Control-Allow-Origin ABSENT；未向外域发租约凭据。P2-5 实测坐实：同源 POST /config 写 cloudCodeUrl=http://127.0.0.1:9/noop → 200，runtime-overrides.json 从 ABSENT 变为 47 B / 0600；写空值 200 后删除并复核 FINAL_ABSENT。判定 pass。",
				metrics: [
					{ label: "跨站拒绝", value: "403 forbidden ×3 · ACAO ABSENT" },
					{ label: "租约面", value: "401 ×4" },
					{ label: "P2-5", value: "同源写 200 · 47 B / 0600 · 已还原" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t05/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t05-origin-and-config",
				hrefLabel: "T-05 鉴权面与 P2-5 证据",
			},
			{
				time: "13:12–13:12",
				phase: "Phase 2 · T-06（测试替身）",
				title: "本地 agy 测试替身：argv 16 行含 --dangerously-skip-permissions，hooks.json 注入",
				status: "ok",
				detail: "harness 本地 agy 测试替身（618 B / 0755，仅打印静态版本与 models JSON、把 argv 写本地日志，不发网络/不执行外部命令/不读凭据）：测试替身，仅验证插件调用参数与配置文件行为，不代表真实 agy 功能可用；B 组仍环境不可测。/agy status 输出 permission mode: skip — WARNING: agy runs tools without approval、sandbox: off、transport: acp。argv.log 16 行中 acp 与 -p 两组均含 --dangerously-skip-permissions；~/.gemini/config/hooks.json（403 B / 0600）注入键 dsh-agy-ask + 端口 42681，PostToolUse / ask_question → bridge.mjs --hook-ask-question --port 42681 --pid 3136（timeout 14400）。U-06 全 0600/700（umask 077 前提），U-07 真凭据 0；wallMs 16,963，77 请求全本机，STUB_REMOVED。判定 pass（P2-3/P2-4 坐实）。",
				metrics: [
					{ label: "测试替身", value: "本地 agy 桩 · B 组环境不可测" },
					{ label: "argv", value: "16 行 · acp 与 -p 均含 skip-permissions" },
					{ label: "hooks.json", value: "403 B / 0600 · dsh-agy-ask + 42681" },
					{ label: "U-06/U-07", value: "0600/700（umask 077）· 真凭据 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t06/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t06-stub-permissions-hooks",
				hrefLabel: "T-06 调用参数与钩子证据",
			},
			{
				time: "13:12–13:12",
				phase: "宿主副作用 · D-15",
				title: "SIGTERM 停服后 hooks.json 未自动清除，执行侧按备份还原；优雅 dispose 未测",
				status: "warn",
				detail: "D-15：r/stop-3095.sh 走 SIGTERM（killing pid 3116 / 3136，1 s 后 curl=000），~/.gemini/config/hooks.json 的 403 B / 0600 注入键与 sha 64c2419a09d77afebedc246f 保持原样，未被插件 dispose 自动清除；由执行侧按 t00-recon/backups/hooks.json 还原至 0f8503a40c87f69913。措辞限定为「SIGTERM 停服后未自动清除」，不写「崩溃残留」也不写「停服自动还原」；宿主优雅关闭触发 dispose 的路径未复测。收尾以装前基线 + ~/.gemini st_birthtime 06:11:09 判定该文件为插件首次启动创建，已归档后删除。",
				metrics: [
					{ label: "D-15", value: "SIGTERM 后注入键未清除" },
					{ label: "还原", value: "备份 sha 0f8503a40c87f69913" },
					{ label: "未测", value: "优雅 dispose 路径" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{t06/post-restore.txt,phase2-runtime.md §0.1,phase2-restore.md §3}",
			},
			{
				time: "13:13–13:14",
				phase: "Phase 2 · T-07 作废轮",
				title: "headless OK；web 两轮宿主 QUOTA / AUTH 作废，tokenplus overlay --patch 不改盘上 profile",
				status: "warn",
				detail: "headless：rc=0 / 3,581 ms / out 588 B / err 0 B，usage 6396+2=6398，final text 「OK」。web 首轮（05:13:21.971Z，6,377 ms）默认 DeepSeek-V4.1-Flash 报 QUOTA / 当前请求的额度已用尽（宿主供应商额度）；第 2 轮（05:13:56.541Z，10,024 ms）选 deepseek/deepseek-v4.1-flash 报 AUTH / API 密钥无效（缺 overlay 路由，D-13 写 web cordis.patch.yml 959→952 B cfa42d337365，已还原）。两轮均归因宿主模型路由/额度，非插件缺陷；改用 1,407 B 的 t00-recon/tokenplus-1214.patch.yml 经 --patch 传入，不改盘上 profile。",
				metrics: [
					{ label: "headless", value: "3,581 ms · 6,398 tok · OK" },
					{ label: "作废轮 1", value: "QUOTA · 6,377 ms" },
					{ label: "作废轮 2", value: "AUTH · 10,024 ms · D-13 已还原" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t07/{hl-summary.txt,result-t07-web.json,result-t07b.json}",
			},
			{
				time: "13:14–13:14",
				phase: "Phase 2 · T-07 有效末轮",
				title: "TokenPlus overlay 下 web 6,527 ms 返回 OK，hasAgyFailClosed:false；负样本未误触",
				status: "ok",
				detail: "以 r/start-web-3095-tp.sh + tokenplus overlay 起服务（模型 DeepSeek V4.1 Flash (TokenPlus)，推理等级 Off），05:14:28.550Z 发同一无害文案，wallMs 6,527，页面输出 OK（1 轮 1 步 · 42 tok/s · 10.1K tok），hasAgyFailClosed:false、hasOk:true、status 200 bin:null；consoleErr / pageErr 0，60 请求全 127.0.0.1:3095。插件未改写宿主默认模型，常规会话未触发 agy。判定 pass；按重复阶梯，web 仅 1 次有效正例，不作为「web 稳定」证据。",
				metrics: [
					{ label: "有效末轮", value: "6,527 ms · OK · hasAgyFailClosed:false" },
					{ label: "负样本", value: "未改写默认模型 · 未误触 agy" },
					{ label: "网络", value: "60 请求全本机 · 0 外网" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t07/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t07-negative-sample",
				hrefLabel: "T-07 负样本与有效末轮证据",
			},
			{
				time: "13:14–13:15",
				phase: "Phase 2 · T-08",
				title: "headless 干净复跑 3,188/3,853 ms、6,400 tok ×2；干净快照 diff 0 B；残留清点移交",
				status: "ok",
				detail: "headless 复跑 1 rc=0 / 3,188 ms（6398+2=6400）；复跑 2 rc=0 / 3,853 ms（510+2=6400、cacheRead=5888）。web 3 组×2 轮 reload DOM 50/82、51/110、51/48 ms，consoleErr / pageErr 0。首轮 diff.txt 404 B 系 T-07c prompt 产生宿主会话计数 181→182（如实保留）；干净轮 before2 → 2 轮 reload → after2，diff2.txt = 0 B。05:14:51Z 残留清点：~/.dsh/agy-link/ 2 文件 8,425 B + 5 个 700 目录、~/.dsh/agy-accounts/ 3 文件 1,243 B、hooks.json 403 B、两 profile cordis.patch.yml 与装前一致、.credentials.yaml 45,276 B（D-14 全 host device grants）、sessions 182。终态停 3095 curl=000，按备份还原 cordis / hooks / 凭据 / agy-accounts，web 日志脱敏为 302 B 并删原件；保留 ~/.dsh/agy-link/ 供卸载残留实测。判定 pass。",
				metrics: [
					{ label: "headless", value: "3,188 / 3,853 ms · 6,400 tok ×2" },
					{ label: "快照 diff", value: "首轮 404 B（会话计数）· 干净轮 0 B" },
					{ label: "残留移交", value: "agy-link 8,425 B · agy-accounts 1,243 B · hooks 403 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/t08/",
				href: "/eval/AGIDSH-E-2026-0031/artifact/#a-t08-clean-restoration",
				hrefLabel: "T-08 干净复跑与残留清点证据",
			},
			{
				time: "13:18–13:22",
				phase: "收尾 · 卸载残留实测",
				title: "两 profile remove exit 0 / Packages -30、dump-config diff 0；运行侧残留未清",
				status: "warn",
				detail: "两 profile remove exit 0：headless 1,387 ms、web 1,239 ms，均 Packages: -30、stderr 0、approve 0，node_modules 11,708K→44K / 11,704K→40K；卸载后 dump-config 两 profile 与装前基线 diff 0 行、agy hits 0。卸载未清理：~/.dsh/agy-link/ 2 文件 8,425 B + 5 空目录、~/.dsh/agy-accounts/ 3 文件 1,243 B（含 64 字符本地租约凭据）、插件创建的 ~/.gemini/config/hooks.json 403 B（SIGTERM 不触发 dispose）、两 profile pnpm-workspace.yaml minimumReleaseAgeExclude +25B×2、2×223B cordis.yml、2 个新 .plugin-manager op、9 个新会话目录 124,940B + 9 projcache。终态判定 installable pass / uninstallable warn / reversibility 3.5。",
				metrics: [
					{ label: "remove", value: "exit 0 · 1,387 / 1,239 ms · Packages -30" },
					{ label: "装机侧", value: "dump-config diff 0 行 · 4 项 sha SAME" },
					{ label: "运行侧残留", value: "8,425 + 1,243 + 403 B 等未清" },
					{ label: "终态", value: "installable pass · uninstallable warn · reversibility 3.5" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase2-restore.md §2–§3 §9,logs/restore-02-remove.out,logs/restore-03-residual.out}",
			},
			{
				time: "13:22–13:26",
				phase: "收尾 · 手工归位与终态断言",
				title: "逐项归位后 dir/nm/dump-config diff 0；3095=000、脱敏 0 命中",
				status: "info",
				detail: "按「先归档、再卸载、后清理」：归档清理前证据 16 文件 / 217,263 B（副本本地租约凭据已脱敏，.credentials.yaml 从未复制）；删除 agy-link / agy-accounts 与插件创建的 ~/.gemini（st_birthtime 06:11:09 证明为插件首次启动创建）；还原两 profile pnpm-workspace.yaml、删 2×223B cordis.yml 与 2 个 op；按 st_birthtime 精确删除 9 个新会话与 9 个 projcache JSON，未触碰基线会话。终态 dir/nm/4 项 sha/dump-config 全回基线，web 复验 401 / 303 / 0 crash / 停服 1 s 内 000，sessions 173、projcache 179，.credentials.yaml 44,070 B / 1,101 行 / 0600 / 5eb9733fe3c4aff2。F-7 开放项：workspace.json 5,294 B、基线草稿会话 session-5bc6f1fe 19,626 B、pnpm store 1,995,956K 归宿主/构建缓存副作用，按主理人裁定不扣插件分。",
				metrics: [
					{ label: "终态归位", value: "dir/nm/dump-config diff 0 · 3095=000" },
					{ label: "凭据", value: "44,070 B / 1,101 行 / 0600" },
					{ label: "脱敏", value: "严格正则 0 命中 · 真 key 值命中 0" },
					{ label: "F-7 开放项", value: "host 副作用 · 裁定不扣插件分" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase2-restore.md §4–§5,logs/restore-05-cleanup.out,logs/restore-06-final-assert.out,logs/restore-07-sanitize.out}",
			},
			{
				time: "13:26–13:30",
				phase: "Phase 3 · 归档、记实与文案收口",
				title: "8 条 artifact / 33 文件 3,441,780 B；22 步记实与 8 处 href 全命中",
				status: "info",
				detail: "归档 public/artifacts/AGIDSH-E-2026-0031/：8 份精编文本（t01/entry-stability.txt 起共 29,304 B）+ 25 张 1440×900 浅色截图（3,412,476 B），合计 33 文件 3,441,780 B，全部 chmod 644（目录 755）。eval-artifacts.ts 新增 8 条（T-01..T-08 各 1 条，anchor #a-<id>），bytes / sha256 由脚本对磁盘复算并逐条核对 0 失配；eval-chronicles.ts 新增 22 步记实与 8 条 takeaways，8 处 href 全命中 anchor。verdict 与校准官终分对齐：3.6 · ★★★☆☆ / tone warn / T 3.3 R 3.8 A 3.6 C 3.8 E 3.6 / gateResult warn（security warn、domestic warn、uninstallable warn）· 无封顶。T-05 为 curl 探针无独立帧，2 张同源面板上下文帧已在 note 与文本中注明口径。",
				metrics: [
					{ label: "归档", value: "33 文件 · 3,441,780 B（8 TXT + 25 PNG）" },
					{ label: "artifacts", value: "8 条 · bytes / sha256 失配 0" },
					{ label: "chronicle", value: "22 步 · 8 条 takeaways · href 8/8" },
					{ label: "文案", value: "validate:copy 0 命中 · 敏感字面量 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0031/{phase1-supply-audit.md,phase1-install.md,phase2-runtime.md,phase2-restore.md,phase2-artifacts.txt,archive-manifest.txt,_score_summary.txt}",
			},
		],
		takeaways: [
			"溯源链完整自洽（tarball / sha1 / sha512 / gitHead / tag 三方闭合，34 文件 9,138,344 B），但许可为 MITNC-1.0（Source Available，含 Anthropic 领域排除）；npm SEE LICENSE IN LICENSE 与 GitHub NOASSERTION 需合规确认，站内 ec_plugins 仍标 MIT 待对齐。",
			"两项安全取舍经实测坐实：默认 skip 向 acp 与 -p 两组 agy 调用传入 --dangerously-skip-permissions；用户全局 ~/.gemini/config/hooks.json 注入 dsh-agy-ask + 端口键，SIGTERM 停服后未自动清除（优雅 dispose 路径未测）。",
			"同源边界成立但缺主机白名单：跨站、Origin:null、跨站 POST 均 403，4 个 /lease* 无本地租约凭据 401，ACAO 全 ABSENT；同源 /config 写 cloudCodeUrl 200 并落盘 47 B / 0600，P2-5 由静态预判转为实测坐实。",
			"前置缺失 fail-closed 闭环完整：t+1.5 s 报 AGY_NOT_INSTALLED 并探测 61 路径，/agy doctor 写 8,278 B 诊断，status 200 bin:null，不挂死不重试；真实 agy 对话/thinking/工具活动/用量额度/池化 B 组环境不可测，记 partial/unavailable 不记插件 fail。",
			"T-06 使用 harness 本地 agy 测试替身，仅验证插件调用参数与配置文件行为，不代表真实 agy 功能可用；B 组仍环境不可测，不得将桩输出当成真实功能证据。",
			"宿主副作用与插件缺陷需分离：D-02/D-11…D-16 与 F-7 三项 host 状态副作用逐项按备份还原或如实记录，按主理人裁定不扣插件分；凭据仅记 bytes/行数/sha，内容全程未进证据目录。",
			"卸载可逆性存在运行侧缺口：包本体两 profile remove exit 0、dump-config diff 0 行，但 ~/.dsh/agy-link/ 8,425 B、~/.dsh/agy-accounts/ 1,243 B、插件创建的 hooks.json 403 B、pnpm-workspace.yaml +25B×2 等未清理，需手工归位；终态 installable pass / uninstallable warn / reversibility 3.5。",
			"异常与作废轮如实入记：D-09 时钟前跳、T-02 composer 超时与 README 串页、T-04 观察窗不足、T-07 两轮宿主 QUOTA/AUTH 作废与首轮快照 404 B 均保留；8 条 T 全 pass 但 web 仅 1 次有效正例，不作「web 稳定」结论。",
		],
	},
	"AGIDSH-E-2026-0032": {
		title: "AGIDSH-E-2026-0032 · @michengai/dsh-archive-manager@1.12.1 实测记实",
		summary: "一次包含同名包误配、三次作废轮、headless 侧插件未激活与卸载后 pnpm 元数据瞬时残留的完整 L1：供应链五方闭合，装机 exit 0 但有 16 项 peer 告警，面板与归档恢复闭环在隔离会话上实机跑通（归档 1,326 ms / 恢复 1,438 ms、内容字节 0 变化），终态基线逐文件复原 0 差异、60 项断言全绿，8 条实测产物原样归档上线。",
		startedAt: "2026-12-27 13:42",
		endedAt: "2026-12-27 15:40",
		duration: "约 1 小时 58 分（含 Phase 1 供应链与装机、Phase 2 八条 T 实跑、作废轮重排、卸载归位与脱敏收尾）",
		reviewers: "AGIDSH 编辑部",
		environment: [
			"Ubuntu 26.04（WSL2 6.18.58.1-microsoft-standard-WSL2）· Node v24.22.3 · npm 11.19.1 · pnpm 12.29.0",
			"DSH @deepseek-ai/dsh@0.3.0-rc.4 · web profile 127.0.0.1:3095（--no-open，umask 077，密钥仅从 secrets 注入）",
			"headless profile 仅 --dump-config 与 --json 单轮对话；Playwright + chrome-headless-shell，1440×900 浅色验收帧",
		],
		verdict: {
			label: "4.1 · ★★★★☆",
			note: "T 4.3 / R 4.1 / A 4.0 / C 4.3 / E 4.0 · gateResult=warn（security warn、installable pass、domestic pass、uninstallable pass）· 无封顶",
			tone: "warn",
		},
		steps: [
			{
				time: "13:42–13:48",
				phase: "Phase 1 · 供应链审查",
				title: "npm 哈希 / 58 文件 git blob / tag v1.12.1 / SLSA provenance 五方闭合，零运行时依赖",
				status: "ok",
				detail: "主评测对象为 @michengai/dsh-archive-manager@1.12.1（MichengAI/dsh-archive-manager，Apache-2.0）。tarball 811,831 B，sha256 e78fee586d4023c94e87772e5534874517ce6e0d3b64f089f73a8772fb9e6d84，sha1 4fef71be3e020891202f66792b7479e5e7f66abb；解包 58 文件 / 1,634,522 B 全 0644，58/58 与 main tree 的 git blob SHA1 完全一致。gitHead 02c07d0c3cfd74ed940fd937617352cfb92ae82d 等于 main HEAD 与 tag v1.12.1（commit 迷城 <coolyujiyu@qq.com>，unsigned）；npm 发布时间 2026-12-26T12:18:52Z，晚于 main commit 12:10:40Z，无版本错位。dist.integrity 的 sha512 hex 与 SLSA v1 provenance subject digest 相同，builder 为 github-hosted、workflow publish.yml @ refs/tags/v1.12.1、repository_id 1335569052。dependencies 为空（零运行时依赖），19 项 peerDependencies（3 项 optional），engines.dsh \">=0.2.2-rc.1 <0.5.0-0\" 覆盖 rc.4、engines.node \"^22.19.0 || >=24.0.0\" 满足；无 preinstall/install/postinstall/prepare。LICENSE 为 Apache-2.0 完整原文 11,324 B / 201 行，条款 1–9 齐全，Appendix 模板未填具体权利人（P2-info-7）。审查结论 P0=0、P1=0、P2=3、P2-info=7、未验证 12。",
				metrics: [
					{ label: "tarball", value: "811,831 B · sha256 e78fee58…e6d84" },
					{ label: "文件闭合", value: "58/58 git blob SHA1 一致 · 1,634,522 B" },
					{ label: "provenance", value: "SLSA v1 · subject == dist.integrity" },
					{ label: "运行时依赖", value: "0 个 · peer 19 项（3 optional）" },
					{ label: "许可", value: "Apache-2.0 完整 11,324 B / 201 行" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/phase1-supply-audit.md §1–§6、§19；supply/ 目录",
			},
			{
				time: "13:42–13:46",
				phase: "Phase 1 · preflight 包名误配（作废：jasonrale 同名包）",
				title: "初稿去 owner 前缀误拼出无 scope dsh-archive-manager@1.1.1（jasonrale/MIT/7 文件），被 rc.4 拒绝并隔离 27 文件 / 190,646 B",
				status: "warn",
				detail: "作废：jasonrale 同名包。preflight 初稿把站内 slug michengai-dsh-archive-manager 去掉 owner 前缀误当成 npm 包名，测到无 scope 的 dsh-archive-manager@1.1.1，该包实属 jasonrale/dsh-archive-manager（MIT、7 文件、7★），与主对象 MichengAI/dsh-archive-manager（Apache-2.0、58/58 与 main 树对齐、473★）同名不同源、不同作者、不同许可证、无 fork/parent/source 关联。该包 engines 与 peer ^0.1.0-rc.6 与 DSH 0.3.0-rc.4 不兼容，安装被版本门禁拒绝；曾以 allow-version --accept-risk 精确豁免装成后，按裁定全部回滚：4 项配置还原 backup、删除 2 个 compatibility.json、删除 node_modules/dsh-archive-manager、删除 2×223 B cordis.yml 与对应 4 个 .plugin-manager op、删除 .pnpm/lock.yaml 残留，dump-config 与基线 diff 0 行。失败安装证据隔离在 wrong-package/（27 文件 / 190,646 B），不并入正式报告主体。归属裁定：主对象唯一为 @michengai/dsh-archive-manager@1.12.1，MIT 与 Apache-2.0 的表面冲突来自包名解析错配，不是该包自身的许可证不一致；license 字段写 Apache-2.0。",
				metrics: [
					{ label: "错包", value: "dsh-archive-manager@1.1.1 · jasonrale · MIT · 7 文件" },
					{ label: "门禁结果", value: "与 rc.4 不兼容 · 安装被拒" },
					{ label: "隔离证据", value: "wrong-package/ 27 文件 · 190,646 B" },
					{ label: "回滚", value: "dump-config 与基线 diff 0 行" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{phase1-supply-audit.md §19 与 §1 归属裁定,phase1-install.md 附录 A,wrong-package/README.txt,wrong-package/logs/}",
			},
			{
				time: "13:45–13:49",
				phase: "Phase 1 · 安装与装机侧事实",
				title: "两 profile 安装 exit 0（5,760 / 2,083 ms），16 项 peer 告警、pnpm-workspace.yaml +44B×2、headless patch 告警",
				status: "warn",
				detail: "安装命令 npx -y @deepseek-ai/dsh@0.3.0-rc.4 plugin --profile {web,headless} add @michengai/dsh-archive-manager@1.12.1：headless exit 0 / 5,760 ms / Packages: +1（100% downloaded）/ stderr 0 B，web exit 0 / 2,083 ms / Packages: +1（100% reused）/ stderr 0 B；node_modules 由 44K/2 与 40K/2 升至 1.8M/61。engines.dsh 覆盖 rc.4，无需 allow-version 豁免，无 pnpm approve 阻塞。三项装机侧事实如实记录：① 两 profile 均输出 ✗ 16 peer dependencies have issues（19 项 peer 中 16 项必填未被 rc.4 全部提供，见 T-06）；② pnpm 12 自动向 pnpm-workspace.yaml 写入 minimumReleaseAgeExclude +44 B×2（R-01）；③ headless --dump-config 告警 entry \"ui-workspace\" not found（R-03）。dump-config 增量：web 1,444 → 1,450 行（51,814 → 52,047 B，+6 行）、headless 435 → 438 行（14,064 → 14,176 B，+3 行），两 profile 各只新增 1 个顶层 id ui-workspace-archive-manager。装前完整基线：sessions 173 目录 / 346 文件 / 24,502,125 B / sha_all 55014bd80232，projcache 179 文件 / 2,427,402 B / sha_all 46af572be4bb，workspace.json 5,294 B / 891f86fc6001，凭据 44,070 B / 1,101 行 / 0600 / 5eb9733fe3c4aff2，两份 cordis.patch.yml 全程未变。",
				metrics: [
					{ label: "安装", value: "exit 0 ×2 · 5,760 / 2,083 ms · stderr 0 B" },
					{ label: "peer 告警", value: "16 项 · 两 profile 各 1 行" },
					{ label: "pnpm-workspace", value: "minimumReleaseAgeExclude +44 B ×2" },
					{ label: "dump-config 增量", value: "web +6 行 / headless +3 行 · 各 +1 顶层 id" },
					{ label: "装前基线", value: "sessions 346 / projcache 179 / 凭据 44,070 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{phase1-install.md §0–§3,logs/01-baseline-backup.out,logs/03-install.out,logs/07-postcheck.out,logs/08-phase1-close.out}",
			},
			{
				time: "13:45–13:49",
				phase: "Phase 1 · 面板勘察与收尾",
				title: "设置页新增归档会话页签；三子标签与筛选控件可达，13 张 1440×900 浅色帧；凭据逐行审计后还原",
				status: "ok",
				detail: "账号菜单「更多」→ 设置 → 新增「归档会话」页签，首页侧栏无「已归档」图标。三个子标签：已归档（0 条，「暂无已归档会话」）、未归档（171 条）、工作区（已归档工作区 0 与「暂无已归档的工作区。」、未关联工作区的历史记录 48）。筛选控件：收藏筛选、查找范围、搜索标题或正文、视图选项、按项目筛选、时间范围（更新时间从 / 至）。诊断横幅「发现 47 个未关联工作区的目录残留（共 53 条会话 · 约 3.3 MB）」，展开明细逐条给出目录名、原目录状态、绝对路径与体积，并附恢复工作区 / 清理残留按钮（均未点击）。插件详情页配置控件齐全。勘察全程未实际归档、恢复或删除任何会话，13 张截图全部 1440×900 浅色。Phase 1 收尾：保留两 profile 安装态，3095 已停（curl=000），凭据 +7 条 host device grants（+35 行）逐行键名审计 100% 归 host 后按 .bak-0032 还原，原始 web-3095.log 已删并留存脱敏副本，严格脱敏 0 命中。",
				metrics: [
					{ label: "三子标签", value: "已归档 0 / 未归档 171 / 工作区 0 与 48" },
					{ label: "诊断横幅", value: "47 个目录残留 · 53 条会话 · 约 3.3 MB" },
					{ label: "截图", value: "13 张 1440×900 浅色" },
					{ label: "凭据还原", value: "+35 行逐行审计后回到 44,070 B" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{phase1-install.md 面板勘察,logs/e01–e06-*.out,screenshots/s01–s13}",
			},
			{
				time: "13:52–13:58",
				phase: "Phase 2 · T-01 启动与加载稳定性",
				title: "3 次重启 ready 阶梯，2 轮 reload DOM 一致，headless dump-config ×2 逐字节相同",
				status: "ok",
				detail: "3 次重启 ready 约 1,000 / 1,500 / 2,500 ms，匿名 GET / = 401，?token=<MASKED> → 303 + Set-Cookie（HttpOnly / SameSite=Strict），crash markers 均 0，无 EXIT 124、无 fatal uncaught exception。2 轮 Playwright reload DOM wallMs 1,259 / 1,305，title=DeepSeek Harness、textLen=234、visEls=26 完全一致，consoleErr / consoleWarn / pageErr 均 0；网络累计 158 请求全 127.0.0.1:3095（200×157、303×1），externalHosts=[]、apiNon2xx=[]、failed=[]。headless dump-config 两次 rc=0（98,324 ms 冷解析 / 2,330 ms），均 438 行 / 14,176 B，diff IDENTICAL，stderr 均 76 B entry \"ui-workspace\" not found。宿主每次 web 打开新建空会话 + projcache 并重写 workspace.json（D-17 / R-08 / D-09 复现）：sessions 346→348、projcache 179→180、workspace.json 5,294→5,004 B，T-01 后按装前备份还原。",
				metrics: [
					{ label: "重启", value: "3 次 ready 1,000 / 1,500 / 2,500 ms · crash 0" },
					{ label: "reload DOM", value: "1,259 / 1,305 ms · textLen 234 · visEls 26" },
					{ label: "dump-config", value: "rc=0 ×2 · 438 行 14,176 B · IDENTICAL" },
					{ label: "网络", value: "158 请求全 127.0.0.1:3095 · 外部 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t01/（result-t01.txt、restart-{1,2,3}-wait.txt、reload-result.txt、reload-{1,2}-dom.json、dumpconfig-{1,2}.{yml,err}）",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t01-entry-stability",
				hrefLabel: "T-01 产物",
			},
			{
				time: "13:57–13:58",
				phase: "Phase 2 · T-02 面板只读面",
				title: "已归档 0 / 未归档 171 / 工作区未关联 48，诊断横幅 47 目录，配置三开关全开",
				status: "ok",
				detail: "面板打开 8,381 ms + 控件探针 6,714 ms。三子标签实测：已归档 0 条（「暂无已归档会话」）、未归档 171 条、工作区「已归档工作区（0）」与「未关联工作区的历史记录（48）」。筛选控件全量枚举 6 项（收藏筛选、查找范围、搜索标题或正文、视图选项、按项目筛选、时间范围）。诊断横幅原文「发现 47 个未关联工作区的目录残留（共 53 条会话 · 约 3.3 MB）」，明细逐条给出目录名、原目录状态、绝对路径与体积。行内结构 .dsham_settingsRow 含 checkbox、标题链接、元信息与 .dsham_settingsActions（收藏 aria-pressed=false、归档）。插件配置三开关均开启（启用归档对话工具 aria-checked=true、启用组件 Archive Manager、重新检查），入口展示位置=仅设置，侧栏收藏星标=全部显示。67 请求：127.0.0.1:3095 ×61 + img.shields.io README 徽章 ×6；consoleErr / consoleWarn / pageErr 均 0。",
				metrics: [
					{ label: "三子标签", value: "0 / 171 / 0 与 48" },
					{ label: "筛选控件", value: "6 项全枚举" },
					{ label: "诊断横幅", value: "47 目录 · 53 条会话 · 约 3.3 MB" },
					{ label: "配置", value: "3 开关全开 · 仅设置 · 全部显示" },
					{ label: "网络", value: "67 请求 · 外部仅徽章 6 次" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t02/（result-t02.txt、controls-probe.{json,out}、archived-dom.json、unarchived-dom.json、workspaces-dom.json、plugin-config-dom.json、row-probe.json）",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t02-panel-catalog",
				hrefLabel: "T-02 产物",
			},
			{
				time: "13:58–14:00",
				phase: "Phase 2 · T-03 受控归档与恢复（核心）",
				title: "隔离会话归档 1,326 ms / 恢复 1,438 ms，均无二次确认弹窗，内容字节 0 变化，基线逐文件复原 0 差异",
				status: "ok",
				detail: "写前完整备份 sessions 348 文件 24,502,522 B、projcache 180 文件 2,430,858 B、workspace.json 5,004 B 与两份 cordis.patch.yml；凭据沿用 .bak-0032，内容未复制进证据目录。复用宿主自建空会话 session-9c35f144-f7c8-4075-93c3-9d75aaec8143（非 173 个基线目录），发无害 prompt（2,645 ms；对话侧返回宿主 QUOTA、无 usage 字段，会话内容完整）。归档：按精确标题在未归档页签匹配唯一 .dsham_settingsRow（MATCH_ROWS_BEFORE=1），点 aria-label=归档，CLICK_TO_SETTLE_MS=1,326，DIALOGS=[]（无二次确认弹窗），未归档匹配归 0、已归档页签出现 1 行（含恢复与更多操作两按钮），底部出现「撤回本次归档（1）」撤销条；已归档计数 0→1。恢复：已归档页签点 aria-label=恢复，1,438 ms，DIALOGS=[]（无二次确认弹窗），已归档回到「暂无已归档会话」、未归档恢复 1 行，计数回到 0。全程 session.v4.jsonl.zstd 18,464 B / 05de89846374 与 projcache 11,672 B / c9f5fc9f6b90 字节未变。D-19：首次归档生成 ~/.dsh/storages/archive_manager_journal_v1.json 497 B（cooldowns 留 external_unarchiving），已按基线清理。基线复原断言全部通过：sessions 346/346 文件 173 目录 SESSIONS_EXACT_MATCH、projcache 179/179 PROJCACHE_EXACT_MATCH、workspace.json 5,294 B 891f86fc6001068ea7bfabc2、凭据 44,070 B 5eb9733fe3c4aff23b7e6b3a、两 cordis.patch.yml 未变。0 条基线会话被归档、恢复或永久删除。",
				metrics: [
					{ label: "归档 / 恢复", value: "1,326 / 1,438 ms · 无二次确认弹窗" },
					{ label: "计数", value: "已归档 0 → 1 → 0" },
					{ label: "内容字节", value: "18,464 B / 05de89846374 未变" },
					{ label: "D-19", value: "journal 497 B · 已按基线清理" },
					{ label: "基线复原", value: "sessions 346/346 · projcache 179/179" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t03/（create-session.json、archive-step.txt、restore-step.txt、after-archive/manifest.txt、after-restore/manifest.txt、restored/baseline-assert.txt、archive_manager_journal_v1.json）",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t03-archive-restore",
				hrefLabel: "T-03 产物",
			},
			{
				time: "14:03–14:06",
				phase: "Phase 2 · T-04 作废轮与有效轮",
				title: "作废轮 186,433 ms（5×30 s 超时，隐藏 combobox 遮挡搜索框，D-16）；有效轮 39,485 ms 三类边界均 0 行",
				status: "warn",
				detail: "首轮作废：脚本按 [role=combobox][aria-label=收藏筛选] 与 查找范围 定位并点击，两控件被宿主渲染为 aria-hidden=true tabindex=-1，与 dsham_searchField 同处 (543,315.5,96~109×32) 重叠区，elementFromPoint(591,331) 实测命中 SPAN.Jva7sa_wrap.dsham_searchField，Playwright 连续 5 次 30,000 ms 超时累计 186,433 ms。判读为 DOM 无障碍/可见性缺陷（D-16，插件 UI 侧 P2），非崩溃、非接口失败。改用实际可交互的 视图选项 与 按项目筛选 重排，有效轮 39,485 ms：视图选项菜单 5 项（全部会话 / 只看收藏 / 更新时间 / 创建时间 / 按字母顺序），按项目筛选项 3 项（所有项目 / dsh-live / 未分组）；只看收藏 → 0 行 +「没有符合筛选条件的聊天」（1,231 ms），还原全部会话 → 171 行（970 ms），多条件 只看收藏 + dsh-live → 0 行（1,921 ms），搜索 NO_SUCH_ARCHIVE_QUERY_0032 → 0 行且正文检索进度 40 / 171（1,969 ms）。高危按钮状态：预览闲置归档（0）disabled=true，清理已失效目录的残留（5）与 47 处清理残留 enabled（dsham_btnDanger），全部未点击。一处未完成动作：末尾 row-more-menu-inspect 等待「更多操作」按钮超过 30,000 ms —— 未归档行只有收藏与归档两按钮，「更多操作」只出现在已归档行，故永久删除等条目本轮未逐项枚举。58 请求全 127.0.0.1:3095，consoleErr / pageErr 均 0。",
				metrics: [
					{ label: "作废轮", value: "186,433 ms · 5×30 s 超时 · DOM 重叠" },
					{ label: "有效轮", value: "39,485 ms · consoleErr 0 · pageErr 0" },
					{ label: "只看收藏", value: "0 行 · 1,231 ms" },
					{ label: "多条件 / 无匹配搜索", value: "0 行 · 1,921 / 1,969 ms · 进度 40 / 171" },
					{ label: "未完成动作", value: "更多操作 菜单 · 30 s 超时" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t04/（result-t04.txt、stdout.txt、result-t04-clean.txt、stdout-clean.txt）；脚本 r/t04.mjs、r/t04b.mjs、r/probe-combo.mjs",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t04-star-filter-search",
				hrefLabel: "T-04 产物",
			},
			{
				time: "14:06–14:08",
				phase: "Phase 2 · T-05 作废轮与 HTTP 矩阵",
				title: "首轮漏 cookie 全 401 作废；补 cookie jar 后 16 行 HTTP 矩阵收敛；UI 侧两轮各 30,000 ms 超时作废",
				status: "warn",
				detail: "T-05 为纯 HTTP 矩阵测试，无 UI 结果帧，不写 screenshots 与 poster（沿用 0029 t04-model-catalog 的纯文本先例）。探针 endpoint = http://127.0.0.1:3095/api/michengai/dsh-archive-manager/open-in-explorer，header = x-michengai-archive-settings: 1，allowlist = /home/uwind/dsh-live，mock explorer = 1。作废轮：首轮漏鉴权 cookie，15 例全部 401 unauthorized（10–14 ms，宿主鉴权先于插件路由），补运行时 cookie jar 后重跑收敛，jar 已删。有效 16 行矩阵：GET / OPTIONS → 405 且 allow: POST；缺头或头值为 0 → 403「已拒绝非本机同源请求。」；合法同源 POST（allowlist 内路径）→ 200 {\"ok\":true,\"opened\":true,\"via\":\"spawn\"}，尾斜杠变体同样 200；/etc/passwd、目录穿越、相对路径 → 403「仅允许打开已注册的工作区目录。」；cross-site、Origin: http://evil.example、Origin: null → 403 forbidden；坏 JSON 与 70,040 B 超限体 → 403；所有响应 ACAO 全 ABSENT。P2-1 永久删除不可逆：面板存在清理已失效目录的残留（5）、47 处清理残留与已归档行更多操作中的永久删除，按安全红线全部未点击，仅记录 class 与禁用态；T-03 已坐实单条归档与恢复均无二次确认弹窗。P2-2 四个 archive_* 工具：web 侧可见性由 archiveToolsEnabled 开关与挂载链路坐实，headless entry pending 故不可见（仅 web 可见，属作用域事实，不计缺陷）。P2-3 cordis.patch.yml 强制 ui-workspace: disabled:false 属安装期行为，卸载时已自动回退。UI 侧两轮作废：t05/env-tab.txt 等「环境」页签 30,000 ms 超时、t05/env-panel.txt 等会话操作按钮 30,000 ms 超时，均未取到帧。",
				metrics: [
					{ label: "合法同源", value: "200 · via:spawn" },
					{ label: "越界与跨站", value: "403 · 两类错误文案" },
					{ label: "方法约束", value: "405 · allow: POST" },
					{ label: "CORS", value: "ACAO 全 ABSENT" },
					{ label: "作废轮", value: "首轮 15 例全 401 · UI 侧 2 轮 × 30,000 ms" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t05/（matrix.txt 16 行矩阵全量、matrix-stdout.txt、oversize.json、env-tab.txt、env-panel.txt）；phase1-supply-audit.md §13",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t05-open-in-explorer",
				hrefLabel: "T-05 产物",
			},
			{
				time: "14:08–14:13",
				phase: "Phase 2 · T-06 失败面与诊断横幅",
				title: "16 项 peer 告警未影响任何功能；诊断横幅 48 目录 / 43 可恢复 / 655 行明细",
				status: "ok",
				detail: "安装期两 profile 均输出同一行 ✗ 16 peer dependencies have issues（19 项 peer 中 16 项必填未被 rc.4 全部提供），但安装本身均 exit 0、无 pnpm approve 阻塞。影响面逐条核对：T-01 启动加载一致、T-02 面板与三页签可达、T-03 归档 1,326 ms 与恢复 1,438 ms 内容字节 0 变化、T-04 三类边界均 0 行加明确空态、T-05 15 例矩阵行为与文档一致 —— 16 项 peer 告警未导致功能缺失或行为偏差。采集期 consoleErr / consoleWarn / pageErr / 崩溃均 0、无 EXIT 124，59 请求全 127.0.0.1:3095，外部主机为空数组。诊断面：bannerCount 48、restoreWsCount 43、totalLines 655，闲置归档预览「预览闲置归档（0）」，分组前 5 条均为原目录已不存在；工作区页签为已归档工作区（0）与未关联工作区的历史记录（49），说明文案为「这些会话当前未归属到侧栏中的工作区，但日志仍完整保留；可重新关联到对应工作区或重新创建工作区并恢复历史」。与 T-02 的 47 差额来自 D-17 宿主新建空会话产生的 1 条记录，非插件状态变化。作用域事实（D-18）：headless --dump-config 告警 entry \"ui-workspace\" not found（76 B），运行期 stderr 163 B 为 ui-workspace-archive-manager pending (waiting for services: webServer, workspaceRegistry)，故 archive_list / archive_sessions / archive_history / archive_restore 仅 web 可见，不计缺陷。",
				metrics: [
					{ label: "peer 告警", value: "16 项 · 装期可见 · 功能无影响" },
					{ label: "诊断横幅", value: "48 目录 · 43 可恢复 · 655 行" },
					{ label: "闲置归档", value: "预览闲置归档（0）" },
					{ label: "崩溃", value: "0 · 无 EXIT 124" },
					{ label: "作用域事实", value: "headless pending · 4 工具仅 web 可见" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{t06/result-t06.json,logs/03-install.out,t01/dumpconfig-1.err,t07/hl1-json.err,t08/hl1.err}",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t06-peer-issues",
				hrefLabel: "T-06 产物",
			},
			{
				time: "14:09–14:13",
				phase: "Phase 2 · T-07 负样本",
				title: "headless 两轮 rc=0 输出 OK 且 usage 逐项一致（6,404 tok），web 2,869 ms 返回 OK，0 次 archive_* 调用",
				status: "ok",
				detail: "同一无害文案「只回复两个字：OK。不要调用任何工具」。headless 第 1 轮 rc=0 / 3,349 ms / stdout 3 B（内容恰为 OK），第 2 轮 rc=0 / 3,593 ms / stdout 619 B 结构化事件（session → turn_start → step_start → text(OK) → step_end(usage) → turn_end(completed) → final(text=OK)）；stderr 均 163 B 为 ui-workspace-archive-manager pending（waiting for services: webServer, workspaceRegistry），与 T-06 同型。usage 两轮完全一致：inputTokens 258、outputTokens 2、cacheReadTokens 6,144、totalTokens 6,404。web 对话 wallMs 2,869、done=true、status=OK，页面可见模型 DeepSeek V4.1 Flash (TokenPlus)，用量 10.8K tok · 缓存命中 0% · 1% · 1 轮 1 步 · 39 tok/s，会话面板可见 3 条上下文注入（runtime-context / skill-catalog / time-context），未出现任何 archive_* 调用条目。本轮经 1,407 B 的 tokenplus-1214.patch.yml 以 --patch overlay 启动（不改盘上 profile）；web 首轮因默认路由 deepseek-official 返回 QUOTA 作废（D-21），改 overlay 后收敛。不误触：已归档清单对话前后均 0 条、页签状态前后一致，两次快照 tail 均为「暂无已归档会话」，archive_* 调用 0 次，外网请求 0。UI 侧「环境」页签等待超过 30,000 ms 未取到帧，如实记录，不影响上述三项判据。",
				metrics: [
					{ label: "headless", value: "rc=0 ×2 · 3,349 / 3,593 ms · OK" },
					{ label: "用量", value: "6,404 tok ×2 · 逐项一致" },
					{ label: "web 对话", value: "2,869 ms · OK · 10.8K tok" },
					{ label: "不误触", value: "archive_* 0 次 · 已归档 0 → 0" },
					{ label: "作废轮", value: "web 首轮 QUOTA · 改 overlay 后收敛" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t07/（hl1.*、hl1-json.*、result-t07-web.txt、web-stdout.txt）、t00-recon/tokenplus-1214.patch.yml",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t07-negative-sample",
				hrefLabel: "T-07 产物",
			},
			{
				time: "14:13–14:15",
				phase: "Phase 2 · T-08 干净复跑与基线断言",
				title: "headless 两轮 usage 逐项一致，web 两轮 reload DOM 一致；两轮基线断言全绿，停服无残留进程",
				status: "ok",
				detail: "headless 干净复跑两轮 rc=0（3,139 / 3,491 ms），stdout 均 619 B / 7 行结构化事件，final text 均为 OK，usage 逐项相同（input 258 + output 2 + cacheRead 6,144 = 6,404），与 T-07 跨轮次一致；stderr 均 163 B 为 headless entry pending。web 两轮 reload wallMs 1,263 / 1,305，title=DeepSeek Harness、textLen=231、visEls 26 完全一致，consoleErr / consoleWarn / pageErr 均 0，157 请求全 127.0.0.1:3095。终态基线逐文件断言：sessions 346/346 文件 173 目录 SESSIONS_EXACT_MATCH、projcache 179/179 PROJCACHE_EXACT_MATCH、workspace.json 5,294 B 891f86fc6001068ea7bfabc2、凭据 44,070 B 5eb9733fe3c4aff23b7e6b3a、两 cordis.patch.yml 未变、journal absent；dump-config 终态与装后基线两 profile 均 IDENTICAL（headless 438 行 14,176 B、web 1,450 行 52,047 B；脚本首轮误用不存在的 install/baseline/dumpconfig-after-*.yml 路径所致 DIFFERS 已按正确路径重算修正）。停服 killing pid 25160 / 25185，1 s 内端口关闭，3095_final=000，residual_procs=[]，web 日志崩溃标记 0。停服脚本 r/stop-3095.sh 走 kill（SIGTERM），本轮 7 条后台 exit 15 均为该主动终止的正常退出码，非崩溃；--dump-config 重生的 223 B cordis.yml（与 0031 D-04 同类）已清理。",
				metrics: [
					{ label: "headless 复跑", value: "3,139 / 3,491 ms · rc=0 · 6,404 tok ×2" },
					{ label: "web reload", value: "1,263 / 1,305 ms · textLen 231" },
					{ label: "基线断言", value: "sessions 346/346 · projcache 179/179 · 全绿" },
					{ label: "dump-config", value: "两 profile IDENTICAL" },
					{ label: "停服", value: "3095=000 · residual_procs=[] · 7 条 exit 15 属 SIGTERM" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/t08/（hl1.*、hl2.*、reload-{1,2}-dom.json、t08-reload-result.txt、residual-inventory.txt、restored/baseline-assert.txt、dumpconfig-final-*.{yml,err}）",
				href: "/eval/AGIDSH-E-2026-0032/artifact/#a-t08-clean-restoration",
				hrefLabel: "T-08 产物",
			},
			{
				time: "15:12–15:30",
				phase: "收尾 · 卸载、归位与终态断言",
				title: "卸载 Packages: -1 / 60 ms；pnpm 元数据层瞬时残留手工归位；终态断言 PASS=60 / FAIL=0 / ALL_GREEN=YES",
				status: "warn",
				detail: "两 profile 经 DSH 自带卸载路径移除，均 Packages: -1、60 ms 完成、stderr 空；卸载前 headless node_modules 1,622,190 B / 61 文件、插件目录 1,617,814 B / 58 文件。包本体、package.json、pnpm-lock.yaml、.modules.yaml、cordis.yml 与 cordis.patch.yml 均自动清理或回退：卸载后包目录已移除、两 profile .pnpm entries=0、上述 4 类文件 michengai 命中 0；cordis.patch.yml 两 profile 与装前 byte-identical（headless 8bbf2a67dbd4058c…、web 3165e5b59f6789c2…）且 no ui-workspace，装前备份同样不含该行 —— 因此 cordis.patch.yml 的 ui-workspace: disabled:false 属安装期强制改写，卸载时已自动回退，不是卸载残留。卸载瞬间残留集中在 pnpm 元数据层：profiles/{web,headless}/pnpm-workspace.yaml 与 node_modules/.pnpm-workspace-state-v1.json 各 1 条依赖条目，node_modules/@michengai/ 为空作用域目录（entries=0、bytes=0，pnpm 行为，不计插件缺陷）；上述条目与空目录已全部手工归位。插件自建数据目录与归档 journal 已按基线清理，journal absent。终态断言 logs/20-final-assert.out PASS=60 / FAIL=0 / ALL_GREEN=YES：michengai refs in ~/.dsh = 0；sessions 346 文件 / 173 目录 / 24,502,125 B EXACT_MATCH；projcache 179 文件 / 2,427,402 B EXACT_MATCH；workspace.json 5,294 B 891f86fc6001；credentials 44,070 B 5eb9733fe3c4；dump-config web 51,814 B b599cf1c4e97 与 headless 14,064 B 59e2cda3a2d0 均与装前 byte-identical；3095 http 000、listeners 0、dsh host processes 0。口径：卸载瞬间残留 pnpm 元数据层两条条目与空作用域目录（pnpm 行为），手工归位后终态 60 项断言全绿；uninstallable = pass、reversibility = 4.0。",
				metrics: [
					{ label: "卸载", value: "Packages: -1 · 60 ms · stderr 空" },
					{ label: "cordis.patch.yml", value: "自动回退 · 装前 byte-identical · no ui-workspace" },
					{ label: "瞬时残留", value: "pnpm 元数据两条 + 空作用域目录 · 已手工归位" },
					{ label: "终态断言", value: "PASS=60 · FAIL=0 · ALL_GREEN=YES" },
					{ label: "终态进程", value: "3095=000 · listeners 0 · dsh host processes 0" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{logs/20-final-assert.out,logs/10-pre-uninstall-state.out}；卸载与终态由安装工程师实测并经主理人复核",
			},
			{
				time: "15:30–15:36",
				phase: "收尾 · 脱敏核查",
				title: "严格扫描 L1=0 / L2=0；6 个 .zstd 基线会话压缩文件检出真凭据后 scrub 11 处，复扫 0 命中",
				status: "warn",
				detail: "证据目录分两轮脱敏核查。严格扫描 logs/24-sanitize.out：L1=0、L2=0，L3 信息性 78。logs/27-leak-classification.out 在 6 个 .zstd 压缩会话文件中检出真实凭据，来源为基线会话备份而非插件产物，按红线不得进入归档证据。logs/28-scrub.out 对这 6 个文件共 11 处替换完成清理；复扫 logs/29-sanitize-final.out 为 L1=0、L2=0，logs/30-zstd-leakcheck.out 对 6 文件报告 exact real-value matches: none。凭据全程仅记字节数与 sha（44,070 B / 1,101 行 / 0600 / 5eb9733fe3c4aff2），内容未复制到证据目录或归档产物。",
				metrics: [
					{ label: "严格扫描", value: "L1=0 · L2=0 · L3 信息性 78" },
					{ label: "压缩会话泄漏", value: "6 个 .zstd · 来自基线会话备份" },
					{ label: "scrub", value: "6 文件 / 11 处替换" },
					{ label: "复扫", value: "L1=0 · L2=0 · exact real-value matches: none" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{logs/24-sanitize.out,logs/27-leak-classification.out,logs/28-scrub.out,logs/29-sanitize-final.out,logs/30-zstd-leakcheck.out}",
			},
			{
				time: "15:20–15:40",
				phase: "Phase 3 · 归档、记实与文案收口",
				title: "8 条 artifact / 35 文件 3,765,683 B；记实覆盖全部作废轮与 D-16 至 D-22",
				status: "info",
				detail: "归档 public/artifacts/AGIDSH-E-2026-0032/：8 份精编文本（t01/entry-stability.txt 起共 43,596 B）+ 27 张 1440×900 浅色截图（3,722,087 B），合计 35 文件 3,765,683 B，全部 chmod 644（目录 755）。eval-artifacts.ts 新增 8 条（T-01 至 T-08 各 1 条，anchor #a-<id>），bytes 与 sha256 由脚本对磁盘复算并逐条核对 0 失配；T-05 为纯 HTTP 矩阵、无 UI 帧，沿用 0029 t04-model-catalog 的纯文本先例，不写 screenshots 与 poster。eval-chronicles.ts 新增 15 步记实与 8 条 takeaways，8 处 href 全命中 anchor。verdict 与评分校准官终分逐字对齐：4.1 · ★★★★☆ / tone warn / T 4.3 R 4.1 A 4.0 C 4.3 E 4.0 / gateResult=warn（security warn、installable pass、domestic pass、uninstallable pass）· 无封顶；8 条 T 的 wallMs 与 tokenDelta 为 T-01 98324/0、T-02 8381/0、T-03 14555/0、T-04 39485/0（首轮 186,433 ms 作废）、T-05 2000/0（UI 两轮各 30,000 ms 超时与 curl 首轮 401 作废）、T-06 4319/0、T-07 37683/6404、T-08 6630/6404，全部 result=pass、manualIntervention=false。记实如实保留全部偏差：preflight 包名误配（作废：jasonrale 同名包）、T-04 首轮 186,433 ms、T-05 首轮全 401 与 UI 侧两轮各 30,000 ms、T-07 web 首轮 QUOTA、D-17 宿主空会话与 workspace.json 重写、D-19 journal 497 B、7 条后台 exit 15 属主动 SIGTERM、--dump-config 重生 223 B cordis.yml（已清理）、archive_* 工具仅 web 可见的作用域事实。",
				metrics: [
					{ label: "归档", value: "35 文件 · 3,765,683 B（8 TXT + 27 PNG）" },
					{ label: "artifacts", value: "8 条 · bytes / sha256 失配 0" },
					{ label: "chronicle", value: "15 步 · 8 条 takeaways · href 8/8" },
					{ label: "verdict", value: "4.1 · ★★★★☆ · gateResult=warn · tone=warn" },
				],
				evidence: "~/agidsh-eval-runs/AGIDSH-E-2026-0032/{phase1-supply-audit.md,phase1-install.md,phase2-runtime.md,phase2-artifacts.txt,archive-manifest.txt}",
			},
		],
		takeaways: [
			"溯源链五方闭合且构建链干净：npm dist.integrity、tarball、58/58 git blob SHA1、gitHead 与 tag v1.12.1、SLSA v1 OIDC provenance 完全一致，零运行时依赖、无 preinstall 类脚本、Apache-2.0 完整原文 11,324 B；P0=0、P1=0、P2=3、P2-info=7、未验证 12，扣分集中在安装期的 cordis.patch 强制 ui-workspace 行、默认启用的 4 个归档对话工具与永久删除不可逆三项，以及生态层的包名解析错配。",
			"归档与恢复的核心闭环经实机坐实：隔离会话归档 1,326 ms、恢复 1,438 ms，两者均无二次确认弹窗，会话日志与 projcache 字节 0 变化，已归档计数 0 → 1 → 0，终态 sessions 346/346 与 projcache 179/179 逐文件复原 0 差异；0 条基线会话被写。",
			"安全边界成立且可复现：open-in-explorer 16 行矩阵覆盖方法、头、同源、跨站、Origin:null、目录穿越、相对路径、载荷上限与 CORS，合法同源 200、越界与跨站 403、GET 与 OPTIONS 405、ACAO 全 ABSENT；但单条归档与恢复缺确认环节与面板高危批量按钮并存，构成操作风险面。",
			"宿主副作用与插件缺陷需分离：16 项 peer 告警真实存在却未影响 T-01 至 T-05 的任何功能；headless entry 因缺少 webServer 与 workspaceRegistry 停在 pending，4 个 archive_* 工具仅 web 可见属作用域事实；D-17 每次 web 打开新建空会话并重写 workspace.json、凭据追加 device grants、--dump-config 重生 223 B cordis.yml 均属宿主或构建行为，已按备份逐项还原。",
			"preflight 包名误配是本轮最实质的生态风险：站内 slug 去掉 owner 前缀后误拼为无 scope 的 dsh-archive-manager@1.1.1，命中 jasonrale 的同名 MIT 包并被 rc.4 版本门禁拒绝；若未隔离而继续安装，将把 MIT 与 Apache-2.0、7★ 与 473★ 两套元数据混算，证据已隔离于 wrong-package/ 并标注「作废：jasonrale 同名包」。",
			"插件 UI 存在可复现的可访问性缺陷：收藏筛选与查找范围两个 combobox 被宿主渲染为 aria-hidden 且与搜索框重叠，导致自动化连续 5 次 30 s 超时（186,433 ms）；有效控件是视图选项与按项目筛选，界面上的重复筛选入口需要收敛。",
			"卸载路径可用且回滚正确：两 profile Packages: -1 / 60 ms / stderr 空，包本体与 package.json、pnpm-lock.yaml、.modules.yaml、cordis.yml 命中 0，cordis.patch.yml 已自动回退至装前态且装前备份同样不含 ui-workspace 行；卸载瞬间残留 pnpm-workspace.yaml 与 .pnpm-workspace-state-v1.json 各 1 条及空作用域目录（pnpm 行为），手工归位后终态 60 项断言全绿，uninstallable = pass、reversibility = 4.0。",
			"作废轮与失败面如实入记：T-04 首轮 186,433 ms、T-05 首轮全 401 与 UI 侧两轮 30,000 ms、T-07 web 首轮 QUOTA、7 条后台 exit 15 属主动 SIGTERM 均保留原样；8 条 T 的有效轮全部收敛，但证据强度不因作废轮被抹平；脱敏复扫后 6 个 .zstd 基线会话压缩文件中的真凭据已 scrub 11 处，终态 L1=0 / L2=0。",
		],
	},
	// ==== 补录结束 ====

};

export function chronicleForCode(code: string): EvalChronicle | null {
	return EVAL_CHRONICLES[code] ?? null;
}
