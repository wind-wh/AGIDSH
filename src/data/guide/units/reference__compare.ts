import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "reference/compare",
    "section": "reference",
    "slug": "compare",
    "canonical": "/dsharness-guide/reference/compare/",
    "title": "DSH、Claude Code、Codex 机制事实对照",
    "titleTag": "DSH、Claude Code、Codex 机制事实对照 - AGIDSH",
    "description": "依据三家官方公开文档，按扩展底座、常驻上下文、配置文件、权限控制与 MCP 入口对照可核验机制，列明各产品的加载时机与执行位置，不做主观结论。",
    "level": "B",
    "sectionTitleZh": "速查与术语",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "DSH 以 Cordis 插件框架为底座，能力由 Service Definition、Service Provider 与 Consumer 三角色组成，一个包可以合并承担多个角色，单一角色本身不构成能力 seam。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/architecture.zh.md",
      "sourcePath": "docs/architecture.zh.md",
      "blobSha": "584a1d8d342237757d507a63e1333f20befb62c9"
    },
    {
      "id": "F2",
      "text": "DSH 在 ctx.<key> 上注册服务与事件，事件分发模式含 emit、waterfall、parallel、serial 与 bail；注册属于可逆 effect，随插件卸载撤销。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-primer.zh.md",
      "sourcePath": "docs/cordis-primer.zh.md",
      "blobSha": "3706173ddb6b097a59d7b85d08f04df7d0bd372f"
    },
    {
      "id": "F3",
      "text": "DSH 的权限预设表由 @deepseek-ai/dsh-permission-presets 的 presets 定义，默认含 workspace-write（workspace-write 加 ask）与 danger-full-access（danger-full-access 加 never），custom 与 auto 为保留名。",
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
      "id": "F4",
      "text": "DSH 的 profile 配置树由 $DSH_HOME/profiles 下的配置与 --patch 叠加构成，可用 --dump-config 打印组合树，用 --dump-config-schema 导出条目与补丁的 JSON Schema。",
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
      "text": "DSH 通过 dsh cua-mcp 以 stdio 向 MCP 客户端提供 Computer Use；dsh --profile acp 以 ACP stdio 服务自动化客户端，dsh sdk 系列以 JSON-RPC stdio 服务 SDK 客户端。",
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
      "text": "Claude Code 官方文档列出的扩展层包括 CLAUDE.md、Skills、代码智能、MCP、子智能体、Hooks、插件与市场；CLAUDE.md 在会话启动时加载并保留在每个请求中。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://code.claude.com/docs/en/features-overview",
      "sourcePath": "https://code.claude.com/docs/en/features-overview",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    },
    {
      "id": "F7",
      "text": "Claude Code 从 ~/.claude/settings.json、项目 .claude/settings.json 等位置读取 JSON 设置，按托管、用户、项目与本地作用域合并；监视设置文件并在变更时重新加载。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://code.claude.com/docs/en/settings",
      "sourcePath": "https://code.claude.com/docs/en/settings",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    },
    {
      "id": "F8",
      "text": "Claude Code 的权限规则按 deny、ask、allow 顺序评估，首个匹配项决定结果且特异性不改变顺序；defaultMode 可选 default、acceptEdits、plan、auto、dontAsk 与 bypassPermissions。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://code.claude.com/docs/en/permissions",
      "sourcePath": "https://code.claude.com/docs/en/permissions",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    },
    {
      "id": "F9",
      "text": "Codex 官方文档列出的自定义层包括项目指南 AGENTS.md、记忆、技能、MCP 与子智能体；AGENTS.md 随代码仓库维护，在智能体开始工作前生效。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://developers.openai.com/codex/customization/overview",
      "sourcePath": "https://developers.openai.com/codex/customization/overview",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    },
    {
      "id": "F10",
      "text": "Codex 的用户配置保存在 ~/.codex/config.toml，项目覆盖为 .codex/config.toml 且仅加载受信任项目；配置值按 CLI 标志、项目配置、profile 文件、用户配置、云端托管、系统配置与内置默认值排序。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://developers.openai.com/codex/config-file/config-basic",
      "sourcePath": "https://developers.openai.com/codex/config-file/config-basic",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    },
    {
      "id": "F11",
      "text": "Codex 本地执行使用操作系统强制的沙盒，默认关闭网络访问且写入权限限于活动工作区；approval_policy 控制审批时机，sandbox_mode 控制沙盒级别。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://developers.openai.com/codex/agent-approvals-security",
      "sourcePath": "https://developers.openai.com/codex/agent-approvals-security",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    },
    {
      "id": "F12",
      "text": "Codex 可在 config.toml 中配置 MCP 服务器与命名权限配置档案；自定义智能体以独立 TOML 文件放在 ~/.codex/agents 或 .codex/agents 下，并继承父会话的权限与 MCP 服务器。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://learn.chatgpt.com/zh-Hans/docs/agent-configuration/subagents",
      "sourcePath": "https://learn.chatgpt.com/zh-Hans/docs/agent-configuration/subagents",
      "historical": true,
      "historicalNote": "外部产品官方文档，非 DSH 版本锁定来源；2026-12-25 记录，未随 DSH 0.4.1 复核。"
    }
  ],
  "quickFacts": [
    {
      "label": "DSH 扩展单位",
      "value": "Cordis 插件、服务与可逆 effect",
      "factRef": "F1"
    },
    {
      "label": "DSH 上下文与配置",
      "value": "profile 组合树与 cordis.yml",
      "factRef": "F4"
    },
    {
      "label": "Claude Code 上下文",
      "value": "CLAUDE.md 常驻 + Skills 按需",
      "factRef": "F6"
    },
    {
      "label": "Claude Code 配置",
      "value": "JSON settings.json 分层",
      "factRef": "F7"
    },
    {
      "label": "Codex 上下文",
      "value": "AGENTS.md 项目指南",
      "factRef": "F9"
    },
    {
      "label": "Codex 配置",
      "value": "TOML config.toml 分层",
      "factRef": "F10"
    },
    {
      "label": "MCP 支持",
      "value": "三方官方文档均列出 MCP 入口",
      "factRef": "F5"
    }
  ],
  "doc": [
    {
      "id": "cmp-d1",
      "heading": "扩展方式与组合单位",
      "conclusionZh": "三方的扩展载体分别落在 Cordis 插件、CLAUDE.md 与 Skills、AGENTS.md 与技能体系。",
      "appliesLine": "按扩展单位定位各产品官方文档。",
      "steps": [
        "DSH 以 Service Definition、Provider 与 Consumer 组成可替换能力 seam，注册随插件卸载撤销。",
        "Claude Code 以 CLAUDE.md 提供常驻上下文，Skills 提供可调用知识，Hooks 在生命周期事件运行外部脚本。",
        "Codex 以 AGENTS.md 提供项目指南，记忆、技能与子智能体分层补充。"
      ],
      "boundaries": [
        "仅列官方公开文档可核验机制，不对产品作主观优劣结论。",
        "同一机制名称在不同产品中的加载时机并不相同。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F6",
        "F9"
      ]
    },
    {
      "id": "cmp-d2",
      "heading": "上下文文件与配置目录",
      "conclusionZh": "上下文文件承担常驻指令，配置文件承担作用域默认值，两者不可混为一谈。",
      "appliesLine": "查找常驻上下文文件、配置文件位置与合并顺序。",
      "steps": [
        "DSH 通过 $DSH_HOME/profiles 与 --patch 叠加 profile 树，--dump-config 可打印组合结果。",
        "Claude Code 使用 ~/.claude/settings.json 与项目 .claude/settings.json，按托管、用户、项目、本地合并。",
        "Codex 使用 ~/.codex/config.toml 与受信任项目的 .codex/config.toml，CLI 标志优先级最高。"
      ],
      "boundaries": [
        "Claude Code 的 CLAUDE.md 在会话启动时加载。",
        "Codex 的项目 .codex/ 层仅在受信任项目中加载。"
      ],
      "factRefs": [
        "F4",
        "F6",
        "F7",
        "F9",
        "F10"
      ]
    },
    {
      "id": "cmp-d3",
      "heading": "权限模型与 MCP 入口",
      "conclusionZh": "三方的权限控制点分别落在预设表、规则评估顺序与沙盒审批两层。",
      "appliesLine": "对照权限执行位置与外部工具接入方式。",
      "steps": [
        "DSH 由 dsh-permission-presets 的 presets 与 defaultPreset 组合 sandbox 与 approval。",
        "Claude Code 按 deny、ask、allow 顺序评估规则，并由 defaultMode 给出新会话默认模式。",
        "Codex 以 sandbox_mode 与 approval_policy 两层分别控制沙盒边界与审批时机。"
      ],
      "boundaries": [
        "DSH 的 dsh cua-mcp 以 stdio 提供 Computer Use。",
        "Codex 自定义智能体继承父会话的权限与 MCP 服务器。"
      ],
      "factRefs": [
        "F3",
        "F5",
        "F8",
        "F11",
        "F12"
      ]
    }
  ],
  "screens": [
    {
      "id": "cmp-s1",
      "act": "起",
      "template": "T3",
      "title": "三方机制条目分组",
      "summary": "按 DSH、Claude Code 与 Codex 分组对照可核验机制。",
      "bullets": [
        "只列官方文档事实。",
        "不做主观优劣结论。"
      ],
      "factRefs": [
        "F1",
        "F4",
        "F6",
        "F9"
      ],
      "docAnchor": "cmp-d1",
      "body": {
        "title": "三方机制条目分组",
        "groups": [
          {
            "id": "dsh",
            "label": "DSH"
          },
          {
            "id": "cc",
            "label": "Claude Code"
          },
          {
            "id": "cx",
            "label": "Codex"
          }
        ],
        "items": [
          {
            "id": "cm1",
            "label": "Cordis 插件与可逆 effect",
            "groupId": "dsh"
          },
          {
            "id": "cm2",
            "label": "profile 组合树与 --dump-config",
            "groupId": "dsh"
          },
          {
            "id": "cm3",
            "label": "presets 映射 sandbox 与 approval",
            "groupId": "dsh"
          },
          {
            "id": "cm4",
            "label": "CLAUDE.md 与 Skills 扩展层",
            "groupId": "cc"
          },
          {
            "id": "cm5",
            "label": "JSON settings.json 分层",
            "groupId": "cc"
          },
          {
            "id": "cm6",
            "label": "deny → ask → allow 规则顺序",
            "groupId": "cc"
          },
          {
            "id": "cm7",
            "label": "AGENTS.md 与技能体系",
            "groupId": "cx"
          },
          {
            "id": "cm8",
            "label": "TOML config.toml 分层",
            "groupId": "cx"
          },
          {
            "id": "cm9",
            "label": "sandbox_mode 与 approval_policy",
            "groupId": "cx"
          }
        ]
      }
    },
    {
      "id": "cmp-s2",
      "act": "承",
      "template": "T2",
      "title": "按产品与机制查证字段",
      "summary": "选择产品与机制，定位对应官方文档与字段。",
      "bullets": [
        "上下文文件与配置文件分开查。",
        "权限控制按执行点核对。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F4",
        "F7",
        "F8",
        "F10",
        "F11"
      ],
      "docAnchor": "cmp-d2",
      "body": {
        "title": "按产品与机制查证字段",
        "controls": [
          {
            "id": "product",
            "label": "产品",
            "options": [
              "DSH",
              "Claude Code",
              "Codex"
            ]
          },
          {
            "id": "mech",
            "label": "机制",
            "options": [
              "扩展底座",
              "常驻上下文",
              "配置文件",
              "权限控制"
            ]
          }
        ],
        "rules": [
          {
            "id": "cr1",
            "when": {
              "product": "DSH",
              "mech": "扩展底座"
            },
            "available": true,
            "resultZh": "Cordis 插件与 ctx.<key> 服务，事件分发含五种模式。",
            "actionZh": "查 docs/architecture.zh.md 与 docs/cordis-primer.zh.md。",
            "factRef": "F2"
          },
          {
            "id": "cr2",
            "when": {
              "product": "DSH",
              "mech": "常驻上下文"
            },
            "available": true,
            "resultZh": "profile 组合树与 cordis.patch.yml 决定加载的插件与配置。",
            "actionZh": "用 --dump-config 打印组合树。",
            "factRef": "F4"
          },
          {
            "id": "cr3",
            "when": {
              "product": "DSH",
              "mech": "配置文件"
            },
            "available": true,
            "resultZh": "$DSH_HOME/profiles 下的配置与可重复 --patch 叠加。",
            "actionZh": "查 docs/config-catalog.zh.md 的包声明。",
            "factRef": "F4"
          },
          {
            "id": "cr4",
            "when": {
              "product": "DSH",
              "mech": "权限控制"
            },
            "available": true,
            "resultZh": "dsh-permission-presets 的 presets 映射 sandbox 与 approval。",
            "actionZh": "查默认预设 workspace-write 与 danger-full-access。",
            "factRef": "F3"
          },
          {
            "id": "cr5",
            "when": {
              "product": "Claude Code",
              "mech": "扩展底座"
            },
            "available": true,
            "resultZh": "Skills、Hooks、子智能体、插件与市场等扩展层。",
            "actionZh": "查 features-overview 文档。",
            "factRef": "F6"
          },
          {
            "id": "cr6",
            "when": {
              "product": "Claude Code",
              "mech": "常驻上下文"
            },
            "available": true,
            "resultZh": "CLAUDE.md 在会话启动时加载并保留在每个请求中。",
            "actionZh": "按托管、用户、项目层级核对文件位置。",
            "factRef": "F6"
          },
          {
            "id": "cr7",
            "when": {
              "product": "Claude Code",
              "mech": "配置文件"
            },
            "available": true,
            "resultZh": "JSON 设置的 ~/.claude/settings.json 与 .claude/settings.json。",
            "actionZh": "按托管、用户、项目、本地作用域核对合并结果。",
            "factRef": "F7"
          },
          {
            "id": "cr8",
            "when": {
              "product": "Claude Code",
              "mech": "权限控制"
            },
            "available": true,
            "resultZh": "deny、ask、allow 顺序评估，首个匹配项生效。",
            "actionZh": "核对 defaultMode 与权限规则来源。",
            "factRef": "F8"
          },
          {
            "id": "cr9",
            "when": {
              "product": "Codex",
              "mech": "扩展底座"
            },
            "available": true,
            "resultZh": "记忆、技能、MCP 与子智能体自定义层。",
            "actionZh": "查 customization/overview 文档。",
            "factRef": "F9"
          },
          {
            "id": "cr10",
            "when": {
              "product": "Codex",
              "mech": "常驻上下文"
            },
            "available": true,
            "resultZh": "AGENTS.md 随代码仓库维护并在工作开始前生效。",
            "actionZh": "区分全局 ~/.codex/AGENTS.md 与仓库根目录文件。",
            "factRef": "F9"
          },
          {
            "id": "cr11",
            "when": {
              "product": "Codex",
              "mech": "配置文件"
            },
            "available": true,
            "resultZh": "TOML 的 ~/.codex/config.toml 与受信任项目 .codex/config.toml。",
            "actionZh": "按 CLI 标志到内置默认值的优先级核对。",
            "factRef": "F10"
          },
          {
            "id": "cr12",
            "when": {
              "product": "Codex",
              "mech": "权限控制"
            },
            "available": true,
            "resultZh": "sandbox_mode 与 approval_policy 两层分别控制边界与审批。",
            "actionZh": "查默认关闭网络且写入限于活动工作区。",
            "factRef": "F11"
          }
        ]
      }
    },
    {
      "id": "cmp-s3",
      "act": "转",
      "template": "T4",
      "title": "机制事实核验分诊",
      "summary": "对常驻上下文、配置优先级与权限执行点三类问题分诊。",
      "bullets": [
        "按官方加载时机核对。"
      ],
      "factRefs": [
        "F6",
        "F8",
        "F10"
      ],
      "docAnchor": "cmp-d3",
      "body": {
        "title": "机制事实核验分诊",
        "scenarios": [
          {
            "id": "cx1",
            "title": "要核对某产品的常驻上下文文件",
            "symptom": "需要区分常驻指令与按需加载的参考资料。",
            "factRef": "F6",
            "options": [
              {
                "label": "对照 Claude Code 的 CLAUDE.md 与 Codex 的 AGENTS.md，按各自加载时机查证",
                "correct": true,
                "explain": "CLAUDE.md 在会话启动时加载，AGENTS.md 在工作开始前生效。"
              },
              {
                "label": "把三方的 Skills 都当作每次请求常驻内容",
                "correct": false,
                "explain": "Claude Code 的 Skills 默认仅启动时加载描述，调用时加载完整内容。"
              }
            ]
          },
          {
            "id": "cx2",
            "title": "要核对配置合并优先级",
            "symptom": "用户目录与项目目录同时存在配置文件。",
            "factRef": "F10",
            "options": [
              {
                "label": "查 Claude Code 的托管用户项目本地作用域与 Codex 的 CLI 到内置默认值顺序",
                "correct": true,
                "explain": "两方官方文档均列出明确的配置来源优先级。"
              },
              {
                "label": "认为项目配置总是覆盖所有更高优先级来源",
                "correct": false,
                "explain": "托管设置与 CLI 标志在对应产品中优先级更高。"
              }
            ]
          },
          {
            "id": "cx3",
            "title": "要定位权限规则的实际执行点",
            "symptom": "常驻上下文写了约束但行为未改变。",
            "factRef": "F8",
            "options": [
              {
                "label": "查 Claude Code 的 deny/ask/allow 规则、Codex 的沙盒与审批、DSH 的预设表",
                "correct": true,
                "explain": "三方的权限执行均由各自配置与规则层承担。"
              },
              {
                "label": "继续在上下文文件中重复同一句约束",
                "correct": false,
                "explain": "上下文文件与权限规则执行是不同层面。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "cmp-s4",
      "act": "合",
      "template": "Q1",
      "title": "机制事实复核",
      "summary": "三道题核对可逆效应、规则顺序与项目配置信任条件。",
      "bullets": [
        "来源链接均为三家官方公开文档。"
      ],
      "factRefs": [
        "F2",
        "F8",
        "F10"
      ],
      "docAnchor": "cmp-d3",
      "body": {
        "questions": [
          {
            "id": "cmp-q1",
            "prompt": "DSH 中 reversible effect 随什么时机撤销？",
            "options": [
              "所属插件卸载时",
              "每次模型请求结束时",
              "进程崩溃时"
            ],
            "correctIndex": 0,
            "factId": "F2"
          },
          {
            "id": "cmp-q2",
            "prompt": "Claude Code 权限规则的评估顺序是什么？",
            "options": [
              "deny、ask、allow",
              "allow、ask、deny",
              "按文件修改时间"
            ],
            "correctIndex": 0,
            "factId": "F8"
          },
          {
            "id": "cmp-q3",
            "prompt": "Codex 项目级 .codex/config.toml 在什么条件下加载？",
            "options": [
              "项目被标记为受信任时",
              "任何项目均加载",
              "仅在离线时加载"
            ],
            "correctIndex": 0,
            "factId": "F10"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "在对照表中找不到某产品的主观评价",
      "cause": "本单元仅收录三家官方公开文档可核验的机制事实。",
      "firstStep": "按扩展底座、上下文文件、配置文件、权限控制与 MCP 五类字段查证。",
      "factRefs": [
        "F1",
        "F6",
        "F9"
      ]
    },
    {
      "symptom": "把三方同名的配置文件当作同一作用域规则",
      "cause": "DSH 的 profile 树、Claude Code 的 JSON 设置与 Codex 的 TOML 配置有各自的合并顺序。",
      "firstStep": "分别核对各自官方文档的作用域与优先级条目。",
      "factRefs": [
        "F4",
        "F7",
        "F10"
      ]
    },
    {
      "symptom": "项目目录配置未被 Codex 加载",
      "cause": "Codex 仅加载受信任项目中的 .codex/ 配置层。",
      "firstStep": "先核对项目信任状态，再检查 .codex/config.toml 位置。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "quiz": [
    {
      "question": "DSH 的能力 seam 由哪三种角色组成？",
      "answer": "Service Definition、Service Provider、Consumer",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "Claude Code 的哪个设置文件可按托管、用户、项目、本地作用域合并？",
      "answer": "settings.json",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "Codex 默认本地沙盒的网络访问状态是什么？",
      "answer": "关闭",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "DSH 通过哪个命令以 stdio 向 MCP 客户端提供 Computer Use？",
      "answer": "dsh cua-mcp",
      "factRefs": [
        "F5"
      ]
    }
  ],
  "faq": [
    {
      "question": "为什么对照表不写中心思想或优劣判断",
      "answer": "规划要求删除主观哲学结论，本单元只保留三家官方公开文档可核验的扩展、权限、上下文、配置目录与 MCP 事实。",
      "factRefs": [
        "F1",
        "F6",
        "F9"
      ]
    },
    {
      "question": "三方是否都支持 MCP",
      "answer": "DSH 的 dsh cua-mcp 以 stdio 提供 Computer Use，Claude Code 与 Codex 的官方扩展文档均列出 MCP 入口。",
      "factRefs": [
        "F5",
        "F6",
        "F9"
      ]
    },
    {
      "question": "上下文文件与权限规则有什么区别",
      "answer": "CLAUDE.md 与 AGENTS.md 提供常驻指令；Claude Code 的 deny/ask/allow、Codex 的沙盒与审批、DSH 的预设表是各自的执行层。",
      "factRefs": [
        "F3",
        "F8",
        "F11"
      ]
    }
  ]
};
