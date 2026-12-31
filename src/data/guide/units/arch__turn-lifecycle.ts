import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/turn-lifecycle",
    "section": "arch",
    "slug": "turn-lifecycle",
    "canonical": "/dsharness-guide/arch/turn-lifecycle/",
    "title": "Agent Loop 循环与一轮对话执行流程",
    "titleTag": "Agent Loop 循环与一轮对话执行流程 - AGIDSH",
    "description": "依据官方智能体轮次与步骤生命周期时序图，说明输入领取、提示词准入决策、请求构造与流式结算、错误重试、工具执行流水线以及轮次停止检查点的完整顺序。",
    "level": "A",
    "sectionTitleZh": "运行机制与架构",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "一个步骤是一次模型请求加上它调用的工具；一个轮次包含零个或多个步骤，在领取首条输入之前打开，并在不再欠下任何工作时关闭。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F2",
      "text": "turn/*、step/*、system/message、user/message、assistant/message、assistant/attempt 与 tool/* 是持久会话事件；其余是分属三个事件域的实时扩展点。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F3",
      "text": "followup(content) 发出 agent/inbox/spliced 与 agent/inbox/inserted，排队工作唤醒驱动器后先记录 agent/status running，再写入 turn/start。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F4",
      "text": "驱动器领取待处理的下一步输入与一条排队消息，发出 agent/inbox/spliced 纯删除与 agent/inbox/claimed，并把根的条目捕获为该步骤的 ToolStep。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F5",
      "text": "system-prompt/assemble 是携带 ToolStep 的 waterfall；随后 agent/pre-step waterfall 返回权威的 reject 或 enter(messages) 决策，若被拒绝、首批为空或 pre-step 失败，已领取批次仍被移除且已打开轮次不消耗步骤。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F6",
      "text": "接纳并写入 step/start 后，agent/request waterfall 调整控制参数，prepareCall(config, signal) 绑定适配器；任一异步阶段取消都不提交系统候选与已接纳用户消息。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F7",
      "text": "同步准入阶段按序写入 system/message、逐条 user/message，以及按需写入 request/header 与 request/context；随后从日志派生并冻结模型历史。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F8",
      "text": "绑定后的 prepareCall 经 llm/stream waterfall 发送，产生 StreamChunk* 与进程本地 agent/assistant-stream chunk*；最终发出 assistant/message 或 assistant/attempt 与 committed end 帧。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F9",
      "text": "assistant/message 记录每次没有被 agent/request-finish 监听器重试的成功提供方调用，并嵌入精确紧凑带时间 stream，空内容不进入派生历史；失败、重试、取消或 stream error attempt 到达 settlement 且无 surface message 时记录为 assistant/attempt。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F10",
      "text": "请求结算时进入 agent/request-finish waterfall，监听器可返回重试动作或保留默认结局；重试在仍打开的步骤内准备并协调同一已渲染组装结果，不重复 pre-step 或用户消息准入，未重试的失败请求以原始错误结束该步骤。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F11",
      "text": "工具调用按 executionMode 分类，经有序 pre、并发 execute、有序 post 的流水线执行，分别记录 tool/call 与 tool/result；步骤以 step/end 结束。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F12",
      "text": "自然停止且下一步收件箱为空时，agent/turn-stopping 作为 serial 终态检查点运行，没有 next()；若仍有下一步输入则领取并再次经过 agent/pre-step。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F13",
      "text": "最后写入 turn/end 并发出 agent/status idle；dsh-compaction-basic 在派生请求前通过 agent/pre-step 处理压力，agent/request-finish 仅用于规范的上下文溢出。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    },
    {
      "id": "F14",
      "text": "需要可回放 transcript 数据的 SDK 用户消费 session/event；agent/* 用于队列与状态、提示词拦截、请求构造、steering、继续执行与错误处理的实时协调。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/agent-lifecycle.zh.md",
      "sourcePath": "docs/agent-lifecycle.zh.md",
      "blobSha": "cbb631081d0dd1f473c6e5413d12cf2440f45fc2"
    }
  ],
  "quickFacts": [
    {
      "label": "轮次打开",
      "value": "turn/start",
      "factRef": "F3"
    },
    {
      "label": "步骤开始",
      "value": "step/start",
      "factRef": "F5"
    },
    {
      "label": "提示词组装",
      "value": "system-prompt/assemble",
      "factRef": "F5"
    },
    {
      "label": "准入决策",
      "value": "agent/pre-step",
      "factRef": "F5"
    },
    {
      "label": "流式事件",
      "value": "llm/stream / agent/assistant-stream",
      "factRef": "F8"
    },
    {
      "label": "终态检查点",
      "value": "agent/turn-stopping (serial)",
      "factRef": "F12"
    }
  ],
  "doc": [
    {
      "id": "tl-d1",
      "heading": "轮次、步骤与持久事件",
      "conclusionZh": "一个轮次由零个或多个步骤组成，持久事实全部来自 session/event。",
      "appliesLine": "需要从日志重建对话或排查事件顺序。",
      "steps": [
        "区分 turn/*、step/*、system/message、user/message、assistant/message、assistant/attempt、tool/* 与实时 agent/*。",
        "以 transcript 回放需求消费 session/event。",
        "以队列、状态与拦截需求消费 agent/*。"
      ],
      "boundaries": [
        "agent/assistant-stream 的 chunk frame 是瞬态数据。",
        "进程在 settlement 前硬中断不会留下持久 attempt stream。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F14"
      ]
    },
    {
      "id": "tl-d2",
      "heading": "领取输入与准入决策",
      "conclusionZh": "领取批次后由 agent/pre-step 给出权威决策；拒绝时轮次不消耗步骤。",
      "appliesLine": "编写提示词钩子、steering 或自动上下文注入。",
      "steps": [
        "在 agent/pre-step waterfall 中接纳、改写或拒绝已领取消息。",
        "通过包装 next() 的监听器保留 startsRequestSeries 声明。",
        "enter 决策可设置 startsRequestSeries 记录新的 request/header。"
      ],
      "boundaries": [
        "首次领取被拒绝或为空时关闭不含步骤的持久轮次。",
        "策略监听拥有决策权时可以不调用 next()。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5"
      ]
    },
    {
      "id": "tl-d3",
      "heading": "请求构造与错误恢复",
      "conclusionZh": "取消不提交任何候选消息，重试复用同一已渲染组装结果。",
      "appliesLine": "排查请求取消、上下文溢出与流式失败。",
      "steps": [
        "在 step/start 后经 agent/request 调整控制参数并 prepareCall。",
        "同步准入写入 system/message 与 user/message，再从日志派生冻结历史。",
        "结算时进入 agent/request-finish waterfall，决定重试或保留默认结局。"
      ],
      "boundaries": [
        "压缩在派生请求前通过 agent/pre-step 处理压力，agent/request-finish 仅用于规范的上下文溢出。",
        "重试不重复 pre-step 或用户消息准入。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F10",
        "F13"
      ]
    },
    {
      "id": "tl-d4",
      "heading": "工具、停止与收尾",
      "conclusionZh": "工具批次按 pre、execute、post 三段执行，最后经 serial 检查点关闭轮次。",
      "appliesLine": "核对工具结果记录与轮次结束条件。",
      "steps": [
        "按 executionMode 分类工具调用并执行有序 pre、并发 execute、有序 post。",
        "写入 tool/call 与 tool/result，再写入 step/end。",
        "自然停止且无下一步输入时执行 agent/turn-stopping，最后写入 turn/end 与 agent/status idle。"
      ],
      "boundaries": [
        "agent/turn-stopping 是 serial 事件，没有 next()。",
        "仍有下一步输入时重新领取并再次经过 agent/pre-step。"
      ],
      "factRefs": [
        "F11",
        "F12"
      ]
    }
  ],
  "screens": [
    {
      "id": "tl-s1",
      "act": "起",
      "template": "T3",
      "title": "持久事实与实时协调",
      "summary": "把 session/event 与 agent/* 事件按回放用途分组。",
      "bullets": [
        "持久事件来自日志。",
        "实时事件负责队列与拦截。"
      ],
      "factRefs": [
        "F2",
        "F14"
      ],
      "docAnchor": "tl-d1",
      "body": {
        "title": "持久事实与实时协调",
        "groups": [
          {
            "id": "persist",
            "label": "session/event 持久事件"
          },
          {
            "id": "live",
            "label": "agent/* 实时协调"
          }
        ],
        "items": [
          {
            "id": "tk1",
            "label": "turn/start 与 turn/end",
            "groupId": "persist"
          },
          {
            "id": "tk2",
            "label": "step/start 与 step/end",
            "groupId": "persist"
          },
          {
            "id": "tk3",
            "label": "system/message 与 user/message",
            "groupId": "persist"
          },
          {
            "id": "tk4",
            "label": "assistant/message 与 assistant/attempt",
            "groupId": "persist"
          },
          {
            "id": "tk5",
            "label": "tool/call 与 tool/result",
            "groupId": "persist"
          },
          {
            "id": "tk6",
            "label": "agent/inbox/claimed 与 agent/status",
            "groupId": "live"
          },
          {
            "id": "tk7",
            "label": "agent/pre-step 与 agent/request",
            "groupId": "live"
          },
          {
            "id": "tk8",
            "label": "agent/assistant-stream 与 agent/turn-stopping",
            "groupId": "live"
          }
        ]
      }
    },
    {
      "id": "tl-s2",
      "act": "承",
      "template": "T1",
      "title": "一轮对话的状态机",
      "summary": "从 idle 到 turn/end 的主干与拒绝、重试、继续分支。",
      "bullets": [
        "pre-step 拒绝可零步骤关闭轮次。",
        "工具完成后若有输入则回到 pre-step。",
        "失败重试在打开步骤内进行。"
      ],
      "factRefs": [
        "F5",
        "F10",
        "F12"
      ],
      "docAnchor": "tl-d1",
      "body": {
        "title": "轮次与步骤状态机",
        "initialStateId": "l0",
        "states": [
          {
            "id": "l0",
            "label": "idle 等待输入",
            "desc": "agent/status idle。"
          },
          {
            "id": "l1",
            "label": "turn/start 与领取",
            "desc": "等待队列唤醒并领取下一步输入。"
          },
          {
            "id": "l2",
            "label": "agent/pre-step 准入",
            "desc": "waterfall 给出 reject 或 enter。"
          },
          {
            "id": "l3",
            "label": "step/start 与请求准入",
            "desc": "prepareCall 后写入 system 与 user 消息。"
          },
          {
            "id": "l4",
            "label": "llm/stream 与 settlement",
            "desc": "产出 assistant/message 或 assistant/attempt。"
          },
          {
            "id": "l5",
            "label": "工具流水线与 step/end",
            "desc": "tool/call 与 tool/result 成对记录。"
          },
          {
            "id": "l6",
            "label": "agent/turn-stopping 与 turn/end",
            "desc": "serial 检查点后回到 idle。"
          }
        ],
        "actions": [
          {
            "id": "la1",
            "label": "followup 排队唤醒",
            "from": "l0",
            "to": "l1",
            "noteZh": "记录 turn/start 与 agent/inbox/claimed。",
            "factRef": "F3"
          },
          {
            "id": "la2",
            "label": "开始准入",
            "from": "l1",
            "to": "l2",
            "noteZh": "捕获 ToolStep 并组装提示词。",
            "factRef": "F4"
          },
          {
            "id": "la3",
            "label": "enter 决策",
            "from": "l2",
            "to": "l3",
            "noteZh": "写入 step/start 并准备调用。",
            "factRef": "F5"
          },
          {
            "id": "la4",
            "label": "流式请求",
            "from": "l3",
            "to": "l4",
            "noteZh": "从日志派生并冻结模型历史。",
            "factRef": "F7"
          },
          {
            "id": "la5",
            "label": "分派模型提出的工具调用",
            "from": "l4",
            "to": "l5",
            "noteZh": "ordered pre、concurrent execute、ordered post。",
            "factRef": "F11"
          },
          {
            "id": "la6",
            "label": "无待处理步骤输入",
            "from": "l5",
            "to": "l6",
            "noteZh": "serial 检查点后关闭轮次。",
            "factRef": "F12"
          },
          {
            "id": "la7",
            "label": "回到空闲",
            "from": "l6",
            "to": "l0",
            "noteZh": "写入 turn/end 与 agent/status idle。",
            "factRef": "F13"
          },
          {
            "id": "la8",
            "label": "首轮被拒绝",
            "from": "l2",
            "to": "l6",
            "noteZh": "已打开轮次不消耗步骤直接关闭。",
            "factRef": "F5"
          },
          {
            "id": "la9",
            "label": "仍有下一步输入",
            "from": "l5",
            "to": "l2",
            "noteZh": "领取下一批并再次经过 pre-step。",
            "factRef": "F12"
          },
          {
            "id": "la10",
            "label": "流式请求失败",
            "from": "l4",
            "to": "l3",
            "noteZh": "在打开步骤内重试同一组装结果。",
            "factRef": "F10"
          }
        ],
        "goalStateIds": [
          "l0",
          "l6"
        ]
      }
    },
    {
      "id": "tl-s3",
      "act": "承",
      "template": "T2",
      "title": "扩展点分发语义",
      "summary": "区分瀑布式决策、serial 终态检查点与普通观察。",
      "bullets": [
        "waterfall 需 next() 委托。",
        "serial 没有 next()。"
      ],
      "factRefs": [
        "F5",
        "F10",
        "F12"
      ],
      "docAnchor": "tl-d2",
      "body": {
        "title": "事件分发模式与决策",
        "controls": [
          {
            "id": "evt",
            "label": "扩展点",
            "options": [
              "agent/pre-step",
              "agent/request-finish",
              "agent/turn-stopping",
              "tools/pre-execute"
            ]
          },
          {
            "id": "act",
            "label": "监听器动作",
            "options": [
              "调用 next / 返回决策",
              "不调用 next 短路",
              "只观察状态"
            ]
          }
        ],
        "rules": [
          {
            "id": "tr1",
            "when": {
              "evt": "agent/pre-step",
              "act": "调用 next / 返回决策"
            },
            "available": true,
            "resultZh": "waterfall 委托下游并可改写消息或设置 startsRequestSeries。",
            "actionZh": "包装器通过 { ...decision, messages } 保留声明。",
            "factRef": "F5"
          },
          {
            "id": "tr2",
            "when": {
              "evt": "agent/pre-step",
              "act": "不调用 next 短路"
            },
            "available": true,
            "resultZh": "策略监听拥有权威决策权，可直接 reject 或 enter。",
            "actionZh": "首次领取被拒绝时轮次不含步骤关闭。",
            "factRef": "F5"
          },
          {
            "id": "tr3",
            "when": {
              "evt": "agent/turn-stopping",
              "act": "只观察状态"
            },
            "available": true,
            "resultZh": "serial 事件按序执行且没有 next()，用于终态检查点。",
            "actionZh": "可通过 steering 触发下一步。",
            "factRef": "F12"
          },
          {
            "id": "tr4",
            "when": {
              "evt": "agent/request-finish",
              "act": "调用 next / 返回决策"
            },
            "available": true,
            "resultZh": "waterfall 返回重试动作或保留默认结局。",
            "actionZh": "在打开步骤内重试同一渲染组装结果；不重试时保留默认结局。",
            "factRef": "F10"
          },
          {
            "id": "tr5",
            "when": {
              "evt": "tools/pre-execute",
              "act": "调用 next / 返回决策"
            },
            "available": true,
            "resultZh": "有序 pre 阶段按 waterfall 执行权限与钩子策略。",
            "actionZh": "放行后进入并发 execute。",
            "factRef": "F11"
          },
          {
            "id": "tr6",
            "when": {
              "evt": "agent/turn-stopping",
              "act": "不调用 next 短路"
            },
            "available": false,
            "resultZh": "serial 事件不存在 next() 参数。",
            "actionZh": "使用 serial 语义直接参与终态检查。",
            "factRef": "F12"
          }
        ]
      }
    },
    {
      "id": "tl-s4",
      "act": "转",
      "template": "T4",
      "title": "请求与取消分诊",
      "summary": "对失败重试、异步取消与 transcript 回放三类问题分流。",
      "bullets": [
        "取消不提交任何候选消息。"
      ],
      "factRefs": [
        "F6",
        "F10",
        "F14"
      ],
      "docAnchor": "tl-d3",
      "body": {
        "title": "生命周期分诊",
        "scenarios": [
          {
            "id": "tc1",
            "title": "流式请求失败后重试",
            "symptom": "agent/request-finish 被触发。",
            "factRef": "F10",
            "options": [
              {
                "label": "在打开步骤内准备并协调同一渲染组装结果，不重复 pre-step 与用户消息准入",
                "correct": true,
                "explain": "官方时序图规定在打开步骤内重试。"
              },
              {
                "label": "重新打开一个新轮次并重复 pre-step",
                "correct": false,
                "explain": "重试保留组装结果与 ToolStep。"
              }
            ]
          },
          {
            "id": "tc2",
            "title": "取消发生在异步准入阶段",
            "symptom": "用户在 prepareCall 或准入过程中取消。",
            "factRef": "F6",
            "options": [
              {
                "label": "不提交系统候选与已接纳用户消息",
                "correct": true,
                "explain": "任一异步阶段取消都不提交两者。"
              },
              {
                "label": "先写 system/message 再回滚",
                "correct": false,
                "explain": "同步准入使用已准备好的调用能力。"
              }
            ]
          },
          {
            "id": "tc3",
            "title": "SDK 需要可回放 transcript",
            "symptom": "应按哪种事件源实现回放？",
            "factRef": "F14",
            "options": [
              {
                "label": "消费 session/event 的持久 settlement",
                "correct": true,
                "explain": "agent/* 是实时协调接口，chunk frame 为瞬态。"
              },
              {
                "label": "消费 agent/assistant-stream 的 chunk frame",
                "correct": false,
                "explain": "瞬态 frame 不构成持久回放事实。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "tl-s5",
      "act": "转",
      "template": "T2",
      "title": "准入决策分支",
      "summary": "比较 agent/pre-step 的 reject、enter 与包装 next() 三种写法。",
      "bullets": [
        "包装器保留 startsRequestSeries。",
        "拒绝时批次仍被移除。"
      ],
      "factRefs": [
        "F4",
        "F5"
      ],
      "docAnchor": "tl-d2",
      "body": {
        "title": "agent/pre-step 决策",
        "controls": [
          {
            "id": "mode",
            "label": "监听器形态",
            "options": [
              "策略监听直接返回",
              "包装 next() 委托",
              "仅观察不返回决策"
            ]
          },
          {
            "id": "batch",
            "label": "首批消息",
            "options": [
              "非空",
              "为空"
            ]
          }
        ],
        "rules": [
          {
            "id": "tl-r1",
            "when": {
              "mode": "策略监听直接返回",
              "batch": "非空"
            },
            "available": true,
            "resultZh": "返回权威 reject 或 enter(messages)。",
            "actionZh": "决定本步骤是否进入。",
            "factRef": "F5"
          },
          {
            "id": "tl-r2",
            "when": {
              "mode": "包装 next() 委托",
              "batch": "非空"
            },
            "available": true,
            "resultZh": "保留下游消息与 startsRequestSeries 声明。",
            "actionZh": "通过 { ...decision, messages } 返回。",
            "factRef": "F5"
          },
          {
            "id": "tl-r3",
            "when": {
              "mode": "仅观察不返回决策",
              "batch": "非空"
            },
            "available": false,
            "resultZh": "该事件为 waterfall，观察型监听必须委托 next()。",
            "actionZh": "补上 next() 调用。",
            "factRef": "F5"
          },
          {
            "id": "tl-r4",
            "when": {
              "mode": "策略监听直接返回",
              "batch": "为空"
            },
            "available": false,
            "resultZh": "首批为空时轮次不含步骤关闭。",
            "actionZh": "检查领取与消息重写逻辑。",
            "factRef": "F5"
          },
          {
            "id": "tl-r5",
            "when": {
              "mode": "包装 next() 委托",
              "batch": "为空"
            },
            "available": false,
            "resultZh": "首次领取为空等同拒绝。",
            "actionZh": "关闭不含步骤的持久轮次。",
            "factRef": "F5"
          },
          {
            "id": "tl-r6",
            "when": {
              "mode": "仅观察不返回决策",
              "batch": "为空"
            },
            "available": false,
            "resultZh": "未委托将中断 waterfall 决策链。",
            "actionZh": "补上 next() 后重新领取。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "tl-s6",
      "act": "合",
      "template": "Q1",
      "title": "主干事件复核",
      "summary": "四道题覆盖事件分类、serial 语义、轮次定义与拒绝分支。",
      "bullets": [
        "以官方 Agent 生命周期时序图为准。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F5",
        "F12"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "tl-q1",
            "prompt": "哪一类事件是持久会话事件？",
            "options": [
              "step/start",
              "agent/pre-step",
              "agent/assistant-stream"
            ],
            "correctIndex": 0,
            "factId": "F2"
          },
          {
            "id": "tl-q2",
            "prompt": "agent/turn-stopping 是什么分发模式？",
            "options": [
              "serial，没有 next()",
              "waterfall，必须调用 next()",
              "parallel"
            ],
            "correctIndex": 0,
            "factId": "F12"
          },
          {
            "id": "tl-q3",
            "prompt": "一个轮次包含多少个步骤？",
            "options": [
              "零个或多个",
              "固定一个",
              "固定两个"
            ],
            "correctIndex": 0,
            "factId": "F1"
          },
          {
            "id": "tl-q4",
            "prompt": "首次 agent/pre-step 被拒绝时会发生什么？",
            "options": [
              "已打开轮次不消耗步骤直接关闭",
              "自动重试三次",
              "跳过准入继续执行"
            ],
            "correctIndex": 0,
            "factId": "F5"
          }
        ]
      }
    },
    {
      "id": "tl-s7",
      "act": "承",
      "template": "T3",
      "title": "请求准入写入序列",
      "summary": "同步准入先写系统增量与用户消息，再派生冻结历史。",
      "bullets": [
        "取消发生在任一异步阶段均不提交。",
        "每次尝试刷新运行时事实并派生历史。"
      ],
      "factRefs": [
        "F6",
        "F7"
      ],
      "docAnchor": "tl-d3",
      "body": {
        "title": "请求提交前的准入序列",
        "groups": [
          {
            "id": "sync",
            "label": "同步写入"
          },
          {
            "id": "freeze",
            "label": "冻结与发送"
          }
        ],
        "items": [
          {
            "id": "rk1",
            "label": "system/message 按序逐节点协调",
            "groupId": "sync"
          },
          {
            "id": "rk2",
            "label": "user/message 逐条写入已接纳消息",
            "groupId": "sync"
          },
          {
            "id": "rk3",
            "label": "request/header 与 request/context 按需写入",
            "groupId": "sync"
          },
          {
            "id": "rk4",
            "label": "从日志派生并冻结模型历史",
            "groupId": "freeze"
          },
          {
            "id": "rk5",
            "label": "llm/stream waterfall 发送绑定调用",
            "groupId": "freeze"
          }
        ]
      }
    },
    {
      "id": "tl-s8",
      "act": "转",
      "template": "T3",
      "title": "流式 settlement 归类",
      "summary": "区分成功 assistant/message 与失败 assistant/attempt 的持久边界。",
      "bullets": [
        "硬中断前无持久 attempt stream。",
        "实时 chunk frame 为瞬态。"
      ],
      "factRefs": [
        "F8",
        "F9"
      ],
      "docAnchor": "tl-d3",
      "body": {
        "title": "流式结算的两种持久结果",
        "groups": [
          {
            "id": "ok",
            "label": "成功结算"
          },
          {
            "id": "err",
            "label": "失败或异常结算"
          }
        ],
        "items": [
          {
            "id": "sk1",
            "label": "assistant/message 嵌入紧凑带时间 stream",
            "groupId": "ok"
          },
          {
            "id": "sk2",
            "label": "空内容不进入派生历史",
            "groupId": "ok"
          },
          {
            "id": "sk3",
            "label": "agent/assistant-stream committed end",
            "groupId": "ok"
          },
          {
            "id": "sk4",
            "label": "assistant/attempt 记录失败、重试、取消与 stream error",
            "groupId": "err"
          },
          {
            "id": "sk5",
            "label": "无 surface message 时写入 attempt stream",
            "groupId": "err"
          }
        ]
      }
    },
    {
      "id": "tl-s9",
      "act": "转",
      "template": "Q1",
      "title": "工具流水线复核",
      "summary": "核对工具调用日志与三段执行顺序。",
      "bullets": [
        "按 executionMode 分类。"
      ],
      "factRefs": [
        "F11"
      ],
      "docAnchor": "tl-d4",
      "body": {
        "questions": [
          {
            "id": "tl-qt1",
            "prompt": "工具调用日志的顺序是什么？",
            "options": [
              "先 tool/call 后 tool/result",
              "只写 tool/result",
              "先 step/end 后 tool/call"
            ],
            "correctIndex": 0,
            "factId": "F11"
          },
          {
            "id": "tl-qt2",
            "prompt": "工具执行三段流水线的并发特征是什么？",
            "options": [
              "有序 pre、并发 execute、有序 post",
              "全程并发",
              "全程串行"
            ],
            "correctIndex": 0,
            "factId": "F11"
          }
        ]
      }
    },
    {
      "id": "tl-s10",
      "act": "合",
      "template": "T2",
      "title": "轮次收尾条件",
      "summary": "按收件箱与停止状态判断是关闭轮次还是继续步骤。",
      "bullets": [
        "轮次在不再欠下任何工作时关闭。"
      ],
      "factRefs": [
        "F1",
        "F12"
      ],
      "docAnchor": "tl-d4",
      "body": {
        "title": "轮次收尾分支",
        "controls": [
          {
            "id": "inbox",
            "label": "下一步收件箱",
            "options": [
              "空",
              "有待领取输入"
            ]
          },
          {
            "id": "stop",
            "label": "自然停止",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "er1",
            "when": {
              "inbox": "空",
              "stop": "yes"
            },
            "available": true,
            "resultZh": "执行 agent/turn-stopping 后写入 turn/end 与 agent/status idle。",
            "actionZh": "轮次结束。",
            "factRef": "F12"
          },
          {
            "id": "er2",
            "when": {
              "inbox": "有待领取输入",
              "stop": "yes"
            },
            "available": true,
            "resultZh": "领取待处理输入并再次经过 agent/pre-step。",
            "actionZh": "继续同一打开轮次。",
            "factRef": "F12"
          },
          {
            "id": "er3",
            "when": {
              "inbox": "空",
              "stop": "no"
            },
            "available": true,
            "resultZh": "仍有欠下工作时继续步骤循环。",
            "actionZh": "等待工具结果或下一步工作。",
            "factRef": "F1"
          },
          {
            "id": "er4",
            "when": {
              "inbox": "有待领取输入",
              "stop": "no"
            },
            "available": true,
            "resultZh": "工作与输入并存，后续领取下一步批次。",
            "actionZh": "在步骤边界领取消息。",
            "factRef": "F12"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "轮次结束但没有 step/start 记录",
      "cause": "首次 agent/pre-step 被拒绝、首批为空或 pre-step 失败。",
      "firstStep": "检查 agent/pre-step waterfall 的权威决策与消息重写结果。",
      "factRefs": [
        "F5"
      ]
    },
    {
      "symptom": "请求取消后日志出现孤立用户消息",
      "cause": "在同步准入之后取消，或误在异步准入阶段提交消息。",
      "firstStep": "确认取消发生在 prepareCall 或准入的异步阶段之前或之中，此时不会提交候选消息。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "symptom": "回放缺少失败尝试的 stream",
      "cause": "进程在 settlement 前硬中断。",
      "firstStep": "核对是否存在 assistant/attempt settlement；硬中断不会留下持久 attempt stream。",
      "factRefs": [
        "F9"
      ]
    },
    {
      "symptom": "在 waterfall 监听中未调用 next() 导致下游不执行",
      "cause": "仅做观察或包装的监听器直接返回而未委托。",
      "firstStep": "在 agent/pre-step、agent/request、agent/request-finish、llm/stream 与 tools/* 监听中调用 next()；仅策略监听拥有短路决策权。",
      "factRefs": [
        "F5",
        "F8"
      ]
    }
  ],
  "quiz": [
    {
      "question": "轮次和步骤如何计数",
      "answer": "一个步骤是一次模型请求加上它调用的工具；一个轮次包含零个或多个步骤。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "上下文压缩挂在哪个扩展点",
      "answer": "dsh-compaction-basic 在派生请求前通过 agent/pre-step 处理压力，agent/request-finish 仅用于规范的上下文溢出。",
      "factRefs": [
        "F13"
      ]
    },
    {
      "question": "SDK 回放应消费哪类事件",
      "answer": "消费 session/event；agent/* 用于队列与状态、拦截、请求构造、steering、继续执行与错误处理。",
      "factRefs": [
        "F14"
      ]
    },
    {
      "question": "agent/turn-stopping 能否包装下游",
      "answer": "不能，它是 serial 事件，没有 next()，作为自然停止且下一步收件箱为空时的终态检查点。",
      "factRefs": [
        "F12"
      ]
    }
  ],
  "faq": [
    {
      "question": "工具调用按哪三段顺序执行？",
      "answer": "有序 pre、并发 execute、有序 post",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "assistant/message 与 assistant/attempt 的区别是什么？",
      "answer": "前者记录没有被 agent/request-finish 监听器重试的成功调用，后者记录失败、重试、取消与 stream error settlement",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "哪一步从日志派生并冻结模型历史？",
      "answer": "系统消息与用户消息准入之后",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "重试是否重复执行 agent/pre-step？",
      "answer": "不重复，保留已渲染组装结果",
      "factRefs": [
        "F10"
      ]
    }
  ]
};
