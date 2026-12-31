import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/subsystems",
    "section": "arch",
    "slug": "subsystems",
    "canonical": "/dsharness-guide/arch/subsystems/",
    "title": "子系统清单与会话持久化结构",
    "titleTag": "子系统清单与会话持久化结构 - AGIDSH",
    "description": "依据官方子系统总览、会话格式状态与架构文档，说明子系统页面结构、核心分组、Session 格式写入器单一真源、定稿与发布记录及 generation 不可变规则。",
    "level": "B",
    "sectionTitleZh": "运行机制与架构",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "docs/subsystems/ 每个子系统一页，覆盖它是什么、操作哪些数据结构，以及由 ctx 服务或事件作用域支撑时生成的 Cordis API 小节；本目录与 architecture 文档互补，后者描述跨子系统行为。0.4.1-alpha.1 的目录新增 session-search 页（独立全文搜索范围、语义字段、UTF-16 高亮区间与流式命中），原 workflow 页随工作流子系统一并移除。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "e23954976b45563a82371e7b2d852d432eeaa029"
    },
    {
      "id": "F2",
      "text": "子系统页面上的类型声明及其 JSDoc 与源码等价，并由 pnpm run verify-type-equiv 检查漂移；普通块保留完整声明，public-api 块保留去除实现体的公开 class 声明。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F3",
      "text": "核心会话与循环子系统：core 控制 agent loop 与 AgentHandle 所有权，session 收录完整 SessionEventMap 变体、TurnEndReason 与 deriveMessages()，system-prompt 负责逐次组装上下文与工具提供方结果。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F4",
      "text": "持久化与配置子系统：persistence 覆盖 SessionPersistence、JSONL 提供方、session/flush、崩溃恢复与 SessionHeader；settings 分层解析默认值、组合 base 与用户文档；credentials 用 CredentialRef 引用而非存值。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F5",
      "text": "执行与能力子系统：tools 覆盖 ToolDefinition 与受保护执行流水线，shell、subprocess、sandbox、filesystem、ssh 与 terminal 分别定义执行、进程、约束与文件访问 seam。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F6",
      "text": "交互与协作子系统：approval 提供一次性用户审批 seam，user-questions 提供人工问答 seam，subagent 与 agent-team 分别承载命名提供方注册表与任务 DAG。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F7",
      "text": "工作区与投影子系统：workspace 管理 Workspace 与 WorkspaceId 注册，session-projection 提供 SessionProjectionMap 与纯函数 ProjectionDefinition 单元，conversation 负责目标无关的会话事件组装。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F8",
      "text": "Web 与客户端子系统：web-server 定义 WebRouteKind、匹配顺序与可认领回退席位，web-client 描述浏览器启动、Remote 通信与 UI 适配器，slots 提供类型化 Web UI 组合。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/README.zh.md",
      "sourcePath": "docs/subsystems/README.zh.md",
      "blobSha": "6f6946942e3b8552bb654dfd99d17871e3d13750"
    },
    {
      "id": "F9",
      "text": "Session 格式写入器版本的唯一真源是 packages/core/session/src/types.ts 中的 SESSION_FORMAT_VERSION；包版本、codec 导出名、fixture 文件名或投影缓存版本都不是写入器版本来源。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/session-format-status.zh.md",
      "sourcePath": "docs/session-format-status.zh.md",
      "blobSha": "1894d407055aa8ca72388f40c5306f3dfff33fa0"
    },
    {
      "id": "F10",
      "text": "Session 格式定稿记录 latestFinalizedVersion 为 4，发布记录 latestReleasedVersion 为 4、evidenceTag 为 dsh-v0.2.0-rc.2；alpha、beta 或 release-candidate 发布都会确立已发布格式的义务。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/session-format-status.zh.md",
      "sourcePath": "docs/session-format-status.zh.md",
      "blobSha": "1894d407055aa8ca72388f40c5306f3dfff33fa0"
    },
    {
      "id": "F11",
      "text": "JSONL v0 使用 session.jsonl[.zstd]，v1 及后续版本使用小写 session.vN.jsonl[.zstd]；已提交 generation 路径绝不重命名、替换或删除。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/architecture.zh.md",
      "sourcePath": "docs/architecture.zh.md",
      "blobSha": "94682d80dc21dc4e2036b68bfb1a51c8beede04f"
    },
    {
      "id": "F12",
      "text": "会话日志是模型所见上下文的来源，deriveMessages() 从中投影出模型历史；模型可见即已记录，每个模型请求都必须能从日志重建。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/architecture.zh.md",
      "sourcePath": "docs/architecture.zh.md",
      "blobSha": "94682d80dc21dc4e2036b68bfb1a51c8beede04f"
    },
    {
      "id": "F13",
      "text": "已存储 Session 的 open 选择数值最高的规范 generation，拒绝未来版本，或只 Decode 并组合一次构建时静态确定的相邻迁移链；已提交 generation 路径绝不重命名、替换或删除。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/architecture.zh.md",
      "sourcePath": "docs/architecture.zh.md",
      "blobSha": "94682d80dc21dc4e2036b68bfb1a51c8beede04f"
    }
  ],
  "quickFacts": [
    {
      "label": "子系统参考",
      "value": "docs/subsystems/README.zh.md",
      "factRef": "F1"
    },
    {
      "label": "写入器常量",
      "value": "SESSION_FORMAT_VERSION",
      "factRef": "F9"
    },
    {
      "label": "定稿版本",
      "value": "4",
      "factRef": "F10"
    },
    {
      "label": "发布证据标签",
      "value": "dsh-v0.2.0-rc.2",
      "factRef": "F10"
    },
    {
      "label": "日志投影函数",
      "value": "deriveMessages()",
      "factRef": "F12"
    },
    {
      "label": "类型等价门禁",
      "value": "pnpm run verify-type-equiv",
      "factRef": "F2"
    }
  ],
  "doc": [
    {
      "id": "sb-d1",
      "heading": "子系统目录的用法",
      "conclusionZh": "每个子系统一页，与跨子系统的架构文档互补。",
      "appliesLine": "按主题定位数据结构、服务键与事件。",
      "steps": [
        "在子系统清单中按职责定位页面。",
        "读取生成的 Cordis API 小节确认服务与事件。",
        "需要跨子系统行为时回到架构文档。"
      ],
      "boundaries": [
        "类型声明由 verify-type-equiv 检查与源码等价。",
        "目录不重复架构文档的跨子系统流程。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ]
    },
    {
      "id": "sb-d2",
      "heading": "关键子系统分组",
      "conclusionZh": "把核心循环、持久化、执行、交互、投影与客户端按职责分组。",
      "appliesLine": "判断某个字段或错误该查哪个子系统页面。",
      "steps": [
        "会话事件与轮次状态查 session 与 core。",
        "凭据、设置与持久化查 credentials、settings 与 persistence。",
        "工具、沙箱与文件系统查 tools、sandbox 与 filesystem。"
      ],
      "boundaries": [
        "settings 分层为默认值、组合 base 与用户文档。",
        "credentials 在配置中只存 CredentialRef 引用。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5"
      ]
    },
    {
      "id": "sb-d3",
      "heading": "会话格式与代际规则",
      "conclusionZh": "写入器版本以代码常量为单一真源，已提交 generation 路径不可变。",
      "appliesLine": "核对 Session 文件格式版本与迁移边界。",
      "steps": [
        "查看 packages/core/session/src/types.ts 的 SESSION_FORMAT_VERSION。",
        "对照定稿记录 latestFinalizedVersion 与发布记录 latestReleasedVersion。",
        "按 v0 与 v1 及后续版本的命名规则识别 JSONL 文件。"
      ],
      "boundaries": [
        "alpha、beta 与 release-candidate 发布都会确立已发布格式义务。",
        "相邻迁移链在构建时静态确定。"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F11",
        "F13"
      ]
    }
  ],
  "screens": [
    {
      "id": "sb-s1",
      "act": "起",
      "template": "T3",
      "title": "版本真源辨析",
      "summary": "区分权威常量、定稿与发布记录及非来源字段。",
      "bullets": [
        "包版本与 fixture 名不决定写入器版本。"
      ],
      "factRefs": [
        "F9",
        "F10"
      ],
      "docAnchor": "sb-d3",
      "body": {
        "title": "持久化真源辨析",
        "groups": [
          {
            "id": "truth",
            "label": "权威来源"
          },
          {
            "id": "not",
            "label": "非写入器版本来源"
          }
        ],
        "items": [
          {
            "id": "bk1",
            "label": "SESSION_FORMAT_VERSION 代码常量",
            "groupId": "truth"
          },
          {
            "id": "bk2",
            "label": "定稿记录 latestFinalizedVersion: 4",
            "groupId": "truth"
          },
          {
            "id": "bk3",
            "label": "发布记录 latestReleasedVersion: 4",
            "groupId": "truth"
          },
          {
            "id": "bk4",
            "label": "包 version 字段",
            "groupId": "not"
          },
          {
            "id": "bk5",
            "label": "codec 导出名称",
            "groupId": "not"
          },
          {
            "id": "bk6",
            "label": "fixture 文件名与投影缓存版本",
            "groupId": "not"
          }
        ]
      }
    },
    {
      "id": "sb-s2",
      "act": "承",
      "template": "T1",
      "title": "会话持久化与读取链",
      "summary": "从写入器到投影历史的闭环，已提交路径不可变。",
      "bullets": [
        "stat 与 list 选择最高规范 generation。",
        "读取器拒绝未来版本。"
      ],
      "factRefs": [
        "F11",
        "F12",
        "F13"
      ],
      "docAnchor": "sb-d3",
      "body": {
        "title": "会话持久化与读取链",
        "initialStateId": "b0",
        "states": [
          {
            "id": "b0",
            "label": "写入器写出当前 generation",
            "desc": "以 SESSION_FORMAT_VERSION 为单一真源。"
          },
          {
            "id": "b1",
            "label": "追加会话事件到 JSONL",
            "desc": "按版本命名 session.vN.jsonl[.zstd]。"
          },
          {
            "id": "b2",
            "label": "stat 与 list 扫描目录",
            "desc": "选择数值最高的规范 generation。"
          },
          {
            "id": "b3",
            "label": "open 校验版本与迁移链",
            "desc": "拒绝未来版本或组合相邻迁移。"
          },
          {
            "id": "b4",
            "label": "deriveMessages 投影历史",
            "desc": "模型可见即已记录。"
          }
        ],
        "actions": [
          {
            "id": "ba1",
            "label": "记录持久事实",
            "from": "b0",
            "to": "b1",
            "noteZh": "会话日志是上下文来源。",
            "factRef": "F12"
          },
          {
            "id": "ba2",
            "label": "仅 header 扫描",
            "from": "b1",
            "to": "b2",
            "noteZh": "stat 与 list 重新扫描 Session 目录。",
            "factRef": "F13"
          },
          {
            "id": "ba3",
            "label": "打开目标 generation",
            "from": "b2",
            "to": "b3",
            "noteZh": "返回经过校验的当前逻辑事件。",
            "factRef": "F13"
          },
          {
            "id": "ba4",
            "label": "读取器投影模型历史",
            "from": "b3",
            "to": "b4",
            "noteZh": "每个模型请求可从日志重建。",
            "factRef": "F12"
          },
          {
            "id": "ba5",
            "label": "写入新事件",
            "from": "b4",
            "to": "b0",
            "noteZh": "已提交路径不重命名或替换。",
            "factRef": "F11"
          }
        ],
        "goalStateIds": [
          "b4"
        ]
      }
    },
    {
      "id": "sb-s3",
      "act": "转",
      "template": "T2",
      "title": "按问题定位子系统",
      "summary": "按领域与要查的内容定位对应页面。",
      "bullets": [
        "类型声明由 verify-type-equiv 检查。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F5",
        "F6"
      ],
      "docAnchor": "sb-d1",
      "body": {
        "title": "按问题定位子系统",
        "controls": [
          {
            "id": "area",
            "label": "问题领域",
            "options": [
              "会话事件与轮次",
              "凭据与设置",
              "工具与沙箱",
              "客户端与 UI",
              "审批与协作"
            ]
          },
          {
            "id": "kind",
            "label": "要查的内容",
            "options": [
              "数据结构",
              "服务与事件"
            ]
          }
        ],
        "rules": [
          {
            "id": "br1",
            "when": {
              "area": "会话事件与轮次",
              "kind": "数据结构"
            },
            "available": true,
            "resultZh": "查 session 页的 SessionEventMap、TurnEndReason 与 deriveMessages()。",
            "actionZh": "对照 core 页的 AgentHandle。",
            "factRef": "F3"
          },
          {
            "id": "br2",
            "when": {
              "area": "凭据与设置",
              "kind": "数据结构"
            },
            "available": true,
            "resultZh": "查 settings 的分层解析与 credentials 的 CredentialRef 引用。",
            "actionZh": "配置中只写引用不写值。",
            "factRef": "F4"
          },
          {
            "id": "br3",
            "when": {
              "area": "工具与沙箱",
              "kind": "服务与事件"
            },
            "available": true,
            "resultZh": "查 tools 的受保护执行流水线与 sandbox 的进程约束 seam。",
            "actionZh": "按 ctx 键定位服务定义。",
            "factRef": "F5"
          },
          {
            "id": "br4",
            "when": {
              "area": "客户端与 UI",
              "kind": "服务与事件"
            },
            "available": true,
            "resultZh": "查 web-client、web-server 与 slots。",
            "actionZh": "核对路由匹配顺序与 slot 声明。",
            "factRef": "F8"
          },
          {
            "id": "br5",
            "when": {
              "area": "审批与协作",
              "kind": "服务与事件"
            },
            "available": true,
            "resultZh": "查 approval、user-questions、subagent 与 agent-team。",
            "actionZh": "对应一次性审批与任务 DAG。",
            "factRef": "F6"
          },
          {
            "id": "br6",
            "when": {
              "area": "会话事件与轮次",
              "kind": "服务与事件"
            },
            "available": true,
            "resultZh": "查 core 与 session-projection 的生成 Cordis API 小节。",
            "actionZh": "确认投影定义与一致性切面。",
            "factRef": "F7"
          },
          {
            "id": "br7",
            "when": {
              "area": "凭据与设置",
              "kind": "服务与事件"
            },
            "available": true,
            "resultZh": "查 settings 与 credentials 的 seam 约定。",
            "actionZh": "核对 owner scope 与热提交。",
            "factRef": "F4"
          },
          {
            "id": "br8",
            "when": {
              "area": "工具与沙箱",
              "kind": "数据结构"
            },
            "available": true,
            "resultZh": "查 ToolDefinition 与 ConfinedArgv 等类型声明。",
            "actionZh": "类型声明与源码等价。",
            "factRef": "F2"
          },
          {
            "id": "br9",
            "when": {
              "area": "客户端与 UI",
              "kind": "数据结构"
            },
            "available": true,
            "resultZh": "查 WebRouteKind、dsh-resource:// 地址与 slot 层级。",
            "actionZh": "对照资源协议映射。",
            "factRef": "F8"
          },
          {
            "id": "br10",
            "when": {
              "area": "审批与协作",
              "kind": "数据结构"
            },
            "available": true,
            "resultZh": "查 ApprovalRequest、AskUserQuestionRequest 与任务 DAG 状态。",
            "actionZh": "区分人工问答与一次性审批。",
            "factRef": "F6"
          }
        ]
      }
    },
    {
      "id": "sb-s4",
      "act": "转",
      "template": "T4",
      "title": "版本核对分诊",
      "summary": "对包版本误判与未来版本拒绝两类问题分流。",
      "bullets": [
        "已提交 generation 路径不改动。"
      ],
      "factRefs": [
        "F9",
        "F13"
      ],
      "docAnchor": "sb-d3",
      "body": {
        "title": "版本核对分诊",
        "scenarios": [
          {
            "id": "bc1",
            "title": "用包版本猜测 Session 格式版本",
            "symptom": "把 npm 包版本当作写入器版本。",
            "factRef": "F9",
            "options": [
              {
                "label": "读取 packages/core/session/src/types.ts 的 SESSION_FORMAT_VERSION",
                "correct": true,
                "explain": "它是代码中唯一手工维护的当前写入器版本号。"
              },
              {
                "label": "查看 session.vN.jsonl 文件名推断写入器版本",
                "correct": false,
                "explain": "文件名与 fixture 名不是写入器版本权威来源。"
              }
            ]
          },
          {
            "id": "bc2",
            "title": "遇到未来版本的 Session 文件",
            "symptom": "open 拒绝打开该文件。",
            "factRef": "F13",
            "options": [
              {
                "label": "确认写入器与读取器版本一致，避免过度降级读取",
                "correct": true,
                "explain": "open 选择规范 generation 并拒绝未来版本。"
              },
              {
                "label": "手动改写文件内容中的版本号",
                "correct": false,
                "explain": "已提交 generation 路径绝不重命名、替换或删除。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "sb-s5",
      "act": "合",
      "template": "Q1",
      "title": "持久化事实复核",
      "summary": "三道题核对常量、定稿版本与历史投影函数。",
      "bullets": [
        "以官方会话格式状态文档为准。"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F12"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "sb-q1",
            "prompt": "Session 格式写入器版本的唯一真源是什么？",
            "options": [
              "SESSION_FORMAT_VERSION 常量",
              "包 version 字段",
              "投影缓存版本"
            ],
            "correctIndex": 0,
            "factId": "F9"
          },
          {
            "id": "sb-q2",
            "prompt": "定稿记录中的 latestFinalizedVersion 是多少？",
            "options": [
              "4",
              "0",
              "2"
            ],
            "correctIndex": 0,
            "factId": "F10"
          },
          {
            "id": "sb-q3",
            "prompt": "哪个函数从会话日志投影出模型历史？",
            "options": [
              "deriveMessages()",
              "prepareCall()",
              "finalizeContent()"
            ],
            "correctIndex": 0,
            "factId": "F12"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "用包版本号推断 Session 格式版本",
      "cause": "写入器版本与包版本独立维护。",
      "firstStep": "读取 packages/core/session/src/types.ts 中的 SESSION_FORMAT_VERSION。",
      "factRefs": [
        "F9"
      ]
    },
    {
      "symptom": "读取旧 Session 时报告未来版本",
      "cause": "文件 generation 高于当前读取器支持版本。",
      "firstStep": "核对写入器与读取器版本，不要手动改写已提交 generation 路径。",
      "factRefs": [
        "F11",
        "F13"
      ]
    },
    {
      "symptom": "子系统类型声明与源码不一致",
      "cause": "类型漂移未通过校验。",
      "firstStep": "运行 pnpm run verify-type-equiv 检查等价性。",
      "factRefs": [
        "F2"
      ]
    }
  ],
  "quiz": [
    {
      "question": "子系统目录与架构文档如何分工",
      "answer": "子系统目录逐页描述单个子系统的数据结构与服务事件参考，架构文档描述跨子系统行为。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "alpha 或 rc 发布是否影响已发布格式记录",
      "answer": "会影响，alpha、beta 与 release-candidate 发布都会确立已发布 Session 格式的义务。",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "凭据在配置中如何表示",
      "answer": "使用 CredentialRef 引用，绝不包含值，按操作解析。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "v0 与 v1 及后续 JSONL 文件如何命名",
      "answer": "v0 使用 session.jsonl[.zstd]，v1 及后续使用小写 session.vN.jsonl[.zstd]。",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "faq": [
    {
      "question": "发布记录中的 evidenceTag 是什么？",
      "answer": "dsh-v0.2.0-rc.2",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "settings 的分层解析顺序是什么？",
      "answer": "默认值 → 组合 base → 用户文档",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "session-projection 提供什么单元？",
      "answer": "纯函数 ProjectionDefinition 单元",
      "factRefs": [
        "F7"
      ]
    }
  ]
};
