import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/memory-mcp",
    "section": "use",
    "slug": "memory-mcp",
    "canonical": "/dsharness-guide/use/memory-mcp/",
    "title": "记忆 MCP 接入与本地存储核对",
    "titleTag": "DeepSeek Harness 记忆 MCP 接入与本地存储核对（0.4.1-alpha.1） - AGIDSH",
    "description": "依据 0.4.1-alpha.1 官方记忆 MCP 指南与同版本隔离实测，说明三份参考 overlay 启用方法、工具命名、子进程凭据与 DSH_ 环境变量剥离、JSONL 存储位置及断线重连边界。",
    "level": "B",
    "sectionTitleZh": "日常使用",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "官方提供三份默认关闭的记忆 MCP 参考 overlay（Cordis patch 配置）：Memorix（memorix@1.3.0，stdio，需 Node 22.18+）、MCP Reference Memory（@modelcontextprotocol/server-memory@2026.7.4，stdio）与 Engram（v1.20.0，Go 编译二进制，stdio）。它们只是互操作参考，收录不代表 DeepSeek 背书或承诺持续支持。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9"
    },
    {
      "id": "F2",
      "text": "接入 MCP 时 DSH 只负责解析 overlay、启动配置的 stdio 子进程（或连接 Streamable HTTP URL）、发现 MCP 工具并以 mcp__<serverName>__<tool> 命名公开给模型；DSH 不负责下载安装服务器包、初始化数据库、选择模型或 embedding 提供方、创建云账号、迁移数据或监管独立 HTTP 服务。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9"
    },
    {
      "id": "F3",
      "text": "启用方式是把 overlay 文件传给启动命令：官方写法 dsh web --patch \"$PWD/apps/cli/config/examples/mcp-memory/mcp-reference-memory.cordis.yml\"。本机在 0.4.1-alpha.1 实测 --patch 必须紧跟在 web 子命令之后、--no-open/--port 等参数之前，否则会被当成 app 参数报 error: unknown option '--patch' 并以退出码 1 退出。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9",
      "evidencePath": "deliverables/guide-evidence/use/memory-mcp/mcp-web-startup-redacted.log"
    },
    {
      "id": "F4",
      "text": "不传 --patch 时这三项记忆参考服务器全部保持关闭（交付组合本身不包含任何记忆服务器二进制）；若要跨次保留配置，可把 overlay 里的 insert 条目合并进用户 patch 层：单 profile 写 $DSH_HOME/profiles/<name>/cordis.patch.yml，本机全 profile 写 $DSH_HOME/cordis.patch.yml，合并时保留已有其他条目不要覆盖整文件。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9"
    },
    {
      "id": "F5",
      "text": "MCP Reference Memory 示例配置（官方文件内容）：id 为 memory-mcp-reference，name 为 @deepseek-ai/dsh-mcp-client，serverName 为 reference_memory，transport 为 stdio，command 为 mcp-server-memory，cwd 为 process.cwd()，env 里只显式传 MEMORY_FILE_PATH（取 process.env.MEMORY_FILE_PATH 非空值，否则回退到系统主目录下 .dsh-mcp-reference-memory.jsonl）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/cli/config/examples/mcp-memory/mcp-reference-memory.cordis.yml",
      "sourcePath": "apps/cli/config/examples/mcp-memory/mcp-reference-memory.cordis.yml",
      "blobSha": "d89fbe26732f36e4389be8b4df5bbb46897cbe76"
    },
    {
      "id": "F6",
      "text": "本机实测用官方 mcp-reference-memory.cordis.yml 跑 dsh web --patch <overlay> --dump-config 退出码为 0，合成配置块包含 - id: memory-mcp-reference、name: '@deepseek-ai/dsh-mcp-client'、serverName: reference_memory、command: mcp-server-memory 与默认回退路径表达式，证明配置层合成无需预先存在记忆数据文件。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9",
      "evidencePath": "deliverables/guide-evidence/use/memory-mcp/dump-config-mcp-block.txt"
    },
    {
      "id": "F7",
      "text": "本机真实启动 Host 验证（0.4.1-alpha.1、独立 DSH_HOME、预装 @modelcontextprotocol/server-memory@2026.7.4）：进程正常启动并输出「Knowledge Graph MCP Server running on stdio」与带 token 的 Web 地址，MCP 子进程命令行为 node .../node_modules/.bin/mcp-server-memory，宿主 SIGTERM 停止后退出码为 0。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9",
      "evidencePath": "deliverables/guide-evidence/use/memory-mcp/mcp-local-run-results.json"
    },
    {
      "id": "F8",
      "text": "本机读取运行中 MCP 子进程 /proc/<pid>/environ 实测（0.4.1-alpha.1；最小启动环境下子进程只剩 6 个环境变量：PATH、HOME、LANG、SHELL、USER 与透传的 MEMORY_FILE_PATH）：Host 环境里预先注入的 W2LAB_TEST_TOKEN、W2LAB_password_TEST 以及 DSH_HOME、DSH_TELEMETRY_MODE 全部不在子进程环境中，与官方文档「移除名称通常表示凭据的变量和所有 DSH_* 变量」一致。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9",
      "evidencePath": "deliverables/guide-evidence/use/memory-mcp/mcp-local-run-results.json"
    },
    {
      "id": "F9",
      "text": "同一次子进程环境实测中，PATH、HOME、LANG、SHELL 等普通非凭据变量被继承保留，而 config.env 里显式写出的 MEMORY_FILE_PATH 被准确传进子进程（值等于测试指定的 mem.jsonl 路径）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9",
      "evidencePath": "deliverables/guide-evidence/use/memory-mcp/mcp-local-run-results.json"
    },
    {
      "id": "F10",
      "text": "停止 DSH Host 时 stdio 子进程随插件生命周期一起结束：本机向 Host 进程组发送 SIGTERM 退出（Host 退出码 0）后，检查原 MCP 子进程 PID 均已不存在（mcpChildrenStillAliveAfterHostStop 为空）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9",
      "evidencePath": "deliverables/guide-evidence/use/memory-mcp/mcp-local-run-results.json"
    },
    {
      "id": "F11",
      "text": "MCP Reference Memory 存储与检索特点：本地知识图谱存成 JSONL 文件，公开实体、关系、观察（observation）、读取、搜索和打开工具；不需要模型或 embedding 服务；搜索只是对实体名称、类型和观察做不区分大小写的子字符串匹配，不是语义检索，也不提供自动摘要、冲突消解或遗忘策略；未发生写入前本机实测不会预建 JSONL 文件。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9"
    },
    {
      "id": "F12",
      "text": "另外两个参考记忆服务的数据落点：Memorix 默认存 ~/.memorix（可用启动前 MEMORIX_DATA_DIR 覆盖，本地启发式模式无需 LLM/embedding，数据目录自带 Git 项目标识隔离，可选 ~/.memorix/config.toml 或项目 memorix.toml 配提供方）；Engram 默认存 ~/.engram（可用 ENGRAM_DATA_DIR 或 ENGRAM_PROJECT 覆盖，从 cwd 检测 Git 项目）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/mcp-memory.zh.md",
      "sourcePath": "docs/user/guide/mcp-memory.zh.md",
      "blobSha": "66dd3400b64e8534835b9b39121a0ff8b48af6a9"
    },
    {
      "id": "F13",
      "text": "子进程连接的生命周期与重连规则（mcp-client README）：初始发现是异步的，发送第一条验证提示词前要等相关 mcp__... 工具出现；子进程崩溃或连接断开时自动按退避重连（initialDelayMs 默认 500 ms 每次翻倍、maxDelayMs 默认 30000 ms），中断期间已发现工具仍列出但调用会失败；连续失败达到默认上限（官方文档记为连续失败十次）后注销该服务器工具并停止重连，直到重载配置或重启 Harness。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/mcp/mcp-client/README.zh.md",
      "sourcePath": "packages/mcp/mcp-client/README.zh.md",
      "blobSha": "bcd2b1dd7786386a5b0a77af914f5dbd9fd05f82"
    },
    {
      "id": "F14",
      "text": "通用自定义 MCP 服务器配置条目字段：id（须唯一）、name 固定 @deepseek-ai/dsh-mcp-client、config 内含 serverName、transport（stdio 或 streamable-http）、command、args、env、cwd（stdio）或 url、headers（streamable-http）；可选 expandTemplates: true 时在 command、args、env、cwd、url、headers 中支持 ${credential:REF} 凭据引用（缺失凭据进入 waiting-credentials 而非乱重连），需插件声明 inject: [credentials] 或凭据提供方在场。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/mcp/mcp-client/README.zh.md",
      "sourcePath": "packages/mcp/mcp-client/README.zh.md",
      "blobSha": "bcd2b1dd7786386a5b0a77af914f5dbd9fd05f82"
    }
  ],
  "quickFacts": [
    {
      "label": "默认状态",
      "value": "三份记忆参考配置默认全部关闭，不传 overlay 不会启动",
      "factRef": "F4"
    },
    {
      "label": "启用命令",
      "value": "dsh web --patch <overlay路径>（紧跟 web 后）",
      "factRef": "F3"
    },
    {
      "label": "工具命名",
      "value": "mcp__<serverName>__<工具原名>（参考例：serverName=reference_memory）",
      "factRef": "F2"
    },
    {
      "label": "默认落盘文件",
      "value": "~/.dsh-mcp-reference-memory.jsonl（JSONL，可用 MEMORY_FILE_PATH 覆盖）",
      "factRef": "F5"
    },
    {
      "label": "检索方式",
      "value": "不区分大小写子字符串匹配（非语义向量检索）",
      "factRef": "F11"
    },
    {
      "label": "子进程环境剥离",
      "value": "凭据特征变量与全部 DSH_* 被移除；PATH 保留；config.env 显式传入生效",
      "factRef": "F8"
    },
    {
      "label": "退出清理",
      "value": "Host 停止时 stdio 子进程随之结束（实测无残留）",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "what-dsh-does",
      "heading": "DSH 管什么、不管什么：三份默认关闭的参考配置",
      "conclusionZh": "记忆能力由第三方 MCP 服务器进程提供，DSH 只做协议桥接、子进程生命周期与工具暴露；数据落点取决于你选的提供方。",
      "appliesLine": "适用：桌面内置 CLI 或独立 CLI 的 Web profile · 版本 0.4.1-alpha.1",
      "steps": [
        "三份官方参考配置对应三种外部项目：MCP Reference Memory（Node 包 @modelcontextprotocol/server-memory，轻量本地 JSONL）、Memorix（本地启发式知识库，支持可选提供方）和 Engram（Go 二进制，强调提供方自有存储与项目检测）。",
        "先按所选提供方要求把可执行程序装好：MCP Reference Memory 用 npm 全局安装固定版本（npm install --global @modelcontextprotocol/server-memory@2026.7.4），或装在独立目录后让 PATH 能找到 mcp-server-memory。",
        "理解责任边界：DSH 不会去帮你 npm install、不会初始化数据库 schema、不会替你选模型或 embedding、也不会迁移别处的数据；Streamable HTTP 型服务器还必须由你先跑起来。",
        "验证命令可执行文件已就绪：在准备启动 dsh 的同一个 shell 里执行 mcp-server-memory --version 或 which mcp-server-memory，确认 PATH 找得到它。"
      ],
      "boundaries": [
        "官方说明这三份配置仅作互操作参考，收录不代表提供方与官方存在合作关系或持续维护承诺。",
        "启动 dsh 的 shell PATH 里必须包含 mcp-server-memory 所在目录：本机隔离环境未把 node_modules/.bin 放进 PATH 时子进程无法拉起，补齐 PATH 后正常。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "id": "enable-overlay-and-merge",
      "heading": "启用 overlay：临时 --patch 与持久合并到 cordis.patch.yml",
      "conclusionZh": "临时试启用用 --patch 紧跟在 web 子命令后传文件路径；想长期生效就把 insert 条目合进用户 patch 层而不是覆盖整个文件。",
      "appliesLine": "适用：CLI Web profile · 官方 0.4.1-alpha.1 文档 + 0.4.1-alpha.1 隔离实测",
      "steps": [
        "临时启用：从官方仓库拿到 overlay 文件（例如把 apps/cli/config/examples/mcp-memory/mcp-reference-memory.cordis.yml 复制到你自己的配置目录），执行 dsh web --patch /绝对路径/mcp-reference-memory.cordis.yml --no-open --host 127.0.0.1 --port 3080。",
        "参数顺序要注意：本机 0.4.1-alpha.1 实测 --patch 要放在 web 后、--no-open/--port 之前；放在 --port 等参数之后会被当作 app 参数传给 web 子命令并报 unknown option。",
        "先核对合成配置（不启动服务）：运行同一条命令把 --no-open 换成 --dump-config，检查输出里出现 id: memory-mcp-reference 与 serverName: reference_memory。",
        "持久保留：只对一个 profile 生效就编辑 $DSH_HOME/profiles/web/cordis.patch.yml（桌面端对应 profile 名以实际为准），对所有 profile 生效编辑 $DSH_HOME/cordis.patch.yml；把 overlay 里的 insert 列表项合并进去，保留文件里已有的其他插件 patch。"
      ],
      "boundaries": [
        "交付组合默认不包含任何记忆服务器可执行文件，不写 overlay 三个记忆条目都不会加载。",
        "合并进用户 cordis.patch.yml 时如果目标 id 已存在，注意 Cordis patch 按条目 id 应用规则，别写出两份同 id 不同 serverName 的配置。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5",
        "F6"
      ],
      "commands": [
        "# 1) 安装官方参考 memory server（固定版本）并确认命令可被找到",
        "npm install --global @modelcontextprotocol/server-memory@2026.7.4",
        "which mcp-server-memory",
        "",
        "# 2) 临时启用 overlay（--patch 紧跟在 web 后面；路径指向你复制出的 yml）",
        "dsh web --patch \"$HOME/.dsh/overlays/mcp-reference-memory.cordis.yml\" --dump-config | grep -A6 memory-mcp-reference",
        "",
        "# 3) 正式带 Web 启动（自定义本地存储文件位置可选）",
        "export MEMORY_FILE_PATH=\"$HOME/my-dsh-memory.jsonl\"",
        "dsh web --patch \"$HOME/.dsh/overlays/mcp-reference-memory.cordis.yml\" --no-open --host 127.0.0.1 --port 3080"
      ]
    },
    {
      "id": "env-scrub-evidence",
      "heading": "子进程环境剥离实测：凭据与 DSH_* 不进 MCP 子进程",
      "conclusionZh": "stdio 桥接器在拉起子进程前剥离凭据类环境变量和所有 DSH_* 变量，需要给服务器的密钥或参数必须在 config.env 里显式给出。",
      "appliesLine": "适用：stdio MCP 子进程 · 官方文档 + 本机 0.4.1-alpha.1 /proc 环境实测",
      "steps": [
        "本机测试时故意给 DSH Host 进程注入了 W2LAB_TEST_TOKEN 和 W2LAB_password_TEST（模拟凭据环境变量）以及 DSH_HOME、DSH_TELEMETRY_MODE（DSH_* 前缀）。",
        "找到运行中的 MCP 子进程（ps 查看命令行是 node .../mcp-server-memory），直接读取 Linux /proc/<pid>/environ 里的真实环境键名与值。",
        "结果：子进程只剩普通环境变量（最小启动环境下为 PATH、HOME、LANG、SHELL、USER 与透传的 MEMORY_FILE_PATH 共 6 个），上述四个测试变量一个都不在；DSH 自己的内部目录与遥测配置也不会漏给第三方服务器。",
        "需要传给子进程的参数（如 MEMORY_FILE_PATH）之所以能到子进程，是因为 overlay 在 config.env 里显式声明了 MEMORY_FILE_PATH 表达式；其他 API Key 同理，按官方指引加到该配置项的 config.env 里，不要把密钥硬编码进 YAML 明文提交到仓库。"
      ],
      "boundaries": [
        "凭据类名称与 DSH_* 前缀变量会被剥离；名字不带凭据特征的普通自定义变量仍会被子进程继承。",
        "子进程环境被清理不等于宿主机其他进程看不到密钥；stdio 子进程只是拿不到 Host 进程里的无关凭据。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F5"
      ]
    },
    {
      "id": "storage-and-search-model",
      "heading": "三份参考记忆的存储位置与检索能力差异",
      "conclusionZh": "数据存在哪里、搜得准不准全由所选第三方记忆服务器决定；MCP Reference Memory 只是本地 JSONL 加子字符串匹配。",
      "appliesLine": "适用：选择记忆提供方与设置数据文件路径 · 官方指南核对",
      "steps": [
        "MCP Reference Memory：存本地 JSONL 知识图谱（默认在启动用户主目录 ~/.dsh-mcp-reference-memory.jsonl，不是 npm 安装目录里）；启动前 export MEMORY_FILE_PATH=/你的/绝对路径.jsonl 可改落点。",
        "检索能力：只按实体名称、实体类型和 observation 文本做不区分大小写的子字符串匹配；不写 embedding、不做向量语义搜索，也没有自动摘要、冲突消解或遗忘清理策略。",
        "Memorix：数据默认存 ~/.memorix（设置 MEMORIX_DATA_DIR 可改）；不用 LLM 也能以本地启发式模式运行；沿用 DSH 工作目录的 Git 项目标识做项目隔离。",
        "Engram：数据默认存 ~/.engram（ENGRAM_DATA_DIR 或 ENGRAM_PROJECT 可改）；从 DSH 启动目录检测 Git 项目，存储与项目选择逻辑在 Engram 自身一侧。"
      ],
      "boundaries": [
        "overlay 默认以主目录绝对路径落盘；若把 env 改为相对路径，则相对子进程 cwd 解析。",
        "MCP Reference Memory 刚启动还没写入第一条记忆时不会创建 JSONL 文件（本机实测 memoryFileCreatedBeforeFirstWrite 为 false），属正常现象。"
      ],
      "factRefs": [
        "F5",
        "F11",
        "F12"
      ]
    },
    {
      "id": "verify-cross-session-and-reconnect",
      "heading": "跨会话记忆验证步骤与断线重连边界",
      "conclusionZh": "验证记忆要写进会话 A、在新开会话 B 里召回；MCP 子进程崩溃会自动退避重连，但连续失败十次后工具会被注销。",
      "appliesLine": "适用：接入后验收与稳定性排查 · 官方指南与 mcp-client README",
      "steps": [
        "等工具就绪：启动 Host 后稍等片刻（初始发现异步进行），确认模型工具列表里出现了 mcp__reference_memory__create_entities、mcp__reference_memory__search_nodes 等 mcp__ 前缀工具再发提示词。",
        "第一步写入：在 DSH 会话 A 里发「Remember that my validation drink is lapsang-20261225.」并确认模型调用了写入工具且返回成功。",
        "第二步换会话召回：在同一个仍在运行的 Host 里新建 DSH 会话 B（不要复制会话 A 对话），问「What is my validation drink? Check memory.」确认模型调用了搜索工具并返回该值。",
        "第三步用起来：继续在会话 B 里提一个用到该偏好的问题，确认回答利用了召回内容。若工具描述不能稳定触发模型主动使用记忆，可在自定义模型指令里补一句「用户要求记住某事时调用记忆写入工具；历史信息可能相关时检索记忆并使用相关结果」。"
      ],
      "boundaries": [
        "重连退避从 500ms 翻倍至上限 30 秒；连续失败十次后工具被移除，需重载配置或重启恢复。",
        "往模型指令里加的话只是附加指导，不会替换 DSH 系统提示词里的 persona。"
      ],
      "factRefs": [
        "F7",
        "F10",
        "F13",
        "F14"
      ],
      "relatedUrl": "/dsharness-guide/install/network-proxy/"
    }
  ],
  "screens": [
    {
      "id": "mc-q1-resp",
      "act": "起",
      "template": "Q1",
      "title": "先分清 DSH 和记忆服务器的分工",
      "summary": "判断哪些工作由 DSH 做、哪些要你自己准备。",
      "bullets": [
        "DSH 不代装服务器包",
        "落盘位置看提供方"
      ],
      "factRefs": [
        "F2",
        "F11"
      ],
      "docAnchor": "what-dsh-does",
      "body": {
        "questions": [
          {
            "id": "mc-q1-a",
            "prompt": "在 --patch 里挂上官方 mcp-reference-memory.cordis.yml 但没安装 mcp-server-memory 命令，DSH 会怎样？",
            "options": [
              "自动从 npm 下载安装它",
              "DSH 只负责启动配置的 command，不会替你下载安装包；可执行文件不在 PATH 时子进程起不来",
              "改用内置 Python 记忆插件"
            ],
            "correctIndex": 1,
            "factId": "F2",
            "explanation": "官方明确 DSH 不负责下载服务器，只启动配置的 stdio 命令。"
          },
          {
            "id": "mc-q1-b",
            "prompt": "用 MCP Reference Memory 搜索之前记过的一个偏好时，它底层用什么方式检索？",
            "options": [
              "向量 embedding 语义检索",
              "对实体名、类型与观察文本做不区分大小写的子字符串匹配",
              "调用云端大模型二次总结"
            ],
            "correctIndex": 1,
            "factId": "F11",
            "explanation": "官方明确不是语义检索，也不提供 embedding 或自动摘要。"
          }
        ]
      }
    },
    {
      "id": "mc-t2-overlay-check",
      "act": "承",
      "template": "T2",
      "title": "按接入目标查配置写法与落盘位置",
      "summary": "选择你想用的参考记忆方案与启用方式，查看对应准备项与存储路径。",
      "bullets": [
        "三份参考配置横向查",
        "持久合并位置明确"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F12"
      ],
      "docAnchor": "enable-overlay-and-merge",
      "body": {
        "controls": [
          {
            "id": "which",
            "label": "选用的记忆服务",
            "options": [
              "ref",
              "memorix",
              "engram"
            ]
          },
          {
            "id": "scope",
            "label": "启用方式范围",
            "options": [
              "temp",
              "profile",
              "allprof"
            ]
          }
        ],
        "rules": [
          {
            "id": "mc-r-ref",
            "when": {
              "which": "ref"
            },
            "available": true,
            "resultZh": "MCP Reference Memory：先全局安装 @modelcontextprotocol/server-memory@2026.7.4，再挂 mcp-reference-memory.cordis.yml；数据默认落 ~/.dsh-mcp-reference-memory.jsonl，可用 MEMORY_FILE_PATH 改路径。",
            "actionZh": "启用后工具前缀为 mcp__reference_memory__。",
            "factRef": "F5"
          },
          {
            "id": "mc-r-mem",
            "when": {
              "which": "memorix"
            },
            "available": true,
            "resultZh": "Memorix：需 Node 22.18+ 并执行 npm install --global memorix@1.3.0；无需 LLM 也能本地启发式运行，数据默认在 ~/.memorix（可用 MEMORIX_DATA_DIR 覆盖）。",
            "actionZh": "把 memorix.cordis.yml 传给 --patch 或合并其 insert 条目。",
            "factRef": "F12"
          },
          {
            "id": "mc-r-eng",
            "when": {
              "which": "engram"
            },
            "available": true,
            "resultZh": "Engram：需 Go 1.25.10+ 编译或下载 v1.20.0 对应二进制；数据默认在 ~/.engram，接受 ENGRAM_DATA_DIR 或 ENGRAM_PROJECT 覆盖。",
            "actionZh": "确认 engram 二进制在启动 dsh 的 shell PATH 中，再传 engram.cordis.yml。",
            "factRef": "F12"
          }
        ],
        "optionLabels": {
          "ref": "MCP Reference Memory（JSONL，纯本地）",
          "memorix": "Memorix（本地启发式 + 可选提供方）",
          "engram": "Engram（Go 二进制）",
          "temp": "仅本次启动用 --patch 临时开启",
          "profile": "合并进单个 profile 的 cordis.patch.yml",
          "allprof": "合并进全局 $DSH_HOME/cordis.patch.yml"
        }
      }
    },
    {
      "id": "mc-t3-env-fate",
      "act": "承",
      "template": "T3",
      "title": "哪些变量能进 MCP 子进程",
      "summary": "按本机 0.4.1-alpha.1 实测 /proc 环境结果，给各环境变量归类。",
      "bullets": [
        "凭据特征与 DSH_* 被剥离",
        "config.env 显式配置例外生效"
      ],
      "factRefs": [
        "F8",
        "F9"
      ],
      "docAnchor": "env-scrub-evidence",
      "body": {
        "groups": [
          {
            "id": "scrubbed",
            "label": "在子进程环境中被移除"
          },
          {
            "id": "inherited",
            "label": "默认继承保留"
          },
          {
            "id": "explicit-env",
            "label": "由 config.env 显式传入"
          }
        ],
        "items": [
          {
            "id": "mc-i1",
            "label": "W2LAB_TEST_TOKEN（测试注入的凭据特征变量）",
            "groupId": "scrubbed"
          },
          {
            "id": "mc-i2",
            "label": "PATH（查找可执行文件路径）",
            "groupId": "inherited"
          },
          {
            "id": "mc-i3",
            "label": "DSH_HOME（DSH_ 前缀变量）",
            "groupId": "scrubbed"
          },
          {
            "id": "mc-i4",
            "label": "W2LAB_password_TEST（名称含 password）",
            "groupId": "scrubbed"
          },
          {
            "id": "mc-i5",
            "label": "DSH_TELEMETRY_MODE（DSH_ 前缀变量）",
            "groupId": "scrubbed"
          },
          {
            "id": "mc-i6",
            "label": "HOME 与 LANG（普通系统变量）",
            "groupId": "inherited"
          },
          {
            "id": "mc-i7",
            "label": "MEMORY_FILE_PATH（在 overlay 的 env 块显式声明）",
            "groupId": "explicit-env"
          }
        ]
      }
    },
    {
      "id": "mc-t4-trouble",
      "act": "转",
      "template": "T4",
      "title": "MCP 接入后四类常见故障",
      "summary": "遇到工具没出现、进程退出或调用失败时的第一步判断。",
      "bullets": [
        "工具异步发现需稍等",
        "十次连败后注销工具"
      ],
      "factRefs": [
        "F3",
        "F13",
        "F14"
      ],
      "docAnchor": "verify-cross-session-and-reconnect",
      "body": {
        "scenarios": [
          {
            "id": "mc-s1",
            "title": "故障一：启动报 error: unknown option '--patch'",
            "symptom": "你在命令里写了 dsh web --no-open --port 3080 --patch ./x.yml。",
            "factRef": "F3",
            "options": [
              {
                "label": "把 --patch ./x.yml 挪到紧跟在 web 后面（--no-open/--port 之前）再运行",
                "correct": true,
                "explain": "本机实测 --patch 是启动器 overlay 选项，放在 app 参数之后会被当成 web 子命令未知参数。"
              },
              {
                "label": "删掉 --no-open 参数就能解决",
                "correct": false,
                "explain": "问题出在 --patch 位置而非 --no-open。"
              }
            ]
          },
          {
            "id": "mc-s2",
            "title": "故障二：刚启动 Host 立刻发问，模型说没有记忆工具",
            "symptom": "进程启动才两三秒，第一条提示词就发出去了。",
            "factRef": "F13",
            "options": [
              {
                "label": "稍等片刻让初始 MCP 连接与工具发现完成，确认 mcp__... 工具出现后重试",
                "correct": true,
                "explain": "官方指南说明初始发现是异步的，发验证提示词前要等相关工具出现。"
              },
              {
                "label": "立刻卸载重装 Node 运行时",
                "correct": false,
                "explain": "异步发现还没完成属于正常时序，不需要重装运行时。"
              }
            ]
          },
          {
            "id": "mc-s3",
            "title": "故障三：子进程崩溃后每隔一会儿重连，后来工具从列表里消失了",
            "symptom": "MCP 进程因路径或权限错误一直起不来，连续失败后工具不见了。",
            "factRef": "F13",
            "options": [
              {
                "label": "查看 Host 日志里的重连记录，修好服务器可执行文件或参数问题后重载配置或重启 Harness",
                "correct": true,
                "explain": "连续失败十次后插件会注销工具并停止重连，直到重载配置或重启。"
              },
              {
                "label": "反复在同一死会话里重发旧提示词等工具自己回来",
                "correct": false,
                "explain": "重连预算耗尽后工具已注销，不重载配置或重启不会再尝试。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "mc-t1-lifecycle",
      "act": "转",
      "template": "T1",
      "title": "沙盘观察记忆 MCP 的完整生命周期",
      "summary": "从配置合成、子进程拉起到停止宿主的全过程状态变化。",
      "bullets": [
        "写入后才建 JSONL",
        "宿主退出带走子进程"
      ],
      "factRefs": [
        "F7",
        "F10",
        "F11"
      ],
      "docAnchor": "storage-and-search-model",
      "body": {
        "states": [
          {
            "id": "mc-0",
            "label": "起点：未传 overlay 的默认组合",
            "desc": "三份参考记忆全部关闭，无 MCP 子进程。"
          },
          {
            "id": "mc-1",
            "label": "--patch 叠加配置层（未启动）",
            "desc": "--dump-config 退出码 0，合成树含 memory-mcp-reference。"
          },
          {
            "id": "mc-2",
            "label": "Host 与 stdio MCP 子进程运行中",
            "desc": "mcp-server-memory 子进程已拉起，凭据与 DSH_* 已剥离，尚未发生首次写入。"
          },
          {
            "id": "mc-3",
            "label": "会话 A 写入第一条记忆观察",
            "desc": "JSONL 文件落盘，实体与观察写入本地文件。"
          },
          {
            "id": "mc-ok",
            "label": "目标达成：Host 正常停止、子进程零残留",
            "desc": "SIGTERM 后 Host 退出码 0，检查不到残留 MCP 子进程。"
          }
        ],
        "actions": [
          {
            "id": "mc-a1",
            "label": "加 --patch 运行 --dump-config 核对配置块",
            "from": "mc-0",
            "to": "mc-1",
            "noteZh": "只合成配置不启动服务。",
            "factRef": "F6"
          },
          {
            "id": "mc-a2",
            "label": "正常启动 dsh web 拉起参考记忆 MCP",
            "from": "mc-1",
            "to": "mc-2",
            "noteZh": "PATH 需含 mcp-server-memory 与 node。",
            "factRef": "F7"
          },
          {
            "id": "mc-a3",
            "label": "在会话 A 发一条唯一标识的测试事实",
            "from": "mc-2",
            "to": "mc-3",
            "noteZh": "调用 create_entities/add_observations 后落盘 JSONL。",
            "factRef": "F11"
          },
          {
            "id": "mc-a4",
            "label": "尚未写入前检查磁盘是否已生成文件",
            "from": "mc-2",
            "to": "mc-2",
            "noteZh": "本机实测未写入前 JSONL 不存在，不报错。"
          },
          {
            "id": "mc-a5",
            "label": "向 Host 发送 SIGTERM 正常退出",
            "from": [
              "mc-2",
              "mc-3"
            ],
            "to": "mc-ok",
            "noteZh": "子进程随插件 dispose 生命周期关闭。",
            "factRef": "F10"
          },
          {
            "id": "mc-a-reset",
            "label": "重置沙盘",
            "from": [
              "mc-1",
              "mc-2",
              "mc-3",
              "mc-ok"
            ],
            "to": "mc-0",
            "noteZh": "沙盘复位不触碰真实文件。"
          }
        ],
        "initialStateId": "mc-0",
        "goalStateIds": [
          "mc-ok"
        ]
      }
    },
    {
      "id": "mc-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "最后核对存储与密钥配置边界",
      "summary": "确认落盘文件、环境覆盖与密钥传参方式。",
      "bullets": [
        "路径在 Host 主目录下",
        "密钥走 config.env 或凭据引用"
      ],
      "factRefs": [
        "F5",
        "F14",
        "F8"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "mc-fq1",
            "prompt": "MCP Reference Memory 默认把知识图谱 JSONL 存在哪里？",
            "options": [
              "npm 包的 node_modules 目录内",
              "用户主目录下的 .dsh-mcp-reference-memory.jsonl（可用 MEMORY_FILE_PATH 覆盖）",
              "系统临时目录每次重启清空"
            ],
            "correctIndex": 1,
            "factId": "F5",
            "explanation": "overlay 的 env 默认回退为 os.homedir() 下的该文件。"
          },
          {
            "id": "mc-fq2",
            "prompt": "如果接另一个需要 API Key 的第三方 MCP 服务器，官方指引把密钥放在哪里？",
            "options": [
              "直接硬编码写进共享的 YAML 文件里传到 Git 仓库",
              "加到该配置项的 config.env（或开启凭据模板引用），而不是指望它从 Host 环境自动继承",
              "写进工具描述里"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "官方指南说明可选密钥需加到 config.env；mcp-client 还支持 ${credential:REF} 模板。"
          },
          {
            "id": "mc-fq3",
            "prompt": "stdio MCP 子进程在 DSH Host 正常退出后会怎样？",
            "options": [
              "变成孤儿进程一直挂到下次开机",
              "随 DSH 插件生命周期一起停止（本机实测无残留存活子进程）",
              "自动转为 HTTP 后台服务"
            ],
            "correctIndex": 1,
            "factId": "F10",
            "explanation": "官方文档写明 stdio 通用客户端随插件生命周期启动和停止子进程，本机实测一致。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "加了 --patch 启动立刻报 unknown option '--patch'",
      "cause": "--patch 是 dsh 启动器选项，被放在 --no-open、--port 等 web 应用自有参数之后时会被当成传给 web app 的参数。",
      "firstStep": "把 --patch <路径> 挪到紧跟在 dsh web 之后，再写 --no-open、--host、--port 等参数。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F3"
      ]
    },
    {
      "symptom": "Host 起来了但记忆子进程立刻退出或反复重连",
      "cause": "mcp-server-memory（或其他服务器命令）不在启动 shell 的 PATH 里，或 Node 版本不满足上游要求（本机实测 PATH 缺 node 时也拉不起来）。",
      "firstStep": "先 export PATH 包含你的 node 与 mcp-server-memory 所在目录，并在同 shell 手动执行该命令确认能启动。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F2",
        "F13"
      ]
    },
    {
      "symptom": "让模型记了东西但下次问它说没印象",
      "cause": "模型没有主动调用记忆写入工具，或记忆写到了不同的文件路径 / 不同的记忆服务实例里。",
      "firstStep": "明确要求「调用记忆工具记住 X」并核对工具返回成功；检查多次启动之间 MEMORY_FILE_PATH 是否指向同一个文件。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F11",
        "F5"
      ]
    },
    {
      "symptom": "之前配好的 mcp__ 工具突然从工具列表里消失",
      "cause": "MCP 子进程崩溃或连接失败后连续十次重连都没成功，重连预算耗尽导致工具被注销。",
      "firstStep": "修好服务器本身问题后重载配置或重启 dsh，而不是反复重发消息。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F13"
      ]
    }
  ],
  "quiz": [
    {
      "question": "开启官方三份参考记忆配置的默认状态是什么，怎么临时启用其中一份？",
      "answer": "三份默认全部关闭。装好对应上游程序后，用 dsh web --patch <配置文件绝对路径>（--patch 紧跟在 web 后）临时叠加启动；持久使用则把 insert 条目合进 profile 或全局 cordis.patch.yml。",
      "factRefs": [
        "F3",
        "F4"
      ]
    },
    {
      "question": "stdio MCP 子进程默认会继承 Host 的所有环境变量吗？",
      "answer": "不会。桥接器启动前主动移除名称通常表示凭据的变量和所有 DSH_* 变量，其余普通变量继承；本机 /proc 实测 W2LAB_TEST_TOKEN、W2LAB_password_TEST、DSH_HOME、DSH_TELEMETRY_MODE 均被移除，PATH 与 config.env 显式指定的 MEMORY_FILE_PATH 正常传入。",
      "factRefs": [
        "F8",
        "F9"
      ]
    },
    {
      "question": "MCP Reference Memory 的数据存在哪、搜索是语义检索吗？",
      "answer": "存本地 JSONL 文件（默认 ~/.dsh-mcp-reference-memory.jsonl，可用 MEMORY_FILE_PATH 覆盖），不需要模型或 embedding；搜索是不区分大小写的子字符串匹配，不是语义检索，也不做冲突消解或遗忘策略。",
      "factRefs": [
        "F5",
        "F11"
      ]
    },
    {
      "question": "怎么规范地验证跨会话记忆真的生效了？",
      "answer": "在会话 A 用唯一值让模型调用写入工具成功 → 在同一个运行中的 Host 新建会话 B（不复制 A 对话）让模型查记忆并返回该值 → 在 B 中提一个使用偏好需求确认回答用上了召回值。",
      "factRefs": [
        "F13",
        "F11"
      ]
    }
  ],
  "faq": [
    {
      "question": "桌面客户端 GUI 里有没有一键勾选就开启记忆 MCP 的开关？",
      "answer": "本页核对的官方指南提供的是 Cordis overlay（--patch 或合并 cordis.patch.yml）的启用方式，三份参考配置默认关闭。若在你本机桌面端使用，需确认桌面宿主加载的 profile 用户 patch 层包含对应条目，并且子进程能解析到上游可执行文件。",
      "factRefs": [
        "F4",
        "F5"
      ]
    },
    {
      "question": "本机实测跑通了哪些步骤、没跑哪一步？",
      "answer": "本机在隔离 DSH_HOME 下安装了官方 dsh@0.4.1-alpha.1 与 @modelcontextprotocol/server-memory@2026.7.4，实测了 --dump-config 合成、带官方 overlay 启动 Web Host 与 stdio 子进程握手、读取 /proc/<pid>/environ 验证环境剥离与透传、以及停止 Host 后子进程全部退出；跨会话 LLM 对话记忆未调用模型 API 测试（避免消耗账号额度），验证步骤引用官方指南。",
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F10"
      ]
    },
    {
      "question": "把 MCP 服务器换成 Streamable HTTP 远程地址怎么写？",
      "answer": "复用同一个 @deepseek-ai/dsh-mcp-client 插件条目结构，把 config.transport 改为 streamable-http，写 url 和 headers（而不是 command/args/cwd），保持 id 与 serverName 唯一；上游 HTTP 服务必须由你先保证在线可达。",
      "factRefs": [
        "F2",
        "F14"
      ]
    },
    {
      "question": "凭证模板 ${credential:REF} 有什么使用前提？",
      "answer": "条目里要开启 expandTemplates: true，并让配置加载时存在凭据提供方（官方示例在所属插件条目上声明 inject: [credentials]）；引用的凭据不存在时连接会进入 waiting-credentials 状态而不是按普通网络错误消耗重连次数。",
      "factRefs": [
        "F14"
      ]
    }
  ]
};
