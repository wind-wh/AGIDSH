import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/seams",
    "section": "arch",
    "slug": "seams",
    "canonical": "/dsharness-guide/arch/seams/",
    "title": "能力 seam 与核心服务替换机制",
    "titleTag": "能力 seam 与核心服务替换机制 - AGIDSH",
    "description": "依据官方架构、术语表与能力 seam 图，说明服务定义、提供方与消费方三角色，shell seam 规范范例，执行世界切换与按目标选择扩展键的作用域边界。",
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
      "text": "seam 是一项可替换能力，包含三种角色：声明接口的 Service Definition、实现它的 Service Provider，以及使用它的 Consumer（通常是面向模型的工具）；一个包可合并承担多个角色，但单一角色本身不是 seam。",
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
      "text": "Service Definition 是拥有自身 ctx.<key> 与词汇类型的 Cordis Service，可以是 ShellExecutor 这样的抽象类或 WebRuntime 这样的具体注册表，绝不是 TypeScript interface；seam 指完整能力。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "a330b150e2a7b419242b502cd4df6244652b9514"
    },
    {
      "id": "F3",
      "text": "packages/shell 是规范范例：dsh-shell 承担 Service Definition，dsh-bash-local 与 dsh-bash-sandbox 是提供方，dsh-tool-bash 是 Consumer；角色需独立演进时通常位于不同包。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/glossary.zh.md",
      "sourcePath": "docs/glossary.zh.md",
      "blobSha": "a330b150e2a7b419242b502cd4df6244652b9514"
    },
    {
      "id": "F4",
      "text": "文件系统与进程提供方共享同一个执行世界，因此把它们指向远程沙箱，也就把 Bash、PTY 与 LSP 一并搬过去，无需提供方专用分支。",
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
      "text": "subagent 提供方在同一接口之后差异很大，从新建一个子 agent，到把一个轮次委派给另一个产品；能力事件可在无需导入循环的情况下向某个 seam 附加策略与适配器。",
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
      "text": "新增能力时须把 Service Definition、Service Provider 与 Consumer 三者一并设计；替换一个提供方就能改变整个产品的能力来源。",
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
      "text": "能力 seam 图列出拥有服务声明的包、已知实现包与直接消费该服务的包；例如 ctx.computerUse 由 computer-use 拥有注册，ctx.browserUse 由 browser-use 拥有注册。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/capability-seams.zh.md",
      "sourcePath": "docs/capability-seams.zh.md",
      "blobSha": "709dd522875e75e05c75e005652aae7909557f9f"
    },
    {
      "id": "F8",
      "text": "shell seam 与 filesystem seam 对应子系统参考中的 shell、subprocess、sandbox 与 filesystem 页；provider 与 policy 分工由 sandbox 后端和 fs/* 事件承载。",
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
      "id": "F9",
      "text": "在 ctx.llm 上注册适配器可添加模型提供方；在 ctx.tools 上注册工具可添加面向模型的能力，其 schema 自动加入提示词组装。",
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
      "text": "注册 ctx.shell 后端可添加 shell 执行，本地后端通过 ctx.subprocess spawn 进程；注册 ctx.fs 提供方或监听 fs/* 事件可添加文件系统访问或策略；使用 ctx.sandbox 后端可限制所启动的进程。",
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
      "text": "让某个会话拥有不同能力集合时组装 agent preset，其中的服务行需要 isolate realm；将注册项限定到单个 agent 使用该 agent 的 agent.ctx。",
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
      "label": "三角色",
      "value": "Service Definition / Provider / Consumer",
      "factRef": "F1"
    },
    {
      "label": "规范范例",
      "value": "packages/shell",
      "factRef": "F3"
    },
    {
      "label": "模型提供方键",
      "value": "ctx.llm",
      "factRef": "F9"
    },
    {
      "label": "工具注册键",
      "value": "ctx.tools",
      "factRef": "F9"
    },
    {
      "label": "文件系统键",
      "value": "ctx.fs",
      "factRef": "F10"
    },
    {
      "label": "沙箱后端键",
      "value": "ctx.sandbox",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "sm-d1",
      "heading": "seam 三角色定义",
      "conclusionZh": "seam 是完整可替换能力，三角色缺一不可。",
      "appliesLine": "判断某个能力是否构成 seam。",
      "steps": [
        "确认拥有 ctx.<key> 与词汇类型的 Service Definition。",
        "列出实现该定义的 Service Provider。",
        "列出注入该服务的 Consumer。"
      ],
      "boundaries": [
        "单一角色不是 seam。",
        "Service Definition 不是 TypeScript interface。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F6"
      ]
    },
    {
      "id": "sm-d2",
      "heading": "shell seam 规范范例",
      "conclusionZh": "packages/shell 把定义、本地与沙箱提供方、工具消费方分到不同包。",
      "appliesLine": "追踪本地与沙箱执行世界如何切换。",
      "steps": [
        "按 dsh-shell 定位 Service Definition。",
        "对照 dsh-bash-local 与 dsh-bash-sandbox 两个提供方。",
        "查看 dsh-tool-bash 如何消费该服务。"
      ],
      "boundaries": [
        "文件系统与进程提供方共享同一执行世界。",
        "指向远程沙箱后 Bash、PTY 与 LSP 一并迁移。"
      ],
      "factRefs": [
        "F3",
        "F4"
      ]
    },
    {
      "id": "sm-d3",
      "heading": "扩展点映射与作用域",
      "conclusionZh": "按目标能力选择 ctx 键、事件或 agent preset，并控制可见范围。",
      "appliesLine": "新增模型、工具、文件系统策略或会话级能力差异。",
      "steps": [
        "添加模型提供方在 ctx.llm 注册适配器。",
        "添加 shell 执行注册 ctx.shell 后端，文件系统访问注册 ctx.fs 提供方或监听 fs/*。",
        "会话级能力差异用带 isolate realm 的 agent preset。"
      ],
      "boundaries": [
        "限制子进程使用 ctx.sandbox 后端。",
        "单 agent 限定使用 agent.ctx。"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "sm-s1",
      "act": "起",
      "template": "T3",
      "title": "shell seam 角色拆分",
      "summary": "按定义、提供方与消费方对应到具体包名。",
      "bullets": [
        "角色独立演进时位于不同包。"
      ],
      "factRefs": [
        "F2",
        "F3"
      ],
      "docAnchor": "sm-d2",
      "body": {
        "title": "shell seam 角色拆分",
        "groups": [
          {
            "id": "def",
            "label": "Service Definition"
          },
          {
            "id": "prov",
            "label": "Service Provider"
          },
          {
            "id": "cons",
            "label": "Consumer"
          }
        ],
        "items": [
          {
            "id": "sk1",
            "label": "dsh-shell",
            "groupId": "def"
          },
          {
            "id": "sk2",
            "label": "dsh-bash-local",
            "groupId": "prov"
          },
          {
            "id": "sk3",
            "label": "dsh-bash-sandbox",
            "groupId": "prov"
          },
          {
            "id": "sk4",
            "label": "dsh-tool-bash",
            "groupId": "cons"
          },
          {
            "id": "sk5",
            "label": "ctx.shell",
            "groupId": "def"
          }
        ]
      }
    },
    {
      "id": "sm-s2",
      "act": "承",
      "template": "T1",
      "title": "seam 装配与替换",
      "summary": "跟踪定义、提供方、消费方与策略附加的闭环。",
      "bullets": [
        "替换提供方即可切换执行世界。",
        "能力事件避免导入循环。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F6"
      ],
      "docAnchor": "sm-d1",
      "body": {
        "title": "能力 seam 装配与替换",
        "initialStateId": "m0",
        "states": [
          {
            "id": "m0",
            "label": "定义 Service Definition",
            "desc": "拥有稳定 ctx.<key> 与词汇类型。"
          },
          {
            "id": "m1",
            "label": "挂载 Service Provider",
            "desc": "本地、沙箱或远程实现。"
          },
          {
            "id": "m2",
            "label": "Consumer 注入服务",
            "desc": "工具或运行时消费该能力。"
          },
          {
            "id": "m3",
            "label": "能力事件附加策略",
            "desc": "在不引入导入循环下附加适配器或策略。"
          },
          {
            "id": "m4",
            "label": "替换提供方",
            "desc": "同一接口下切换执行世界。"
          }
        ],
        "actions": [
          {
            "id": "ma1",
            "label": "声明服务与类型",
            "from": "m0",
            "to": "m1",
            "noteZh": "Cordis Service，不是 TS interface。",
            "factRef": "F2"
          },
          {
            "id": "ma2",
            "label": "提供方激活",
            "from": "m1",
            "to": "m2",
            "noteZh": "Consumer 通过 ctx 键注入。",
            "factRef": "F1"
          },
          {
            "id": "ma3",
            "label": "附加策略或适配器",
            "from": "m2",
            "to": "m3",
            "noteZh": "能力事件无导入循环。",
            "factRef": "F5"
          },
          {
            "id": "ma4",
            "label": "切换执行世界",
            "from": "m3",
            "to": "m4",
            "noteZh": "文件系统与进程提供方一并指向远程沙箱。",
            "factRef": "F4"
          },
          {
            "id": "ma5",
            "label": "按新组合重新装配",
            "from": "m4",
            "to": "m1",
            "noteZh": "同一 Service Definition 下挂载新提供方。",
            "factRef": "F6"
          }
        ],
        "goalStateIds": [
          "m4"
        ]
      }
    },
    {
      "id": "sm-s3",
      "act": "转",
      "template": "T2",
      "title": "按目标选 ctx 键",
      "summary": "把模型、工具、shell、文件系统与沙箱目标映射到扩展键。",
      "bullets": [
        "schema 自动加入提示词组装。",
        "会话差异用 isolate realm。"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F11"
      ],
      "docAnchor": "sm-d3",
      "body": {
        "title": "按修改目标选扩展键",
        "controls": [
          {
            "id": "target",
            "label": "修改目标",
            "options": [
              "模型提供方",
              "面向模型的能力",
              "shell 执行",
              "文件系统访问或策略",
              "限制启动进程"
            ]
          },
          {
            "id": "scope",
            "label": "作用域",
            "options": [
              "全局",
              "单会话或单 agent"
            ]
          }
        ],
        "rules": [
          {
            "id": "sr1",
            "when": {
              "target": "模型提供方",
              "scope": "全局"
            },
            "available": true,
            "resultZh": "在 ctx.llm 上注册适配器。",
            "actionZh": "使用 LlmAdapter 注册路径。",
            "factRef": "F9"
          },
          {
            "id": "sr2",
            "when": {
              "target": "面向模型的能力",
              "scope": "全局"
            },
            "available": true,
            "resultZh": "在 ctx.tools 上注册，schema 加入提示词组装。",
            "actionZh": "调用 ctx.tools.register。",
            "factRef": "F9"
          },
          {
            "id": "sr3",
            "when": {
              "target": "shell 执行",
              "scope": "全局"
            },
            "available": true,
            "resultZh": "注册 ctx.shell 后端，本地后端通过 ctx.subprocess spawn 进程。",
            "actionZh": "按平台选择后端实现。",
            "factRef": "F10"
          },
          {
            "id": "sr4",
            "when": {
              "target": "文件系统访问或策略",
              "scope": "全局"
            },
            "available": true,
            "resultZh": "注册 ctx.fs 提供方或监听 fs/* 事件。",
            "actionZh": "按读写策略挂载守卫。",
            "factRef": "F10"
          },
          {
            "id": "sr5",
            "when": {
              "target": "限制启动进程",
              "scope": "全局"
            },
            "available": true,
            "resultZh": "使用 ctx.sandbox 后端，消费方在启动前包装 argv。",
            "actionZh": "配置沙箱策略。",
            "factRef": "F10"
          },
          {
            "id": "sr6",
            "when": {
              "target": "面向模型的能力",
              "scope": "单会话或单 agent"
            },
            "available": true,
            "resultZh": "组装带 isolate realm 的 agent preset，或在该 agent.ctx 注册。",
            "actionZh": "把服务行设为 isolate realm。",
            "factRef": "F11"
          },
          {
            "id": "sr7",
            "when": {
              "target": "模型提供方",
              "scope": "单会话或单 agent"
            },
            "available": true,
            "resultZh": "可通过 agent preset 的 isolate realm 限定服务行。",
            "actionZh": "在会话创建时指定该 preset。",
            "factRef": "F11"
          },
          {
            "id": "sr8",
            "when": {
              "target": "shell 执行",
              "scope": "单会话或单 agent"
            },
            "available": true,
            "resultZh": "使用 agent preset 的 isolate realm 或 agent.ctx。",
            "actionZh": "限定注册到单个 agent。",
            "factRef": "F11"
          },
          {
            "id": "sr9",
            "when": {
              "target": "文件系统访问或策略",
              "scope": "单会话或单 agent"
            },
            "available": true,
            "resultZh": "通过 agent preset 或 agent.ctx 限定注册。",
            "actionZh": "按会话能力集合装配。",
            "factRef": "F11"
          },
          {
            "id": "sr10",
            "when": {
              "target": "限制启动进程",
              "scope": "单会话或单 agent"
            },
            "available": true,
            "resultZh": "每会话策略解析由 sandbox 子系统承载。",
            "actionZh": "按会话选择沙箱后端。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "sm-s4",
      "act": "合",
      "template": "Q1",
      "title": "seam 定义复核",
      "summary": "三道题核对三角色、规范范例与 Service Definition 形态。",
      "bullets": [
        "以官方架构与术语表为准。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "sm-q1",
            "prompt": "seam 由哪三种角色构成？",
            "options": [
              "Service Definition、Service Provider、Consumer",
              "interface、class、function",
              "tool、prompt、session"
            ],
            "correctIndex": 0,
            "factId": "F1"
          },
          {
            "id": "sm-q2",
            "prompt": "shell seam 的规范范例位于哪个包目录？",
            "options": [
              "packages/shell",
              "packages/llm",
              "packages/session"
            ],
            "correctIndex": 0,
            "factId": "F3"
          },
          {
            "id": "sm-q3",
            "prompt": "Service Definition 能否是 TypeScript interface？",
            "options": [
              "不能，它是 Cordis Service",
              "可以，二者等价",
              "仅沙箱场景可以"
            ],
            "correctIndex": 0,
            "factId": "F2"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "把 TypeScript interface 当作 seam 定义",
      "cause": "seam 的 Service Definition 必须是拥有 ctx.<key> 与词汇类型的 Cordis Service。",
      "firstStep": "按 packages/shell 范例声明服务类，再分别挂载提供方与消费方。",
      "factRefs": [
        "F2",
        "F3"
      ]
    },
    {
      "symptom": "误把某个服务提供方称为 seam",
      "cause": "单一角色不是完整能力。",
      "firstStep": "同时列出 Service Definition、Service Provider 与 Consumer 三角色后再命名 seam。",
      "factRefs": [
        "F1",
        "F6"
      ]
    },
    {
      "symptom": "会话间能力串扰",
      "cause": "注册未限定作用域且未使用 isolate realm。",
      "firstStep": "组装带 isolate realm 服务行的 agent preset，或把注册限定到单个 agent.ctx。",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "quiz": [
    {
      "question": "切换远程沙箱为何能一并迁移 Bash、PTY 与 LSP",
      "answer": "文件系统与进程提供方共享同一个执行世界，指向远程沙箱后这些消费方随之一并迁移。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "能力事件解决了什么问题",
      "answer": "无需导入循环即可向某个 seam 附加策略与适配器。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "subagent seam 有哪些不同实现",
      "answer": "同一接口之后从新建子 agent 到把轮次委派给另一个产品均可实现。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "如何查看完整能力图",
      "answer": "参考官方 capability-seams 文档中的能力 seam 图与子系统服务清单。",
      "factRefs": [
        "F7",
        "F8"
      ]
    }
  ],
  "faq": [
    {
      "question": "哪个 ctx 键用于注册模型适配器？",
      "answer": "ctx.llm",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "ctx.shell 本地后端通过哪个服务 spawn 进程？",
      "answer": "ctx.subprocess",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "能力事件的主要用途是什么？",
      "answer": "无导入循环地附加策略与适配器",
      "factRefs": [
        "F5"
      ]
    }
  ]
};
