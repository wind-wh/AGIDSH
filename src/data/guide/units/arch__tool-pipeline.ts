import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/tool-pipeline",
    "section": "arch",
    "slug": "tool-pipeline",
    "canonical": "/dsharness-guide/arch/tool-pipeline/",
    "title": "工具目录与工具调用执行流水线",
    "titleTag": "工具目录与工具调用执行流水线 - AGIDSH",
    "description": "依据官方工具执行流水线与工具目录文档，说明 tool/call 与 tool/result 日志、三个瀑布与单调守卫、一次性审批、文件系统意图守卫、结果快照规范化与 PTC 子调用边界。",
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
      "text": "ctx.tools.execute() 负责原始批次解析、调度、取消和 Session 调用与结果日志；选中的根注册表只提供调用可以运行的条目。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F2",
      "text": "共享调用流水线顺序为 tools/pre-execute 瀑布、单调守卫、tools/execute 瀑布与 tools/post-execute 瀑布；三个瀑布均可转换调用，定义拥有的 projectContent 在后置策略之前安装准备好的内容。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F3",
      "text": "Session 事件 tool/call 在执行前记录，UI 同时呈现 pending card；tools/pre-execute 承载钩子、权限与沙箱，可返回 deny、ask 或 allow。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F4",
      "text": "单调守卫只可 deny 或 abstain，identity 受保护；ctx.approval 在单调守卫之前处理一次性询问，缺席或无法应答时按拒绝处理，不得重新排序的所有者策略仍作为已注册守卫。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F5",
      "text": "tools/execute 瀑布以 around dispatch 方式承载超时、重试与指标，并包裹已注册工具的 execute() 主体；工具主体执行时通过 fs/write-intent 或 fs/edit-intent 触发 tool-fs 变更守卫。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F6",
      "text": "工具主体可写出工具自有会话事件，如 todo/write、fs/observed、hook/invoked、hook/result 与 tool/ptc-dispatch；projectContent 准备文本与图片，tools/post-execute 可执行 accept、block、replace 或 add context。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F7",
      "text": "注册表对候选结果进行无损快照；快照失败先规范化为 isError，再由可见定义中已随快照固定的 finalizeContent 回调强制执行同步且仅限内容的不变式，随后 tools/result 观察不可变且可由 JSON 无损表示的结果。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F8",
      "text": "Session 事件 tool/result 是单一面向模型的结果；批次记录完所有 tool/result 后，活动批次的 additionalContexts 按 FIFO 作为 user/message 注入，随后呈现 UI completed card。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F9",
      "text": "文件系统先读后编辑检查位于 tool-fs 之下，通过 fs/* 事件实现；通用前置与后置 waterfall 承载钩子与审批策略，无需工具与某个策略服务耦合。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F10",
      "text": "PTC mode 将保留的 run_code 传输与序列化子调用都送入流水线；子调用携带父级 token、记录 tool/ptc-dispatch、把拒绝呈现为有约束力的驳回，并省略 additionalContexts。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-execution-pipeline.zh.md",
      "sourcePath": "docs/tool-execution-pipeline.zh.md",
      "blobSha": "fdc411c75181b33066f6a408dfa744cb1692e3bc"
    },
    {
      "id": "F11",
      "text": "core/tools 提供作用域化的工具注册表与带把关的执行流水线，对应 ctx.tools；工具 schema 由 system-prompt 组装并加入模型请求。",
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
      "id": "F12",
      "text": "ctx.tools.register() 接受原始 JSON Schema ToolDefinition，MCP 来源的工具即由此到达；defineTool 是第一方工具使用的类型化辅助函数，定义在 adding-a-tool 指南中。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/extension-cookbook.zh.md",
      "sourcePath": "docs/cookbook/extension-cookbook.zh.md",
      "blobSha": "f4fb0599e773bf87722a0a8e89e2b791400bf10a"
    }
  ],
  "quickFacts": [
    {
      "label": "执行入口",
      "value": "ctx.tools.execute()",
      "factRef": "F1"
    },
    {
      "label": "前置瀑布",
      "value": "tools/pre-execute",
      "factRef": "F2"
    },
    {
      "label": "环绕瀑布",
      "value": "tools/execute",
      "factRef": "F5"
    },
    {
      "label": "后置瀑布",
      "value": "tools/post-execute",
      "factRef": "F2"
    },
    {
      "label": "最终通知",
      "value": "tools/result",
      "factRef": "F7"
    },
    {
      "label": "最终日志",
      "value": "tool/call → tool/result",
      "factRef": "F3"
    }
  ],
  "doc": [
    {
      "id": "tp-d1",
      "heading": "流水线顺序与职责",
      "conclusionZh": "前置策略、单调守卫、环绕执行与后置变换按顺序串联，循环本身无需改动。",
      "appliesLine": "追踪一次工具调用从模型输出到结果落盘。",
      "steps": [
        "执行前记录 tool/call 并呈现 pending card。",
        "依次通过 tools/pre-execute、单调守卫、tools/execute 与 tools/post-execute。",
        "经 finalizeContent 与 tools/result 写出单一 tool/result 事件。"
      ],
      "boundaries": [
        "tools/pre-execute 可返回 deny、ask 或 allow。",
        "三个瀑布都能转换调用。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F7"
      ]
    },
    {
      "id": "tp-d2",
      "heading": "审批、沙箱与文件系统守卫",
      "conclusionZh": "审批先于单调守卫一次性处理，文件系统先读后编辑检查位于 tool-fs 之下。",
      "appliesLine": "分析权限拒绝、审批询问与文件写入拦截。",
      "steps": [
        "在 tools/pre-execute 中挂载钩子、权限与沙箱策略。",
        "ctx.approval 在单调守卫之前处理询问，缺席或无法应答按拒绝。",
        "tool-fs 变更经 fs/write-intent 与 fs/edit-intent 守卫，先读后编辑由 fs/* 事件实现。"
      ],
      "boundaries": [
        "单调守卫只可 deny 或 abstain，identity 受保护。",
        "不可重排的所有者策略仍作为已注册守卫。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F9"
      ]
    },
    {
      "id": "tp-d3",
      "heading": "结果规范化与 PTC 子调用",
      "conclusionZh": "快照失败规范化为 isError，PTC 子调用复用同一流水线但省略 additionalContexts。",
      "appliesLine": "编写后置策略、结果审计或 PTC 传输。",
      "steps": [
        "用 tools/post-execute 做 accept、block、replace 或 add context。",
        "注册表对候选结果做无损快照，再经 finalizeContent 与 tools/result。",
        "PTC 子调用携带父级 token 并记录 tool/ptc-dispatch。"
      ],
      "boundaries": [
        "批次 additionalContexts 按 FIFO 注入 user/message。",
        "PTC 子调用省略 additionalContexts 以保持调用与结果相邻。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F10"
      ]
    }
  ],
  "screens": [
    {
      "id": "tp-s1",
      "act": "起",
      "template": "T3",
      "title": "流水线节点归类",
      "summary": "把把关、执行与结算节点按阶段分组。",
      "bullets": [
        "tool/call 先于执行落盘。",
        "tools/result 观察冻结结果。"
      ],
      "factRefs": [
        "F3",
        "F7"
      ],
      "docAnchor": "tp-d1",
      "body": {
        "title": "流水线节点归类",
        "groups": [
          {
            "id": "gate",
            "label": "把关与决策"
          },
          {
            "id": "exec",
            "label": "执行与内容"
          },
          {
            "id": "settle",
            "label": "结算与日志"
          }
        ],
        "items": [
          {
            "id": "pk1",
            "label": "tools/pre-execute 与单调守卫",
            "groupId": "gate"
          },
          {
            "id": "pk2",
            "label": "ctx.approval 一次性询问",
            "groupId": "gate"
          },
          {
            "id": "pk3",
            "label": "fs/write-intent 与 fs/edit-intent",
            "groupId": "exec"
          },
          {
            "id": "pk4",
            "label": "工具主体 execute()",
            "groupId": "exec"
          },
          {
            "id": "pk5",
            "label": "projectContent 与 tools/post-execute",
            "groupId": "exec"
          },
          {
            "id": "pk6",
            "label": "finalizeContent 与 tools/result",
            "groupId": "settle"
          },
          {
            "id": "pk7",
            "label": "Session 事件 tool/call 与 tool/result",
            "groupId": "settle"
          }
        ]
      }
    },
    {
      "id": "tp-s2",
      "act": "承",
      "template": "T1",
      "title": "一次调用的顺序",
      "summary": "从原始批次到单一面向模型的 tool/result。",
      "bullets": [
        "三个瀑布均可转换调用。",
        "拒绝时工具主体跳过。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3"
      ],
      "docAnchor": "tp-d1",
      "body": {
        "title": "工具调用执行流水线",
        "initialStateId": "p0",
        "states": [
          {
            "id": "p0",
            "label": "工具调用进入 execute()",
            "desc": "解析原始批次与选中根注册表。"
          },
          {
            "id": "p1",
            "label": "记录 tool/call",
            "desc": "执行前落盘并呈现待处理卡片。"
          },
          {
            "id": "p2",
            "label": "tools/pre-execute",
            "desc": "钩子、权限与沙箱决策。"
          },
          {
            "id": "p3",
            "label": "ctx.approval 与单调守卫",
            "desc": "一次性询问、deny 或 abstain。"
          },
          {
            "id": "p4",
            "label": "tools/execute 与工具主体",
            "desc": "超时、重试、指标与 execute()。"
          },
          {
            "id": "p5",
            "label": "projectContent 与 tools/post-execute",
            "desc": "准备内容并做后置变换。"
          },
          {
            "id": "p6",
            "label": "finalizeContent 与 tool/result",
            "desc": "不可变结果落盘并通知 UI。"
          }
        ],
        "actions": [
          {
            "id": "pa1",
            "label": "开始执行批次",
            "from": "p0",
            "to": "p1",
            "noteZh": "先记录 tool/call。",
            "factRef": "F1"
          },
          {
            "id": "pa2",
            "label": "进入前置瀑布",
            "from": "p1",
            "to": "p2",
            "noteZh": "三个瀑布均可转换调用。",
            "factRef": "F2"
          },
          {
            "id": "pa3",
            "label": "前置放行",
            "from": "p2",
            "to": "p3",
            "noteZh": "询问先于单调守卫。",
            "factRef": "F4"
          },
          {
            "id": "pa4",
            "label": "守卫允许",
            "from": "p3",
            "to": "p4",
            "noteZh": "环绕分发包裹工具主体。",
            "factRef": "F5"
          },
          {
            "id": "pa5",
            "label": "主体返回或抛错",
            "from": "p4",
            "to": "p5",
            "noteZh": "projectContent 安装准备好的文本与图片。",
            "factRef": "F6"
          },
          {
            "id": "pa6",
            "label": "后置与规范化完成",
            "from": "p5",
            "to": "p6",
            "noteZh": "finalizeContent 后写单一 tool/result。",
            "factRef": "F7"
          },
          {
            "id": "pa7",
            "label": "拒绝或审批未通过",
            "from": "p2",
            "to": "p6",
            "noteZh": "工具主体跳过，结果仍经 projectContent 与后置流程。",
            "factRef": "F3"
          },
          {
            "id": "pa8",
            "label": "守卫拒绝",
            "from": "p3",
            "to": "p6",
            "noteZh": "identity 受保护，调用被阻断。",
            "factRef": "F4"
          }
        ],
        "goalStateIds": [
          "p6"
        ]
      }
    },
    {
      "id": "tp-s3",
      "act": "转",
      "template": "T2",
      "title": "策略挂钩位置",
      "summary": "按关注点与是否可重排选择扩展点。",
      "bullets": [
        "单调守卫不可放宽拒绝。",
        "tools/result 仅作观察。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F6",
        "F7"
      ],
      "docAnchor": "tp-d2",
      "body": {
        "title": "按策略类型选扩展点",
        "controls": [
          {
            "id": "stage",
            "label": "策略关注点",
            "options": [
              "权限与钩子",
              "单调最终拒绝",
              "超时重试与指标",
              "结果变换或附加上下文",
              "观察不可变最终结果"
            ]
          },
          {
            "id": "order",
            "label": "是否可重排",
            "options": [
              "可重排",
              "不可重排"
            ]
          }
        ],
        "rules": [
          {
            "id": "pr1",
            "when": {
              "stage": "权限与钩子",
              "order": "可重排"
            },
            "available": true,
            "resultZh": "使用 tools/pre-execute waterfall 返回类型化决策。",
            "actionZh": "可返回 deny、ask 或 allow。",
            "factRef": "F2"
          },
          {
            "id": "pr2",
            "when": {
              "stage": "单调最终拒绝",
              "order": "不可重排"
            },
            "available": true,
            "resultZh": "使用 ctx.tools.guard() 注册单调守卫，只可 deny 或 abstain。",
            "actionZh": "identity 受保护。",
            "factRef": "F4"
          },
          {
            "id": "pr3",
            "when": {
              "stage": "超时重试与指标",
              "order": "可重排"
            },
            "available": true,
            "resultZh": "用 tools/execute 包裹核心分发。",
            "actionZh": "仅 exec.signal 可替换。",
            "factRef": "F5"
          },
          {
            "id": "pr4",
            "when": {
              "stage": "结果变换或附加上下文",
              "order": "可重排"
            },
            "available": true,
            "resultZh": "使用 tools/post-execute waterfall。",
            "actionZh": "可执行 accept、block、replace 或 add context。",
            "factRef": "F6"
          },
          {
            "id": "pr5",
            "when": {
              "stage": "观察不可变最终结果",
              "order": "不可重排"
            },
            "available": true,
            "resultZh": "使用 tools/result 同步通知观察冻结结果。",
            "actionZh": "不可修改结果。",
            "factRef": "F7"
          },
          {
            "id": "pr6",
            "when": {
              "stage": "观察不可变最终结果",
              "order": "可重排"
            },
            "available": false,
            "resultZh": "tools/result 是受限观察点，不做变换。",
            "actionZh": "需要变换时改用 tools/post-execute。",
            "factRef": "F7"
          },
          {
            "id": "pr7",
            "when": {
              "stage": "权限与钩子",
              "order": "不可重排"
            },
            "available": true,
            "resultZh": "不可重排的所有者策略作为已注册单调守卫。",
            "actionZh": "使用 ctx.tools.guard()。",
            "factRef": "F4"
          },
          {
            "id": "pr8",
            "when": {
              "stage": "超时重试与指标",
              "order": "不可重排"
            },
            "available": true,
            "resultZh": "环绕分发关注点仍挂在 tools/execute。",
            "actionZh": "围绕核心分发包裹超时与指标。",
            "factRef": "F5"
          },
          {
            "id": "pr9",
            "when": {
              "stage": "结果变换或附加上下文",
              "order": "不可重排"
            },
            "available": false,
            "resultZh": "结果变换属于可重排后置 waterfall。",
            "actionZh": "改用 tools/post-execute。",
            "factRef": "F6"
          },
          {
            "id": "pr10",
            "when": {
              "stage": "单调最终拒绝",
              "order": "可重排"
            },
            "available": false,
            "resultZh": "单调拒绝不可被后续策略放宽。",
            "actionZh": "使用 ctx.tools.guard()。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "tp-s4",
      "act": "合",
      "template": "Q1",
      "title": "顺序与语义复核",
      "summary": "四道题检查调用日志、守卫语义、审批位置与环绕瀑布。",
      "bullets": [
        "以官方工具执行流水线图为准。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "tp-q1",
            "prompt": "哪个事件在工具执行前先记录？",
            "options": [
              "tool/call",
              "tool/result",
              "tools/result"
            ],
            "correctIndex": 0,
            "factId": "F3"
          },
          {
            "id": "tp-q2",
            "prompt": "单调守卫允许哪些行为？",
            "options": [
              "deny 或 abstain",
              "allow、ask 或 deny",
              "任意替换结果"
            ],
            "correctIndex": 0,
            "factId": "F4"
          },
          {
            "id": "tp-q3",
            "prompt": "ctx.approval 在流水线中的相对位置是什么？",
            "options": [
              "在单调守卫之前",
              "在 finalizeContent 之后",
              "在工具主体内部"
            ],
            "correctIndex": 0,
            "factId": "F4"
          },
          {
            "id": "tp-q4",
            "prompt": "哪个瀑布承载超时、重试与指标？",
            "options": [
              "tools/execute",
              "tools/pre-execute",
              "tools/result"
            ],
            "correctIndex": 0,
            "factId": "F5"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "工具被拒绝后没有 tool/result 记录",
      "cause": "未按流水线完成 projectContent、finalizeContent 与最终结算。",
      "firstStep": "拒绝分支仍需经过 projectContent、post-execute、finalizeContent 与 tools/result，写出单一面向模型结果。",
      "factRefs": [
        "F3",
        "F7"
      ]
    },
    {
      "symptom": "后置策略拿到的是可修改的可变对象",
      "cause": "误在 tools/result 阶段尝试改写结果。",
      "firstStep": "结果变换放在 tools/post-execute，tools/result 仅观察不可变且 JSON 无损表示的最终结果。",
      "factRefs": [
        "F6",
        "F7"
      ]
    },
    {
      "symptom": "PTC 子调用污染父批次上下文",
      "cause": "子调用注入了 additionalContexts。",
      "firstStep": "PTC 子调用应携带父级 token、记录 tool/ptc-dispatch 并省略 additionalContexts。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "quiz": [
    {
      "question": "ctx.tools.execute() 承担什么职责",
      "answer": "负责原始批次解析、调度、取消与 Session 调用及结果日志，选中的根注册表只提供条目。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "通用前置与后置 waterfall 为什么能跨工具系列",
      "answer": "钩子与审批策略挂在流水线上，工具无需与某个策略服务耦合。",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "MCP 工具如何进入注册表",
      "answer": "ctx.tools.register() 接受原始 JSON Schema ToolDefinition，MCP 来源工具由此到达；第一方工具使用 defineTool。",
      "factRefs": [
        "F12"
      ]
    },
    {
      "question": "快照失败如何处理",
      "answer": "先规范化为 isError，再由已随快照固定的 finalizeContent 回调强制执行同步且仅限内容的不变式。",
      "factRefs": [
        "F7"
      ]
    }
  ],
  "faq": [
    {
      "question": "tools/execute 瀑布采用哪种分发方式？",
      "answer": "around dispatch",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "文件系统先读后编辑检查位于哪个包之下？",
      "answer": "tool-fs",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "批次 additionalContexts 按什么顺序注入？",
      "answer": "FIFO 的 user/message",
      "factRefs": [
        "F8"
      ]
    }
  ]
};
