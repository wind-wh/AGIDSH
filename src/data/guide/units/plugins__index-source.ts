import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "plugins/index-source",
    "section": "plugins",
    "slug": "index-source",
    "canonical": "/dsharness-guide/plugins/index-source/",
    "title": "插件索引源添加方法与索引 JSON 格式",
    "titleTag": "DeepSeek Harness 插件索引源添加与索引 JSON 格式 - AGIDSH",
    "description": "按官方插件索引文档与实机界面核对「发现」标签页与自定义插件索引开关、索引源 URL 规则、format 1 JSON 必填字段与 40 位提交 SHA 要求，并纠正本站索引旧口径与占位字段现状。",
    "level": "B",
    "sectionTitleZh": "插件与索引",
    "baselineKeys": [
      "desktop-0.3.0-rc.5"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "在插件页的「实验性插件」下开启「自定义插件索引」组合包后，「已安装」旁边会出现「发现」标签页，Creator 模式同时获得只读 plugin_market 工具；关闭该开关会一并移除两者。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F2",
      "text": "官方插件索引通用文档写明「DSH 不内置任何索引源」；但本机桌面端 0.3.0-rc.5 开启该开关后「发现」下拉默认显示 cdn.dsh.so 并提示红字「无法读取此索引」（附重试按钮），外部探测 https://cdn.dsh.so 根地址返回 HTTP 404，具体接口路径未确认。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "discover-index-error"
    },
    {
      "id": "F3",
      "text": "添加索引源时 URL 必须使用 http: 或 https: 协议，且不能包含用户名、密码或 # 片段；网络路径上的任何人都可能篡改 http: 索引中的安装 spec，不受你控制的网络应使用 https:。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F4",
      "text": "每个索引源归属于当前 profile；工具栏左侧索引菜单可切换源并打开「管理索引源…」，其中每个源显示最近一次的错误原因与违规值的 JSON 路径。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F5",
      "text": "索引是 UTF-8 编码的 JSON 文件，默认大小不超过 128 MiB，必须以 2xx 状态码返回且不能经过重定向；可托管在任意静态主机上。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F6",
      "text": "索引顶层必填字段为 format（值固定为 1）、title（LocalizedText，类型为字符串或含 en 键的语言对象）与 plugins 数组；DSH 在每一层忽略未知的对象字段。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F7",
      "text": "插件条目必填 name（npm 包名，在索引内唯一）与非空 versions 数组；title、description 为可选 LocalizedText，没有 title 时卡片直接显示 name。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F8",
      "text": "版本条目必填 version（精确 SemVer，同一插件内唯一）、publishTimestamp（Unix 秒时间戳）与 source 对象；source 可以是 type 为 npm（可选 registry URL）或 git（url 为 https URL、commit 为 40 位十六进制 SHA、可选子目录 path）。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F9",
      "text": "任何一条已知字段格式规则被违反时，DSH 会拒绝整个索引文件，而不只是跳过出错的那一条插件。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F10",
      "text": "可选字段 engines.dsh 声明该版本可运行的 DSH SemVer 范围，应与包内 engines.dsh 一致并在安装时再次检查；未声明时包按其 @deepseek-ai/dsh* peer 依赖检查。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F11",
      "text": "卡片默认展示的版本是与当前运行的 DSH 兼容且非预发布的最高版本；若该插件没有列出任何非预发布版本，则取兼容的最高预发布版本。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F12",
      "text": "未经确认不会安装任何内容：点「安装」先弹出确认框，显示该版本的 npm 包与注册表，或 Git 仓库、提交与目录，确认后走常规安装流程。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F13",
      "text": "索引属于第三方内容，DSH 只检查文件格式而不验证标题、描述、图标、作者等声明真实性；npm 版本装为 name@version，Git 版本装为 git+<url>.git#<commit>（子目录追加 &path:/<path>）。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F14",
      "text": "图标可内联为 data: URL（SVG、PNG、JPEG 或 WebP，不超过 32 KiB）或单独 URL；相对图标相对索引 URL 解析，跨源绝对图标 URL 必须使用 https:。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F15",
      "text": "默认排序在用户未选择其他排序时保留索引 plugins 数组原始顺序，文本搜索后按相关度匹配排序；「发布时间」按每个插件最新版本的时间排序。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F16",
      "text": "官方仓库提供参考生成器（pnpm --filter @deepseek-ai/dsh-plugin-market-generator start --input plugins.txt --output site/index.json --title 名称），输入每行一个 npm 包名或 https Git 仓库 URL；生成器只下载读取文件，从不安装或运行包代码。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd"
    },
    {
      "id": "F17",
      "text": "2026-12-25 实测线上 https://www.agidsh.com/top-rank.json 与 https://www.agidsh.com/index.json 均直接返回 HTTP 200（无重定向）且 format 字段为 1；但源码 src/utils/index-builder.ts 与线上返回中 versions[0].version 写死 0.0.0、commit 写为占位字符串 TODO_PENDING_DATA_SOURCE_ADAPTER（非 40 位 hex），根级 metadata.sortKeys 的值也是字符串而非对象，直接作为「发现」索引源添加会被官方规则拒绝。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd",
      "evidencePath": "deliverables/guide-evidence/plugins/index-source/verification-log.md"
    },
    {
      "id": "F18",
      "text": "旧页把本站精选池写成固定大几千条与「前 200」的说法已经过时：top-rank.json 是同源精选池（当前 {{stat:curatedCount}} 条），全库收录数为 {{stat:pluginTotal}} 条，按 {{stat:sceneCount}} 个业务场景整理（数据实时读取，不写死）。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://www.agidsh.com/top-rank.json",
      "evidencePath": "deliverables/guide-evidence/plugins/index-source/verification-log.md"
    }
  ],
  "quickFacts": [
    {
      "label": "开启入口",
      "value": "插件 → 实验性插件 →「自定义插件索引」开关 → 出现「发现」标签",
      "factRef": "F1"
    },
    {
      "label": "URL 格式要求",
      "value": "http: 或 https:，不含用户名、密码和 # 片段",
      "factRef": "F3"
    },
    {
      "label": "返回要求",
      "value": "HTTP 2xx 直接返回 JSON（不跳转），默认 ≤128 MiB",
      "factRef": "F5"
    },
    {
      "label": "顶层必填",
      "value": "format: 1、title、plugins 数组",
      "factRef": "F6"
    },
    {
      "label": "Git 来源硬条件",
      "value": "source.url 为 https 地址，commit 必须是 40 位十六进制 SHA",
      "factRef": "F8"
    },
    {
      "label": "本机默认源状态",
      "value": "实机下拉显示 cdn.dsh.so，提示「无法读取此索引」",
      "factRef": "F2"
    },
    {
      "label": "本站索引现状",
      "value": "可在线读 JSON 目录，但 commit 为占位串，直接填进「发现」会被拒",
      "factRef": "F17"
    },
    {
      "label": "精选池实时条数",
      "value": "{{stat:curatedCount}} 条（全库 {{stat:pluginTotal}} 条）",
      "factRef": "F18"
    }
  ],
  "doc": [
    {
      "id": "enable-discover-tab",
      "heading": "打开「发现」标签页与默认源现状",
      "conclusionZh": "「发现」页来自实验性「自定义插件索引」开关，关掉开关标签页就会消失。",
      "appliesLine": "适用：桌面客户端与插件索引 cross · 版本 0.3.0-rc.5 · 官方文档 + 实机核对（2026-12-25）",
      "steps": [
        "打开左侧主导航「插件」，切到「已安装」视图并向下找到「实验性插件」区域。",
        "把「自定义插件索引」开关打开，观察标签栏在「已安装」旁多出「发现」标签页。",
        "点进「发现」标签页：本机当前默认下拉显示 cdn.dsh.so，下方红字提示「无法读取此索引」，右侧有「重试」按钮。",
        "点「管理索引源…」查看当前 profile 下各索引源最近一次的错误详情；如果不用第三方索引可直接关掉该开关还原。"
      ],
      "images": [
        {
          "imageKey": "plugins-installed",
          "alt": "桌面端插件页已安装标签与实验性插件区域"
        },
        {
          "imageKey": "discover-index-error",
          "alt": "发现页显示默认源与无法读取此索引红字提示"
        }
      ],
      "boundaries": [
        "官方写「不内置索引源」，本机桌面下拉却显示 cdn.dsh.so，两条观察分开看。",
        "外部探测 https://cdn.dsh.so 根路径返回 HTTP 404（2026-12-25），索引客户端实际请求的接口 URL 未在包内静态字符串中检出，因此不编造接口地址。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "id": "add-index-source-url",
      "heading": "添加索引源 URL 的四条硬规则",
      "conclusionZh": "协议限 http/https，禁带账号密码与锚点；不受控网络只走 https。",
      "appliesLine": "适用：插件索引 index-service · 版本 0.3.0-rc.5",
      "steps": [
        "在「发现」页点「添加索引源」（或在索引菜单「管理索引源…」中添加），粘贴索引 JSON 文件的直接 URL。",
        "检查协议开头是 http:// 还是 https://，其他协议（如 file:）不被接受。",
        "确认 URL 里没有 user:pass@ 这类用户名密码段，也没有 # 后面的页面锚点片段。",
        "确认服务器对该 URL 直接返回 2xx 状态码且不经过 301/302 跳转；在公共网络下优先使用 https。"
      ],
      "boundaries": [
        "http:// 明文索引在传输链路上可能被中间人改掉 install spec，官方明确提示不受你控制的网络应使用 https。",
        "添加的索引源归属于当前 profile，换 profile 启动时需要在该 profile 下重新配置。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5"
      ]
    },
    {
      "id": "index-json-format-fields",
      "heading": "索引 JSON 必填字段与版本来源写法",
      "conclusionZh": "format 必须为 1，Git 来源 commit 必须写满 40 位十六进制 SHA，一条不合规整份被拒。",
      "appliesLine": "适用：插件索引 index-service · 版本 0.3.0-rc.5",
      "steps": [
        "顶层写 format: 1、title（字符串或含 en 的对象，如 {\"en\": \"Team\", \"zh\": \"团队\"}）与 plugins 数组。",
        "每个插件写唯一的 name 和至少包含一个元素的 versions 数组；title 与 description 可写字符串或双语对象。",
        "每个版本写精确 SemVer（如 1.2.0，不能写 ^1.2.0）、Unix 秒 publishTimestamp 和 source 对象。",
        "npm 来源写 source: { \"type\": \"npm\" }（可选 registry URL）；Git 来源写 type: git、https 开头的仓库 url、40 位 commit 以及可选子目录 path。"
      ],
      "commands": [
        "# 官方文档最小索引结构示例（Git 来源 commit 须替换为真实 40 位 SHA）",
        "{",
        "  \"format\": 1,",
        "  \"title\": { \"en\": \"Team plugins\", \"zh\": \"团队插件\" },",
        "  \"plugins\": [",
        "    {",
        "      \"name\": \"dsh-plugin-foo\",",
        "      \"versions\": [",
        "        { \"version\": \"1.1.0\", \"publishTimestamp\": 1790476800,",
        "          \"source\": { \"type\": \"npm\" }, \"engines\": { \"dsh\": \">=0.2.0-rc.2\" } }",
        "      ]",
        "    }",
        "  ]",
        "}"
      ],
      "boundaries": [
        "DSH 会忽略每一层未知的对象字段，但已知字段值类型写错（例如 publishTimestamp 写成字符串日期）会判为违规。",
        "engines.dsh 声明的 SemVer 范围若与包内 package.json 不一致，安装时还会再次检查。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F9",
        "F10"
      ]
    },
    {
      "id": "icons-sort-and-default-version",
      "heading": "图标、默认排序与卡片默认展示的版本",
      "conclusionZh": "客户端优先挑兼容的最高非预发布版本展示，未搜索时保留发布者数组顺序。",
      "appliesLine": "适用：插件索引 index-service · 版本 0.3.0-rc.5",
      "steps": [
        "发布图标时可直接写相对路径（如 icons/foo.svg），相对路径相对于索引 JSON 所在 URL 解析。",
        "内联 data: 图标支持 SVG/PNG/JPEG/WebP，但体积不能超过 32 KiB，过大会撑大整个索引文件。",
        "用户没改排序时列表保留 plugins 数组顺序；一旦输入关键词搜索则按相关度匹配，切到「发布时间」按最新版本时间排。",
        "检查某个插件为什么显示的是旧版本：卡片默认展示的是与当前 DSH 兼容的最高非预发布版本，只有该插件没有任何非预发布版本时才展示最高预发布版本。"
      ],
      "boundaries": [
        "跨源（不同协议、主机或端口）的绝对图标 URL 必须走 https:。",
        "根级 metadata.sortKeys 里声明的排序键值需要写成 { title, order } 对象结构，不能写成普通字符串。"
      ],
      "factRefs": [
        "F11",
        "F14",
        "F15"
      ]
    },
    {
      "id": "agidsh-index-truth",
      "heading": "本站索引 JSON 的真实计数与当前兼容边界",
      "conclusionZh": "本站精选池当前为 {{stat:curatedCount}} 条、全库 {{stat:pluginTotal}} 条；但 JSON 内 commit 占位字段尚未接真实提交 SHA，不能直接填进「发现」。",
      "appliesLine": "适用：插件索引 index-service · 2026-12-25 线上实测与源码核对",
      "steps": [
        "先在浏览器打开 https://www.agidsh.com/top-rank.json 或 https://www.agidsh.com/index.json，确认它们是直接 200 返回的 JSON（不经重定向）。",
        "这两个文件可用于在线浏览、脚本拉取与统计核对：精选池当前 {{stat:curatedCount}} 条，全库 {{stat:pluginTotal}} 条。",
        "查看任一 plugins[i].versions[0].source.commit：目前值是占位文本 TODO_PENDING_DATA_SOURCE_ADAPTER，version 固定写 0.0.0，根级 metadata.sortKeys 的值也是字符串。",
        "因此不要把本站这两个 URL 直接当作已兼容的「发现」索引源添加；需要桌面「发现」页可用的索引时，用下方官方参考生成器或按第 3 节格式自建并先自检。"
      ],
      "commands": [
        "# 官方参考生成器：从每行一个 npm 包名或 https Git URL 的 plugins.txt 生成索引（在官方源码仓库内执行）",
        "pnpm --filter @deepseek-ai/dsh-plugin-market-generator start --input plugins.txt --output site/index.json --title \"Team plugins\""
      ],
      "boundaries": [
        "官方生成器只下载与读取包文件、从不安装或运行包代码；npm 索引项只收未弃用、非私有且声明 dsh.bundle 的版本。",
        "旧文案里的「七千多条例证」或「前 200」均已废弃，本页数字一律读实时统计令牌。"
      ],
      "factRefs": [
        "F16",
        "F17",
        "F18"
      ]
    },
    {
      "id": "install-confirm-safety",
      "heading": "安装确认框与第三方索引的信任边界",
      "conclusionZh": "格式校验只检查 JSON 结构，不替发布者背书；每次安装前看确认框里的真实仓库与提交。",
      "appliesLine": "适用：插件索引 index-service · 版本 0.3.0-rc.5",
      "steps": [
        "浏览索引时搜索匹配名称、作者、关键词、标题、描述、分类与标签，支持拼写容错。",
        "点「安装」后先看确认框：npm 来源核对包名、版本与注册表地址；Git 来源核对仓库 URL、完整 commit 与目录 path。",
        "确认无误再点继续，DSH 随后执行常规的兼容性检查与注册表检查；没点确认前不会下载安装。",
        "卡片显示「已安装」「有新版本」或「随 DSH 提供」时点它会直接打开已安装组合包，而不是重复安装。"
      ],
      "boundaries": [
        "索引里的标题、描述、图标和作者都是发布者填写的声明，DSH 只校验 JSON 格式、不核实宣传语真实性。",
        "Creator 模式下的 plugin_market 工具是只读的，不会因为模型调用它就自动装上未经确认的插件。"
      ],
      "factRefs": [
        "F12",
        "F13",
        "F1"
      ]
    }
  ],
  "screens": [
    {
      "id": "s01-index-trouble-t4",
      "act": "起",
      "template": "T4",
      "title": "索引页报错先按症状定位",
      "summary": "三种真实遇到的索引异常现象，选出第一步该查什么。",
      "bullets": [
        "默认源红字与自建错误区分",
        "看管理索引源里的路径报错"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F4",
        "F8",
        "F17"
      ],
      "docAnchor": "enable-discover-tab",
      "body": {
        "scenarios": [
          {
            "id": "isc1",
            "title": "场景一：开启「自定义插件索引」后「发现」页红字「无法读取此索引」",
            "symptom": "本机默认下拉显示 cdn.dsh.so，右侧有「重试」，管理索引源里看不到你自己加的源。",
            "factRef": "F2",
            "options": [
              {
                "label": "先在「添加索引源」填一个已知可访问的自建 https 索引地址测试",
                "correct": true,
                "explain": "默认下拉源当前读取失败，添加可用索引源并切换源能验证客户端本身是否正常。"
              },
              {
                "label": "删除整个 ~/.dsh 目录重置插件配置",
                "correct": false,
                "explain": "索引读取失败与主目录损坏无关，删 ~/.dsh 会白白丢失会话与凭据。"
              }
            ]
          },
          {
            "id": "isc2",
            "title": "场景二：添加后管理索引源提示 commit 字段违规",
            "symptom": "错误详情给出类似 plugins.0.versions.0.source.commit 的 JSON 路径。",
            "factRef": "F8",
            "options": [
              {
                "label": "把该版本 commit 改为 40 位十六进制提交 SHA（或直接 2xx 静态托管修正后重读）",
                "correct": true,
                "explain": "Git source.commit 硬性要求 40 位 hex，不是分支名或短 SHA。"
              },
              {
                "label": "只把错误的插件删掉其余不动，但版本号还写 0.0.0 的语义错值",
                "correct": false,
                "explain": "DSH 拒绝整份索引而非跳过单条；必须先让所有条目通过格式校验。"
              }
            ]
          },
          {
            "id": "isc3",
            "title": "场景三：把本站 index.json 链接填进「添加索引源」后被拒",
            "symptom": "URL 能打开且 HTTP 200，但客户端仍提示索引校验失败。",
            "factRef": "F17",
            "options": [
              {
                "label": "核对 URL 格式规则与 JSON 内 commit 是否为 40 位 hex（本站当前 commit 为占位串）",
                "correct": true,
                "explain": "HTTP 200 只代表能下载，不代表通过官方格式参考的全部字段规则。"
              },
              {
                "label": "把链接改成 http 协议就能绕过格式校验",
                "correct": false,
                "explain": "换 http 只会增加传输篡改风险，完全不影响 JSON 字段格式校验。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "s02-url-rule-t2",
      "act": "承",
      "template": "T2",
      "title": "索引源 URL 合规快速判断",
      "summary": "选择索引地址的协议与组成特征，查看是否符合官方添加规则。",
      "bullets": [
        "http/https 以外不收",
        "密码、锚点、跳转都不行"
      ],
      "factRefs": [
        "F3",
        "F5"
      ],
      "docAnchor": "add-index-source-url",
      "body": {
        "controls": [
          {
            "id": "proto",
            "label": "协议开头",
            "options": [
              "https",
              "http",
              "file"
            ]
          },
          {
            "id": "part",
            "label": "URL 里包含的特殊部分",
            "options": [
              "clean",
              "auth",
              "hash"
            ]
          },
          {
            "id": "redir",
            "label": "服务器返回方式",
            "options": [
              "direct200",
              "redirect301",
              "html404"
            ]
          }
        ],
        "optionLabels": {
          "https": "https://",
          "http": "http://（明文）",
          "file": "file:// 本地文件",
          "clean": "普通干净路径",
          "auth": "含 user:pass@ 账号密码",
          "hash": "末尾带 # 锚点",
          "direct200": "直接返回 200 JSON（无跳转）",
          "redirect301": "先 301 跳转到另一个地址",
          "html404": "返回 404 网页"
        },
        "rules": [
          {
            "id": "ir1",
            "when": {
              "proto": "file"
            },
            "available": false,
            "resultZh": "协议不被接受：官方只允许 http: 或 https: 协议的索引源 URL。",
            "actionZh": "把索引文件放到静态主机上，改用 https:// 地址添加。",
            "factRef": "F3"
          },
          {
            "id": "ir2",
            "when": {
              "part": "auth"
            },
            "available": false,
            "resultZh": "URL 含用户名或密码段：官方明确禁止索引源 URL 携带账号密码信息。",
            "actionZh": "去掉 user:pass@ 部分，如需鉴权改用静态签名 URL（同时注意 URL 本身不能带 #）。",
            "factRef": "F3"
          },
          {
            "id": "ir3",
            "when": {
              "part": "hash"
            },
            "available": false,
            "resultZh": "URL 含 # 片段：索引源 URL 不允许包含 # 片段。",
            "actionZh": "删掉 # 及其后面的内容，只保留指向 .json 文件的真实路径。",
            "factRef": "F3"
          },
          {
            "id": "ir4",
            "when": {
              "redir": "redirect301"
            },
            "available": false,
            "resultZh": "发生 301/302 重定向：官方索引格式要求以 2xx 状态码返回且不经过重定向。",
            "actionZh": "把重定向后的最终直链填进去，并确认最终直链直接返回 200 JSON。",
            "factRef": "F5"
          },
          {
            "id": "ir5",
            "when": {
              "redir": "html404"
            },
            "available": false,
            "resultZh": "未返回 200 JSON：返回 404 或 HTML 网页时客户端无法按索引读取。",
            "actionZh": "检查静态托管路径与文件名大小写，确保公开可访问并直接返回 application/json。",
            "factRef": "F5"
          },
          {
            "id": "ir6",
            "when": {
              "proto": "http"
            },
            "available": true,
            "resultZh": "http: 协议在格式上允许添加，但明文链路可被篡改其中的安装 spec。",
            "actionZh": "仅限自己完全可信的内网调试使用；公网或他人网络务必改用 https。",
            "factRef": "F3"
          },
          {
            "id": "ir7",
            "when": {
              "proto": "https"
            },
            "available": true,
            "resultZh": "满足添加条件：https 协议、无账号密码、无 # 片段，且地址直接 200 返回索引 JSON。",
            "actionZh": "可以填入「添加索引源」；若仍报错请打开「管理索引源…」查看具体 JSON 字段路径。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "s03-field-groups-t3",
      "act": "承",
      "template": "T3",
      "title": "索引字段属于顶层、插件还是版本层",
      "summary": "把 12 个常见字段拖到正确的层级组里，写索引时少返工。",
      "bullets": [
        "publishTimestamp 在版本层",
        "format 与 plugins 在顶层"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F10"
      ],
      "docAnchor": "index-json-format-fields",
      "body": {
        "groups": [
          {
            "id": "root",
            "label": "顶层字段（索引根对象）"
          },
          {
            "id": "plugin",
            "label": "插件层字段（plugins[i]）"
          },
          {
            "id": "version",
            "label": "版本层字段（versions[j]）"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "format: 1",
            "groupId": "root"
          },
          {
            "id": "i2",
            "label": "name（插件包名）",
            "groupId": "plugin"
          },
          {
            "id": "i3",
            "label": "version（精确 SemVer）",
            "groupId": "version"
          },
          {
            "id": "i4",
            "label": "publishTimestamp（Unix 秒）",
            "groupId": "version"
          },
          {
            "id": "i5",
            "label": "title 与 plugins 数组",
            "groupId": "root"
          },
          {
            "id": "i6",
            "label": "icon 图标地址或 data URL",
            "groupId": "plugin"
          },
          {
            "id": "i7",
            "label": "source（type: npm 或 git）",
            "groupId": "version"
          },
          {
            "id": "i8",
            "label": "engines.dsh 版本范围声明",
            "groupId": "version"
          },
          {
            "id": "i9",
            "label": "versions 数组（非空）",
            "groupId": "plugin"
          },
          {
            "id": "i10",
            "label": "repository 仓库网页信息",
            "groupId": "plugin"
          }
        ]
      }
    },
    {
      "id": "s03-selftest-q1",
      "act": "转",
      "template": "Q1",
      "title": "Git 来源版本字段自检题",
      "summary": "核对 commit 长度与 Git 安装规格的拼接规则。",
      "bullets": [
        "commit 40 位 hex",
        "安装前弹确认框"
      ],
      "factRefs": [
        "F8",
        "F13",
        "F12"
      ],
      "docAnchor": "index-json-format-fields",
      "body": {
        "questions": [
          {
            "id": "i-q1",
            "prompt": "Git 类型的 source.commit 写成短 SHA「3f9c2e1」能被接受吗？",
            "options": [
              "可以，短 SHA 一样唯一",
              "不可以，官方格式要求 40 位十六进制 SHA",
              "可以，但只在 GitHub 上可以"
            ],
            "correctIndex": 1,
            "explanation": "plugin-market.zh.md 格式表写明 commit 为 40 位十六进制 SHA。",
            "factId": "F8"
          },
          {
            "id": "i-q2",
            "prompt": "用户在「发现」卡片点了「安装」之后，DSH 会立即静默装包吗？",
            "options": [
              "会，点一下就后台直接装完",
              "不会，先弹确认框显示来源与兼容性检查，确认后才安装",
              "先扣费再弹窗"
            ],
            "correctIndex": 1,
            "explanation": "官方说明未经确认不会安装任何内容，确认框展示 npm 或 Git 来源详情。",
            "factId": "F12"
          }
        ]
      }
    },
    {
      "id": "s04-version-pick-t2",
      "act": "合",
      "template": "T2",
      "title": "卡片默认展示哪个版本",
      "summary": "选择插件在索引里列出的版本组合与当前 DSH 兼容性，推演卡片展示的版本。",
      "bullets": [
        "兼容的非预发布最高版本优先",
        "无非预发布才看预发布"
      ],
      "factRefs": [
        "F10",
        "F11"
      ],
      "docAnchor": "icons-sort-and-default-version",
      "body": {
        "controls": [
          {
            "id": "hasStable",
            "label": "索引里有没有兼容的非预发布版本？",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "multiPre",
            "label": "同时存在多个兼容的预发布版本吗？",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "optionLabels": {
          "yes": "有 / 是",
          "no": "没有 / 否"
        },
        "rules": [
          {
            "id": "vr1",
            "when": {
              "hasStable": "yes"
            },
            "available": true,
            "resultZh": "卡片默认展示与当前运行的 DSH 兼容、且不是预发布版本的最高版本。",
            "actionZh": "想看预发布新版本时，点开卡片在「版本」列表里选对应版本安装。",
            "factRef": "F11"
          },
          {
            "id": "vr2",
            "when": {
              "hasStable": "no",
              "multiPre": "yes"
            },
            "available": true,
            "resultZh": "没有非预发布版本时，卡片默认展示兼容的最高预发布版本（按 SemVer 比较）。",
            "actionZh": "注意预发布版本号规则，确认 engines.dsh 与当前客户端版本匹配。",
            "factRef": "F11"
          },
          {
            "id": "vr3",
            "when": {
              "hasStable": "no",
              "multiPre": "no"
            },
            "available": true,
            "resultZh": "只有一个兼容预发布版本时，卡片默认展示这个唯一的兼容预发布版本。",
            "actionZh": "点「安装」后在确认框核对来源 commit 再确认。",
            "factRef": "F11"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "「发现」页红字：无法读取此索引",
      "cause": "当前选中的索引源未返回可用索引 JSON；本机默认源 cdn.dsh.so 实测根域 404，具体接口原因未确认。",
      "firstStep": "打开「管理索引源…」看具体错误；在「添加索引源」填一个已知可访问的自建 https 索引源并切换。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F2",
        "F4"
      ]
    },
    {
      "symptom": "自建索引填了 URL 但提示整份校验失败",
      "cause": "官方规则是任一已知字段违规即拒绝整个索引（如 commit 非 40 位 hex、title 缺 en、publishTimestamp 非 Unix 秒）。",
      "firstStep": "打开「管理索引源…」复制报错下方的 JSON 路径，回到索引 JSON 对应字段修改后重新托管。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F6",
        "F8",
        "F9"
      ]
    },
    {
      "symptom": "图标不显示",
      "cause": "data URL 超过 32 KiB、相对路径写错，或跨源绝对图标 URL 未使用 https:。",
      "firstStep": "检查图标 URL 相对索引地址解析后的完整路径能否直接 200 打开。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F14"
      ]
    },
    {
      "symptom": "填了索引源但「发现」标签不见了",
      "cause": "实验性「自定义插件索引」开关被关闭，关闭开关会同时移除「发现」标签和 Creator 模式工具。",
      "firstStep": "回「插件 → 实验性插件」重新打开「自定义插件索引」开关。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F1"
      ]
    }
  ],
  "quiz": [
    {
      "question": "添加自定义索引源 URL 时，官方对协议和 URL 组成部分有哪些硬性限制？",
      "answer": "必须使用 http: 或 https: 协议，不能包含用户名、密码或 # 片段；索引文件本身要求 2xx 返回且不经过重定向。不受控的公共网络应使用 https 防止中间人篡改安装 spec。",
      "factRefs": [
        "F3",
        "F5"
      ]
    },
    {
      "question": "为什么本站 top-rank.json 不能直接填进 DSH 的「添加索引源」使用？",
      "answer": "2026-12-25 实测该 URL 虽直接 200 返回 format:1 JSON，但源码 src/utils/index-builder.ts 生成的 versions[].source.commit 仍是占位字符串 TODO_PENDING_DATA_SOURCE_ADAPTER（非 40 位 hex）、version 固定 0.0.0、metadata.sortKeys 值形状也不符合官方定义，会被客户端整份拒绝。",
      "factRefs": [
        "F17",
        "F8"
      ]
    },
    {
      "question": "插件索引 JSON 中 source.type 为 git 时需要提供哪些字段？",
      "answer": "需要 type: \"git\"、https: 开头的仓库 url、40 位十六进制 commit SHA，以及可选的子目录 path（包不在仓库根目录时填写）。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "卡片默认展示的版本是怎么选出来的？想装预发布新版怎么办？",
      "answer": "默认展示与当前 DSH 兼容且非预发布的最高版本；若没有任何非预发布版本则展示兼容的最高预发布版本。要装预发布版可点开卡片在「版本」列表里选择对应版本安装。",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "faq": [
    {
      "question": "关掉「自定义插件索引」开关会发生什么？",
      "answer": "插件页的「发现」标签页会被移除，Creator 模式下的只读 plugin_market 工具也会一并消失，再次打开开关才会恢复。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "官方文档说「DSH 不内置任何索引源」，为什么我的「发现」下拉里有 cdn.dsh.so？",
      "answer": "官方 plugin-market.zh.md 通用说明写的是不内置索引源，而本机桌面端 0.3.0-rc.5 开启实验开关后的实机下拉默认显示了 cdn.dsh.so 且读取报错。两者是不同观察层面的记录，本页并列给出、不臆测其下发链路。",
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "question": "怎么按官方方式从一批包名生成合规索引？",
      "answer": "把 npm 包名或 https Git 仓库 URL 每行一个写进 plugins.txt，在官方源码仓库运行 @deepseek-ai/dsh-plugin-market-generator 生成 index.json 与 icons/ 目录，再把整个目录放到静态主机上。",
      "factRefs": [
        "F16"
      ]
    },
    {
      "question": "本站现在有多少插件和精选？",
      "answer": "全库可检索收录为 {{stat:pluginTotal}} 条，首页与精选池同源 curated 精选为 {{stat:curatedCount}} 条（按 {{stat:sceneCount}} 个业务场景组织），实时读数不写死。",
      "factRefs": [
        "F18"
      ]
    }
  ]
};
