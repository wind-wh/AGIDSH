import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/overview",
    "section": "arch",
    "slug": "overview",
    "canonical": "/dsharness-guide/arch/overview/",
    "title": "一切皆插件的运行时结构与包组成",
    "titleTag": "一切皆插件的运行时结构与包组成 - AGIDSH",
    "description": "依据官方架构文档与固定版本源码，说明插件树组织方式、配置组合分层、核心包职责与上下文服务键、三个事件域划分，以及命令行、软件开发工具包与桌面端启动差异。",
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
      "text": "DeepSeek Harness 构建于一切皆插件的架构之上，底层由 Cordis 驱动；产品每一部分都是插件，包括模型适配器、工具注册表、会话日志与 agent loop 本身，各项注册都是副作用并在其插件卸载时撤销。",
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
      "text": "不存在需要打补丁的特权内核；扩展 dsh 的方式是把插件挂载到其他插件旁边，运行中的 dsh 是一棵由启动时按序叠加各层组合而成的插件树。",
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
      "id": "F3",
      "text": "profile 是存放在 Harness home 中的具名组装，列出叠放的组合包、存放树外插件并保存用户 cordis.patch.yml；组合包是 Cordis 配置项及其挂载代码的分发格式，两者都在 package.json 中通过 dsh 字段声明。",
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
      "id": "F4",
      "text": "大多数随附 profile 在 dsh-base 之上叠放应用模式组合包，dsh-base 提供模型适配器、工具、持久化、沙箱与审批策略、设置、凭据、遥测与插件管理器；独立 profile 不应用 dsh-base，自行拥有完整显式配置树。",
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
      "id": "F5",
      "text": "dsh --profile web --dump-config 打印本机启动的最终配置树，打印出的任何条目都可由用户自己的 patch 替换；最终 YAML 组合决定 dsh-hmr 是否监视配置，未启用时更改需重启生效。",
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
      "id": "F6",
      "text": "核心包分工：core/session 与 core/session-store、core/session-data 提供 SessionEvent 与仅追加日志（ctx.sessions、ctx.sessionData）；core/system-prompt 组装提示词与工具 schema（ctx.systemPrompt）；core/tools 提供作用域化工具注册表与执行流水线（ctx.tools）。",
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
      "id": "F7",
      "text": "core/agent 提供 Agent 接口、活跃 agent 注册表与 agent/* 事件（ctx.agents）；core/agent-loop 提供默认驱动器及其向 ctx.agents 注册的工厂（ctx.agentLoop）；core/scope 提供按 agent 划分作用域的注册原语；llm/llm 提供消息词汇表与适配器 seam（ctx.llm）。",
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
      "id": "F8",
      "text": "事件分为三个域：会话事件追加到日志并广播 session/event，供重载后仍存在的事实使用；Agent 事件 agent/* 携带活跃 Agent 用于观察或拦截进行中的工作；能力事件向 seam 附加策略与适配器。",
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
      "id": "F9",
      "text": "受支持的 Node 应用通过具名 dsh profile 启动；TypeScript SDK 解析同版本 dsh 依赖选择 sdk，Python SDK 运行时 wheel 打包普通 dsh CLI 并以显式 Harness home 启动 dsh --profile sdk。",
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
      "id": "F10",
      "text": "Electron 桌面应用携带精确匹配的 dsh 生产运行时与保留的 $DSH_HOME/profiles/desktop，启动私有 Desktop Host 后调用共享 CLI profile runner 与完整 Web 应用；Desktop 与 npm CLI 共享产品数据，包、启用选择与锁文件保持独立。",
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
      "id": "F11",
      "text": "事件矩阵可用 pnpm gen-doc-graphs --print=event-producer-consumer 查看；子系统清单与包职责见 docs/subsystems/README.zh.md，三者互补构成架构参考。",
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
    }
  ],
  "quickFacts": [
    {
      "label": "底层框架",
      "value": "Cordis",
      "factRef": "F1"
    },
    {
      "label": "查看配置树",
      "value": "dsh --profile web --dump-config",
      "factRef": "F5"
    },
    {
      "label": "核心会话键",
      "value": "ctx.sessions / ctx.sessionData",
      "factRef": "F6"
    },
    {
      "label": "核心工具键",
      "value": "ctx.tools",
      "factRef": "F6"
    },
    {
      "label": "核心 agent 键",
      "value": "ctx.agents / ctx.agentLoop",
      "factRef": "F7"
    },
    {
      "label": "桌面 profile",
      "value": "$DSH_HOME/profiles/desktop",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "ao-d1",
      "heading": "插件树与 profile 叠层",
      "conclusionZh": "一切皆插件，配置树由按序叠加的组合层决定，用户 patch 位于最上层。",
      "appliesLine": "需要查看或改写本机启动配置时。",
      "steps": [
        "用 dsh --profile web --dump-config 打印最终组合。",
        "对照 dsh-base 与随附应用模式组合包识别每层来源。",
        "在自己的 cordis.patch.yml 中替换打印出的条目。"
      ],
      "boundaries": [
        "最终 YAML 组合决定 dsh-hmr 是否监视配置。",
        "独立 profile 不应用 dsh-base。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4",
        "F5"
      ]
    },
    {
      "id": "ao-d2",
      "heading": "核心包与 ctx 键",
      "conclusionZh": "会话、提示词、工具、agent、作用域与模型适配器构成最小主干。",
      "appliesLine": "定位某个功能归属哪个包与哪个 ctx 服务键。",
      "steps": [
        "按 SessionEvent 与日志需求定位 core/session 与 ctx.sessions。",
        "按工具注册与执行流水线需求定位 core/tools 与 ctx.tools。",
        "按 agent 生命周期与流式适配定位 core/agent-loop 与 ctx.llm。"
      ],
      "boundaries": [
        "core/scope 是库，没有 ctx 键。",
        "事件域与持久事实的归属需区分。"
      ],
      "factRefs": [
        "F6",
        "F7"
      ]
    },
    {
      "id": "ao-d3",
      "heading": "事件域与应用入口",
      "conclusionZh": "持久事实走 session/event，实时协调走 agent/*，能力策略走能力事件。",
      "appliesLine": "编写插件时选择扩展点与入口形态。",
      "steps": [
        "需要重载后仍存在的事实用 session/event。",
        "观察或拦截进行中的工作用 agent/*。",
        "Node、Python SDK 与 Electron 桌面端分别按具名 profile 启动。"
      ],
      "boundaries": [
        "Python SDK 暴露 profile 与有序 patch 文件，不暴露完整 Cordis 树。",
        "Desktop 与 npm CLI 的包和锁文件保持独立。"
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
      "id": "ao-s1",
      "act": "起",
      "template": "T3",
      "title": "核心包与应用入口",
      "summary": "把 core 包职责与三类应用入口分组核对。",
      "bullets": [
        "core/scope 无 ctx 键。",
        "Python SDK 以显式 home 启动 dsh。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F9",
        "F10"
      ],
      "docAnchor": "ao-d2",
      "body": {
        "title": "核心包与入口",
        "groups": [
          {
            "id": "core",
            "label": "core 包"
          },
          {
            "id": "entry",
            "label": "应用入口"
          }
        ],
        "items": [
          {
            "id": "ak1",
            "label": "core/session：SessionEvent 与仅追加日志",
            "groupId": "core"
          },
          {
            "id": "ak2",
            "label": "core/system-prompt：提示词片段与工具 schema",
            "groupId": "core"
          },
          {
            "id": "ak3",
            "label": "core/tools：注册表与执行流水线",
            "groupId": "core"
          },
          {
            "id": "ak4",
            "label": "core/agent-loop：默认 Agent 驱动器",
            "groupId": "core"
          },
          {
            "id": "ak5",
            "label": "Node：dsh --profile <name>",
            "groupId": "entry"
          },
          {
            "id": "ak6",
            "label": "Python SDK：dsh --profile sdk",
            "groupId": "entry"
          },
          {
            "id": "ak7",
            "label": "Desktop：私有 Host + 完整 Web 应用",
            "groupId": "entry"
          }
        ]
      }
    },
    {
      "id": "ao-s2",
      "act": "承",
      "template": "T1",
      "title": "profile 到插件树",
      "summary": "跟踪组合包叠层与 effect 撤销的闭环。",
      "bullets": [
        "打印出的条目均可由用户 patch 替换。",
        "注册随插件卸载撤销。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F5"
      ],
      "docAnchor": "ao-d1",
      "body": {
        "title": "profile 组合与插件挂载",
        "initialStateId": "a0",
        "states": [
          {
            "id": "a0",
            "label": "启动器选择具名 profile",
            "desc": "web、sdk、desktop 或其他 profile。"
          },
          {
            "id": "a1",
            "label": "按序叠加组合包层",
            "desc": "空列表之上逐层应用 Cordis patch。"
          },
          {
            "id": "a2",
            "label": "应用用户 patch 与 --patch",
            "desc": "得到最终配置树。"
          },
          {
            "id": "a3",
            "label": "挂载插件树并注册 effect",
            "desc": "服务、事件、提示词与工具各有 disposer。"
          },
          {
            "id": "a4",
            "label": "热替换或关闭撤销注册",
            "desc": "effect 清理使注册可逆。"
          }
        ],
        "actions": [
          {
            "id": "aa1",
            "label": "读取 profile 声明",
            "from": "a0",
            "to": "a1",
            "noteZh": "dsh.profile 列出组合包。",
            "factRef": "F3"
          },
          {
            "id": "aa2",
            "label": "叠加用户覆盖",
            "from": "a1",
            "to": "a2",
            "noteZh": "dump-config 可打印最终树。",
            "factRef": "F5"
          },
          {
            "id": "aa3",
            "label": "按 inject 激活服务",
            "from": "a2",
            "to": "a3",
            "noteZh": "插件挂载产生可逆副作用。",
            "factRef": "F1"
          },
          {
            "id": "aa4",
            "label": "HMR 或卸载触发",
            "from": "a3",
            "to": "a4",
            "noteZh": "效果按 disposer 撤销。",
            "factRef": "F2"
          },
          {
            "id": "aa5",
            "label": "修改 patch 后重新组合",
            "from": "a4",
            "to": "a0",
            "noteZh": "未启用 HMR 时需重启。",
            "factRef": "F5"
          }
        ],
        "goalStateIds": [
          "a4"
        ]
      }
    },
    {
      "id": "ao-s3",
      "act": "转",
      "template": "T2",
      "title": "三个事件域分流",
      "summary": "按事实是否持久化与用途选择事件域。",
      "bullets": [
        "持久事实进入日志。",
        "能力事件避免导入循环。"
      ],
      "factRefs": [
        "F8"
      ],
      "docAnchor": "ao-d3",
      "body": {
        "title": "按事实类型选事件域",
        "controls": [
          {
            "id": "need",
            "label": "要表达的内容",
            "options": [
              "重载后仍存在的持久事实",
              "观察或拦截进行中的工作",
              "向能力 seam 附加策略"
            ]
          },
          {
            "id": "src",
            "label": "是否写会话日志",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "ar1",
            "when": {
              "need": "重载后仍存在的持久事实",
              "src": "yes"
            },
            "available": true,
            "resultZh": "使用 session/event，追加到日志并通过 session/event 广播。",
            "actionZh": "从日志重建上下文与回放。",
            "factRef": "F8"
          },
          {
            "id": "ar2",
            "when": {
              "need": "观察或拦截进行中的工作",
              "src": "no"
            },
            "available": true,
            "resultZh": "使用 agent/* 事件，携带活跃 Agent。",
            "actionZh": "监听 inbox、步骤、状态、请求、验证与续跑。",
            "factRef": "F8"
          },
          {
            "id": "ar3",
            "when": {
              "need": "向能力 seam 附加策略",
              "src": "no"
            },
            "available": true,
            "resultZh": "使用能力事件，无需导入循环即可附加适配器与策略。",
            "actionZh": "监听 fs/*、tools/* 或 telemetry/*。",
            "factRef": "F8"
          },
          {
            "id": "ar4",
            "when": {
              "need": "重载后仍存在的持久事实",
              "src": "no"
            },
            "available": false,
            "resultZh": "持久事实需要进入会话日志。",
            "actionZh": "改用 session/event。",
            "factRef": "F8"
          },
          {
            "id": "ar5",
            "when": {
              "need": "观察或拦截进行中的工作",
              "src": "yes"
            },
            "available": false,
            "resultZh": "实时协调状态属于 agent/*，不写入持久日志。",
            "actionZh": "仅把持久结果写入 session/event。",
            "factRef": "F8"
          },
          {
            "id": "ar6",
            "when": {
              "need": "向能力 seam 附加策略",
              "src": "yes"
            },
            "available": false,
            "resultZh": "能力事件用于无循环附加策略与适配器。",
            "actionZh": "通过能力事件分发。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "ao-s4",
      "act": "合",
      "template": "Q1",
      "title": "主干事实复核",
      "summary": "三道题检查配置树命令、ctx 键与事件域。",
      "bullets": [
        "以官方架构文档为准。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F8"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "ao-q1",
            "prompt": "查看本机最终组合配置树的命令是什么？",
            "options": [
              "dsh --profile web --dump-config",
              "dsh --help",
              "pnpm install"
            ],
            "correctIndex": 0,
            "factId": "F5"
          },
          {
            "id": "ao-q2",
            "prompt": "哪个上下文键承载工具注册表与执行流水线？",
            "options": [
              "ctx.tools",
              "ctx.sessions",
              "ctx.llm"
            ],
            "correctIndex": 0,
            "factId": "F6"
          },
          {
            "id": "ao-q3",
            "prompt": "哪项事件用于重载后仍需存在的持久事实？",
            "options": [
              "session/event",
              "agent/assistant-stream",
              "fs/*"
            ],
            "correctIndex": 0,
            "factId": "F8"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "修改 cordis.yml 后未生效",
      "cause": "最终 YAML 组合未启用 dsh-hmr 监视配置。",
      "firstStep": "重启对应 profile 进程，或确认最终组合中的 HMR 设置。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "symptom": "无法定位某服务由哪个包提供",
      "cause": "未按 ctx 键与包职责表对照。",
      "firstStep": "先用 dsh --profile <name> --dump-config 打印配置树，再对照 core 包与子系统清单。",
      "factRefs": [
        "F5",
        "F6",
        "F11"
      ]
    },
    {
      "symptom": "桌面端与 npm CLI 插件状态不一致",
      "cause": "两者共享产品数据，但包、启用选择与锁文件保持独立。",
      "firstStep": "分别检查 $DSH_HOME/profiles/desktop 与 npm CLI 所用 profile 目录。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "quiz": [
    {
      "question": "是否存在特权内核",
      "answer": "不存在需要打补丁的特权内核，扩展方式是把插件挂载到其他插件旁边。",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "dsh-base 是否必须应用",
      "answer": "大多数随附 profile 在 dsh-base 之上叠放应用模式组合包；独立 profile 不应用 dsh-base，自行拥有完整显式配置树。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "插件卸载后注册如何清理",
      "answer": "各项注册都是 Cordis 副作用，会在其插件卸载时撤销。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "事件矩阵如何查看",
      "answer": "运行 pnpm gen-doc-graphs --print=event-producer-consumer 查看事件生产者与消费者矩阵。",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "faq": [
    {
      "question": "core/scope 是否有 ctx 键？",
      "answer": "没有，它是库",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "哪个 profile 由 Electron 桌面应用保留？",
      "answer": "$DSH_HOME/profiles/desktop",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "什么决定 dsh-hmr 是否监视配置？",
      "answer": "最终 YAML 组合",
      "factRefs": [
        "F5"
      ]
    }
  ]
};
