/**
 * 评测产物登记表（TRACE-DSH EVALUATION ARTIFACTS）。
 * 只登记真实评测中由被测插件生成、且已持久归档到 public/artifacts/ 的交付物；
 * 文件名 / 大小 / SHA-256 必须与磁盘文件一致；demo 不登记。
 * 页面：/eval/{evalCode}/artifact/（评测报告 Tab 与独立评测页自动出现「实测产物」区块）。
 */
export interface EvalArtifactMetric {
	label: string;
	value: string;
}

/** 浏览器验收截图：被测插件在视觉门禁/验收阶段自动截取，截图同样属于评测产物，原样归档 */
export interface EvalArtifactScreenshot {
	file: string;
	width: number;
	height: number;
	theme: "light" | "dark";
	bytes: number;
	sha256: string;
}

export interface EvalArtifact {
	id: string;
	taskId: string;
	title: string;
	summary: string;
	kind: string;
	/** 站内绝对路径，文件放在 public/ 下（原样归档，不加工） */
	file: string;
	/** 静态截图（可选，用于无 JS 回退与 og:image） */
	poster?: string;
	/** 浏览器验收截图（同样算评测产物，全部原样归档） */
	screenshots?: EvalArtifactScreenshot[];
	bytes: number;
	sha256: string;
	generatedAt: string;
	tool: string;
	task: string;
	format: string;
	runtime: string;
	metrics: EvalArtifactMetric[];
	provenance: string[];
	note?: string;
}

export const EVAL_ARTIFACTS: Record<string, EvalArtifact[]> = {
	"AGIDSH-E-2026-0001": [
		{
			id: "request-flow",
			taskId: "T-01",
			title: "emdash-trial 运行时请求架构图",
			summary:
				"被测插件 archify 读取本站源码后生成的单文件交互架构图：访客浏览器、小深蓝脚本、Astro SSR 与中间件、页面/API、向量检索、SQLite 与外部模型调用——一条请求如何走完全景可视。",
			kind: "可交互 HTML · 自包含单文件",
			file: "/artifacts/AGIDSH-E-2026-0001/emdash-request-flow.html",
			poster: "/artifacts/AGIDSH-E-2026-0001/poster.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-1440x900-light.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 139518,
					sha256: "e6ab33438f41557524c6ba7f2cada32c957f6164e943aa73fcdc446fe424838a",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-1440x900-dark.png",
					width: 1440,
					height: 900,
					theme: "dark",
					bytes: 162506,
					sha256: "2de2c33d0fd6a8a4793b05139c563ff6a2d80f25bd449e477b9574767a4d6095",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-2048x1320-light.png",
					width: 2048,
					height: 1320,
					theme: "light",
					bytes: 213049,
					sha256: "652a7b754e7b478da10191bd670e91e0de6b4f74a7c0bb47c2e8f1a6ad15575e",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0001/screenshots/visual-check-2048x1320-dark.png",
					width: 2048,
					height: 1320,
					theme: "dark",
					bytes: 249922,
					sha256: "aa509ffbf85c1dc60f7252bd85294d6e24bf83dda31e59ad68e91cc970692129",
				},
			],
			bytes: 972442,
			sha256: "15c1a4c8566a1340813de3fecbcbd01d93200c991e803b6f3c47d4fbc0ab2315",
			generatedAt: "2026-12-16 12:52",
			tool: "archify · @tt-a1i/archify-dsh@1.2.0（内置技能 3.3.0）",
			task: "梳理 emdash-trial 的运行时请求链路并交付可交互架构图（T-01 复现归档）",
			format: "HTML（内联 CSS/JS，无外部依赖）",
			runtime: "离线可用，浏览器直接打开",
			metrics: [
				{ label: "交付门禁", value: "validate / deliver / check / browser-check 全过" },
				{ label: "实测耗时", value: "292s（生成 → 定稿，EXIT 0）" },
				{ label: "图中结构", value: "18 个组件 · 26 条连线 · 4 张说明卡" },
				{ label: "浏览器验收", value: "1440×900 与 2048×1320 各浅/深，共 4 张" },
				{ label: "最终收据", value: "review-2 · finalize 2.7s · 诊断 0 条" },
				{ label: "视觉复核提示", value: "12 处交叉 / 8 处绕行（可读性提示，不拦交付）" },
				{ label: "源码引用", value: "节点标注源码相对路径（项目无 Git 元数据）" },
			],
			provenance: [
				"由被测插件 archify 1.2.0 在 DSH 0.3.0-rc.2（WSL Ubuntu 26.04 · Node 22.24.0）的 headless 评测会话中直接生成，对应评测任务 T-01。",
				"归档文件与插件交付产物逐字节一致（SHA-256 15c1a4c8…）；本站未改写脚本、样式或节点内容，仅原样放在站内供访问。",
				"自动门禁 validate / deliver / check / browser-check 全部通过；浏览器验收在 1440×900 与 2048×1320 各做浅/深两套渲染，最终收据 review-2 耗时 2.7s、诊断 0 条。",
				"浏览器验收截取的 4 张截图（1440×900 与 2048×1320 各浅色/深色）与主产物同源、同为插件交付物，原样归档在 public/artifacts/AGIDSH-E-2026-0001/screenshots/，未裁剪、未调色、未二次压缩。",
				"本次为评测的复现归档运行（292s，EXIT 0）；评测首次运行 480s 超时未收尾（见评测报告 T-01 / T-02），两次的插件版本、DSH 版本与任务相同。",
				"项目当时没有 Git 元数据：图中节点标注源码相对路径（如 src/middleware.ts）而非固定 commit 链接；视觉复核工具另提示 12 处连线交叉 / 8 处绕行，属可读性提示。",
			],
			note: "归档说明：评测首跑的临时产物（989,923 B）未持久化；本页展示的是同一任务复现归档的副本（972,442 B），布局与字节数与首跑不同，评测分数与结论未因归档复现改动。",
		},
	],
	"AGIDSH-E-2026-0011": [
		{
			id: "0011",
			taskId: "T-01",
			title: "oh-story 写作技能三件交付物",
			summary:
				"被测插件 oh-story 在评测会话中直接写出的三份 Markdown：故事正文（T-01）、剧本（T-02）、错误汇报（T-03）。三份都是插件在对应任务里落盘的原始文件，未做润色与改写。",
			kind: "Markdown · 3 份",
			file: "/artifacts/AGIDSH-E-2026-0011/story-t01.md",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0011/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 161709,
					sha256: "9828ad46fb543f85c48751a556f88c31c0bfcddd2208f33ab1ed276db5be8c1e",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0011/screenshots/t02-r1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 192116,
					sha256: "a3c3e03886f78a4ca48ab0c0d7d1b5dcf33f78d9bedacfb5cb368c0bdc1be87a",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0011/screenshots/t03-r1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 184824,
					sha256: "a99ba4f34f6ea63edae596de12625232b40a99b5b8541541dc08890e918e910c",
				},
			],
			bytes: 1107,
			sha256: "9f5baff84a6af4b1bb4139aa0e8a15520674f8b725591e91c74a2c4aa3d72168",
			generatedAt: "2026-12-26",
			tool: "oh-story-dsh（zenstory-ai-oh-story-dsh）",
			task: "下载并校验 Release v0.2.0 tgz（2,937,500B，sha256 7f368985…）→ 静态扫描 → 在 Node 24 + DSH rc.4 下装进独立 story/headless profile，起 :3081 Web 工作台并用 Playwright 巡检首页与四个入口",
			format: "Markdown（UTF-8）",
			runtime: "纯文本，浏览器或编辑器直接打开",
			metrics: [
				{ label: "交付物", value: "story-t01.md 1,107 B · drama-t02.md 1,295 B · error-t03.md 875 B" },
				{ label: "验收截图", value: "3 张（T-01/T-02/T-03 最终轮）" },
			],
			provenance: [
				"由被测插件 oh-story 在 DSH 0.3.0-rc.4 的评测会话中直接生成，对应评测任务 T-01 / T-02 / T-03。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未改写内容，原样放在站内供访问。",
				"同目录 screenshots/ 下的 3 张 PNG 为对应任务的最终成功帧，与主产物同源，原样归档未裁剪、未调色。",
			],
		},
	],
	"AGIDSH-E-2026-0012": [
		{
			id: "0012",
			taskId: "T-01",
			title: "marktext 安装后检查留痕",
			summary:
				"被测插件 marktext 安装完成后的界面实拍，共 7 张检查截图，本页收录最后一张。插件本身产出的是可编辑文本内容，未生成独立文件交付物。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0012/screenshots/inspect-07.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0012/screenshots/inspect-07.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 115409,
					sha256: "0a17ebaee0d6468beeffb961f4c52d53f5faf442d75fa6e360f4d4f115a51aa3",
				},
			],
			bytes: 115409,
			sha256: "0a17ebaee0d6468beeffb961f4c52d53f5faf442d75fa6e360f4d4f115a51aa3",
			generatedAt: "2026-12-26",
			tool: "dsh-marktext（roland0511-dsh-marktext）",
			task: "下载 npm dsh-marktext@0.1.20（6.34MB，6.7s）装进独立 marktext profile，补 web-app bundle 起 :3082 Web 工作台，点击工作区 marktext-t01.md 验证 iframe 渲染与工具栏",
			format: "PNG（1280×900 级浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "检查轮次", value: "7 张检查截图（inspect-01 … inspect-07）" },
				{ label: "本页收录", value: "inspect-07.png（最终状态）" },
			],
			provenance: [
				"由评测方在被测插件 marktext 安装完成后实机截取，作为安装验收留痕。",
				"插件安装与运行过程见同页「评测过程记实」时间线。",
			],
		},
	],
	"AGIDSH-E-2026-0013": [
		{
			id: "0013",
			taskId: "T-01",
			title: "oa 文档插件四任务验收留痕",
			summary:
				"被测插件 oa 在 T-01 至 T-04 四个任务中的最终验收帧。本插件的任务产出为会话内的文档内容，未生成独立文件交付物。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0013/screenshots/t04.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0013/screenshots/t01-r2.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 223918,
					sha256: "5fe8865a0e73c5c00d6a703f6d0d752b02be0b0318003d5c93496ba70095b14e",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0013/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 179435,
					sha256: "17eca200d24bb1c5f7ca90dba79f7f9a51757d41c9409d86f2f86f632b0cc9a4",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0013/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 162691,
					sha256: "fa44997721bee9d9778fac6b57c1f544a6f29a409b50be27383d5cafee5a8328",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0013/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 102205,
					sha256: "12d4004d433fd723c088a7ad6ca162b86105a10b8378569c4f1926d0b1c0e3a4",
				},
			],
			bytes: 102205,
			sha256: "12d4004d433fd723c088a7ad6ca162b86105a10b8378569c4f1926d0b1c0e3a4",
			generatedAt: "2026-12-26",
			tool: "open-artifacts (dsh-open-artifacts)（openartifactsai-open-artifacts）",
			task: "主任务（重复 3 次）：/open-artifacts docs 创建中文「社区旧书交换活动说明」文档 artifact（活动目的/参与方式/时间地点三段），落盘当前工作目录并核对文件数与校验",
			format: "PNG（1440×900 浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "任务覆盖", value: "T-01 / T-02 / T-03 / T-04" },
				{ label: "验收截图", value: "4 张（每任务 1 张最终帧）" },
			],
			provenance: [
				"由被测插件 oa 在 DSH 0.3.0-rc.4 的评测会话中产生页面后实机截取，对应评测任务 T-01 至 T-04。",
				"截图为最终成功轮，未裁剪、未调色、未二次压缩。",
			],
		},
	],
	"AGIDSH-E-2026-0014": [
		{
			id: "0014",
			taskId: "T-01",
			title: "gw 公文写作插件四任务验收留痕",
			summary:
				"被测插件 gw 在 T-01 至 T-04 四个任务中的最终验收帧。插件产出为会话内的公文正文，未生成独立文件交付物。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0014/screenshots/t04.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0014/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 281228,
					sha256: "99b97b959ae938eb0eb16996a215d569003092bf0c48f1cebbdb324f3b37862f",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0014/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 232633,
					sha256: "09a7a538d12fa86b0765661ea11dfb21caef4ed23d64c4fee2e519950281d781",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0014/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 168550,
					sha256: "66e4d8a178013121fd12ab16bea12d257dd5277b8a4066ba8655af7f39b6f9e3",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0014/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 94249,
					sha256: "783e6241f42655808026bff9ce405e9a2d1ddebdb3436a9637fe210b54bf462e",
				},
			],
			bytes: 94249,
			sha256: "783e6241f42655808026bff9ce405e9a2d1ddebdb3436a9637fe210b54bf462e",
			generatedAt: "2026-12-26",
			tool: "gongwen-skill（公文全流程处理专家）（linhut-gongwen-skill）",
			task: "主任务（重复 3 次）：基于 GB/T 9704 生成《关于开展社区阅读推广活动的通知》并输出 gongwen-t01.docx，再做一次格式检查与修复",
			format: "PNG（1440×900 浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "任务覆盖", value: "T-01 / T-02 / T-03 / T-04" },
				{ label: "验收截图", value: "4 张（每任务 1 张最终帧）" },
			],
			provenance: [
				"由被测插件 gw 在 DSH 0.3.0-rc.4 的评测会话中产生内容后实机截取，对应评测任务 T-01 至 T-04。",
				"截图为最终成功轮，未裁剪、未调色、未二次压缩。",
			],
		},
	],
	"AGIDSH-E-2026-0015": [
		{
			id: "0015",
			taskId: "T-01",
			title: "ow 办公写作插件四任务验收留痕",
			summary:
				"被测插件 ow 在 T-01 至 T-04 四个任务中的最终验收帧，取各任务长时运行（long）的最终一轮。插件产出为会话内文档，未生成独立文件交付物。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0015/screenshots/t04-long.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0015/screenshots/t01-long1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 232786,
					sha256: "bca842b5f245d61c37ea616a941f91d716b65ae05185800757791cf4ecfdb2ff",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0015/screenshots/t02-long.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 278499,
					sha256: "7fe56a53d6aad7a9303dfb9bba433b04dd7796164a884cbbb18056c9cae49629",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0015/screenshots/t03-long.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 291165,
					sha256: "86dd0d8d96bf4345bfce42ab798e82618ffbd39cd70c876017a107a8046b56ab",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0015/screenshots/t04-long.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 132860,
					sha256: "c0885376c6851b914efa7a3c24640f5b0ae7d0f661edec5fccf13feec7f0b50f",
				},
			],
			bytes: 132860,
			sha256: "c0885376c6851b914efa7a3c24640f5b0ae7d0f661edec5fccf13feec7f0b50f",
			generatedAt: "2026-12-26",
			tool: "dsh-openwrite（小说创作 / OpenWrite 创作工作台）（lipu-jpg-openwrite）",
			task: "主任务（重复 3 次）：用 OpenWrite 为《旧书店的明日日记》建作品目录、写题材与人物设定，并调用章节创作能力写约 300 字第一章",
			format: "PNG（1440×900 浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "任务覆盖", value: "T-01 / T-02 / T-03 / T-04" },
				{ label: "取帧口径", value: "各任务长时运行轮的最终帧" },
			],
			provenance: [
				"由被测插件 ow 在 DSH 0.3.0-rc.4 的评测会话中产生内容后实机截取，对应评测任务 T-01 至 T-04。",
				"评测过程中存在多轮重跑（t01-r1…r4 等），此处取最终长时轮，未美化失败步骤——失败与重跑见同页时间线。",
			],
		},
	],
	"AGIDSH-E-2026-0017": [
		{
			id: "0017",
			taskId: "T-01",
			title: "desk 桌面环境插件四任务验收留痕",
			summary:
				"被测插件 desk 在 T-01 至 T-04 四个任务中的最终验收帧。插件产出为会话内内容与本机工作区文件，未生成独立交付文件。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0017/screenshots/t04.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0017/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 156462,
					sha256: "febdae40a381dc23f95504633c90cbeb5f8bde67c8fa3eefdee2520592813099",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0017/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 156443,
					sha256: "9a66b50a3931188ee3f54e299470f9b61e8f3f71915ee43c8c990fa420954d02",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0017/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 370505,
					sha256: "f63063fc1ae6b7f0016ee063f55884ee4b8e0851c8e425d28fa4656c774e621c",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0017/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 368843,
					sha256: "f9e8c5dd1ee73388ef0684a242022d3e7c7697e100ab45450e97fe2a7c82a0b0",
				},
			],
			bytes: 368843,
			sha256: "f9e8c5dd1ee73388ef0684a242022d3e7c7697e100ab45450e97fe2a7c82a0b0",
			generatedAt: "2026-12-26",
			tool: "dsh-media-desk（自媒体工作台）（woniuniuniu-dsh-media-desk）",
			task: "主任务（重复 3 次）：在 Media Desk Assistant 记一条「社区旧书交换日」灵感并生成约 200 字公众号文字稿（不生图），核对灵感卡、文章标题与状态",
			format: "PNG（1440×900 浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "任务覆盖", value: "T-01 / T-02 / T-03 / T-04" },
				{ label: "验收截图", value: "4 张（每任务 1 张最终帧）" },
			],
			provenance: [
				"由被测插件 desk 在 DSH 0.3.0-rc.4 的评测会话中实机截取，对应评测任务 T-01 至 T-04。",
				"截图为最终成功轮，未裁剪、未调色、未二次压缩。",
			],
		},
	],
	"AGIDSH-E-2026-0020": [
		{
			id: "0020",
			taskId: "T-01",
			title: "openpencil 开放式画板四任务验收留痕",
			summary:
				"被测插件 openpencil 在 T-01 至 T-04 四个任务中的最终验收帧。插件产出为会话内绘制内容，未生成独立文件交付物。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0020/screenshots/t04.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0020/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 81912,
					sha256: "46b4f50f205c1466ee4a7e2474a6f70e3971754702755446591e9486c08f9909",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0020/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 30530,
					sha256: "639e00cd195c6f3f01c6ef1238d876809b4feee8be5c4e88c2bea9b19c105a43",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0020/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 157084,
					sha256: "e00005448a8bca06f89574da8d37073283dd9f0132c1035e812a0ac8c52c80be",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0020/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 85561,
					sha256: "bb83d353a6a898035559e538cf9fa902f0ae0a9ea10751a4400ed60ea44e5936",
				},
			],
			bytes: 85561,
			sha256: "bb83d353a6a898035559e538cf9fa902f0ae0a9ea10751a4400ed60ea44e5936",
			generatedAt: "2026-12-26",
			tool: "OpenPencil（Agent 驱动的矢量设计画布）（zseven-w-openpencil）",
			task: "主任务（重复 3 次）：用 @zseven-w/dsh-openpencil 制作一份旧书店日记主题的落地页设计稿（中文），要求 Header + Hero + 三张等宽卡片 + Footer，核对是否产出可编辑 .op 文件与精确预览",
			format: "PNG（1440×900 浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "任务覆盖", value: "T-01 / T-02 / T-03 / T-04" },
				{ label: "取帧口径", value: "T-01 取第三轮（t01-r3）最终帧" },
			],
			provenance: [
				"由被测插件 openpencil 在 DSH 0.3.0-rc.4 的评测会话中实机截取，对应评测任务 T-01 至 T-04。",
				"T-01 经三轮重跑后收敛，取第三轮最终帧；失败与重跑见同页时间线。",
			],
		},
	],
	"AGIDSH-E-2026-0021": [
		{
			id: "0021",
			taskId: "T-01",
			title: "OpenMotion OAuth 授权页与三任务验收留痕",
			summary:
				"被测插件 openmotion（OpenMotion 视频与模板 MCP）的评测产物：一份 OAuth 2.1 授权服务器授权落地页原件，以及 T-01/T-02/T-05 三个任务的最终验收帧。授权落地页由评测方在实测 OAuth 2.1 流程时取得，是本条「技术通路完备、卡点在账号」的原始现场。",
			kind: "HTML 授权页 + PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0021/oauth-authorize-landing.html",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0021/screenshots/t01-b2.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 221814,
					sha256: "0cfd66f9086bec8e3a2dca542f79956ba41150d733d0bdde4139ffe918a7fbee",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0021/screenshots/t02-b2.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 202288,
					sha256: "028b06369f443a2ffacb97cc4b111eeefaf5eba11cff3b7235b55ae8af11b623",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0021/screenshots/t05-b1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 244131,
					sha256: "7d03ba6e9981f9b4182808d6de0f21d9882089ed95a4bd10ad91da86094559aa",
				},
			],
			bytes: 1868,
			sha256: "f97e44ed8675fb5451e15b749c8c08854ee5b0045fe315fe60830e437d565d39",
			generatedAt: "2026-12-26",
			tool: "openmotion（OpenDesign Cloud 视频/游戏 MCP 客户端）（nexu-io-openmotion）",
			task: "用 openmotion Skill 制作一条 5 秒中文短片「旧书店明日日记」，按 Skill 说明连接 OpenMotion Cloud MCP，完成后给出项目 ID 与预览链接",
			format: "HTML（UTF-8）+ PNG",
			runtime: "授权页为静态 HTML，浏览器直接打开",
			metrics: [
				{ label: "授权服务器", value: "issuer=https://apps.open-design.ai" },
				{ label: "动态注册", value: "POST /oauth/register → 201 发放 client_id" },
				{ label: "PKCE", value: "S256，公开客户端（token_endpoint_auth_methods_supported 含 none）" },
				{ label: "验收截图", value: "3 张（T-05 只读探查 / T-01 短片 / T-02 模板库）" },
			],
			provenance: [
				"oauth-authorize-landing.html 为评测方实测 OpenMotion 授权服务器时抓取的授权落地页原件（1,868 B），未改写。",
				"同目录 screenshots/ 下 3 张 PNG 为 T-05 / T-01 / T-02 的最终验收帧，原样归档。",
				"本条评测的核心结论是：OAuth 2.1 技术通路完整（DCR 201 + PKCE S256 + 公开客户端 + 全套 scope），硬门槛是需要 OpenDesign Cloud 账号——详见评测报告「事实来源与采信规则」。",
			],
		},
	],
	"AGIDSH-E-2026-0022": [
		{
			id: "0022",
			taskId: "T-01",
			title: "ppt-design-skill 交付的两份 PPTX",
			summary:
				"被测插件 ppt-design-skill 在评测任务中真实生成的两份 PowerPoint 文件：一份按「2026年12月运营复盘」主题生成，另一份是「旧书店明日日记」三页演示。文件为插件直接落盘的成品，未经本站加工。",
			kind: "PPTX · 2 份",
			file: "/artifacts/AGIDSH-E-2026-0022/2026年12月运营复盘.pptx",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0022/screenshots/t01-r2.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 216220,
					sha256: "955804457586918508d47bd502456178e967b297735a23e5f9a27b57733d6989",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0022/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 243508,
					sha256: "3f96e8eaf56677fd182f3b4e620ca8ea051a6406d39b3ce3aca3a3e182189b74",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0022/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 195893,
					sha256: "6d0e9d3658355fec87930377ec799b5894eb58ca5d46bfe5e5a4d866d4d2f8f3",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0022/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 90362,
					sha256: "882de35d7faa6a1e69f1215c9828f01485577e770c9b8f897771e87ba2fa6011",
				},
			],
			bytes: 50774,
			sha256: "9d1963f1b7eb1af7d0f2caf689ace71ffb8413da98e5c5505b4cd1bd27930a68",
			generatedAt: "2026-12-26",
			tool: "PPT-Design-Skill（真 PPTX 生成与主题系统）（sunchaokun-ppt-design-skill）",
			task: "主任务（重复 3 次）：用 PPT-Design-Skill 生成一份「旧书店明日日记」主题的中文 PPTX，检查是否产出真 pptx、页数与中文文案是否完整、是否渲染出预览图",
			format: "PPTX（Office Open XML）",
			runtime: "PowerPoint / WPS / LibreOffice 可打开",
			metrics: [
				{ label: "交付物", value: "2026年12月运营复盘.pptx 50,774 B · old-bookshop-tomorrow-diary.pptx 37,643 B" },
				{ label: "验收截图", value: "4 张（T-01/T-02/T-03/T-04 最终帧）" },
			],
			provenance: [
				"由被测插件 ppt-design-skill 在 DSH 0.3.0-rc.4 的评测会话中直接生成，对应评测任务 T-01 与 T-02。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未改写幻灯片内容，原样放在站内供下载。",
			],
		},
	],
	"AGIDSH-E-2026-0023": [
		{
			id: "0023",
			taskId: "T-01",
			title: "归藏设计产出的「旧书店明日日记」落地页",
			summary:
				"被测插件 guizang-design 生成的浅色落地页成品：顶部导航、Hero 标题与简介、三张荐书卡片，配套本地素材与内联样式。单文件 HTML，直接双击即可打开。",
			kind: "HTML · 自包含单文件",
			file: "/artifacts/AGIDSH-E-2026-0023/旧书店明日日记.html",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0023/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 187068,
					sha256: "57bb916cfb9ca1068c1668b25f617cb200c13297fb5700c70a1ac9758516e78e",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0023/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 177130,
					sha256: "6912bf40d1d7b654a470c346fb6e0b4c1d25e5599ed855e9d4e31e27afd8c304",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0023/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 188322,
					sha256: "7a9b5cd6f4b3b657f21e6d792668fff800b3723bba9e6e9361fe0d5c2a3a2de1",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0023/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 87725,
					sha256: "7cb2cd425568292a7ef8b46b491e50ed1d9ae7dec32a0a943e07ecae41afb94d",
				},
			],
			bytes: 1092574,
			sha256: "2c4e65b2c3d0e234197ca124d1e6e434b8a82db68fb496c9d6d7882a1b50be8f",
			generatedAt: "2026-12-26",
			tool: "歸藏设计（中文网页 PPT 与图文卡片）（op7418-dsh-guizang-design）",
			task: "主任务：用「歸藏设计」在 ~/dsh-live/artifacts/guizang/ 下做一份 3 页中文网页 PPT（封面、书店介绍、三本书目），使用插件的网页 PPT 能力与统一设计系统，给出 HTML 路径与预览方式",
			format: "HTML（内联 CSS/JS，本地素材）",
			runtime: "离线可用，浏览器直接打开",
			metrics: [
				{ label: "主产物", value: "旧书店明日日记.html 1,092,574 B" },
				{ label: "验收截图", value: "4 张（T-01/T-02/T-03/T-04 最终帧）" },
			],
			provenance: [
				"由被测插件 guizang-design 在 DSH 0.3.0-rc.4 的评测会话中直接生成，对应评测任务 T-01。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未改写样式、脚本或内容，原样放在站内供访问。",
			],
		},
	],
	"AGIDSH-E-2026-0024": [
		{
			id: "0024",
			taskId: "T-01",
			title: "ModLens 模态分析四任务验收留痕",
			summary:
				"被测插件 ModLens 在 T-01 至 T-04 四个任务中的最终验收帧。插件产出为分析结论与图表数据（会话内），未生成独立文件交付物。",
			kind: "PNG 验收截图",
			file: "/artifacts/AGIDSH-E-2026-0024/screenshots/t04.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0024/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 209804,
					sha256: "ec50dc672fbf59157048674170d06a907067587b95808575bc4c60619f3e0fae",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0024/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 217626,
					sha256: "0cd9db83dd324abb06a10b705fb88b57cd2c79b7277f0c036e82a361a3c892b9",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0024/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 172595,
					sha256: "d4f2835a4c7ddb39ae850168f4bef7085522f7e4b732f75841e635aec3f524e4",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0024/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 87382,
					sha256: "68fab934adc749dfe48c545e21ba6273e7694d3d6281b94b0675a6f96382cee0",
				},
			],
			bytes: 87382,
			sha256: "68fab934adc749dfe48c545e21ba6273e7694d3d6281b94b0675a6f96382cee0",
			generatedAt: "2026-12-26",
			tool: "ModLens（给纯文本模型装上视觉）（liustack-modlens）",
			task: "主任务：用 @liustack/modlens 读取 ~/agidsh-eval-runs/AGIDSH-E-2026-0024/sample1.png，输出完整 OCR 文字、阅读顺序版面区域与关键实体，并把结构化 JSON 证据保存到 ~/dsh-live/artifacts/modlens/sample1-evidence.json；缺视觉引擎时如实说明错误与修复步骤",
			format: "PNG（1440×900 浏览器视口）",
			runtime: "静态图片，浏览器直接打开",
			metrics: [
				{ label: "任务覆盖", value: "T-01 / T-02 / T-03 / T-04" },
				{ label: "取帧口径", value: "T-01 取第三轮（t01-r3）最终帧" },
			],
			provenance: [
				"由被测插件 ModLens 在 DSH 0.3.0-rc.4 的评测会话中实机截取，对应评测任务 T-01 至 T-04。",
				"T-01 经三轮重跑后收敛，取第三轮最终帧；失败与重跑见同页时间线。",
			],
		},
	],
	"AGIDSH-E-2026-0025": [
		{
			id: "0025",
			taskId: "T-01",
			title: "next-ai-draw-io 生成的 draw.io 流程图",
			summary:
				"被测插件 next-ai-draw-io 在 T-01 流程图任务中真实生成并落盘的 draw.io 源文件（XML 格式），可直接用 draw.io 打开并继续编辑。",
			kind: "draw.io XML · 1 份",
			file: "/artifacts/AGIDSH-E-2026-0025/old-bookstore.drawio",
			bytes: 1345,
			sha256: "2d9392dd6506a23bff4815ea14538ea04179c752cce717e6a017f5478f50d470",
			generatedAt: "2026-12-26",
			tool: "next-ai-draw-io（Next AI Draw.io · MCP Server）（dayuanjiang-next-ai-draw-io）",
			task: "主链路：initialize → tools/list → start_session → 打开 localhost:6002 预览标签 → create_new_diagram（3 节点 + 1 连线）→ edit_diagram（+1 节点）→ export_diagram 导出 .drawio/.svg/.png",
			format: "draw.io（mxGraph XML）",
			runtime: "draw.io / diagrams.net 可打开并编辑",
			metrics: [
				{ label: "主产物", value: "old-bookstore.drawio 1,345 B" },
				{ label: "验收截图", value: "0 张（本条为 API/MCP 侧评测，未产生浏览器可截屏的页面）" },
			],
			provenance: [
				"由被测插件 next-ai-draw-io 在 DSH 0.3.0-rc.4 的评测会话中直接生成，对应评测任务 T-01。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未改写图形内容，原样放在站内供下载。",
			],
		},
	],
	"AGIDSH-E-2026-0026": [
		{
			id: "0026",
			taskId: "T-01",
			title: "deepseek-design 交付的落地页、深色看板与三页 PPT",
			summary:
				"被测插件 deepseek-design 的三件真实交付物：一张浅色「旧书店明日日记」落地页、一张深色「运营总览」数据看板，以及一份三页 PPTX。均为插件在评测任务中直接落盘的成品。",
			kind: "HTML × 2 + PPTX × 1",
			file: "/artifacts/AGIDSH-E-2026-0026/old-bookstore.html",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0026/screenshots/t01-d1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 81837,
					sha256: "c86944c45837589dca15fd36e5564466cffdfd886da925cc9199f4098780232f",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0026/screenshots/t02-d1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 209703,
					sha256: "e066bf245411f7e5df91d5248893b0bca43aab3896ed472130c5dc88a23a5d31",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0026/screenshots/t03-d1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 140010,
					sha256: "22330380c6ae3d2c5709da41c35963ce6b2a682015bb31c5fe6fefefaf020051",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0026/screenshots/t04-d1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 83267,
					sha256: "2f0d936b865243b9a60bcaae780334c5fc053a267b56b53379c38adea5ab8633",
				},
			],
			bytes: 21149,
			sha256: "264b420f8a6edefef9534272d03b5b335ba0e218e0a0e4184f58ccb475135133",
			generatedAt: "2026-12-26",
			tool: "deepseek-design（DeepSeek Design：原生 Design / PPT 编辑器）（devin-axis-deepseek-design）",
			task: "用 DeepSeek Design 创建一个浅色「旧书店明日日记」落地页（顶部导航 + Hero + 三张荐书卡片），导出可运行 HTML 并说明用了哪些模板/组件",
			format: "HTML（本地素材）+ PPTX（Office Open XML）",
			runtime: "HTML 浏览器直接打开；PPTX 用 PowerPoint / WPS 打开",
			metrics: [
				{ label: "落地页", value: "old-bookstore.html 21,149 B（含 26 项 ipw-theme 令牌与 4 张配图）" },
				{ label: "深色看板", value: "运营总览-深色看板.html 33,994 B" },
				{ label: "三页 PPT", value: "旧书店明日日记-三页.pptx 90,971 B" },
				{ label: "验收截图", value: "4 张（T-01/T-02/T-03/T-04 最终帧）" },
			],
			provenance: [
				"由被测插件 deepseek-design 在 DSH 0.3.0-rc.4 的评测会话中直接生成，对应评测任务 T-01 与 T-02。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未改写样式与幻灯片内容，原样放在站内供访问与下载。",
			],
		},
	],
	"AGIDSH-E-2026-0027": [
		{
			id: "0027",
			taskId: "T-01",
			title: "DSH Design Studio 导出的单文件落地页",
			summary:
				"被测插件 dsh-design-studio 在「设计模式」预设下生成的「旧书店明日日记」落地页，并导出为 390 KB 的自包含单文件 HTML：顶部导航、Hero 大标题、三张荐书卡片，内联 SVG 图标系统与本地 webp 素材，断网可开。",
			kind: "HTML · 自包含单文件",
			file: "/artifacts/AGIDSH-E-2026-0027/旧书店明日日记.html",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0027/screenshots/d01-d1.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 396627,
					sha256: "8c5641e4f47ce965cddd07600223a0005ce81816c36df9963aae4eae599b68ed",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0027/screenshots/t01-r3.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 175494,
					sha256: "e3cc7a0a6cd97fd534bc402d4ec36daf7a0c3aa06e36f3cc3796367ecdb69743",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0027/screenshots/t02.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 185471,
					sha256: "9505022df5690ca31488485f1b49631094e6bfbacdce848c1b37d0eb28121597",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0027/screenshots/t03.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 124049,
					sha256: "4f3c7a9a0acfcf32cbf3290b7fc484d109cf650fae4c793bf360e342f113cd8c",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0027/screenshots/t04.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 95024,
					sha256: "ec4c2c54279c70b352d31d2cecee3398c8e180c13730ce0d1fb30847dbf58932",
				},
			],
			bytes: 390054,
			sha256: "5fe879e84f8f4c84bb35e74507189bffc37187c8a11c67597eff98fa8c8dfa3f",
			generatedAt: "2026-12-26",
			tool: "DSH Design Studio（DSH 右侧栏 AI 设计工作台）（orderg-x-dsh-design-studio）",
			task: "使用「设计台」（dsh-design-studio）右侧栏设计工作台，创建浅色「旧书店明日日记」落地页（顶部导航 + Hero + 三张荐书卡片），从内置模板/组件点选并导出可运行 HTML 到指定目录",
			format: "HTML（内联 CSS/JS + 本地 webp）",
			runtime: "离线可用，浏览器直接打开",
			metrics: [
				{ label: "主产物", value: "旧书店明日日记.html 390,054 B" },
				{ label: "源文件", value: "index.html 9,168 B · index.css 10,438 B · index.js 1,262 B" },
				{ label: "本地素材", value: "6 个 webp（c-north / c-plant / c-salt / card-you / note / window-day）" },
				{ label: "验收截图", value: "5 张（含 D-01 设计模式最终帧）" },
			],
			provenance: [
				"由被测插件 dsh-design-studio 2.12.3 在「设计模式」预设（studio.isEnabled 会话门控开启）下的评测会话中生成，对应评测任务 D-01。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未改写样式、脚本或文案，原样放在站内供访问。",
				"评测过程中该产物目录一度因 Agent 执行 chmod 644 通配符而被降权至 0644，导致宿主监听 EACCES 崩溃；修正目录权限后同一份产物复验渲染零报错（截图 489,508 B），确认产物本身无误——事故与绕法见同页时间线。",
			],
		},
	],
	"AGIDSH-E-2026-0028": [
		{
			id: "t01-lofi8",
			taskId: "T-01",
			title: "8 小节 lofi 小曲：4 轨工程、MIDI 与 24bit WAV",
			summary:
				"被测插件 dsh-medit 在 headless 会话里用 16 次工具调用（其中 15 次为 mcp__medit__*）驱动 medit 0.4.0：新建 82 BPM / A minor 工程 → structure（intro 2 小节 + chorus 6 小节）→ add_chords（Am F C G 两遍）→ add_bassline → add_drums（lofi，fill_every=4）→ add_melody（第 3 小节起 4 小节）→ export_midi + export_audio + project_save。三件产物同目录归档：WAV 6,857,060 B（24bit 立体声 44.1 kHz、25.915 秒）、MIDI 1,932 B（MThd format 1 / 5 ntrks / division 480）、工程 JSON 29,452 B（4 轨：Chords 64 / Bass 8 / Drums 151 / Lead 15 个音符）。",
			kind: "WAV 音频 + MIDI + 工程 JSON",
			file: "/artifacts/AGIDSH-E-2026-0028/t01/lofi8.wav",
			poster: "/artifacts/AGIDSH-E-2026-0028/screenshots/tour-03-editor-running-1440x900.png",
			screenshots: [
				{
					file: "/artifacts/AGIDSH-E-2026-0028/screenshots/tour-01-web-home-1440x900.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 70881,
					sha256: "d448e402fa6aa8081e6262bfa6dc1340e148c691c00ccb0c7bfee926eac432c4",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0028/screenshots/tour-02-medit-panel-open-1440x900.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 90474,
					sha256: "e162d174769fc65c29b447f801559f5231743eaa13e24f71eabf6672bff4f63c",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0028/screenshots/tour-03-editor-running-1440x900.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 180846,
					sha256: "e3ec7ab827ec55137273e2126d7129388f8e3d6df43b7daea827f2ee1c1d236b",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0028/screenshots/v2-editor-after-agent-runs-1440x900.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 185189,
					sha256: "f43d6d9d445358639844f519855571c3d64f1cfcc8a449940813289d0d7fb928",
				},
				{
					file: "/artifacts/AGIDSH-E-2026-0028/screenshots/v2-assistant-applied-1440x900.png",
					width: 1440,
					height: 900,
					theme: "light",
					bytes: 188086,
					sha256: "1d5140d375ea33d9d3562d8f499c6350d5449cec1c48c7a2d1e3a41d448d4135",
				},
			],
			bytes: 6857060,
			sha256: "3dc095fe219afacec710d9d2009dfbcf291e7d0777156b2761ac8499d213382a",
			generatedAt: "2026-12-27",
			tool: "dsh-medit 1.0.0（DSH 左侧栏 DAW 面板 + 95 个 medit MCP 工具）（8cheh-dsh-medit）",
			task: "点名 mcp__medit__* 工具：建 82 BPM / A minor 工程，2 小节 intro + 6 小节 chorus，加 Am F C G 和弦、根音贝斯、lofi 鼓（fill_every=4）与第 3 小节起 4 小节旋律，导出 MIDI 与音频并保存工程",
			format: "WAV（24-bit 立体声 44.1 kHz，25.915 s）+ Standard MIDI（format 1）+ medit 工程 JSON",
			runtime: "WAV 用系统播放器；MIDI 用任意 DAW；JSON 可用 medit 0.4.0（medit-mcp）重新打开",
			metrics: [
				{ label: "主产物", value: "lofi8.wav 6,857,060 B · 25.915 s · 24bit / 44.1 kHz 立体声" },
				{ label: "同目录归档", value: "lofi8.mid 1,932 B（e02a3e7382eb34c5…）· lofi8.json 29,452 B（aa6966aff7a14c5e…）" },
				{ label: "工程", value: "82 BPM · A minor · 4 轨（64/8/151/15 音符）· 8 小节 / 32 beats" },
				{ label: "本轮消耗", value: "30 s（session 24,518 ms）· 9,700 tokenDelta · 16 次调用 / 15 步" },
				{ label: "重跑", value: "R2 18,959 ms / R3 24 s；3/3 结构一致，WAV 同为 6,857,060 B 而 SHA-256 各异" },
				{ label: "验收截图", value: "5 张 1440×900（含面板内 DAW 运行帧）" },
			],
			provenance: [
				"由被测插件 dsh-medit 1.0.0 在 DSH 0.3.0-rc.4 headless 评测会话中调用 mcp__medit__* 工具生成，对应评测任务 T-01 首轮。",
				"归档文件与插件落盘产物逐字节一致（SHA-256 见本页指纹）；本站未转码、未裁剪、未改写音频与工程内容。",
				"同任务另两轮独立重跑（R2 / R3）产物同名、WAV 同为 6,857,060 B（渲染管线确定），SHA-256 各不相同（旋律由模型每轮重写，Lead 15 / 15 / 17 个音）；R2 / R3 未重复归档，字节与指纹见同页时间线。",
			],
			note: "headless 下 dsh-medit 的 Host 半边处于 pending（waiting for service: webServer），95 个 mcp__medit__* 工具照常挂载——本条产物来自纯工具链；5 张截图来自 web profile 的 1440×900 巡检。",
		},
		{
			id: "t02-remix",
			taskId: "T-04",
			title: "把 T-01 的 MIDI 当输入：导入 4 轨 → auto_master −14 LUFS → 导出 MP3",
			summary:
				"另一输入链路的实测：以 T-01 导出的 lofi8.mid 当输入，mcp__medit__* 依次 project_open（.mid）→ project_save（另存 remix.json）→ project_info → analyze_mix（−16.46 LUFS）→ auto_master（目标 −14 LUFS）→ analyze_mix（−14.14 LUFS）→ export_audio（MP3）→ project_save。导入 4 轨；auto_master 自动补出的 master 链为 eq(low_cut 25) → compressor(−14 dB, ratio 2) → stereo_width(1.05) → limiter(+6.67 dB, ceiling −1.0)；MIDI 不带曲式标记，导入后 sections 为空属预期。",
			kind: "MP3 音频 + 工程 JSON",
			file: "/artifacts/AGIDSH-E-2026-0028/t02/remix.mp3",
			bytes: 430539,
			sha256: "a892878e0bf6f35ba00917b0231a219a9db78dfd64a716fee9e8c5ab00b7bb14",
			generatedAt: "2026-12-27",
			tool: "dsh-medit 1.0.0（DSH 左侧栏 DAW 面板 + 95 个 medit MCP 工具）（8cheh-dsh-medit）",
			task: "把 T-01 产出的 lofi8.mid 当输入：导入 → 另存 → 量响度 → 自动母带 → 再量 → 导出 MP3",
			format: "MPEG-1 Layer III 128 kbps / 44.1 kHz（430,539 B）+ medit 工程 JSON（29,572 B）",
			runtime: "MP3 用系统播放器；JSON 可用 medit 0.4.0（medit-mcp）重新打开",
			metrics: [
				{ label: "主产物", value: "remix.mp3 430,539 B · MPEG-1 Layer III 128 kbps / 44.1 kHz" },
				{ label: "同目录归档", value: "remix.json 29,572 B（50f7ed8fc1b92711…，含 auto_master 链）" },
				{ label: "响度", value: "−16.46 LUFS → −14.14 LUFS（目标 −14）" },
				{ label: "本轮消耗", value: "20 s（session 16,089 ms）· 4,795 tokenDelta · 9 次调用 / 8 步" },
			],
			provenance: [
				"由被测插件 dsh-medit 1.0.0 在 DSH 0.3.0-rc.4 headless 评测会话中调用 mcp__medit__* 工具生成，对应评测任务 T-04。",
				"归档文件与 medit 0.4.0 的 export_audio 落盘结果逐字节一致（SHA-256 见本页指纹）；本站未转码、未重新编码。",
			],
			note: "输入文件是本评测 T-01 自己产出的 MIDI，等于把「导出 → 导入 → 母带 → 再导出」跑了一遍闭环；导入后 sections 为空（MIDI 不带曲式标记）。",
		},
		{
			id: "t03b-error-report",
			taskId: "T-06",
			title: "失败面原文：没有 AI 生成引擎 / 音频不存在 / 没有分轨引擎",
			summary:
				"有工程打开（probe.json，120 BPM 空工程）的前提下实测三类失败：generate_song、import_audio（nope.wav）、separate_stems。DSH 侧模型只收到三行 Error executing tool …；真实原因（no AI engine available: ComfyUI is not running at http://127.0.0.1:8188 …；audio file not found: …；no stem separator: run medit uvr install …）只出现在 stderr 的 anyio ExceptionGroup traceback 里。Agent 为此跑了 16 次 bash + 7 次 read 去日志与源码里找原文，才把这份报告写全：31 次调用 / 28 步 / 73 s / 29,386 tokenDelta。",
			kind: "TXT · 失败面记录 + 探针工程 JSON",
			file: "/artifacts/AGIDSH-E-2026-0028/t03b/error-report.txt",
			bytes: 1073,
			sha256: "2420656a425792c84974942ecbef9ca6b6c9fa041bc33b3e4a102e8b90c5a821",
			generatedAt: "2026-12-27",
			tool: "dsh-medit 1.0.0（DSH 左侧栏 DAW 面板 + 95 个 medit MCP 工具）（8cheh-dsh-medit）",
			task: "打开一个工程后依次调 generate_song、import_audio（不存在的 nope.wav）、separate_stems，逐字抄录报错并说明补救",
			format: "UTF-8 纯文本（1,073 B）+ medit 工程 JSON（probe.json，262 B）",
			runtime: "任意文本编辑器；probe.json 可用 medit 0.4.0 打开",
			metrics: [
				{ label: "触及失败面", value: "3 类（generate_song / import_audio / separate_stems）" },
				{ label: "本轮消耗", value: "73 s（session 67,516 ms）· 29,386 tokenDelta · 31 次调用 / 28 步" },
				{ label: "同目录归档", value: "probe.json 262 B（e3c6caad27a1a245…，120 BPM 空工程）" },
				{ label: "首轮对照", value: "T-05 原文 339 B —— 三步全卡在 no song open 前置校验" },
			],
			provenance: [
				"由被测插件 dsh-medit 1.0.0 在 DSH 0.3.0-rc.4 headless 评测任务 T-06 中由 Agent 落盘；三条工具层报错与三条内层原文逐字抄录，本站未改写。",
				"同任务首轮 T-05 只拿到 339 B 原文（三步都停在 no song open），T-06 的补测在打开工程后才触达引擎层与文件层；两份原文的对照见同页时间线。",
			],
			note: "这份文件同时是最关键的反面证据：generate_song 在上游抛出未包装的 anyio ExceptionGroup，DSH 层只剩 Error executing tool generate_song 一行，模型看不到真因，只能靠翻日志反推。",
		},
		{
			id: "t04-negative-sorted",
			taskId: "T-07",
			title: "负样本：不点名 medit 的普通文件任务，0 次 medit 工具",
			summary:
				"不点名任何 medit 工具的普通任务（读 notes.txt 三行 → 按字母序写 sorted.txt 并附一行 JSON 统计）：工具调用只有 read 与 write 各一次，mcp__medit__* 0 次，3 步 / 2 次调用 / 9 s（session 4,422 ms）/ 1,129 tokenDelta。产物 sorted.txt 19 B（alpha / charlie / delta）。",
			kind: "TXT · 负样本产物",
			file: "/artifacts/AGIDSH-E-2026-0028/t04/sorted.txt",
			bytes: 19,
			sha256: "b8da60be03014903bf0f8277e0f3884c0f6c440acce11356e6da8e954b05e9d7",
			generatedAt: "2026-12-27",
			tool: "DSH 0.3.0-rc.4 headless Agent（通用文件工具，未调用任何 mcp__medit__* 工具）",
			task: "读 notes.txt 三行，按字母序写入 sorted.txt，并输出一行 JSON 统计（负样本：验证 95 个 medit 工具不会被误触发）",
			format: "UTF-8 纯文本（19 B，三行）",
			runtime: "任意文本编辑器",
			metrics: [
				{ label: "产物", value: "sorted.txt 19 B（alpha / charlie / delta）" },
				{ label: "工具调用", value: "read + write 共 2 次；mcp__medit__* 0 次" },
				{ label: "本轮消耗", value: "9 s（session 4,422 ms）· 1,129 tokenDelta · 3 步" },
			],
			provenance: [
				"由 DSH headless Agent 在评测任务 T-07（负样本）中调用通用文件读写工具落盘；本站未改写。",
				"用于核验 95 个 mcp__medit__* 工具在无关任务里不会被拉起：本轮 0 次命中，3 步即完成。",
			],
		},
	],
};

export function artifactsForCode(code: string): EvalArtifact[] {
	return EVAL_ARTIFACTS[code] ?? [];
}

/** 989,923 → "989,923 B（967 KB）" */
export function formatBytes(n: number): string {
	if (!Number.isFinite(n) || n <= 0) return "—";
	const b = n.toLocaleString("en-US");
	if (n < 1024) return `${b} B`;
	return `${b} B（${(n / 1024).toFixed(n >= 102400 ? 0 : 1)} KB）`;
}
