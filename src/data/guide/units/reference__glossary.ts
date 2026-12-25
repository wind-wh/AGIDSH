import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "reference/glossary",
    "section": "reference",
    "slug": "glossary",
    "canonical": "/dsharness-guide/reference/glossary/",
    "title": "DSH 术语表：核心概念与配置字段速查",
    "titleTag": "DeepSeek Harness 术语表：核心概念与配置字段速查 - AGIDSH",
    "description": "收录 DeepSeek Harness 官方术语表与一手文档核心概念：seam 三角色、智能体 scope 扁平两层、轮次与步骤与 Round 区别、目标与 Ralph 循环、人类命令、DSH_HOME、Provider ID 与插件索引字段。",
    "level": "S",
    "sectionTitleZh": "速查与术语",
    "baselineKeys": [
      "desktop-0.3.0-rc.5"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "官方术语表规定 seam 为包含三种角色的可替换能力：Service Definition（Cordis Service，非 TS interface）、一个或多个 Service Provider 与一个或多个 Consumer；seam 指完整能力而非单一角色。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F2",
      "text": "scope 是按智能体划分的注册单位，只有全局与带作用域两层扁平结构，不向下继承给 subagent；scope key 按对象同一性比较，scope 可见性与生命周期绑定。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F3",
      "text": "scoped dispatch 对智能体活动事件按其 carrier 过滤分发，注册表主体事件保持不过滤；restriction 过滤继承工具且多个取交集，setup 时隙只做注册不驱动智能体，lineage 只以数据表达父子关系不影响可见性。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F4",
      "text": "目标是附着在现有会话上的单个持久完成目标（active/paused/blocked/complete），是状态而非调度器；Goal Round 是目标触发的续行轮次，目标激活（armed/disarmed）不参与持久回放。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F5",
      "text": "人类命令以斜杠开头、经 ctx.commands 解释执行而不会成为模型消息；命令平面负责发现、解析、分发、取消与渲染，/goal 由 dsh-command-goal 提供。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F6",
      "text": "官方循环层级区分：轮次是一次对已接纳输入的排空，步骤是一次模型请求加其工具执行（一轮含零或多步），Round 是外层策略迭代，交互段以真人输入轮次为界划分。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F7",
      "text": "Ralph 循环是面向不可变目标的前台全新智能体工作流工具策略；Ralph Round 是全新子会话不带父会话对话种子，跨轮状态由共享工作区与有界 Ralph 交接报告承载。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "36e3912be7c5008344001339973623e1e22d3d4e"
    },
    {
      "id": "F8",
      "text": "$DSH_HOME 是 Harness 主目录（默认 ~/.dsh），桌面端与独立 CLI 共享其中的会话、设置、凭据与工作区；可通过环境变量 DSH_HOME 改指。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200"
    },
    {
      "id": "F9",
      "text": "dsh web 等价于 dsh --profile web，profile 位于 $DSH_HOME/profiles 下；--patch <path> 可重复叠加补丁文件，dsh web 支持 --port、--host 与 --no-open 等参数。",
      "surface": "web-cli",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "2f01e8c436d8049b6b623ed547e9677b93a2ee70"
    },
    {
      "id": "F10",
      "text": "模型页写入的配置文件路径为 $DSH_HOME/profiles/<profile>/cordis.patch.yml（dsh web 对应 profile 名为 web）；适配器在下一次请求重新读取，无需重启。",
      "surface": "web-cli",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "f962bc7fa6aa4c894b81497386df4b750708e765"
    },
    {
      "id": "F11",
      "text": "自定义模型提供商的 Provider ID 是永久的小写标识（被会话、默认值与凭据引用使用，不可直接改名）；API 协议四选一并在配置文件中存为固定英文键。",
      "surface": "web-cli",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "f962bc7fa6aa4c894b81497386df4b750708e765"
    },
    {
      "id": "F12",
      "text": "API 密钥只写存储在 $DSH_HOME/.credentials.yaml，settings 只保留凭据引用，页面只收到脱敏描述符。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
      "sourcePath": "docs/user/guide/providers.zh.md",
      "blobSha": "f962bc7fa6aa4c894b81497386df4b750708e765"
    },
    {
      "id": "F13",
      "text": "官方 README 声明 DeepSeek Harness 处于开发者预览阶段、未来将出现破坏兼容性的变更，采用 MIT 许可证。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F14",
      "text": "开启实验性「自定义插件索引」开关后插件页出现「发现」标签页，Creator 模式获得只读 plugin_market 工具；关闭开关会同时移除。",
      "surface": "cross",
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
      "text": "插件索引是 UTF-8 JSON（顶层 format 为 1，需 2xx 无重定向返回）；LocalizedText 为字符串或含 en 键的语言对象。",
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
      "text": "engines.dsh 声明插件版本兼容的 DSH SemVer 范围并在安装时核对；官方参考生成器只收声明 dsh.bundle 的非私有未弃用包版本，且只读文件不运行包代码。",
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
    }
  ],
  "quickFacts": [
    {
      "label": "seam 定义",
      "value": "Service Definition + Provider + Consumer 三种角色构成的完整能力",
      "factRef": "F1"
    },
    {
      "label": "scope 层数",
      "value": "只有全局与作用域两层扁平结构，不向子智能体继承",
      "factRef": "F2"
    },
    {
      "label": "轮次 vs 步骤",
      "value": "一个轮次含零或多个步骤；步骤 = 一次模型请求 + 其工具执行",
      "factRef": "F6"
    },
    {
      "label": "目标本质",
      "value": "附着在会话上的持久状态，不是调度器也不是独立对话",
      "factRef": "F4"
    },
    {
      "label": "人类命令入口",
      "value": "斜杠开头，由 ctx.commands 执行，不进入模型消息",
      "factRef": "F5"
    },
    {
      "label": "密钥与配置落点",
      "value": "密钥在 .credentials.yaml，覆盖配置在 profiles/<profile>/cordis.patch.yml",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "terms-seam-scope",
      "heading": "seam 与智能体作用域（10 条）",
      "conclusionZh": "seam 永远是三角色整体；scope 只有全局与本作用域两层，靠 shadowing 与 restriction 定制可见工具。",
      "appliesLine": "适用：跨产品面 cross · 官方术语表 commit 42235f12 · 核对 2026-12-25",
      "steps": [
        "在下方全表搜索框输入 seam、scope、shadowing 或中文关键词即可即时过滤。",
        "排查「为什么某个工具在这个 agent 里不见了」时先查 restriction 交集过滤与 scoped dispatch 规则。",
        "区分父子会话关系时看 lineage 字段数据，不要指望 scope 自动继承给 subagent。"
      ],
      "boundaries": [
        "Service Definition 必须是 Cordis Service 类，不能只是 TypeScript interface。",
        "同一包可以同时承担多个 seam 角色，但术语 seam 仍指完整能力整体。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3"
      ],
      "termsGroupIds": [
        "seam-g",
        "scope-g"
      ]
    },
    {
      "id": "terms-goal-cmd",
      "heading": "目标、目标轮次与人类命令（6 条）",
      "conclusionZh": "目标是持久状态；人类命令走命令平面不进模型上下文，/goal 只是修改目标的一种入口。",
      "appliesLine": "适用：跨产品面 cross · 官方术语表核对 2026-12-25",
      "steps": [
        "输入 /goal 查看当前目标状态；/goal 属于人类命令，经 ctx.commands 处理。",
        "理解 Goal Round 与目标激活的区别：Round 是续行周期，激活是进程本地是否接纳下一轮的开关。",
        "重启或 fork 会话后若发现自动续行没恢复，先查目标激活是否处于 disarmed（它不参与持久回放）。"
      ],
      "boundaries": [
        "命令平面输出的内容默认属于 UI 状态，只有处理器显式改持久领域才写库。",
        "人类命令与模型工具、shell 命令是三条不同的执行通道。"
      ],
      "factRefs": [
        "F4",
        "F5"
      ],
      "termsGroupIds": [
        "goal-g",
        "cmd-g"
      ]
    },
    {
      "id": "terms-loop-ralph",
      "heading": "轮次、步骤、Round、交互段与 Ralph（7 条）",
      "conclusionZh": "轮次管会话排空，步骤管单次模型请求与工具执行，Round 属于外层策略，Ralph 跑的是全新子会话。",
      "appliesLine": "适用：跨产品面 cross · 官方术语表核对 2026-12-25",
      "steps": [
        "统计模型调用了几次工具请求时看「步骤」数，而不是「轮次」数。",
        "看到 Goal Round 或 Ralph Round 时先分清它是外层策略的计数，不等于会话里的轮次计数。",
        "Ralph 交接报告只承载有界摘要与证据，真正的文件状态权威来源仍是共享工作区。"
      ],
      "boundaries": [
        "通知、定时任务或子智能体完成唤醒的轮次归入前一个交互段，只有真人新输入才开新交互段。",
        "Ralph Round 不带父会话对话种子，不能把它当成普通同会话续聊。"
      ],
      "factRefs": [
        "F6",
        "F7"
      ],
      "termsGroupIds": [
        "loop-g",
        "ralph-g"
      ]
    },
    {
      "id": "terms-config-dirs",
      "heading": "主目录、profile、模型提供商与凭据（10 条）",
      "conclusionZh": "凭据与配置分离存放：密钥进 .credentials.yaml，模型与协议参数进 profile 的 cordis.patch.yml。",
      "appliesLine": "适用：配置与模型 cross · 官方 providers / cli-help / desktop README 核对",
      "steps": [
        "查会话数据位置看 $DSH_HOME（默认 ~/.dsh）；查模型与插件覆盖看 $DSH_HOME/profiles/<profile>/cordis.patch.yml。",
        "新建自定义模型提供商时一次把 Provider ID 起对（永久不可改），协议名按 API 协议字段表填写。",
        "使用多个终端 profile 时记住 dsh web 对应的是名为 web 的 profile。"
      ],
      "boundaries": [
        "settings 文件里保存的是凭据引用，不是 API 密钥本身。",
        "桌面端与 CLI 共用主目录但各自隔离 profile 插件激活状态。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10",
        "F11",
        "F12",
        "F13"
      ],
      "termsGroupIds": [
        "conf-g"
      ]
    },
    {
      "id": "terms-plugin-market",
      "heading": "插件、索引源与格式术语（7 条）",
      "conclusionZh": "插件索引是一份 format 为 1 的 JSON 清单，客户端只验格式不替内容背书，安装前须经确认框。",
      "appliesLine": "适用：插件索引 index-service · 官方 plugin-market 文档核对",
      "steps": [
        "开关与标签问题查「自定义插件索引」；索引文件结构问题查「插件索引（format 1）」与「LocalizedText」。",
        "判断某版本能不能装看 engines.dsh 字段，客户端安装时还会再查一遍包内声明。",
        "需要批量生成索引时使用官方参考生成器（只读取包元数据，不执行包代码）。"
      ],
      "boundaries": [
        "索引是第三方发布的数据清单，里面的描述与作者声明不由 DSH 验证真伪。",
        "LocalizedText 写成对象时漏掉 en 键会被判定格式违规。"
      ],
      "factRefs": [
        "F14",
        "F15",
        "F16"
      ],
      "termsGroupIds": [
        "pm-g"
      ]
    },
    {
      "id": "glossary-howto",
      "heading": "怎么查这份术语表与出处",
      "conclusionZh": "全表由服务端完整输出，关闭 JavaScript 也能直接阅读全部词条与官方原文链接。",
      "appliesLine": "适用：速查页 reference/glossary · 2026-12-25 核对",
      "steps": [
        "用键盘 Tab 聚焦到上方搜索输入框，输入英文术语（如 turn）或中文词（如轮次）。",
        "按「全部 / 作用域 / 循环 / 索引」等分组按钮过滤某一类词条；再次点击或点「全部」恢复全表。",
        "每条词条末尾的「官方原文」链接指向 deepseek-ai/deepseek-harness 固定 commit 42235f1263a2e7bd2e07617d27f498dcbb77a261 的对应 Markdown 文件，不会被后续 master 改动带偏。"
      ],
      "boundaries": [
        "本页只收录在官方固定版本文档中能找到明确定义或明确字段说明的词条，不收录个人感想式解释。",
        "中文按钮名与英文内部标识可能不同，词条并列列出方便对照。"
      ],
      "factRefs": [
        "F1",
        "F15"
      ]
    }
  ],
  "screens": [
    {
      "id": "s01-term-group-t3",
      "act": "起",
      "template": "T3",
      "title": "把核心术语归入对应机制分组",
      "summary": "八个高频术语，判断它们属于作用域、循环层级、目标状态还是索引配置。",
      "bullets": [
        "scope 管可见性",
        "轮次与步骤在循环层"
      ],
      "factRefs": [
        "F2",
        "F4",
        "F6",
        "F15"
      ],
      "docAnchor": "terms-loop-ralph",
      "body": {
        "groups": [
          {
            "id": "g-scope",
            "label": "作用域与可见性"
          },
          {
            "id": "g-loop",
            "label": "循环与轮次"
          },
          {
            "id": "g-goal",
            "label": "目标与状态"
          },
          {
            "id": "g-pm",
            "label": "插件与索引"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "shadowing（同名作用域项替换全局项）",
            "groupId": "g-scope"
          },
          {
            "id": "i2",
            "label": "步骤（step：一次模型请求加工具执行）",
            "groupId": "g-loop"
          },
          {
            "id": "i3",
            "label": "目标（附着会话的 active/paused 状态）",
            "groupId": "g-goal"
          },
          {
            "id": "i4",
            "label": "engines.dsh（兼容版本范围）",
            "groupId": "g-pm"
          },
          {
            "id": "i5",
            "label": "lineage（不影响可见性的父子数据）",
            "groupId": "g-scope"
          },
          {
            "id": "i6",
            "label": "交互段（以真人输入轮次划分区间）",
            "groupId": "g-loop"
          },
          {
            "id": "i7",
            "label": "目标激活（armed / disarmed）",
            "groupId": "g-goal"
          },
          {
            "id": "i8",
            "label": "LocalizedText（含 en 键的文本）",
            "groupId": "g-pm"
          }
        ]
      }
    },
    {
      "id": "s02-loop-diff-q1",
      "act": "承",
      "template": "Q1",
      "title": "轮次、步骤与 Round 辨析",
      "summary": "三道小题把最容易混的三个循环概念拆开。",
      "bullets": [
        "一步含一次模型请求",
        "Round 计数归外层策略"
      ],
      "factRefs": [
        "F6"
      ],
      "docAnchor": "terms-loop-ralph",
      "body": {
        "questions": [
          {
            "id": "g-q1",
            "prompt": "模型回答了一条消息、中途调用了两次工具各执行完，这按官方定义属于几个「步骤」？",
            "options": [
              "1 个步骤",
              "2 个步骤（每次模型请求及其引发的工具执行为一个步骤）",
              "0 个步骤"
            ],
            "correctIndex": 1,
            "explanation": "步骤定义为一次模型请求以及由该响应引发的工具执行。",
            "factId": "F6"
          },
          {
            "id": "g-q2",
            "prompt": "「Round」计数器的归属是什么？",
            "options": [
              "属于外层策略（如 Goal Round 或 Ralph 尝试），不统计每个会话轮次",
              "就是会话消息总数的别名",
              "等于 tools.restrict 的数量"
            ],
            "correctIndex": 0,
            "explanation": "官方明确 Round 计数器归策略所有，不统计会话每个轮次。",
            "factId": "F6"
          },
          {
            "id": "g-q3",
            "prompt": "由定时任务或子智能体完成通知唤醒的轮次归入哪个交互段？",
            "options": [
              "自动新开一个交互段",
              "归入前面的交互段",
              "不属于任何交互段"
            ],
            "correctIndex": 1,
            "explanation": "官方规定通知唤醒的轮次归入前面的交互段。",
            "factId": "F6"
          }
        ]
      }
    },
    {
      "id": "s03-scope-goal-q1",
      "act": "转",
      "template": "Q1",
      "title": "scope 继承与目标持久性判断",
      "summary": "核对子智能体能不能继承 scope，以及目标激活状态是否持久保存。",
      "bullets": [
        "scope 不向下继承",
        "目标激活是进程本地权限"
      ],
      "factRefs": [
        "F2",
        "F4"
      ],
      "docAnchor": "terms-seam-scope",
      "body": {
        "questions": [
          {
            "id": "g-q4",
            "prompt": "主智能体在某个 scope 下注册了一个工具，它的子智能体（subagent）会自动继承这个 scope 吗？",
            "options": [
              "会，scope 像目录一样层层继承",
              "不会，scope 是扁平结构，不向 subagent 继承；父子关系靠 lineage 数据表达",
              "只有付费账号才继承"
            ],
            "correctIndex": 1,
            "explanation": "官方术语表明确只有两层扁平结构，带作用域注册不向下继承给 subagent。",
            "factId": "F2"
          },
          {
            "id": "g-q5",
            "prompt": "会话恢复（resume）或 fork 后，之前的「目标激活（armed）」状态会怎样？",
            "options": [
              "因为写了会话日志所以自动 armed",
              "它不参与持久回放；需经人类授权的恢复变更后才能继续自动工作",
              "永久变成 complete"
            ],
            "correctIndex": 1,
            "explanation": "目标激活有意不参与持久回放，需随后通过 /goal 或模型工具执行授权恢复。",
            "factId": "F4"
          }
        ]
      }
    },
    {
      "id": "s03b-command-vs-tool-q1",
      "act": "转",
      "template": "Q1",
      "title": "人类命令会进模型消息吗",
      "summary": "分清斜杠命令、模型工具与 shell 命令三者的差别。",
      "bullets": [
        "ctx.commands 执行",
        "不会成为模型消息"
      ],
      "factRefs": [
        "F5"
      ],
      "docAnchor": "terms-goal-cmd",
      "body": {
        "questions": [
          {
            "id": "g-q6",
            "prompt": "用户在输入框发一条斜杠开头的人类命令（如 /goal），它会被当作模型消息发给大模型吗？",
            "options": [
              "会，作为 user 消息原样发送",
              "不会，由面向人类的适配器通过 ctx.commands 解释执行",
              "会被当成 shell 命令运行"
            ],
            "correctIndex": 1,
            "explanation": "人类命令不会成为模型消息，与模型工具和 shell 命令不同。",
            "factId": "F5"
          }
        ]
      }
    },
    {
      "id": "s03c-seam-roles-q1",
      "act": "合",
      "template": "Q1",
      "title": "seam 能不能只指一个接口",
      "summary": "确认 seam 三角色结构与 Service Definition 的形态。",
      "bullets": [
        "三角色整体才叫 seam",
        "Service 而非 interface"
      ],
      "factRefs": [
        "F1"
      ],
      "docAnchor": "terms-seam-scope",
      "body": {
        "questions": [
          {
            "id": "g-q7",
            "prompt": "下面哪一项最接近官方对 seam 的准确定义？",
            "options": [
              "某个包里的一个 TypeScript interface 文件",
              "由 Service Definition、Provider 与 Consumer 三种角色组成的完整可替换能力",
              "一个 npm 包的 README 文档"
            ],
            "correctIndex": 1,
            "explanation": "官方明确 seam 是完整能力而非其中一个角色，Service Definition 是 Cordis Service。",
            "factId": "F1"
          }
        ]
      }
    },
    {
      "id": "s04-config-field-q1",
      "act": "合",
      "template": "Q1",
      "title": "配置路径与 Provider ID 自测",
      "summary": "最后两道题核对文件落点与永久标识规则。",
      "bullets": [
        "密钥与配置分离",
        "ID 创建后不改名"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "g-q7b",
            "prompt": "dsh web 启动时，模型提供商覆盖配置保存在哪个文件？",
            "options": [
              "$DSH_HOME/profiles/web/cordis.patch.yml",
              "桌面快捷方式里",
              "浏览器收藏夹"
            ],
            "correctIndex": 0,
            "explanation": "dsh web 对应 profile web，配置写入 profiles/web/cordis.patch.yml。",
            "factId": "F10"
          },
          {
            "id": "g-q8",
            "prompt": "凭据文件 .credentials.yaml 与 settings 中的凭据引用是什么关系？",
            "options": [
              "settings 存密钥明文，凭据文件存备注",
              "密钥明文在 .credentials.yaml，settings 只保存指向它的引用",
              "两者完全相同互为备份"
            ],
            "correctIndex": 1,
            "explanation": "密钥只写存储在凭据文件，settings 只留引用。",
            "factId": "F12"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "子智能体里找不到主智能体注册的工具",
      "cause": "scope 采用两层扁平结构，带作用域的注册不会向下继承给 subagent。",
      "firstStep": "在子智能体自身的 setup window 或全局层注册所需工具，或调整 scope 设计。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F2"
      ]
    },
    {
      "symptom": "resume 会话后目标没有自动继续跑",
      "cause": "目标激活（armed/disarmed）不参与持久回放，恢复后默认不会自动接纳下一个 Goal Round。",
      "firstStep": "通过 /goal 或目标工具执行一次经人类授权的恢复变更。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F4"
      ]
    },
    {
      "symptom": "改了 tools.restrict 后模型也不认识某工具",
      "cause": "被 restriction 过滤掉的继承工具既不放进提示词也拒绝执行，与工具不存在无法区分。",
      "firstStep": "检查该 scope 及祖先层所有 restriction 的交集，移除误过滤的规则。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F3"
      ]
    },
    {
      "symptom": "Provider ID 想改名但界面改不了",
      "cause": "Provider ID 被会话日志、默认值与凭据引用绑定，官方设计为永久字段。",
      "firstStep": "新建一个新 ID 的提供商并配置好模型，再把默认值切过去删除旧项。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "quiz": [
    {
      "question": "一句话说清轮次（turn）、步骤（step）和 Round 的区别。",
      "answer": "轮次是对一次已接纳输入的排空过程；步骤是轮次内的一次模型请求加其工具执行（一轮含零或多个步骤）；Round 是外层策略（如 Goal Round 或 Ralph）的迭代计数，不逐个数会话轮次。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "seam 的三个角色分别是什么？Service Definition 能只是一个 TypeScript interface 吗？",
      "answer": "三个角色是 Service Definition（拥有 ctx.<key> 的 Cordis Service 类）、一个或多个 Service Provider，以及一个或多个 Consumer。Service Definition 不能只是 TS interface。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "人类命令（/xxx）与模型工具有什么根本区别？",
      "answer": "人类命令以斜杠开头，由人类侧适配器通过 ctx.commands 解释执行，不会成为模型消息；模型工具是给模型调用并在循环中执行的，二者与 shell 命令也是分开的通道。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "Provider ID 和显示名称哪个能改、哪个不能改？密钥存在哪里？",
      "answer": "Provider ID 创建后永久不可直接改名（改名需新建并删旧），显示名称可以随时改。API 密钥明文存在 $DSH_HOME/.credentials.yaml，settings 只存引用。",
      "factRefs": [
        "F10",
        "F11",
        "F12"
      ]
    }
  ],
  "faq": [
    {
      "question": "这份术语表的词条出处是哪里？会不会版本一更新就错位？",
      "answer": "23 条来自官方 docs/glossary.zh.md，其余 17 条来自官方 providers、plugin-market、cli-help、desktop README 等一手文档，全部钉在 commit 42235f1263a2e7bd2e07617d27f498dcbb77a261（dsh-v0.3.0-rc.5），每条附永久链接。",
      "factRefs": [
        "F1",
        "F13"
      ]
    },
    {
      "question": "关闭浏览器 JavaScript 后搜索框用不了，还能看到全部词条吗？",
      "answer": "能。40 条术语全部在服务端渲染成静态表格输出，并按五个主题分节展示；搜索框与分组筛选按钮只是浏览器端的快捷过滤增强。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "桌面端「自定义插件索引」开关在术语表里对应哪个概念？",
      "answer": "对应「插件与索引」组里的「自定义插件索引」词条：开启后出现「发现」标签页并给 Creator 模式加只读 plugin_market 工具，关闭后一并移除。",
      "factRefs": [
        "F14"
      ]
    },
    {
      "question": "「目标激活」为什么重启后变回未开启？",
      "answer": "官方术语表定义目标激活（armed/disarmed）是进程本地权限且有意不参与持久回放，因此恢复或 fork 会话后需要人类授权变更才会继续自动工作。",
      "factRefs": [
        "F4"
      ]
    }
  ]
};

export interface GlossaryTerm {
	term: string;
	groupId: string;
	groupZh: string;
	def: string;
	sourceUrl: string;
	factRef: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    "term": "seam",
    "groupId": "seam-g",
    "groupZh": "seam 能力三角色",
    "def": "可替换能力，包含 Service Definition（拥有 ctx.<key> 的 Cordis Service，非 TS interface）、Service Provider 与 Consumer 三种角色；seam 指完整能力而非其中一个角色。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F1"
  },
  {
    "term": "scope",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "按智能体划分的注册单位；注册项要么是全局对所有智能体可见，要么归属于恰好一个 scope key。只有全局与作用域两层扁平结构，不向下继承给子智能体。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F2"
  },
  {
    "term": "scope key",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "scope 的不透明标识，按对象同一性比较；官方约定一个活跃的智能体就是它自身 scope 的 key。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F2"
  },
  {
    "term": "agent 上下文（agent.ctx）",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "智能体带作用域的上下文：经它注册的项既具有该 scope 的可见性，生命周期也绑定到该 scope，其监听器参与该智能体的 scope 过滤分发。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F2"
  },
  {
    "term": "scope carrier",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "scope 过滤分发所携带的 thisArg（由 scopeTarget 构建）；过滤器放行无标签监听器加上主体自身的监听器，无主体 carrier 只放行无标签监听器。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F2"
  },
  {
    "term": "scoped dispatch",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "关于某个智能体活动的事件以该智能体的 carrier 进行分发；而关于注册表本身的事件（如「一个工具被添加了」）属于注册表主体事件，保持不过滤。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F3"
  },
  {
    "term": "shadowing",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "最具体者胜出的名称解析规则：带作用域的工具、提示词段或变量仅在该 scope 内替换同名全局对应项，用于按智能体定制 persona 或工具变体。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F2"
  },
  {
    "term": "restriction（tools.restrict）",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "过滤单个作用域从全局及祖先作用域继承的工具（多个 restriction 取交集）；被过滤掉的继承工具既不出现在提示词中也拒绝执行，与不存在的工具无法区分。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F3"
  },
  {
    "term": "setup window",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "创建智能体作用域环境的创建时隙（CreateAgentOptions.setup）：此时 scope 与 agent 对象已存在但会话尚未发布、agent/created 尚未触发；setup 只做注册，从不驱动智能体。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F3"
  },
  {
    "term": "lineage",
    "groupId": "scope-g",
    "groupZh": "智能体作用域",
    "def": "以数据形式携带的父子关系事实（parentSession、持久 delegationDepth、运行时 subagentDepth）；它从不影响 scope 可见性，子树行为通过 lineage 数据表达。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F3"
  },
  {
    "term": "目标（Goal）",
    "groupId": "goal-g",
    "groupZh": "目标与续行",
    "def": "附着在现有会话上的单个持久完成目标，带 active / paused / blocked / complete 阶段与 Goal Round 上限；它是状态而非调度器，会话日志仍是真源。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F4"
  },
  {
    "term": "Goal Round",
    "groupId": "goal-g",
    "groupZh": "目标与续行",
    "def": "为当前目标接纳的一次续行周期，由同会话驱动器具体化为目标触发的轮次（可含零个或多个步骤）；无关的人类轮次不消耗 Goal Round 上限。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F4"
  },
  {
    "term": "目标激活",
    "groupId": "goal-g",
    "groupZh": "目标与续行",
    "def": "续行消费方接纳下一个 Goal Round 的进程本地权限，状态为 armed 或 disarmed；它不参与持久回放，恢复或 fork 后需经人类授权的恢复变更才能开始自动工作。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F4"
  },
  {
    "term": "人类命令",
    "groupId": "cmd-g",
    "groupZh": "人类命令",
    "def": "以斜杠开头的指令，由面向人类的适配器通过 ctx.commands 解释执行，不会成为模型消息；它既不同于模型工具，也不同于 shell 命令。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F5"
  },
  {
    "term": "命令平面",
    "groupId": "cmd-g",
    "groupZh": "人类命令",
    "def": "由 UI 适配器与命令插件负责的发现、解析、分发、取消与结果渲染机制；除非处理器另行改变持久领域，命令输出属于 UI 状态。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F5"
  },
  {
    "term": "目标命令 /goal",
    "groupId": "cmd-g",
    "groupZh": "人类命令",
    "def": "由 dsh-command-goal 提供的人类命令，直接观察或更改当前目标；而目标领域拥有每条持久且模型可见的记录。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F5"
  },
  {
    "term": "轮次（turn）",
    "groupId": "loop-g",
    "groupZh": "循环层级",
    "def": "会话中一次对已接纳输入的排空过程，在模型及其工具停止工作或终止策略介入后结束。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F6"
  },
  {
    "term": "步骤（step）",
    "groupId": "loop-g",
    "groupZh": "循环层级",
    "def": "一次模型请求以及由该模型响应引发的工具执行；一个轮次包含零个或多个步骤。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F6"
  },
  {
    "term": "Round",
    "groupId": "loop-g",
    "groupZh": "循环层级",
    "def": "承载一个轮次的外层策略迭代（例如一次 Goal Round 或一次使用全新智能体的 Ralph 尝试）；Round 计数器归该策略所有，不统计每个会话轮次。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F6"
  },
  {
    "term": "交互段（exchange）",
    "groupId": "loop-g",
    "groupZh": "循环层级",
    "def": "连续的轮次区间：从首个由真人输入启动的轮次开始，到下一个真人输入轮次之前为止；由通知、子智能体完成、Goal Round 或定时任务唤醒的轮次归入前面的交互段。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F6"
  },
  {
    "term": "Ralph 循环",
    "groupId": "ralph-g",
    "groupZh": "Ralph 工作流",
    "def": "面向不可变目标的前台全新智能体工作流运行，属于面向模型的工具策略；它由工作流与 subagent 原语组合，不是同会话目标或通用调度器。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F7"
  },
  {
    "term": "Ralph Round",
    "groupId": "ralph-g",
    "groupZh": "Ralph 工作流",
    "def": "Ralph 循环中的一次全新子会话：子会话不接收父会话或前次子会话的对话种子，共享工作区与有界交接报告承载跨 Round 状态。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F7"
  },
  {
    "term": "Ralph 交接",
    "groupId": "ralph-g",
    "groupZh": "Ralph 工作流",
    "def": "从一个仍需继续的 Ralph Round 传给下一个 Round 的规范化有界结构化报告（含状态、摘要、证据、后续步骤与阻塞说明）；它补充共享工作区而不取代其权威地位。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/glossary.zh.md",
    "factRef": "F7"
  },
  {
    "term": "$DSH_HOME（Harness 主目录）",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "默认位于 ~/.dsh 的用户数据根目录，存放会话、设置、凭据与工作区；桌面端与独立 CLI 共享该目录，可用 DSH_HOME 环境变量改指其他位置。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
    "factRef": "F8"
  },
  {
    "term": "profile",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "位于 $DSH_HOME/profiles/<name> 下的一套插件组合配置栈；dsh web 等价于 dsh --profile web，插件与模型覆盖按 profile 隔离。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/cli-help.zh.md",
    "factRef": "F9"
  },
  {
    "term": "cordis.patch.yml",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "profile 的补丁配置文件路径为 $DSH_HOME/profiles/<profile>/cordis.patch.yml；模型页与兼容开关写入此文件，适配器下一次请求重新读取。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
    "factRef": "F10"
  },
  {
    "term": "Provider ID",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "模型提供商的小写永久标识；请求、已保存会话、模型默认值与凭据引用都使用它，创建后不可直接改名。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
    "factRef": "F11"
  },
  {
    "term": "API 协议字段（api）",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "自定义提供商必须指定的一种接口协议：openai-completions、openai-responses、anthropic-messages 或 google-generative-ai，一个提供商只用一种。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
    "factRef": "F11"
  },
  {
    "term": "凭据引用",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "settings 中保存的指向密钥存储位置的引用而非密钥明文；密钥本体写入 $DSH_HOME/.credentials.yaml，页面只拿脱敏描述符。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
    "factRef": "F12"
  },
  {
    "term": "开发者预览（Developer Preview）",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "官方 README 对当前阶段的定义：快速迭代中，未来将出现破坏兼容性的变更；仓库采用 MIT 许可证。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/README.zh.md",
    "factRef": "F13"
  },
  {
    "term": "dsh 启动器 --patch",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "在 profile 配置层之后叠加额外补丁清单文件（路径参数）的命令行选项，可重复传入多次叠加多个覆盖。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/cli-help.zh.md",
    "factRef": "F9"
  },
  {
    "term": "自定义插件索引",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "实验性组合包开关；开启后插件页出现「发现」标签页，Creator 模式获得只读 plugin_market 工具，关闭则一并移除。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F14"
  },
  {
    "term": "插件索引（format 1）",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "UTF-8 JSON 文件，列出可安装组合包及其标题、版本与来源；顶层 format 固定为 1，需直接 2xx 返回且不跳转。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F15"
  },
  {
    "term": "LocalizedText",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "本地化文本类型：可直接写字符串，或写以小写语言 id 为键的对象（例如 en、zh），对象形式必须包含 en 键。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F15"
  },
  {
    "term": "engines.dsh",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "插件版本声明可运行 DSH 版本的 SemVer 范围字段；缺省表示任意版本，安装时 DSH 会再次核对它与包内声明。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F16"
  },
  {
    "term": "profile bundle 补丁声明（dsh.bundle）",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "组合包在 package.json 中声明的 DSH 元数据；官方索引生成器只收声明了 dsh.bundle 的非私有未弃用 npm 版本。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F16"
  },
  {
    "term": "dsh web 子命令",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "启动浏览器 Web 界面的命令，等价于 dsh --profile web；默认监听 http://127.0.0.1:3080，支持 --no-open、--port 与 --host 参数。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/cli-help.zh.md",
    "factRef": "F9"
  },
  {
    "term": "版本来源字段（source）",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "版本条目里的安装来源对象：npm 类型可附 registry 地址，git 类型必须含 https 仓库 url 与 40 位 commit 及可选 path。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F15"
  },
  {
    "term": "publishTimestamp",
    "groupId": "pm-g",
    "groupZh": "插件与索引",
    "def": "版本发布时间字段，取 Unix 秒整数；客户端「发布时间」排序按每个插件最新版本的时间排列。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
    "factRef": "F15"
  },
  {
    "term": "home patch（$DSH_HOME/cordis.patch.yml）",
    "groupId": "conf-g",
    "groupZh": "目录、配置与模型",
    "def": "部署方写在主目录下的补丁文件：其中的提供商会下发给机器上每个 profile；当部署方条目与用户配置使用同一 provider ID 时，部署方条目生效。",
    "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/providers.zh.md",
    "factRef": "F11"
  }
];
