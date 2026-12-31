import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/chat-import",
    "section": "use",
    "slug": "chat-import",
    "canonical": "/dsharness-guide/use/chat-import/",
    "title": "DeepSeek 聊天记录导入与模式衔接",
    "titleTag": "DeepSeek 聊天记录导入与模式衔接（0.4.1-alpha.1） - AGIDSH",
    "description": "对照官方导入指南与桌面客户端实机截图，核对从账号导入与上传官网 ZIP 两种路径、千条与五 GiB 上限、单分支与重复导入规则，以及 0.4.1-alpha.1 的续聊模式选择与聊天模式自动启用规则。",
    "level": "B",
    "sectionTitleZh": "日常使用",
    "baselineKeys": [
      "desktop-0.4.0-rc.2",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "导入 DeepSeek 官网（chat.deepseek.com）对话有两个入口方式，得到的会话内容相同：「从账号导入」（在 DSH 登录 DeepSeek 账号由 DSH 拉取导出）和「上传 ZIP 文件」（上传官网导出的原始 deepseek_data-*.zip）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "837e9b8c9fc2cd00ef3dff4b8f1d3e7647a6ef69"
    },
    {
      "id": "F2",
      "text": "桌面端入口路径：应用菜单打开「设置」→「通用设置」，在「数据管理」分组找到「导入 DeepSeek 会话」行点击「导入」（该行说明为从 DeepSeek 账号或官网导出的 ZIP 文件导入聊天记录；上方另有「在使用官方模型 API 时上传 Session Log」开关，本机截图时处于开启状态）。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "d3c7be0e0c01883605c4df2acf365d0275889f2f",
      "imageKey": "import-settings-entry"
    },
    {
      "id": "F3",
      "text": "0.4.0-rc.2 实机「从账号导入」页签显示当前登录账号卡片（账号与头像区域已在公开截图中模糊处理）与「导入到」工作区下拉，提示原文：导入是一次性的，之后在 DeepSeek 官网的对话不会自动同步；每次最多导入最近更新的 1000 个对话，再次导入可能重复。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "d3c7be0e0c01883605c4df2acf365d0275889f2f",
      "imageKey": "import-account-dialog"
    },
    {
      "id": "F4",
      "text": "0.4.0-rc.2 实机「上传 ZIP 文件」页签显示虚线上传区「将 ZIP 文件拖到此处，或点击选择」，副标题注明「DeepSeek 官网导出的 deepseek_data-*.zip」；下方同样需选「导入到」工作区，未选文件时「导入」按钮呈灰色不可点。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "d3c7be0e0c01883605c4df2acf365d0275889f2f",
      "imageKey": "import-zip-dialog"
    },
    {
      "id": "F5",
      "text": "官网导出方法：登录 chat.deepseek.com，在系统设置 → 数据管理里点「导出所有历史对话」一行发起导出，生成后在有效期内点「下载」保存原始 ZIP，官方要求不要解压。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "837e9b8c9fc2cd00ef3dff4b8f1d3e7647a6ef69"
    },
    {
      "id": "F6",
      "text": "导入条数上限 maxSessions 默认 1000 个，按 chat_session_index.json 中 updated_at（并列再比 inserted_at、再比 id）取最近 N 个，按压缩包顺序逐个导入；某会话失败时由索引里下一个更旧的会话补位。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F7",
      "text": "导入器只接受 manifest.json 里 export_format_version 等于 3 的导出包（非 3 报 unsupported-version）；大小上限：压缩包 maxUploadBytes 默认 5 GiB（5368709120 字节），包内单条目 maxEntryBytes 默认 256 MiB（268435456 字节，更大条目永不解压），标题上限 maxTitleBytes 默认 80 UTF-8 字节。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F8",
      "text": "导入只保留每条对话的当前分支：链以 current_message_id 结尾（缺失、为 null 或指向不存在消息时取 id 最大的消息），其余分支丢弃；编辑过提问或重新生成过回答的历史分支不会全部进来。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F9",
      "text": "几类内容明确不导入：回答被 CONTENT_FILTER 撤回的提问与回答整轮略去（模型也看不到）；PARTIAL_FILE_READ、TOOL_FIND、TIP、CONTENT_RISK 记录不导入；保存账号资料的 user.json 不读取。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F10",
      "text": "图片与非图片附件处理不同：导出中的图片会保存为会话附件；非图片文件（以及缺失、超限、类型不支持或被附件服务拒绝的图片）只生成无字节的合成文件卡片，显示名称和大小但不能打开、也不含文件本体。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F11",
      "text": "可靠性边界：压缩包目录在写入前整体校验（目录损坏则零写入）；导入器等待 sessionData.create(header, { seed, signal }) 返回，再把数据交给 agents.createFromData(data, { signal })，初始历史经过与在线会话相同的 validateSessionLog 校验，失败的会话跳过不影响其他会话；取消或中途失败前已写入的会话会保留并刷新列表。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F12",
      "text": "关闭对话框的不同含义：上传 ZIP 时关闭对话框会取消当前请求；从账号导入若 DeepSeek 还在生成导出，关窗只结束本 Host 的等待（服务端导出继续），下次再点「导入」会接着等同一次导出或直接下载已完成结果。账号导入的每个请求向 ctx.deepseekAccount.authorize() 索取 harness 域授权，超时由 exportRequestTimeoutMs 控制（默认 30000，取值 1–120000）；HTTP 401 与业务码 40003 会作废该次登录，未列出的业务码按 account-request-failed 失败。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F13",
      "text": "同一 Host 同一时间只运行一个导入任务；并发再点导入会收到「已有一个导入正在进行，请稍后再试」提示。上传压缩包会完整暂存到磁盘（发布组合默认在 $DSH_HOME/cache/deepseek-chat-import），导入结束或进程退出时释放。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/account/deepseek-chat-import/README.zh.md",
      "sourcePath": "packages/account/deepseek-chat-import/README.zh.md",
      "blobSha": "0b2ebc4738d313a6d5ba9426c929842790842a91"
    },
    {
      "id": "F14",
      "text": "导入后的会话出现在所选工作区下，保留原标题和时间，可在输入框直接发新消息接着聊；继续对话需要可用的模型（登录 DeepSeek 账号或配置模型提供方），在第一条新消息发出前可以用输入框模式按钮切换「聊天模式」或「智能体模式」，新消息发出后该会话模式不能再更改。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "837e9b8c9fc2cd00ef3dff4b8f1d3e7647a6ef69"
    },
    {
      "id": "F15",
      "text": "「聊天模式」预设贴近官网对话体验：支持模型思考与联网搜索（预设补丁中工具只放行 web_search 与 web_fetch），不读写工作区文件也不运行命令；需要 DSH 读写文件或运行命令时应选「智能体模式」。打开尚未选择模式的导入对话时聊天模式会自动启用，除非你在「设置 → 会话模式 → 高级设置」里手动关闭「启用聊天模式」。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/deepseek-chat-import.zh.md",
      "sourcePath": "docs/user/guide/deepseek-chat-import.zh.md",
      "blobSha": "837e9b8c9fc2cd00ef3dff4b8f1d3e7647a6ef69"
    }
  ],
  "quickFacts": [
    {
      "label": "桌面入口",
      "value": "设置 → 通用设置 → 数据管理 → 导入 DeepSeek 会话 → 导入",
      "factRef": "F2"
    },
    {
      "label": "两种来源",
      "value": "从账号导入（需登录 DeepSeek）或上传官网原始 ZIP",
      "factRef": "F1"
    },
    {
      "label": "包格式版本",
      "value": "export_format_version 必须为 3，ZIP 不用解压",
      "factRef": "F5"
    },
    {
      "label": "默认条数与体积上限",
      "value": "每次最多最近 1000 个会话；包上限 5 GiB，单条目 256 MiB",
      "factRef": "F6"
    },
    {
      "label": "一次性导入",
      "value": "不同步官网新对话，再次导入会重复写入同名会话",
      "factRef": "F3"
    },
    {
      "label": "分支与撤回",
      "value": "只导 current_message_id 当前分支，被内容过滤撤回轮次不导入",
      "factRef": "F8"
    },
    {
      "label": "续聊模式",
      "value": "首条新消息前可选聊天模式或智能体模式，发出后不可再改",
      "factRef": "F14"
    }
  ],
  "doc": [
    {
      "id": "entry-and-two-ways",
      "heading": "入口位置与两种方式怎么选",
      "conclusionZh": "两种方式最终写入工作区的会话相同：已在 DSH 登录 DeepSeek 账号时直接用账号导入，未登录或已有导出包时上传 ZIP。",
      "appliesLine": "适用：桌面客户端与 Web UI · 版本 0.4.1-alpha.1 · 跨 Windows / macOS",
      "steps": [
        "打开「设置 → 通用设置」，向下找到「数据管理」分组，点「导入 DeepSeek 会话」右侧的「导入」按钮打开对话框。",
        "选「从账号导入」：确认卡片上的 DeepSeek 账号是你官网正在用的账号（未登录时点卡片上的登录按钮完成登录），在「导入到」选接收工作区。",
        "选「上传 ZIP 文件」：先把官网 deepseek_data-*.zip 原样下载到本地，拖进虚线框或点击选择文件，再选「导入到」工作区。",
        "点「导入」后对话框显示上传/导出/导入进度与「正在导入 n/K」计数，完成后显示成功数量、无法导入数量以及因超出上限未导入的更早会话数量。"
      ],
      "boundaries": [
        "「导入到」默认当前会话所在工作区；需要换目录可下拉选「添加工作区…」。",
        "接收工作区在写入时仍需已登记且目录存在，否则对应会话无法写入。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4"
      ],
      "images": [
        {
          "imageKey": "import-settings-entry",
          "alt": "通用设置数据管理分组中的导入 DeepSeek 会话按钮"
        }
      ]
    },
    {
      "id": "website-export-and-format",
      "heading": "官网导出 ZIP 与压缩包格式硬指标",
      "conclusionZh": "ZIP 必须来自 DeepSeek 官网「导出所有历史对话」且格式版本为 3，直接传原文件不要解压或二次打包改结构。",
      "appliesLine": "适用：上传 ZIP 文件方式 · 格式校验规则",
      "steps": [
        "在浏览器登录 chat.deepseek.com → 系统设置 → 数据管理 →「导出所有历史对话」发起导出，等生成后点「下载」保存 deepseek_data-*.zip。",
        "留意官网页面显示的过期时间：已过期或想包含最近新对话时点「重新导出」；距上次导出很近时服务端可能复用上一份导出并给出对应提示。",
        "保持原 ZIP 不解压：导入器读取 manifest.json 检查 export_format_version 是否为 3（不是 3 直接报 unsupported-version）。",
        "大文件检查：整个压缩包不超过 5 GiB（5,368,709,120 字节），浏览器会先读 limits() 拦截超限文件；包内任何单条目声明解压后不得超过 256 MiB。"
      ],
      "boundaries": [
        "上传大压缩包前确保系统盘/缓存目录有足够空余空间（暂存区默认在 $DSH_HOME/cache/deepseek-chat-import），空间不足会以 staging-failed 失败。",
        "默认配置最多接收 5 GB 以内官网写出的一切导出；通过 patch 改插件 config 会替换整份配置，须连同暂存目录与限额一起写全。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F13"
      ],
      "commands": [
        "# 在 macOS / Linux 查看 ZIP 大小（只读检查，不解压）",
        "ls -lh ~/Downloads/deepseek_data-*.zip"
      ]
    },
    {
      "id": "what-gets-in-and-skipped",
      "heading": "哪些内容进来、哪些被丢弃或变成卡片",
      "conclusionZh": "只导最近 1000 个会话里的当前显示分支与图片；非图片附件只有文件名卡片，撤回轮次与特定系统记录不进来。",
      "appliesLine": "适用：导入范围核对 · 官方插件 README 固定 commit",
      "steps": [
        "会话排序：按 chat_session_index.json 的 updated_at（再 inserted_at、再 id）挑最近 1000 个；失败的席位由更旧的候选补位。",
        "分支选择：编辑过提问或重新生成回答的对话只导当前显示分支（current_message_id 结尾），其他分支丢弃。",
        "正文过滤：被内容安全撤回的提问和回答整轮不进会话；READ_LINK 记录转成 Markdown 链接文本（不带加密正文）；PARTIAL_FILE_READ、TOOL_FIND、TIP、CONTENT_RISK 记录略过。",
        "附件差异：图片保存为真正可查看的附件；PDF、文档等非图片文件只显示名称和大小的文件卡片，不含字节，点不开也读不到原文。"
      ],
      "boundaries": [
        "标题保留原标题但会折叠空白并截断到 80 UTF-8 字节；规范化后为空标题的会话不写入。",
        "选中会话的图片会先落盘保存，后续被丢弃会话的图片字节也可能留在附件存储中。"
      ],
      "factRefs": [
        "F6",
        "F8",
        "F9",
        "F10"
      ]
    },
    {
      "id": "repeat-cancel-partial",
      "heading": "重复导入、取消与中断后数据落点",
      "conclusionZh": "导入不是同步而是追加：重复导入会复制出重复会话；关窗、取消或失败时已写入的会话不会回滚删除。",
      "appliesLine": "适用：账号导入与 ZIP 导入 · 对话框行为核对",
      "steps": [
        "导入前看清对话框下方提示：「导入是一次性的…再次导入可能重复」。如果你已经导过一次同一批对话，第二次会再生成一组新会话而不是覆盖旧的。",
        "只想补新对话又不想重复时，先想清楚：当前导入器没有去重合并开关，重复跑会把最近 1000 个再写一遍。",
        "上传 ZIP 过程中想中止点「取消」或直接关掉对话框：请求被取消，但已经写入成功的会话会留在工作区里并刷新列表。",
        "账号导入如果卡在 DeepSeek 写导出阶段，关窗只是本机不再等：稍后回来再点一次「导入」，会接着等这次导出或下载结果。"
      ],
      "boundaries": [
        "同一 Host 同时只允许一个导入任务在跑，别同时开多个窗口并发点导入。",
        "若距上次导出太近官网复用了旧包，对话框会提示导出生成时间；需要新对话时稍后重新导出。"
      ],
      "factRefs": [
        "F3",
        "F11",
        "F12",
        "F13"
      ]
    },
    {
      "id": "continue-and-chat-mode",
      "heading": "导入后的续聊与聊天模式边界",
      "conclusionZh": "导入会话能直接接着聊（模型看得到此前内容），第一条新消息发出前可切换模式，发出后模式锁定。",
      "appliesLine": "适用：导入完成后的会话使用 · 0.4.1-alpha.1 官方导入指南",
      "steps": [
        "在接收工作区左侧列表打开导入的会话，可以看到原来的提问、思考过程、联网搜索与回答。",
        "确认模型可用：登录 DeepSeek 账号，或按模型配置指南配好第三方/官方模型 provider。",
        "在输入框发第一条新消息之前，若希望体验接近 DeepSeek 网页版（思考、联网搜索、只对话），点输入框工具行上的模式按钮选择「聊天模式」。",
        "若接下来要让 DSH 读取本地代码、修改文件或运行终端命令来执行后续任务，选择「智能体模式」，再发出第一条新消息。"
      ],
      "boundaries": [
        "新消息发出后该会话模式不能再更改：因为会话首个轮次开始后，Host 会把已记录的预设固定下来。",
        "聊天模式不读写文件不跑命令；未选模式的导入对话自动启用聊天模式，可在设置的高级设置里关闭。"
      ],
      "factRefs": [
        "F14",
        "F15"
      ],
      "relatedUrl": "/dsharness-guide/use/modes-permissions/"
    }
  ],
  "screens": [
    {
      "id": "ci-q1-intro",
      "act": "起",
      "template": "Q1",
      "title": "导入前先避开重复与格式坑",
      "summary": "两道题核对一次性导入与 ZIP 格式要求。",
      "bullets": [
        "一次性不是同步",
        "ZIP 不解压且版本为 3"
      ],
      "factRefs": [
        "F3",
        "F5",
        "F7"
      ],
      "docAnchor": "website-export-and-format",
      "body": {
        "questions": [
          {
            "id": "ci-q1-a",
            "prompt": "已经在 DSH 导入过一次聊天记录，今天又新增了 5 段官网对话，再点一次「导入」会怎样？",
            "options": [
              "只增量追加今天的 5 段且绝不重复",
              "把最近更新的最多 1000 个对话再写一遍，之前导过的会重复出现",
              "自动覆盖替换旧会话"
            ],
            "correctIndex": 1,
            "factId": "F3",
            "explanation": "官方明确导入是一次性的，再次导入会重复出现。"
          },
          {
            "id": "ci-q1-b",
            "prompt": "从官网下载好 deepseek_data-*.zip 后，正确的上传处理方式是？",
            "options": [
              "先解压再把 JSON 拖进对话框",
              "保留原 ZIP 不解压直接上传（导出格式版本须为 3）",
              "先删掉 manifest.json 减小体积"
            ],
            "correctIndex": 1,
            "factId": "F7",
            "explanation": "官方要求原 ZIP 不解压，manifest 声明 export_format_version=3。"
          }
        ]
      }
    },
    {
      "id": "ci-t5-hotspots",
      "act": "承",
      "template": "T5",
      "title": "导入对话框界面热点导览",
      "summary": "以「上传 ZIP 文件」页签为例，点热点核对拖拽区、工作区与重复提示的位置。",
      "bullets": [
        "原生 ZIP 拖入虚线框",
        "提示写明上限与重复"
      ],
      "factRefs": [
        "F4",
        "F3"
      ],
      "docAnchor": "entry-and-two-ways",
      "body": {
        "imageKey": "import-zip-dialog",
        "alt": "导入 DeepSeek 会话上传 ZIP 页签界面热点",
        "points": [
          {
            "id": "ci-p1",
            "n": 1,
            "label": "方式页签切换",
            "x": 50,
            "y": 21,
            "text": "左页签为「从账号导入」，右页签为「上传 ZIP 文件」；两种方式生成的会话相同。",
            "factRef": "F1"
          },
          {
            "id": "ci-p2",
            "n": 2,
            "label": "ZIP 拖拽与选择区",
            "x": 50,
            "y": 40,
            "text": "把官网导出的 deepseek_data-*.zip 拖到此处或点击选择；不要先解压。",
            "factRef": "F4"
          },
          {
            "id": "ci-p3",
            "n": 3,
            "label": "导入到工作区",
            "x": 50,
            "y": 57,
            "text": "选择接收会话的工作区；会话导入后出现在该工作区下。",
            "factRef": "F4"
          },
          {
            "id": "ci-p4",
            "n": 4,
            "label": "一次性与上限说明",
            "x": 50,
            "y": 73,
            "text": "原文提示每次最多最近 1000 个对话、官网后续对话不自动同步、再次导入可能重复。",
            "factRef": "F3"
          },
          {
            "id": "ci-p5",
            "n": 5,
            "label": "导入按钮",
            "x": 85,
            "y": 85,
            "text": "未选文件时按钮置灰不可点；选好文件后点击进入上传与导入阶段。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "ci-t2-filter-sim",
      "act": "承",
      "template": "T2",
      "title": "哪些内容能进、什么被过滤",
      "summary": "选择内容类型与条件，查询官方插件 README 给出的导入处理结果。",
      "bullets": [
        "分支与撤回规则分开",
        "文件卡片不等于文件内容"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9",
        "F10"
      ],
      "docAnchor": "what-gets-in-and-skipped",
      "body": {
        "controls": [
          {
            "id": "item",
            "label": "导出包里的内容",
            "options": [
              "normal",
              "branch-old",
              "filtered",
              "nonimg",
              "img",
              "oversize"
            ]
          },
          {
            "id": "zipok",
            "label": "压缩包本身状态",
            "options": [
              "ok",
              "bad-zip",
              "v2-format"
            ]
          }
        ],
        "rules": [
          {
            "id": "ci-r-badzip",
            "when": {
              "zipok": "bad-zip"
            },
            "available": false,
            "resultZh": "压缩包目录整体校验失败：在写入任何会话前就被拒绝（零写入）。",
            "actionZh": "确认上传的是从 DeepSeek 官网下载的原始 ZIP，未经过修改压缩。",
            "factRef": "F11"
          },
          {
            "id": "ci-r-v2",
            "when": {
              "zipok": "v2-format"
            },
            "available": false,
            "resultZh": "格式版本不受支持（unsupported-version）：只支持 export_format_version 为 3 的结构。",
            "actionZh": "到官网数据管理重新导出一份新的导出包。",
            "factRef": "F7"
          },
          {
            "id": "ci-r-branch",
            "when": {
              "item": "branch-old"
            },
            "available": false,
            "resultZh": "不导入废弃分支：只保留以 current_message_id 结尾的当前分支链。",
            "factRef": "F8"
          },
          {
            "id": "ci-r-filtered",
            "when": {
              "item": "filtered"
            },
            "available": false,
            "resultZh": "不导入被内容过滤撤回的轮次：提问与回答都略去，模型也看不到。",
            "factRef": "F9"
          },
          {
            "id": "ci-r-nonimg",
            "when": {
              "item": "nonimg"
            },
            "available": true,
            "resultZh": "生成无字节的文件卡片：显示名称与大小，但不能打开，模型也拿不到文件内容。",
            "actionZh": "如需让模型读该文件正文，把文件放到工作区目录后在会话里说明路径。",
            "factRef": "F10"
          },
          {
            "id": "ci-r-oversize",
            "when": {
              "item": "oversize"
            },
            "available": false,
            "resultZh": "超大条目永不解压：maxEntryBytes 默认 256 MiB，超限条目被直接跳过。",
            "factRef": "F7"
          },
          {
            "id": "ci-r-img",
            "when": {
              "item": "img"
            },
            "available": true,
            "resultZh": "有效图片会保存为会话附件并在导入后可见（缺失或被附件服务拒收时退化为无字节卡片）。",
            "factRef": "F10"
          }
        ],
        "optionLabels": {
          "normal": "常规问答（当前显示分支内）",
          "branch-old": "编辑提问后废弃的旧分支消息",
          "filtered": "被 CONTENT_FILTER 撤回的回答及对应提问",
          "nonimg": "PDF / 文档等非图片附件",
          "img": "小于大小限制的有效图片",
          "oversize": "声明解压后超过 256 MiB 的单条目",
          "ok": "官网原始 ZIP（v3）目录完整",
          "bad-zip": "损坏或非 DeepSeek 导出的 ZIP",
          "v2-format": "export_format_version 非 3 的导出"
        }
      }
    },
    {
      "id": "ci-t4-cancel",
      "act": "转",
      "template": "T4",
      "title": "导入中断与提示怎么应对",
      "summary": "根据对话框提示或中断情形，判断当前真实状态与下一步。",
      "bullets": [
        "已写入的不回滚",
        "关窗不等于取消导出"
      ],
      "factRefs": [
        "F11",
        "F12",
        "F13"
      ],
      "docAnchor": "repeat-cancel-partial",
      "body": {
        "scenarios": [
          {
            "id": "ci-s1",
            "title": "场景一：导入到第 600 个时手滑点了「取消」",
            "symptom": "进度停在「正在导入 600/1000」，对话框关闭。",
            "factRef": "F11",
            "options": [
              {
                "label": "到目标工作区列表刷新查看已写入的部分，需要再导时确认重复风险",
                "correct": true,
                "explain": "官方明确取消时已写入的会话保留并刷新列表，不会自动回滚。"
              },
              {
                "label": "默认以为 600 个也全部被撤销删掉了",
                "correct": false,
                "explain": "写入按会话逐个提交，已成功的会话留在工作区。"
              }
            ]
          },
          {
            "id": "ci-s2",
            "title": "场景二：从账号导入卡在「正在导出」，你关掉了弹窗去吃饭",
            "symptom": "半小时后回来发现导入列表没有新会话，以为导出被取消了。",
            "factRef": "F12",
            "options": [
              {
                "label": "再次点「导入」，本 Host 会重新询问服务端并接着等或下载已完成的导出",
                "correct": true,
                "explain": "关闭对话框只停止本 Host 等待，DeepSeek 服务端导出照常继续。"
              },
              {
                "label": "怀疑账号被封，反复退出登录重登",
                "correct": false,
                "explain": "导出在服务端独立进行，重登只会打断当前会话流程。"
              }
            ]
          },
          {
            "id": "ci-s3",
            "title": "场景三：点导入立刻弹出「已有一个导入正在进行，请稍后再试」",
            "symptom": "前一个导入还在跑，又点了一次导入。",
            "factRef": "F13",
            "options": [
              {
                "label": "等当前那一次导入结束后再操作，同一 Host 一次只跑一个导入",
                "correct": true,
                "explain": "Host 同一时刻只运行一个导入任务。"
              },
              {
                "label": "同时开五个浏览器标签一起点导入加速",
                "correct": false,
                "explain": "并发请求会被拒绝，不会加速。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ci-t1-flow",
      "act": "转",
      "template": "T1",
      "title": "沙盘走一遍完整导入到续聊",
      "summary": "从准备 ZIP 到选好模式发出首条消息的状态流转。",
      "bullets": [
        "首条消息前定模式",
        "首条消息后模式锁定"
      ],
      "factRefs": [
        "F5",
        "F7",
        "F14"
      ],
      "docAnchor": "continue-and-chat-mode",
      "body": {
        "states": [
          {
            "id": "ci-0",
            "label": "起点：官网历史对话未导入",
            "desc": "本地工作区还没有这些历史会话。"
          },
          {
            "id": "ci-1",
            "label": "已在官网发起导出并下载原 ZIP",
            "desc": "得到 deepseek_data-*.zip，格式版本 v3。"
          },
          {
            "id": "ci-2",
            "label": "已在对话框选好文件与工作区",
            "desc": "页签「上传 ZIP 文件」，已选「导入到」目标工作区。"
          },
          {
            "id": "ci-3",
            "label": "导入完成：会话已写入工作区",
            "desc": "标题与时间保留，当前分支可见。"
          },
          {
            "id": "ci-4",
            "label": "已选定续聊模式（首条消息未发）",
            "desc": "已选聊天模式或智能体模式，会话处于首轮前可切换状态。"
          },
          {
            "id": "ci-ok",
            "label": "目标达成：新消息已发出正常续聊",
            "desc": "模型读到历史上下文；该会话模式固定不可再改。"
          }
        ],
        "actions": [
          {
            "id": "ci-a1",
            "label": "官网数据管理导出并下载原始 ZIP",
            "from": "ci-0",
            "to": "ci-1",
            "noteZh": "不要解压。",
            "factRef": "F5"
          },
          {
            "id": "ci-a2",
            "label": "在设置导入对话框上传 ZIP 并选工作区",
            "from": "ci-1",
            "to": "ci-2",
            "noteZh": "确认包小于 5 GiB。",
            "factRef": "F7"
          },
          {
            "id": "ci-a3",
            "label": "点击「导入」等待写入完成",
            "from": "ci-2",
            "to": "ci-3",
            "noteZh": "失败会话跳过并汇报数量。",
            "factRef": "F11"
          },
          {
            "id": "ci-a4",
            "label": "发首条消息前切到「聊天模式」（只对话+搜索）",
            "from": "ci-3",
            "to": "ci-4",
            "noteZh": "延续网页版问答体验。",
            "factRef": "F15"
          },
          {
            "id": "ci-a5",
            "label": "发首条消息前切到「智能体模式」（可读写文件）",
            "from": "ci-3",
            "to": "ci-4",
            "noteZh": "后续需要跑命令或改代码时选用。",
            "factRef": "F14"
          },
          {
            "id": "ci-a6",
            "label": "确认模型可用后发出第一条新消息",
            "from": "ci-4",
            "to": "ci-ok",
            "noteZh": "发出后模式不可再更改。",
            "factRef": "F14"
          },
          {
            "id": "ci-a-reset",
            "label": "重置沙盘",
            "from": [
              "ci-1",
              "ci-2",
              "ci-3",
              "ci-4",
              "ci-ok"
            ],
            "to": "ci-0",
            "noteZh": "沙盘重置不影响真实会话数据。"
          }
        ],
        "initialStateId": "ci-0",
        "goalStateIds": [
          "ci-ok"
        ]
      }
    },
    {
      "id": "ci-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "最后核对模式与附件边界",
      "summary": "确认导入后怎么续聊，以及非图片文件的真实形态。",
      "bullets": [
        "三题巩固",
        "聊天模式不写文件"
      ],
      "factRefs": [
        "F10",
        "F14",
        "F15"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "ci-fq1",
            "prompt": "导入后想让 DSH 读取工作区里的代码并修改文件，应选哪种模式？",
            "options": [
              "聊天模式（自动改文件）",
              "智能体模式",
              "不用选，导入自带执行权限"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "智能体模式提供读写文件与运行命令能力。"
          },
          {
            "id": "ci-fq2",
            "prompt": "导入包里的一份 PDF 在 DSH 会话里变成了什么？",
            "options": [
              "完整文本直接拼进提示词",
              "只显示名称和大小的无字节文件卡片（导出不包含非图片文件内容）",
              "转成临时公网链接"
            ],
            "correctIndex": 1,
            "factId": "F10",
            "explanation": "官方文档说明非图片文件只显示名称和大小，导出不含本体。"
          },
          {
            "id": "ci-fq3",
            "prompt": "为什么「新消息发出后模式不能再更改」？",
            "options": [
              "导入功能把配置文件锁死了",
              "会话首个轮次开始后记录并固定了 preset，Host 不再接受改选",
              "只有管理员账号才能改"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "官方导入指南明确首条新消息发出后模式不能再更改。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "提示「这不是 DeepSeek 导出数据，或该文件不是可读取的 ZIP」",
      "cause": "上传了修改/解压后重新打包的文件、其他产品的导出，或 export_format_version 不是 3。",
      "firstStep": "从 chat.deepseek.com 官网系统设置 → 数据管理重新下载原始 deepseek_data-*.zip 直接上传。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F5",
        "F7",
        "F11"
      ]
    },
    {
      "symptom": "导入后发现以前删除分支的旧回答没了",
      "cause": "导入只保留以 current_message_id 结尾的当前显示分支，编辑过或重新生成过的历史分支被丢弃。",
      "firstStep": "这是官方设计口径；如需保留其他分支，回官网切到该分支显示状态下重新导出（注意仍以导出生成内容为准）。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F8"
      ]
    },
    {
      "symptom": "导入的图片能看，PDF/Word 附件却点不开",
      "cause": "非图片文件内容不在官网导出包里，DSH 只能生成无字节的名称与大小卡片。",
      "firstStep": "把原始文件放到工作区文件夹里，在会话中给模型提供本地路径让它用文件工具读取。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F10"
      ]
    },
    {
      "symptom": "第二次导入后列表里出现两份同名历史对话",
      "cause": "导入按追加新会话处理且不做去重，每次取最近最多 1000 个写入。",
      "firstStep": "在会话列表手动清理重复生成的那一组会话，后续避免对同一批对话反复点导入。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F3"
      ]
    }
  ],
  "quiz": [
    {
      "question": "导入官网聊天记录的两种方式和默认上限是什么？",
      "answer": "「从账号导入」与「上传 ZIP 文件」两种方式产出的会话相同；默认每次取最近更新的最多 1000 个会话（maxSessions=1000），上传压缩包默认上限 5 GiB。",
      "factRefs": [
        "F1",
        "F6",
        "F7"
      ]
    },
    {
      "question": "为什么官网导出包不能解压，且格式版本有什么要求？",
      "answer": "导入器按固定压缩包结构（manifest.json 声明 export_format_version=3）读取目录与索引，非 3 报 unsupported-version；目录损坏会在零写入前拒绝。",
      "factRefs": [
        "F7",
        "F11"
      ]
    },
    {
      "question": "哪些对话内容不会出现在导入后的会话里？",
      "answer": "非当前显示分支的其他分支、被 CONTENT_FILTER 撤回的整轮问答、PARTIAL_FILE_READ/TOOL_FIND/TIP/CONTENT_RISK 记录，以及 user.json 账号资料。",
      "factRefs": [
        "F8",
        "F9"
      ]
    },
    {
      "question": "取消导入后，已经写进工作区的会话会被回滚删掉吗？",
      "answer": "不会。取消或失败前已写入的会话会保留并刷新列表；压缩包目录校验失败这种第一遍扫描前失败的情况才会零写入。",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "导入后的会话续聊时，聊天模式和智能体模式有什么差别？",
      "answer": "聊天模式贴近官网问答体验（思考、联网搜索，不读写文件不跑命令）；智能体模式可读写文件运行命令。打开尚未选择模式的导入对话时聊天模式会自动启用，可在设置 → 会话模式 → 高级设置关闭；第一条新消息发出前可切换，发出后锁定。",
      "factRefs": [
        "F14",
        "F15"
      ]
    }
  ],
  "faq": [
    {
      "question": "本机这页教程真的执行了完整导入并写入测试会话吗？",
      "answer": "本机在真实桌面客户端 0.4.0-rc.2 上逐步打开并截图了「导入 DeepSeek 会话」的「从账号导入」与「上传 ZIP 文件」两个页签（账号身份区域已模糊处理），随后点「取消」关闭，没有向主力账号写入测试会话；导入数量与过滤规则引用固定 commit 官方文档与插件 README，续聊模式命名与聊天模式自动启用规则按 0.4.1-alpha.1 官方指南更新。",
      "factRefs": [
        "F3",
        "F4",
        "F7"
      ]
    },
    {
      "question": "导入后官网新聊的天会自动同步过来吗？",
      "answer": "不会。导入是一次性的，对话框原文明确写出「之后在 DeepSeek 官网的对话不会自动同步」，再次导入可能产生重复会话。",
      "factRefs": [
        "F3"
      ]
    },
    {
      "question": "上传 ZIP 时磁盘至少要留多少空余？",
      "answer": "上传的压缩包会先完整写入暂存目录（发布组合默认在 $DSH_HOME/cache/deepseek-chat-import），因此至少要留出与压缩包大小相当的空间（默认最大 5 GiB）；导入结束或 Host 退出后暂存文件空间释放。",
      "factRefs": [
        "F13"
      ]
    },
    {
      "question": "账号导入时 DeepSeek 提示导出未完成怎么办？",
      "answer": "官网写导出需要几分钟时属正常。稍后再点一次「导入」就会接着等待这次导出；如果提示「这份导出生成于某个时间」，说明官网复用了上一次导出，需要更新对话时过一会儿再发起导出。",
      "factRefs": [
        "F12"
      ]
    }
  ]
};
