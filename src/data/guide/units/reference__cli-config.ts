import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "reference/cli-config",
    "section": "reference",
    "slug": "cli-config",
    "canonical": "/dsharness-guide/reference/cli-config/",
    "title": "CLI 命令参数与配置文件字段速查",
    "titleTag": "CLI 命令参数与配置文件字段速查 - AGIDSH",
    "description": "依据官方命令行帮助与插件配置目录，按启动器、子命令、Web 监听与包字段分组速查 dsh 参数，并标明补丁叠加、信任围栏与配置目录的生成校验边界。",
    "level": "S",
    "sectionTitleZh": "速查与术语",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "dsh 启动器调用方式为 dsh [--profile] <name> [options] [app-args...]，启动 $DSH_HOME/profiles 下的 profile；dsh web 与 dsh --profile web 等价，启动器之后的 flag 到达应用本身。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F2",
      "text": "启动器选项包括 -V/--version、--profile <name>、--from-default-profile <name>（以随附模板重建自定义 profile）、--patch <path>（在 profile 层之后叠加，可重复）、--dump-config、--dump-config-schema 与 --dump-default-config。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F3",
      "text": "dsh plugin --profile <name> <pnpm-args...> 把剩余参数原样转发到 profile 目录中的 pnpm，用于 add、remove、why 等插件管理；目标 profile 首次使用时初始化。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F4",
      "text": "dsh acp 通过 Agent Client Protocol stdio 服务自动化客户端；dsh sdk、dsh sdk-minimal 与 dsh sdk-preset 通过 stdio JSON-RPC 服务 SDK 客户端；dsh cua-mcp 通过 stdio 向 MCP 客户端提供 Computer Use。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F5",
      "text": "dsh headless 回答单个任务后退出，答案写 stdout、诊断写 stderr；任务文本多个词以空格拼接，传 - 时从 stdin 读取；--json 让 stdout 改为逐行输出的机器可读运行事件。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F6",
      "text": "dsh headless 选项有 --session-id <id>（采用已持久化 Session，未知 id 报错）、--permission-mode <preset>（选择权限预设，续接时同样生效）、--approval-policy <policy>（取值 ask 或 never）与 --add-dir <path>（在 workspace-write 下追加物理绝对目录，可重复）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F7",
      "text": "dsh web 的 --host <host> 只接受本地某个具体 IPv4 或 IPv6 字面量，通配地址会被拒绝；--port <port> 传 0 时由系统分配空闲端口；--no-open 仅运行服务器而不打开默认浏览器。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F8",
      "text": "dsh web 的 --public-url <url> 在打印、打开、运行时上下文和 DSH_WEB_URL 中宣告 HTTP(S) 根地址，但不授予信任；--trusted-host <authority...> 追加 /api 浏览器信任围栏接受的权威地址，支持主机或主机加端口并可重复。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F9",
      "text": "dsh web 的 --tls-cert <file> 提供 PEM 服务端证书链，--tls-key <file> 提供未加密 PEM 私钥，二者必须配对；配对后以 HTTPS 提供浏览器界面。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cli-help.zh.md",
      "sourcePath": "docs/cli-help.zh.md",
      "blobSha": "f7685a61769fc959a37320d801d58d6ee426b485"
    },
    {
      "id": "F10",
      "text": "配置目录以部署为轴，原样列出每个可加载 harness 包的 apply 函数或服务构造函数接收的完整配置声明；运行时 schema 有意排除的字段是仅供运行时使用的 seam，无法通过 cordis.yml 设置。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    },
    {
      "id": "F11",
      "text": "配置目录由 scripts/gen-config-catalog.ts 生成，并以 pnpm run verify-config-catalog 校验新鲜度；生成器将运行时 schemastery schema 与粘贴声明交叉核对，每个经 schema 验证的键都能在声明中找到。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    },
    {
      "id": "F12",
      "text": "每个包条目标注 inject、refs 与 source：inject 列出插件注入的服务键，其 cordis.yml 树还须加载这些服务的提供者；vendored cordis 插件固定为上游源码，不收录在配置目录中。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    },
    {
      "id": "F13",
      "text": "@deepseek-ai/dsh-agent-loop 的配置含 maxParallelToolCalls（单步在途的并行安全调用上限，1 为串行，省略取默认值）；agents 字段在启动时被忽略，其他值每次加载产生一条警告。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    },
    {
      "id": "F14",
      "text": "@deepseek-ai/dsh-host-webserver 的配置含 host、port、tls（certFile 与 keyFile）、compression（none 或 gzip，默认 none）、compressionLevel（0 至 9，默认 1）与 compressionThresholdBytes（默认 1024）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    },
    {
      "id": "F15",
      "text": "@deepseek-ai/dsh-permission-presets 的配置含 presets 映射与 defaultPreset；默认预设表含 workspace-write（workspace-write 加 ask）与 danger-full-access（danger-full-access 加 never），custom 与 auto 为派生状态保留名。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    },
    {
      "id": "F16",
      "text": "@deepseek-ai/dsh-headless 的配置含 task、sessionId、json、permissionMode 与 approvalPolicy；显式命令行标志优先于配置文件值，省略时保持当前策略。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/config-catalog.zh.md",
      "sourcePath": "docs/config-catalog.zh.md",
      "blobSha": "ec7f842250f608fd60c2b15cc8782c6489928194"
    }
  ],
  "quickFacts": [
    {
      "label": "启动器",
      "value": "dsh [--profile] <name> [options]",
      "factRef": "F1"
    },
    {
      "label": "叠加补丁",
      "value": "--patch <path> 可重复",
      "factRef": "F2"
    },
    {
      "label": "组合树",
      "value": "--dump-config",
      "factRef": "F2"
    },
    {
      "label": "插件管理",
      "value": "dsh plugin --profile <name> <pnpm-args>",
      "factRef": "F3"
    },
    {
      "label": "单次任务",
      "value": "dsh headless --json -",
      "factRef": "F5"
    },
    {
      "label": "Web 绑定",
      "value": "--host <literal> --port <port>",
      "factRef": "F7"
    },
    {
      "label": "配置目录",
      "value": "docs/config-catalog.zh.md",
      "factRef": "F10"
    },
    {
      "label": "默认预设",
      "value": "workspace-write / danger-full-access",
      "factRef": "F15"
    }
  ],
  "doc": [
    {
      "id": "cc-d1",
      "heading": "启动器参数与 profile 层",
      "conclusionZh": "启动器负责选择 profile 与补丁层，应用参数位于启动器 flag 之后。",
      "appliesLine": "核对 dsh 启动命令、profile 重建与组合树导出。",
      "steps": [
        "用 --profile <name> 选择 $DSH_HOME/profiles 下的 profile，短写 dsh <name> 等价。",
        "用 --patch <path> 在 profile 层之后追加可重复的补丁覆盖。",
        "用 --dump-config 打印组合后的 profile 树，用 --dump-config-schema 导出条目与补丁的 JSON Schema。"
      ],
      "boundaries": [
        "--from-default-profile 会用随附模板替换指定自定义 profile。",
        "--dump-default-config 不含用户层与 --patch 覆盖。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "commands": [
        "dsh --profile web --dump-config",
        "dsh tui --patch ./extra.yml"
      ]
    },
    {
      "id": "cc-d2",
      "heading": "子命令与协议入口",
      "conclusionZh": "plugin、acp、sdk、cua-mcp 与 headless 各自对应不同的管理或协议入口。",
      "appliesLine": "核对插件管理、自动化客户端、SDK 与单次任务调用。",
      "steps": [
        "用 dsh plugin --profile <name> add <pkg> 把参数转发给 profile 目录内的 pnpm。",
        "用 dsh --profile acp 提供 ACP stdio，用 dsh --profile sdk 系列提供 JSON-RPC stdio。",
        "用 dsh headless 处理单任务；--session-id 续接已有 Session，--json 输出逐行事件。"
      ],
      "boundaries": [
        "headless 的 --approval-policy 仅取 ask 或 never。",
        "--add-dir 在 workspace-write 下追加物理绝对目录，可重复。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5",
        "F6"
      ]
    },
    {
      "id": "cc-d3",
      "heading": "Web 监听与信任参数",
      "conclusionZh": "绑定地址只接受本地具体字面量，公开地址宣告与信任授权是两项独立参数。",
      "appliesLine": "核对本机监听、指定网卡、反向代理与 HTTPS 参数。",
      "steps": [
        "用 --host 指定一个本地 IPv4 或 IPv6 字面量，用 --port 0 让系统分配空闲端口。",
        "用 --public-url 宣告代理入口，并用 --trusted-host 追加 /api 信任围栏接受的权威地址。",
        "用 --tls-cert 与 --tls-key 成对提供 PEM 证书链与未加密私钥。"
      ],
      "boundaries": [
        "通配监听地址会被拒绝。",
        "--public-url 不授予信任，浏览器信任由 --trusted-host 控制。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9"
      ]
    },
    {
      "id": "cc-d4",
      "heading": "配置目录读法与字段定位",
      "conclusionZh": "配置目录按包列出完整声明与注入依赖，运行时 seam 字段不写入 cordis.yml。",
      "appliesLine": "按包名查找可写字段并核对 inject 依赖是否已加载。",
      "steps": [
        "读 inject 行确认该包所需服务键，再检查配置树是否加载对应提供者。",
        "读 refs 行找到声明引用但未粘贴的类型所在子系统页面。",
        "对照 source 链接回到声明配置的源文件，区分 schema 字段与运行时 seam。"
      ],
      "boundaries": [
        "仅供运行时使用的 seam 字段无法通过 cordis.yml 设置。",
        "vendored cordis 插件固定上游源码，不收录在本目录。"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12"
      ]
    },
    {
      "id": "cc-d5",
      "heading": "常用包字段速查",
      "conclusionZh": "agent-loop、host-webserver、permission-presets 与 headless 是参数核对的高频落点。",
      "appliesLine": "查单步并行上限、响应压缩、权限预设与单次任务字段。",
      "steps": [
        "agent-loop 的 maxParallelToolCalls 设 1 为串行，省略取默认值。",
        "host-webserver 的 tls 需 certFile 与 keyFile 成对，compression 默认 none。",
        "permission-presets 的 presets 默认含 workspace-write 与 danger-full-access；custom 与 auto 为保留名。"
      ],
      "boundaries": [
        "agent-loop 的 agents 字段在启动时被忽略。",
        "headless 的显式命令行标志优先于配置文件值。"
      ],
      "factRefs": [
        "F13",
        "F14",
        "F15",
        "F16"
      ]
    }
  ],
  "screens": [
    {
      "id": "cc-s1",
      "act": "起",
      "template": "T3",
      "title": "CLI 参数分组速查",
      "summary": "把启动器、子命令与 Web 监听参数按归属分组。",
      "bullets": [
        "启动器 flag 位于应用参数之前。",
        "--public-url 不授予浏览器信任。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F7",
        "F8"
      ],
      "docAnchor": "cc-d1",
      "body": {
        "title": "CLI 参数与配置字段归属",
        "groups": [
          {
            "id": "launcher",
            "label": "启动器与 profile"
          },
          {
            "id": "subcmd",
            "label": "子命令与协议"
          },
          {
            "id": "web",
            "label": "Web 监听与信任"
          }
        ],
        "items": [
          {
            "id": "ci1",
            "label": "--profile / --patch / --dump-config",
            "groupId": "launcher"
          },
          {
            "id": "ci2",
            "label": "--from-default-profile / --dump-default-config",
            "groupId": "launcher"
          },
          {
            "id": "ci3",
            "label": "dsh plugin --profile <name> <pnpm-args>",
            "groupId": "subcmd"
          },
          {
            "id": "ci4",
            "label": "acp / sdk / sdk-minimal / sdk-preset / cua-mcp",
            "groupId": "subcmd"
          },
          {
            "id": "ci5",
            "label": "headless --session-id / --permission-mode / --json",
            "groupId": "subcmd"
          },
          {
            "id": "ci6",
            "label": "--host / --port / --no-open",
            "groupId": "web"
          },
          {
            "id": "ci7",
            "label": "--public-url / --trusted-host",
            "groupId": "web"
          },
          {
            "id": "ci8",
            "label": "--tls-cert 与 --tls-key 成对",
            "groupId": "web"
          }
        ]
      }
    },
    {
      "id": "cc-s2",
      "act": "承",
      "template": "Q1",
      "title": "启动器与子命令复核",
      "summary": "三道题核对补丁叠加、插件转发与绑定地址形式。",
      "bullets": [
        "--patch 可重复叠加。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F7"
      ],
      "docAnchor": "cc-d2",
      "body": {
        "questions": [
          {
            "id": "cc-q1",
            "prompt": "哪个启动器参数会在 profile 层之后叠加额外补丁？",
            "options": [
              "--patch <path>",
              "--from-default-profile <name>",
              "--dump-default-config"
            ],
            "correctIndex": 0,
            "factId": "F2"
          },
          {
            "id": "cc-q2",
            "prompt": "dsh plugin 把剩余参数转发给哪个工具？",
            "options": [
              "profile 目录中的 pnpm",
              "系统包管理器 apt",
              "浏览器扩展"
            ],
            "correctIndex": 0,
            "factId": "F3"
          },
          {
            "id": "cc-q3",
            "prompt": "dsh web 的 --host 接受什么形式？",
            "options": [
              "本地某个具体 IPv4 或 IPv6 字面量",
              "0.0.0.0 通配地址",
              "任意域名"
            ],
            "correctIndex": 0,
            "factId": "F7"
          }
        ]
      }
    },
    {
      "id": "cc-s3",
      "act": "承",
      "template": "T2",
      "title": "Web 监听参数组合",
      "summary": "按监听位置与传输层组合核对 host、port、public-url 与 TLS 参数。",
      "bullets": [
        "通配监听地址会被拒绝。",
        "证书与私钥需成对提供。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9",
        "F14"
      ],
      "docAnchor": "cc-d3",
      "body": {
        "title": "Web 监听参数组合",
        "controls": [
          {
            "id": "listen",
            "label": "监听位置",
            "options": [
              "本机回环",
              "指定网卡字面量",
              "经反向代理宣告"
            ]
          },
          {
            "id": "tls",
            "label": "传输层",
            "options": [
              "明文 HTTP",
              "PEM 证书与私钥"
            ]
          }
        ],
        "rules": [
          {
            "id": "cw1",
            "when": {
              "listen": "本机回环",
              "tls": "明文 HTTP"
            },
            "available": true,
            "resultZh": "--host 127.0.0.1 或 ::1 配合 --port；不宣告公网入口。",
            "actionZh": "dsh --profile web --no-open 可用于本机常驻。",
            "factRef": "F7"
          },
          {
            "id": "cw2",
            "when": {
              "listen": "本机回环",
              "tls": "PEM 证书与私钥"
            },
            "available": true,
            "resultZh": "回环地址上启用 HTTPS，需同时提供 --tls-cert 与 --tls-key。",
            "actionZh": "证书与私钥均为 PEM 且私钥未加密。",
            "factRef": "F9"
          },
          {
            "id": "cw3",
            "when": {
              "listen": "指定网卡字面量",
              "tls": "明文 HTTP"
            },
            "available": true,
            "resultZh": "--host 接受具体 IPv4 或 IPv6 字面量，通配地址被拒绝。",
            "actionZh": "按网卡所在网络提供 HTTP 服务。",
            "factRef": "F7"
          },
          {
            "id": "cw4",
            "when": {
              "listen": "指定网卡字面量",
              "tls": "PEM 证书与私钥"
            },
            "available": true,
            "resultZh": "具体网卡字面量配合成对 PEM 证书与私钥启用 HTTPS。",
            "actionZh": "核对 host-webserver 的 tls.certFile 与 tls.keyFile。",
            "factRef": "F14"
          },
          {
            "id": "cw5",
            "when": {
              "listen": "经反向代理宣告",
              "tls": "明文 HTTP"
            },
            "available": true,
            "resultZh": "--public-url 宣告代理根地址，--trusted-host 追加 /api 信任围栏接受的权威地址。",
            "actionZh": "公开地址宣告与信任授权分别配置。",
            "factRef": "F8"
          },
          {
            "id": "cw6",
            "when": {
              "listen": "经反向代理宣告",
              "tls": "PEM 证书与私钥"
            },
            "available": true,
            "resultZh": "本地监听可由证书与私钥启用 HTTPS，再用 --public-url 宣告代理入口。",
            "actionZh": "分别核对监听层证书与代理层信任地址。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "cc-s4",
      "act": "转",
      "template": "T4",
      "title": "参数与字段分诊",
      "summary": "对地址拒绝、代理信任与 seam 字段不生效分流。",
      "bullets": [
        "区分宣告入口与信任授权。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F10"
      ],
      "docAnchor": "cc-d4",
      "body": {
        "title": "参数与字段分诊",
        "scenarios": [
          {
            "id": "cc-t1",
            "title": "Web 监听报通配地址被拒绝",
            "symptom": "启动 Web 时使用了 0.0.0.0 或 :: 形式。",
            "factRef": "F7",
            "options": [
              {
                "label": "改用本地某个具体 IPv4 或 IPv6 字面量，或经反向代理宣告 --public-url",
                "correct": true,
                "explain": "启动器接受具体本地接口字面量，通配地址在加载时被拒绝。"
              },
              {
                "label": "把 --port 改成 0 即可绕过地址检查",
                "correct": false,
                "explain": "--port 0 只影响端口分配，不改变地址校验。"
              }
            ]
          },
          {
            "id": "cc-t2",
            "title": "设置了 --public-url 后浏览器仍被 /api 拦截",
            "symptom": "打印的外部入口与浏览器信任围栏不一致。",
            "factRef": "F8",
            "options": [
              {
                "label": "同时使用 --trusted-host 追加代理权威地址",
                "correct": true,
                "explain": "--public-url 只宣告入口，不授予信任。"
              },
              {
                "label": "重复设置 --public-url 多次",
                "correct": false,
                "explain": "重复宣告不修改 /api 信任围栏。"
              }
            ]
          },
          {
            "id": "cc-t3",
            "title": "在 cordis.yml 中写入运行时 seam 字段未生效",
            "symptom": "配置声明中可见该字段，但加载器未接收。",
            "factRef": "F10",
            "options": [
              {
                "label": "核对字段是否属于运行时 schema 有意排除的 seam，改用对应源码或运行时入口",
                "correct": true,
                "explain": "配置目录明确标注仅供运行时使用的 seam 无法通过 cordis.yml 设置。"
              },
              {
                "label": "把字段名改成全大写重试",
                "correct": false,
                "explain": "大小写并非该字段被排除的原因。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "cc-s5",
      "act": "合",
      "template": "Q1",
      "title": "配置目录字段复核",
      "summary": "三道题核对配置目录边界、并行上限与默认预设审批值。",
      "bullets": [
        "配置目录按包列出完整声明。"
      ],
      "factRefs": [
        "F10",
        "F13",
        "F15"
      ],
      "docAnchor": "cc-d5",
      "body": {
        "questions": [
          {
            "id": "cc-q4",
            "prompt": "配置目录中仅供运行时使用的 seam 字段能否写入 cordis.yml？",
            "options": [
              "不能，运行时 schema 有意排除",
              "可以，写入后自动生效",
              "只能在 --patch 中写"
            ],
            "correctIndex": 0,
            "factId": "F10"
          },
          {
            "id": "cc-q5",
            "prompt": "agent-loop 的 maxParallelToolCalls 设为 1 表示什么？",
            "options": [
              "串行执行",
              "禁用工具调用",
              "无限并行"
            ],
            "correctIndex": 0,
            "factId": "F13"
          },
          {
            "id": "cc-q6",
            "prompt": "permission-presets 默认预设表中 workspace-write 对应的审批值是什么？",
            "options": [
              "ask",
              "never",
              "bypass"
            ],
            "correctIndex": 0,
            "factId": "F15"
          }
        ]
      }
    },
    {
      "id": "cc-s6",
      "act": "合",
      "template": "Q1",
      "title": "headless 参数复核",
      "summary": "三道题核对事件流、会话标识与命令行优先级。",
      "bullets": [
        "显式 flag 优先于配置文件。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F16"
      ],
      "docAnchor": "cc-d2",
      "body": {
        "questions": [
          {
            "id": "cc-q7",
            "prompt": "headless 的 --json 会改变哪一部分输出？",
            "options": [
              "stdout 改为逐行运行事件",
              "stderr 改为静默",
              "只输出最终消息"
            ],
            "correctIndex": 0,
            "factId": "F5"
          },
          {
            "id": "cc-q8",
            "prompt": "headless 的 --session-id 传入未知标识时如何处理？",
            "options": [
              "报错",
              "自动新建同名 Session",
              "忽略并继续"
            ],
            "correctIndex": 0,
            "factId": "F6"
          },
          {
            "id": "cc-q9",
            "prompt": "headless 显式命令行标志与配置文件值冲突时哪个优先？",
            "options": [
              "显式命令行标志",
              "配置文件值",
              "随机选择"
            ],
            "correctIndex": 0,
            "factId": "F16"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "使用通配地址启动 Web 被拒绝",
      "cause": "dsh web 只接受本地某个具体 IPv4 或 IPv6 字面量。",
      "firstStep": "改用具体接口地址；需要对外入口时配合 --public-url 与 --trusted-host。",
      "factRefs": [
        "F7",
        "F8"
      ]
    },
    {
      "symptom": "设置 --public-url 后 /api 仍被信任围栏拦截",
      "cause": "公开地址宣告不授予浏览器信任。",
      "firstStep": "追加 --trusted-host 指定代理权威地址（主机或主机加端口）。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "symptom": "headless 续接指定会话失败",
      "cause": "--session-id 指向未持久化的标识。",
      "firstStep": "核对已存储 Session 的 id，或省略该参数新建会话。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "symptom": "cordis.yml 中某个声明字段未进入运行时 schema",
      "cause": "该字段是仅供运行时使用的 seam，被有意排除。",
      "firstStep": "以配置目录的 inject、refs 与 source 标记定位声明来源，不通过 cordis.yml 设置。",
      "factRefs": [
        "F10",
        "F12"
      ]
    }
  ],
  "quiz": [
    {
      "question": "哪个命令可打印组合后的 profile 树并退出？",
      "answer": "dsh --profile web --dump-config",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "哪个子命令通过 stdio 向 MCP 客户端提供 Computer Use？",
      "answer": "dsh cua-mcp",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "host-webserver 的 compression 默认值是什么？",
      "answer": "none",
      "factRefs": [
        "F14"
      ]
    },
    {
      "question": "配置目录中哪个标记列出插件注入的服务键？",
      "answer": "inject",
      "factRefs": [
        "F12"
      ]
    }
  ],
  "faq": [
    {
      "question": "启动器 flag 与应用参数如何区分",
      "answer": "启动器读取 --profile、--patch、--dump-config 等 flag，剩余参数传给被启动 profile 的应用；dsh web --help 会展示 Web 应用自身的参数。",
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "question": "--public-url 是否等于开放访问权限",
      "answer": "不等于，它只在打印、打开、运行时上下文和 DSH_WEB_URL 中宣告 HTTP(S) 根地址，不授予信任；/api 信任围栏由 --trusted-host 控制。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "为什么配置目录中的某些字段不能写进 cordis.yml",
      "answer": "运行时 schema 有意排除仅供运行时使用的 seam 字段，包条目的 inject、refs 与 source 可定位其声明与来源。",
      "factRefs": [
        "F10",
        "F12"
      ]
    },
    {
      "question": "权限预设表默认包含哪些条目",
      "answer": "默认含 workspace-write（workspace-write 加 ask）与 danger-full-access（danger-full-access 加 never），custom 与 auto 为派生状态保留名。",
      "factRefs": [
        "F15"
      ]
    }
  ]
};
