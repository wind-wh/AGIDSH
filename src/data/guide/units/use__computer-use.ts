import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/computer-use",
    "section": "use",
    "slug": "computer-use",
    "canonical": "/dsharness-guide/use/computer-use/",
    "title": "Computer Use 键鼠控制配置与边界",
    "titleTag": "Computer Use 键鼠控制配置与边界 - AGIDSH",
    "description": "依据官方自动电脑操作与相关服务文档，说明默认开关、系统权限授予、按会话应用授权、三项偏好设置、支持平台限制与外部客户端接入参数边界，并附实机核对版本与来源。",
    "level": "B",
    "sectionTitleZh": "日常使用与外部工具",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "自动电脑操作让智能体在 macOS 与 Windows 桌面应用中按指令完成任务，模型根据窗口内容决定点击、输入或滚动，DSH 在本机执行并把结果返回模型；默认开启，可在侧栏插件的内置插件配置中开关。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F2",
      "text": "macOS 需在插件详情页系统权限下依次授予辅助功能与屏幕录制两项权限；正式构建的辅助程序名为 DSH Computer Use.app，开发构建为 DSH Computer Use Dev.app；Windows 无需额外系统权限，运行时保持桌面解锁即可。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F3",
      "text": "当 DSH 请求访问应用时，点击允许仅对当前会话含子智能体生效；勾选记住对此应用的选择后后续会话沿用，可在插件详情页已保存的应用权限中重置。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F4",
      "text": "偏好设置含三个开关：显示实时预览（桌面端默认开启）、显示操作动画（默认开启）、允许请求使用系统鼠标和键盘（默认开启；智能体需要直接控制鼠标或键盘时按会话申请授权，关闭即可禁止这类请求）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F5",
      "text": "需要配合其他工具操作已授权的应用时建议使用智能体模式；传统模式和极简模式会提供 cua_run_code 工具与持久保留的 cua 对象；任务需要截图时需先配置支持图像输入的模型。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F6",
      "text": "自动电脑操作支持 macOS 14 及以上版本与 Windows 11 x64；Windows npm 安装包自带 x64 辅助程序，在 Windows ARM64 上使用该包时需把 helperPath 指向 ARM64 构建产物，不支持 WSL；管理员等高权限应用、锁屏与 Windows UAC 提示会阻止操作。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F7",
      "text": "从源码运行 DSH 时需先构建辅助程序（macOS 与 Windows 上 pnpm run build 包含该步；只重建辅助程序用 pnpm run build:native-cua 后重启 DSH）；开发构建默认给 DSH Computer Use Dev.app 添加临时签名，重新编译导致代码哈希变化可能需重新授权；Windows 智能应用控制若拦截辅助程序，可选代码签名证书、关闭智能应用控制，或复用桌面端已签名辅助程序并配置 helperPath。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use.zh.md",
      "sourcePath": "docs/user/guide/computer-use.zh.md",
      "blobSha": "dd55314c2b8b6e7f0dab341162e277d16abbc90d"
    },
    {
      "id": "F8",
      "text": "自动电脑操作 MCP 服务器为 @deepseek-ai/dsh-cua-mcp，客户端通过 stdio 通信；提供 cua_get_api_reference、cua_run_code 与 cua_reset 三个工具，其中 cua_run_code 的 code 与 description 必填，timeoutMs 默认 120000、最大 600000。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use-mcp.zh.md",
      "sourcePath": "docs/user/guide/computer-use-mcp.zh.md",
      "blobSha": "10b46872a0ac6dffe13696fbc8ce961e144706f4"
    },
    {
      "id": "F9",
      "text": "MCP 环境变量 DSH_CUA_CONSENT 默认 elicit，客户端会询问是否允许访问应用，智能体首次请求控制系统鼠标或键盘时另行询问；无人值守时可设为 allow，自动批准本次连接中的应用访问与系统鼠标和键盘控制两类请求；DSH_PERMISSION_MODE 默认 workspace-write，另有 read-only 与 danger-full-access。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use-mcp.zh.md",
      "sourcePath": "docs/user/guide/computer-use-mcp.zh.md",
      "blobSha": "10b46872a0ac6dffe13696fbc8ce961e144706f4"
    },
    {
      "id": "F10",
      "text": "MCP 客户端示例使用 --profile cua-mcp，DSH_CUA_WORKSPACE 默认为 $DSH_HOME/cua-mcp/workspace 且必须绝对路径；第三方客户端配置仅作互操作示例，不代表 DeepSeek 的背书或支持。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/computer-use-mcp.zh.md",
      "sourcePath": "docs/user/guide/computer-use-mcp.zh.md",
      "blobSha": "10b46872a0ac6dffe13696fbc8ce961e144706f4"
    },
    {
      "id": "F11",
      "text": "0.4.1-alpha.1 起自动电脑操作 Computer Use 支持在 Agent 预设维度开关，极简模式默认不提供。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-release",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.1-alpha.1"
    },
    {
      "id": "F12",
      "text": "0.4.0-alpha.2 起 Computer Use 操作说明改为按需通过 cua 技能加载，以减少系统提示词长度和上下文开销。",
      "surface": "cross",
      "version": "0.4.0-alpha.2",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-release",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2",
      "historical": true,
      "historicalNote": "基于 dsh 0.4.0-alpha.2 的发布记录（2026-12-31 记录），未在 0.4.1 复核。"
    },
    {
      "id": "F13",
      "text": "从源码构建时 `pnpm run build` 与 `build:artifacts` 会为当前 macOS 或 Windows 主机架构（arm64 或 x64）构建自动电脑操作辅助程序，Linux 没有对应构建目标；修改原生源码后用 `pnpm run build:native-cua` 单独重建并重启 DSH；不需要本地辅助程序时可设 `DSH_SKIP_CUA_HELPER_BUILD=1` 跳过，此时除非用 `helperPath` 指定绝对路径，提供方不注册自动电脑操作工具。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/development.zh.md",
      "sourcePath": "docs/development.zh.md",
      "blobSha": "34ec63c7581510974c5787d554aab1224aa5be65"
    }
  ],
  "quickFacts": [
    {
      "label": "支持平台",
      "value": "macOS 14+ / Windows 11 x64",
      "factRef": "F6"
    },
    {
      "label": "macOS 权限",
      "value": "辅助功能 + 屏幕录制",
      "factRef": "F2"
    },
    {
      "label": "默认开关",
      "value": "默认开启",
      "factRef": "F1"
    },
    {
      "label": "系统键鼠开关",
      "value": "默认开启",
      "factRef": "F4"
    },
    {
      "label": "MCP 工具数",
      "value": "3 个",
      "factRef": "F8"
    },
    {
      "label": "timeoutMs",
      "value": "默认 120000 / 最大 600000",
      "factRef": "F8"
    },
    {
      "label": "CUA 预设维度",
      "value": "0.4.1-alpha.1 起可按智能体预设开关，极简模式默认不提供",
      "factRef": "F11"
    }
  ],
  "doc": [
    {
      "id": "cua-d1",
      "heading": "启用与系统授权",
      "conclusionZh": "默认开启；macOS 需两项系统权限，Windows 只需保持桌面解锁。",
      "appliesLine": "macOS 14 及以上或 Windows 11 x64 的桌面会话。",
      "steps": [
        "确认当前智能体预设与内置插件配置中的自动电脑操作开关。",
        "macOS 在插件详情页系统权限下依次申请并允许辅助功能与屏幕录制。",
        "Windows 保持桌面解锁，避免使用管理员权限运行的目标应用。"
      ],
      "boundaries": [
        "不支持 WSL。",
        "macOS 或 Windows 锁屏、Windows UAC 提示会阻止操作。",
        "0.4.1-alpha.1 起 CUA 可在 Agent 预设维度开关，极简模式默认不提供。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F6",
        "F11",
        "F12",
        "F13"
      ]
    },
    {
      "id": "cua-d2",
      "heading": "应用授权与偏好开关",
      "conclusionZh": "按会话授权应用访问，长期选择可在已保存的应用权限中重置。",
      "appliesLine": "任务涉及桌面应用窗口操作与实时预览。",
      "steps": [
        "核对 DSH 请求访问的应用名称后点击允许。",
        "需要跨会话沿用同一选择时勾选记住对此应用的选择。",
        "按任务时机需要调整实时预览、操作动画与系统键鼠三项偏好。"
      ],
      "boundaries": [
        "系统键鼠开关默认开启，关闭后禁止这类请求，开启时仍按会话申请授权。",
        "部分系统应用不支持自动电脑操作。"
      ],
      "factRefs": [
        "F3",
        "F4"
      ]
    },
    {
      "id": "cua-d3",
      "heading": "MCP 接入与参数",
      "conclusionZh": "外部客户端经 stdio 使用 cua-mcp profile，工具仅三个且 consent 默认逐次询问。",
      "appliesLine": "把桌面操作能力接入 Claude Code、Cursor 或 VS Code 等 MCP 客户端。",
      "steps": [
        "安装 DSH 桌面端或 npm dsh 命令，macOS 记录 which dsh 的绝对路径。",
        "在客户端配置 stdio 命令与 --profile cua-mcp，consent 保持 elicit。",
        "调用 cua_get_api_reference、cua_run_code 与 cua_reset；按需要设置 timeoutMs。"
      ],
      "boundaries": [
        "DSH_CUA_CONSENT=allow 会批准本次连接中的应用访问与系统键鼠控制两类请求。",
        "第三方客户端配置仅作互操作示例。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10"
      ]
    }
  ],
  "screens": [
    {
      "id": "cua-s1",
      "act": "起",
      "template": "T3",
      "title": "MCP 工具与环境变量",
      "summary": "区分三个 stdio 工具与四个关键环境变量。",
      "bullets": [
        "只有 cua_run_code 需要传入参数。",
        "consent 默认为 elicit。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10"
      ],
      "docAnchor": "cua-d3",
      "body": {
        "title": "MCP 工具与参数",
        "groups": [
          {
            "id": "tool",
            "label": "MCP 工具"
          },
          {
            "id": "env",
            "label": "环境变量"
          }
        ],
        "items": [
          {
            "id": "ck1",
            "label": "cua_get_api_reference 返回 API 参考",
            "groupId": "tool"
          },
          {
            "id": "ck2",
            "label": "cua_run_code 执行 TypeScript 程序",
            "groupId": "tool"
          },
          {
            "id": "ck3",
            "label": "cua_reset 清空连接变量与对象",
            "groupId": "tool"
          },
          {
            "id": "ck4",
            "label": "DSH_CUA_CONSENT 默认 elicit",
            "groupId": "env"
          },
          {
            "id": "ck5",
            "label": "DSH_PERMISSION_MODE 默认 workspace-write",
            "groupId": "env"
          },
          {
            "id": "ck6",
            "label": "DSH_CUA_WORKSPACE 须为绝对路径",
            "groupId": "env"
          }
        ]
      }
    },
    {
      "id": "cua-s2",
      "act": "承",
      "template": "T1",
      "title": "授权与执行状态链",
      "summary": "从平台确认到会话结束，观察授权在哪一步生效。",
      "bullets": [
        "macOS 两项权限需均显示已允许。",
        "允许点击只对当前会话生效。",
        "已保存权限可重置。"
      ],
      "factRefs": [
        "F2",
        "F3"
      ],
      "docAnchor": "cua-d1",
      "body": {
        "title": "自动电脑操作授权链",
        "initialStateId": "c0",
        "states": [
          {
            "id": "c0",
            "label": "确认平台与开关",
            "desc": "桌面端默认开启自动电脑操作。"
          },
          {
            "id": "c1",
            "label": "授予系统权限",
            "desc": "macOS 两项权限；Windows 保持解锁。"
          },
          {
            "id": "c2",
            "label": "应用访问询问",
            "desc": "核对应用名称后允许。"
          },
          {
            "id": "c3",
            "label": "执行桌面操作",
            "desc": "模型按窗口内容决定点击与输入。"
          },
          {
            "id": "c4",
            "label": "会话结束或重置",
            "desc": "记住的选择可在已保存权限中重置。"
          }
        ],
        "actions": [
          {
            "id": "ca1",
            "label": "进入受支持系统",
            "from": "c0",
            "to": "c1",
            "noteZh": "macOS 14+ 与 Windows 11 x64。",
            "factRef": "F6"
          },
          {
            "id": "ca2",
            "label": "系统权限均已允许",
            "from": "c1",
            "to": "c2",
            "noteZh": "Windows 无需额外授权。",
            "factRef": "F2"
          },
          {
            "id": "ca3",
            "label": "点击允许",
            "from": "c2",
            "to": "c3",
            "noteZh": "仅对当前会话含子智能体生效。",
            "factRef": "F3"
          },
          {
            "id": "ca4",
            "label": "任务完成",
            "from": "c3",
            "to": "c4",
            "noteZh": "结果返回模型决定下一步。",
            "factRef": "F1"
          },
          {
            "id": "ca5",
            "label": "重置已保存权限",
            "from": "c4",
            "to": "c2",
            "noteZh": "回到应用访问询问链路。",
            "factRef": "F3"
          }
        ],
        "goalStateIds": [
          "c4"
        ]
      }
    },
    {
      "id": "cua-s3",
      "act": "转",
      "template": "T2",
      "title": "偏好与无人值守分支",
      "summary": "系统键鼠开关与 consent 取值共同决定询问方式。",
      "bullets": [
        "系统键鼠开关默认关闭。",
        "allow 会批准本次连接全部应用请求。"
      ],
      "factRefs": [
        "F4",
        "F9"
      ],
      "docAnchor": "cua-d2",
      "body": {
        "title": "偏好与 consent 组合",
        "controls": [
          {
            "id": "sysmouse",
            "label": "允许请求使用系统鼠标和键盘",
            "options": [
              "off",
              "on"
            ]
          },
          {
            "id": "consent",
            "label": "DSH_CUA_CONSENT",
            "options": [
              "elicit",
              "allow"
            ]
          }
        ],
        "rules": [
          {
            "id": "cr1",
            "when": {
              "sysmouse": "off",
              "consent": "elicit"
            },
            "available": true,
            "resultZh": "后台模拟按键点击，访问应用时客户端询问。",
            "actionZh": "常规交互流程。",
            "factRef": "F4"
          },
          {
            "id": "cr2",
            "when": {
              "sysmouse": "on",
              "consent": "elicit"
            },
            "available": true,
            "resultZh": "需要时会向用户申请当次会话的系统键鼠授权。",
            "actionZh": "适用于必须前台操作的应用。",
            "factRef": "F4"
          },
          {
            "id": "cr3",
            "when": {
              "sysmouse": "off",
              "consent": "allow"
            },
            "available": true,
            "resultZh": "自动批准本次连接中的应用访问请求，后台模拟输入。",
            "actionZh": "仅用于无人值守任务。",
            "factRef": "F9"
          },
          {
            "id": "cr4",
            "when": {
              "sysmouse": "on",
              "consent": "allow"
            },
            "available": true,
            "resultZh": "自动批准应用与系统鼠标键盘访问请求。",
            "actionZh": "需评估无人值守环境下的桌面干扰。",
            "factRef": "F9"
          }
        ]
      }
    },
    {
      "id": "cua-s4",
      "act": "合",
      "template": "Q1",
      "title": "边界参数复核",
      "summary": "三道题覆盖权限项、超时与授权范围。",
      "bullets": [
        "以官方自动电脑操作与 MCP 文档为准。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F8"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "cua-q1",
            "prompt": "macOS 首次启用自动电脑操作需授予哪两项系统权限？",
            "options": [
              "辅助功能与屏幕录制",
              "通知与定位",
              "文件共享与蓝牙"
            ],
            "correctIndex": 0,
            "factId": "F2"
          },
          {
            "id": "cua-q2",
            "prompt": "cua_run_code 的 timeoutMs 默认值与上限是多少？",
            "options": [
              "默认 120000，最大 600000",
              "默认 60000，最大 120000",
              "默认 300000，无上限"
            ],
            "correctIndex": 0,
            "factId": "F8"
          },
          {
            "id": "cua-q3",
            "prompt": "点击允许且未勾选记住时，应用授权的有效范围是什么？",
            "options": [
              "仅当前会话含子智能体",
              "本机所有会话",
              "仅当前窗口 5 分钟"
            ],
            "correctIndex": 0,
            "factId": "F3"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "macOS 已打开权限开关仍无法访问窗口",
      "cause": "重新编译后辅助程序代码哈希变化导致系统授权失效。",
      "firstStep": "从相应权限列表移除 DSH Computer Use Dev.app，再回插件详情页按提示重新添加并开启。",
      "factRefs": [
        "F2",
        "F7"
      ]
    },
    {
      "symptom": "Windows 源码构建的辅助程序被智能应用控制拦截",
      "cause": "本地编译的辅助程序未获受信任签名。",
      "firstStep": "使用有效代码签名证书、关闭智能应用控制，或配置 helperPath 复用桌面端已签名辅助程序。",
      "factRefs": [
        "F7"
      ]
    },
    {
      "symptom": "在 WSL 或锁屏环境下操作无响应",
      "cause": "自动电脑操作不支持 WSL，锁屏与 UAC 提示会阻止操作。",
      "firstStep": "在 macOS 14+ 或 Windows 11 x64 桌面会话解锁后重试。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "symptom": "Windows ARM64 用 npm 安装包时找不到可用的 CUA 辅助程序",
      "cause": "Windows npm 安装包只自带 x64 辅助程序。",
      "firstStep": "在 Windows ARM64 上把 helperPath 指向 ARM64 构建产物后重启 DSH。",
      "factRefs": [
        "F6"
      ]
    }
  ],
  "quiz": [
    {
      "question": "是否必须使用智能体模式？",
      "answer": "需要配合其他工具操作已授权的应用时建议使用智能体模式；传统模式和极简模式会提供 cua_run_code 工具与持久保留的 cua 对象。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "需要截图时有什么前置条件",
      "answer": "先配置支持图像输入的模型，再让智能体执行需要截图的任务。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "cua_reset 会清除已授予的应用权限吗",
      "answer": "不会，它只清空当前连接的变量、导入模块、应用对象与窗口对象，已授予的应用权限仍然有效。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "第三方 MCP 客户端配置是否代表官方支持",
      "answer": "不代表 DeepSeek 的背书或支持，仅作为互操作示例提供。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "faq": [
    {
      "question": "允许请求使用系统鼠标和键盘的默认状态是什么？",
      "answer": "默认开启；关闭后即可禁止这类请求，开启时智能体需要直接控制鼠标或键盘仍会按会话申请授权。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "自动电脑操作是否支持 WSL？",
      "answer": "不支持",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "MCP 工具 cua_run_code 的必需参数是什么？",
      "answer": "code 与 description",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "0.4.1-alpha.1 里极简模式能用自动电脑操作吗？",
      "answer": "不提供。0.4.1-alpha.1 起自动电脑操作支持在 Agent 预设维度开关，极简模式默认不提供。",
      "factRefs": [
        "F11"
      ]
    }
  ]
};
