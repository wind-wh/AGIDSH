import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/services-events",
    "section": "develop",
    "slug": "services-events",
    "canonical": "/dsharness-guide/develop/services-events/",
    "title": "服务提供与事件分发",
    "titleTag": "服务提供与事件分发 - AGIDSH",
    "description": "依据 0.4.1-alpha.1 服务与事件文档、Cordis 入门及本地 C4 取证，说明注入与 Service 提供、服务隔离与消失恢复、四种事件分发契约，以及 Cordis 事件与持久化会话事件的分层边界。",
    "level": "B",
    "sectionTitleZh": "插件开发与生态",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "Harness 内置服务包括 tools、llm、agents，它们是挂载在 ctx 上的命名能力；插件声明 export const inject = ['tools'] 后，apply 执行时 ctx.tools 已就绪。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/service.zh.md",
      "sourcePath": "docs/user/develop/framework/service.zh.md",
      "blobSha": "b275c3d200fb50b1fab0e762d0154477c7ca4447"
    },
    {
      "id": "F2",
      "text": "提供服务可用 Service 基类：export default class MetricsService extends Service { static inject = ['llm']; constructor(ctx) { super(ctx, 'metrics') } record(event, value) {} }；用 declare module '@deepseek-ai/cordis' 的 interface Context 声明合并补齐 ctx.metrics 类型。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/service.zh.md",
      "sourcePath": "docs/user/develop/framework/service.zh.md",
      "blobSha": "b275c3d200fb50b1fab0e762d0154477c7ca4447"
    },
    {
      "id": "F3",
      "text": "可选依赖不写 inject，改用 ctx.get('metrics') 在使用点做可选调用；若必需服务在运行期消失，依赖它的插件自动 dispose，服务恢复后自动重新加载。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/service.zh.md",
      "sourcePath": "docs/user/develop/framework/service.zh.md",
      "blobSha": "b275c3d200fb50b1fab0e762d0154477c7ca4447"
    },
    {
      "id": "F4",
      "text": "cordis.yml 支持服务隔离：cordis-plugin-group 设 group: true 与 isolate: { shell: true }，两组各自配置不同 timeoutMs 的 Bash 提供方，插件看到各自组内的实例。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/service.zh.md",
      "sourcePath": "docs/user/develop/framework/service.zh.md",
      "blobSha": "b275c3d200fb50b1fab0e762d0154477c7ca4447"
    },
    {
      "id": "F5",
      "text": "Cordis 事件模式包括 emit 广播（同步忽略返回值）、bail 短路（首个不是 null 或 undefined 的返回值终止）、serial 顺序等待异步并在首个 bail 值终止、waterfall 流水线（监听器必须调用 next() 传递下游）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/events.zh.md",
      "sourcePath": "docs/user/develop/framework/events.zh.md",
      "blobSha": "8fcba598a80d177a5d9dfd0ddbe0d5501b501ec9"
    },
    {
      "id": "F6",
      "text": "事件通过 TypeScript 声明合并获得类型安全：declare module '@deepseek-ai/cordis' { interface Events { 'my-plugin/ready': (payload: { id: string }) => void } }，声明合并不生成运行时接线。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/events.zh.md",
      "sourcePath": "docs/user/develop/framework/events.zh.md",
      "blobSha": "8fcba598a80d177a5d9dfd0ddbe0d5501b501ec9"
    },
    {
      "id": "F7",
      "text": "Cordis 事件遵循 namespace/action 命名，例如 agent/pre-step、agent/request-finish、tools/result、session/event；turn/*、step/*、tool/call、tool/result 与 compaction/* 是持久化会话事件类型，观察它们要监听 session/event 并检查 event.type。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/events.zh.md",
      "sourcePath": "docs/user/develop/framework/events.zh.md",
      "blobSha": "8fcba598a80d177a5d9dfd0ddbe0d5501b501ec9"
    },
    {
      "id": "F8",
      "text": "官方日志插件示例 ctx.on('tools/result', (exec, result)) 打印工具名与参数，并将 result.content 中 type 为 text 的块拼接截取前 100 字符；ctx.on 监听器也是 effect，插件卸载时自动移除。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/events.zh.md",
      "sourcePath": "docs/user/develop/framework/events.zh.md",
      "blobSha": "8fcba598a80d177a5d9dfd0ddbe0d5501b501ec9"
    },
    {
      "id": "F9",
      "text": "Cordis 入门给出五个核心概念与分发模式表：emit 与 bail 不 await，parallel 并发 await 无返回值，serial 按序 await 有返回值，waterfall 不 await 有返回值；分发模式是事件公开约定的一部分。",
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
      "id": "F10",
      "text": "ctx.waterfall 是环绕中间件，监听器接收 (...args, next)，调用 next() 执行下游并包装返回值，不调用即短路；仅当监听器必须在普通注册之前运行时才使用 prepend: true。",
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
      "id": "F11",
      "text": "本地运行验证同时验证服务提供、事件分发与依赖注入：输出 [w3metrics] event={\"from\":\"provider\"}、effect armed、service ready、record tool_call=1、[w3consumer] inject ready，收尾输出 effect cleanup。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/framework/service.zh.md",
      "sourcePath": "docs/user/develop/framework/service.zh.md",
      "blobSha": "b275c3d200fb50b1fab0e762d0154477c7ca4447",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c4_service_events.log",
      "imageKey": "w3-service-events"
    },
    {
      "id": "F12",
      "text": "ctx.emit 同步分发且忽略返回值，当轮到某监听器时仍注册的监听器都会执行，同步错误最终合并为 AggregateError 抛出；ctx.serial 依次等待监听器直到首个 bail 值。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-api/events.zh.md",
      "sourcePath": "docs/cordis-api/events.zh.md",
      "blobSha": "8f8827fe408adbed27526144a57a5831dd101f50"
    }
  ],
  "quickFacts": [
    {
      "label": "服务访问",
      "value": "ctx.tools、ctx.llm、ctx.agents + inject",
      "factRef": "F1"
    },
    {
      "label": "提供服务",
      "value": "extends Service 并 super(ctx, 'metrics')",
      "factRef": "F2"
    },
    {
      "label": "可选依赖",
      "value": "省略 inject，用 ctx.get('metrics')?.",
      "factRef": "F3"
    },
    {
      "label": "C4 实测",
      "value": "event、service ready、inject ready、cleanup",
      "factRef": "F11"
    },
    {
      "label": "事件四模式",
      "value": "emit、bail、serial、waterfall",
      "factRef": "F5"
    },
    {
      "label": "waterfall 义务",
      "value": "必须调用 next()，否则短路流水线",
      "factRef": "F10"
    },
    {
      "label": "命名空间",
      "value": "Cordis 事件用 namespace/action",
      "factRef": "F7"
    },
    {
      "label": "会话事件",
      "value": "监听 session/event 检查 event.type",
      "factRef": "F7"
    }
  ],
  "doc": [
    {
      "id": "provide-consume",
      "heading": "服务的提供、注入与隔离",
      "conclusionZh": "服务是 ctx 上的命名能力，inject 表达必需依赖，isolate 允许同一服务名在不同插件组指向不同实例。",
      "appliesLine": "适用：0.4.1-alpha.1 插件间能力调用与分组隔离",
      "steps": [
        "先用 export const inject = ['tools'] 消费已有服务，apply 中直接使用 ctx.tools。",
        "对外提供服务时用 Service 子类，在构造函数调用 super(ctx, 'metrics')，并用 declare module 补齐 Context 类型。",
        "可选依赖改用 ctx.get('metrics')；需要两个不同配置的同类服务时用 cordis-plugin-group 加 isolate。"
      ],
      "boundaries": [
        "必需服务消失时消费方自动 dispose，服务恢复后重新加载。",
        "ctx.set 只能覆盖已提供服务；未提供的名字要先经 provide 建立。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4"
      ],
      "images": [
        {
          "imageKey": "w3-service-events",
          "alt": "C4 实机日志：服务、事件与注入"
        }
      ]
    },
    {
      "id": "dispatch-modes",
      "heading": "四种事件分发模式与 next 义务",
      "conclusionZh": "emit 广播、bail 短路、serial 顺序等待、waterfall 环绕包装，分发模式属于事件约定。",
      "appliesLine": "适用：扩展点、策略判定与流水线加工",
      "steps": [
        "观察型扩展用 ctx.emit 与 ctx.on，返回值被忽略。",
        "裁决型扩展用 ctx.bail（同步）或 ctx.serial（异步等待），首个不是 null 或 undefined 的返回值终止后续监听器。",
        "包装型扩展用 ctx.waterfall，监听器必须调用 next()，否则短路整个流水线。"
      ],
      "boundaries": [
        "emit 同步执行且在各监听器轮次仍注册时都会运行，同步错误合并为 AggregateError。",
        "仅当监听器必须在普通注册之前运行时使用 prepend: true。"
      ],
      "factRefs": [
        "F5",
        "F9",
        "F10",
        "F12"
      ]
    },
    {
      "id": "two-event-planes",
      "heading": "Cordis 事件与会话事件两层命名",
      "conclusionZh": "Cordis 事件用 namespace/action 直接监听，持久化会话事件类型要通过 session/event 的 event.type 过滤。",
      "appliesLine": "适用：工具结果日志与会话审计",
      "steps": [
        "监听 Cordis 事件 tools/result，回调取 (exec, result) 组装调用与结果日志。",
        "需要 turn/*、step/*、tool/call、tool/result 或 compaction/* 时改监听 session/event。",
        "用 declare module 的 interface Events 为自定义事件声明类型。"
      ],
      "boundaries": [
        "tools/result 与 tool/result 分属两层，不能互换监听。",
        "ctx.on 监听器是 effect，卸载时自动移除。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8"
      ],
      "relatedUrl": "/dsharness-guide/develop/tools/"
    }
  ],
  "screens": [
    {
      "id": "se-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "先分清服务与事件各自的用法",
      "summary": "直接能力调用走服务方法，观察与拦截扩展走事件分发。",
      "bullets": [
        "服务通过 inject 等待就绪。",
        "事件模式是声明的一部分。"
      ],
      "factRefs": [
        "F1",
        "F9"
      ],
      "docAnchor": "provide-consume",
      "body": {
        "questions": [
          {
            "id": "se-q1-a",
            "prompt": "插件声明 export const inject = ['tools'] 的直接效果是什么？",
            "options": [
              "apply 执行时 ctx.tools 已就绪",
              "自动注册一个名为 tools 的工具",
              "跳过插件卸载清理"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方保证 inject 声明的服务全部就绪后执行 apply。"
          },
          {
            "id": "se-q1-b",
            "prompt": "Cordis 入门总结的实践规则中，拦截与策略优先用什么？",
            "options": [
              "事件",
              "硬编码常量",
              "全局环境变量"
            ],
            "correctIndex": 0,
            "factId": "F9",
            "explanation": "入门文档明确拦截和策略优先使用事件，直接能力调用优先使用服务方法。"
          }
        ]
      }
    },
    {
      "id": "se-t5-c4",
      "act": "起",
      "template": "T5",
      "title": "C4 实机日志五处热点",
      "summary": "日志按时间顺序给出事件触发、effect 托管、服务就绪、方法调用与消费注入。",
      "bullets": [
        "收尾行确认 effect cleanup。",
        "进程使用独立 DSH_HOME 与高端口。"
      ],
      "factRefs": [
        "F11"
      ],
      "docAnchor": "provide-consume",
      "body": {
        "title": "C4 实机日志 · 服务提供、事件分发与依赖注入",
        "imageKey": "w3-service-events",
        "alt": "C4 实机日志 · 服务提供、事件分发与依赖注入",
        "points": [
          {
            "id": "se-p1",
            "n": 1,
            "label": "事件触发",
            "x": 30,
            "y": 20,
            "text": "[w3metrics] event={\"from\":\"provider\"}，提供方发出事件。",
            "factRef": "F11"
          },
          {
            "id": "se-p2",
            "n": 2,
            "label": "effect 托管",
            "x": 30,
            "y": 40,
            "text": "[w3metrics] effect armed，手动资源交给框架托管。",
            "factRef": "F11"
          },
          {
            "id": "se-p3",
            "n": 3,
            "label": "服务就绪",
            "x": 30,
            "y": 60,
            "text": "[w3metrics] service ready 与 record tool_call=1。",
            "factRef": "F11"
          },
          {
            "id": "se-p4",
            "n": 4,
            "label": "消费注入",
            "x": 34,
            "y": 80,
            "text": "[w3consumer] inject ready，消费方等到服务后才执行 apply。",
            "factRef": "F11"
          }
        ]
      }
    },
    {
      "id": "se-t2-modes",
      "act": "承",
      "template": "T2",
      "title": "按交互契约选择分发模式",
      "summary": "观察、裁决、顺序等待与环绕包装对应四种方法，返回值与 await 语义各不相同。",
      "bullets": [
        "waterfall 不调用 next 即短路。",
        "serial 等待异步监听器。"
      ],
      "factRefs": [
        "F5",
        "F9",
        "F10",
        "F12"
      ],
      "docAnchor": "dispatch-modes",
      "body": {
        "title": "分发模式选择",
        "controls": [
          {
            "id": "goal",
            "label": "扩展意图",
            "options": [
              "observe",
              "decide",
              "transform"
            ]
          },
          {
            "id": "async",
            "label": "监听器是否需要 await",
            "options": [
              "sync",
              "async"
            ]
          }
        ],
        "rules": [
          {
            "id": "se-r1",
            "when": {
              "goal": "observe",
              "async": "sync"
            },
            "available": true,
            "resultZh": "ctx.emit 同步广播，忽略返回值。",
            "actionZh": "ctx.on('namespace/action', handler) 观察即可。",
            "factRef": "F5"
          },
          {
            "id": "se-r2",
            "when": {
              "goal": "decide",
              "async": "sync"
            },
            "available": true,
            "resultZh": "ctx.bail 顺序执行，首个不是 null 或 undefined 的返回值终止。",
            "actionZh": "放行时返回 null 或 undefined。",
            "factRef": "F5"
          },
          {
            "id": "se-r3",
            "when": {
              "goal": "decide",
              "async": "async"
            },
            "available": true,
            "resultZh": "ctx.serial 依次等待监听器，首个 bail 值终止后续。",
            "actionZh": "返回 Promise 并等待裁决。",
            "factRef": "F12"
          },
          {
            "id": "se-r4",
            "when": {
              "goal": "transform",
              "async": "sync"
            },
            "available": true,
            "resultZh": "ctx.waterfall 是环绕中间件，监听器必须调用 next()。",
            "actionZh": "接收下游返回值后包装再返回。",
            "factRef": "F10"
          },
          {
            "id": "se-r5",
            "when": {
              "goal": "transform",
              "async": "async"
            },
            "available": true,
            "resultZh": "ctx.waterfall 同样适用，await next() 后加工返回值。",
            "actionZh": "不调用 next() 会短路整条流水线。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "se-t1-service",
      "act": "承",
      "template": "T1",
      "title": "服务消失与恢复的注入流转",
      "summary": "必需服务消失时消费方自动 dispose，服务恢复后重新加载。",
      "bullets": [
        "C4 演示了服务就绪与 inject ready。",
        "PENDING 是合法等待状态。"
      ],
      "factRefs": [
        "F3",
        "F11"
      ],
      "docAnchor": "provide-consume",
      "body": {
        "title": "服务可用性流转",
        "initialStateId": "se-s0",
        "states": [
          {
            "id": "se-s0",
            "label": "消费方等待服务",
            "desc": "inject 未满足，保持 PENDING。"
          },
          {
            "id": "se-s1",
            "label": "提供方 service ready",
            "desc": "ctx.provide 后服务就绪。"
          },
          {
            "id": "se-s2",
            "label": "消费方 inject ready",
            "desc": "apply 执行并调用服务方法。"
          },
          {
            "id": "se-s3",
            "label": "提供方卸载",
            "desc": "服务在运行期消失。"
          },
          {
            "id": "se-s4",
            "label": "消费方自动 dispose",
            "desc": "effect cleanup 后等待服务恢复。"
          }
        ],
        "actions": [
          {
            "id": "se-a1",
            "label": "提供方就绪",
            "from": "se-s0",
            "to": "se-s1",
            "noteZh": "C4 输出 service ready。",
            "factRef": "F11"
          },
          {
            "id": "se-a2",
            "label": "依赖满足",
            "from": "se-s1",
            "to": "se-s2",
            "noteZh": "C4 输出 inject ready。",
            "factRef": "F11"
          },
          {
            "id": "se-a3",
            "label": "提供方被替换",
            "from": "se-s2",
            "to": "se-s3",
            "noteZh": "服务暂时不可用。",
            "factRef": "F3"
          },
          {
            "id": "se-a4",
            "label": "消费方自动卸载",
            "from": "se-s3",
            "to": "se-s4",
            "noteZh": "递归清理注册并等待恢复。",
            "factRef": "F3"
          },
          {
            "id": "se-a5",
            "label": "新提供方就绪",
            "from": "se-s4",
            "to": "se-s1",
            "noteZh": "服务恢复后重新加载消费方。",
            "factRef": "F3"
          }
        ],
        "goalStateIds": [
          "se-s2"
        ]
      }
    },
    {
      "id": "se-t3-layers",
      "act": "转",
      "template": "T3",
      "title": "把事件名按所属层归类",
      "summary": "直接监听 namespace/action 的 Cordis 事件与会话事件类型分属两层。",
      "bullets": [
        "同名近义不等于同一层。",
        "会话事件通过 event.type 过滤。"
      ],
      "factRefs": [
        "F7",
        "F8"
      ],
      "docAnchor": "two-event-planes",
      "body": {
        "title": "事件层归类",
        "groups": [
          {
            "id": "cordis",
            "label": "Cordis 事件"
          },
          {
            "id": "persisted",
            "label": "持久化会话事件类型"
          }
        ],
        "items": [
          {
            "id": "se-i1",
            "label": "tools/result",
            "groupId": "cordis"
          },
          {
            "id": "se-i2",
            "label": "agent/pre-step",
            "groupId": "cordis"
          },
          {
            "id": "se-i3",
            "label": "session/event",
            "groupId": "cordis"
          },
          {
            "id": "se-i4",
            "label": "tool/call",
            "groupId": "persisted"
          },
          {
            "id": "se-i5",
            "label": "turn/* 与 step/*",
            "groupId": "persisted"
          },
          {
            "id": "se-i6",
            "label": "compaction/*",
            "groupId": "persisted"
          }
        ]
      }
    },
    {
      "id": "se-t4-traps",
      "act": "转",
      "template": "T4",
      "title": "服务与事件相关的四类现场",
      "summary": "把未激活、误监听、覆盖失败与缺失 next 分开定位。",
      "bullets": [
        "先辨明事件层再查监听器。",
        "waterfall 不调用 next 是设计内的短路。"
      ],
      "factRefs": [
        "F3",
        "F7",
        "F10"
      ],
      "docAnchor": "dispatch-modes",
      "body": {
        "title": "现场分诊",
        "scenarios": [
          {
            "id": "se-c1",
            "title": "情形一：监听 tool/result 始终收不到回调",
            "symptom": "事件名看起来和工具结果一致，却没有输出。",
            "factRef": "F7",
            "options": [
              {
                "label": "tool/result 是会话事件类型，改监听 Cordis 的 tools/result 或 session/event",
                "correct": true,
                "explain": "官方明确两层命名不能互换。"
              },
              {
                "label": "把监听器改成同步函数即可",
                "correct": false,
                "explain": "同步与否不改变事件层归属。"
              }
            ]
          },
          {
            "id": "se-c2",
            "title": "情形二：waterfall 下游监听器全部没有被调用",
            "symptom": "只有第一个包装层生效。",
            "factRef": "F10",
            "options": [
              {
                "label": "检查上游监听器是否遗漏 next()；不调用会按设计短路流水线",
                "correct": true,
                "explain": "waterfall 监听器必须调用 next() 传递给下游。"
              },
              {
                "label": "把事件改成 emit 就能让下游执行",
                "correct": false,
                "explain": "emit 没有包装链，且不会返回加工结果。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "se-t2-isolate",
      "act": "转",
      "template": "T2",
      "title": "服务隔离下的实例选择",
      "summary": "同一服务名在两组 isolate 中解析到不同实例，组外不受影响。",
      "bullets": [
        "isolate 针对指定服务名。",
        "组内提供方与消费方共享同一标签。"
      ],
      "factRefs": [
        "F4"
      ],
      "docAnchor": "provide-consume",
      "body": {
        "title": "分组隔离推演",
        "controls": [
          {
            "id": "group",
            "label": "调用方所在组",
            "options": [
              "group-a",
              "group-b",
              "root"
            ]
          },
          {
            "id": "service",
            "label": "读取的服务",
            "options": [
              "shell"
            ]
          }
        ],
        "rules": [
          {
            "id": "se-r6",
            "when": {
              "group": "group-a",
              "service": "shell"
            },
            "available": true,
            "resultZh": "解析 group-a 的 Bash 实例，使用组内配置的 timeoutMs。",
            "actionZh": "plugin-a 与 plugin-b 的 shell 配置互不影响。",
            "factRef": "F4"
          },
          {
            "id": "se-r7",
            "when": {
              "group": "group-b",
              "service": "shell"
            },
            "available": true,
            "resultZh": "解析 group-b 的 Bash 实例，使用另一份 timeoutMs。",
            "actionZh": "同一服务名指向不同实现。",
            "factRef": "F4"
          },
          {
            "id": "se-r8",
            "when": {
              "group": "root",
              "service": "shell"
            },
            "available": true,
            "resultZh": "根上下文保留原有服务实例，不受两组 isolate 影响。",
            "actionZh": "isolate 创建有作用域的子上下文，不修改父上下文。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "se-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对事件与注入语义",
      "summary": "三道题覆盖服务恢复、waterfall 义务与事件双层命名。",
      "bullets": [
        "C4 日志与官方事件文档可互证。"
      ],
      "factRefs": [
        "F3",
        "F7",
        "F10"
      ],
      "docAnchor": "two-event-planes",
      "body": {
        "questions": [
          {
            "id": "se-fq1",
            "prompt": "必需服务在运行期消失后，依赖它的插件会怎样？",
            "options": [
              "自动 dispose，待服务恢复后重新加载",
              "继续运行并缓存旧对象",
              "整个进程立刻退出"
            ],
            "correctIndex": 0,
            "factId": "F3",
            "explanation": "服务教程写明依赖方自动卸载并在服务恢复后重新加载。"
          },
          {
            "id": "se-fq2",
            "prompt": "ctx.waterfall 的监听器不调用 next() 会发生什么？",
            "options": [
              "下游流水线被短路，这是拦截逻辑的设计内行为",
              "自动调用下游一次",
              "抛出 AggregateError"
            ],
            "correctIndex": 0,
            "factId": "F10",
            "explanation": "Cordis 入门明确不调用 next() 直接返回即短路。"
          },
          {
            "id": "se-fq3",
            "prompt": "要观察持久化的 compaction/* 会话事件，应如何处理？",
            "options": [
              "监听 session/event 并检查 event.type",
              "直接监听 compaction/*",
              "读取 cordis.yml"
            ],
            "correctIndex": 0,
            "factId": "F7",
            "explanation": "官方明确这些是会话事件类型而非同名 Cordis 事件。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "插件一直停在 PENDING，没有执行 apply",
      "cause": "inject 声明的必需服务尚未由任何提供方提供，PENDING 是合法等待状态。",
      "firstStep": "核对提供方是否加载；可用 ctx.registry.values() 枚举 fiber 状态诊断。",
      "factRefs": [
        "F1",
        "F3"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "waterfall 下游监听器没有任何日志",
      "cause": "上游监听器返回时未调用 next()，按设计短路了整条流水线。",
      "firstStep": "检查每个协作式监听器是否 await next() 并向下游传递返回值。",
      "factRefs": [
        "F5",
        "F10"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "提供自定义服务的类形态需要继承哪个基类？",
      "answer": "Service",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "C4 实机日志中消费方就绪行是哪一条？",
      "answer": "[w3consumer] inject ready",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "哪种事件分发模式要求监听器必须调用 next()？",
      "answer": "waterfall",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "监听持久化会话事件类型的正确入口是？",
      "answer": "session/event 并检查 event.type",
      "factRefs": [
        "F7"
      ]
    }
  ],
  "faq": [
    {
      "question": "C4 日志是否调用真实模型 API？",
      "answer": "没有。C4 在独立 DSH_HOME 与回环端口下加载服务提供方、事件触发方与消费方三个最小插件，验证 provide、emit、inject 与 effect cleanup，token 已脱敏。",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "ctx.get('metrics') 与 inject = ['metrics'] 的差别是什么？",
      "answer": "inject 是必需依赖，服务未就绪时插件等待并在服务消失时自动 dispose；省略 inject 改用 ctx.get('metrics') 做可选调用，用于服务缺席也能工作的场景。",
      "factRefs": [
        "F3"
      ]
    }
  ]
};
