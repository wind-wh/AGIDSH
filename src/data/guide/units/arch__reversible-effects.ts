import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/reversible-effects",
    "section": "arch",
    "slug": "reversible-effects",
    "canonical": "/dsharness-guide/arch/reversible-effects/",
    "title": "Cordis 可逆效应原理与回滚边界",
    "titleTag": "Cordis 可逆效应原理与回滚边界 - AGIDSH",
    "description": "依据官方 Cordis 入门与生命周期教程，说明 ctx 服务容器与 inject 依赖、effect 与 disposer 契约、五种事件分发模式、Fiber 状态机以及配置热替换时的清理顺序与资源释放边界。",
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
      "text": "Cordis 是 DeepSeek Harness 底层以源码形式 vendored 的插件框架，以 @deepseek-ai/cordis 发布；插件是实现 Service 的对象，可以是带可选 inject 与 apply(ctx) 字段的函数，也可以是 Service 子类。",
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
      "id": "F2",
      "text": "上下文是服务的容器，一个服务占据稳定的 ctx.<key>（如 ctx.tools、ctx.llm、ctx.sessions）；其他插件通过 key 查找服务，不导入具体实现。",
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
      "text": "插件通过 inject 声明服务依赖后等待这些服务就绪才启动；加载顺序由服务依赖表达，而非手动编排启动序列。",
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
      "id": "F4",
      "text": "服务通过 TypeScript 声明合并注册事件名，以 emit、waterfall、parallel、serial 或 bail 分发，分别对应监听者观察、包装、并行扇出、按序执行或停在首个 bail 值。",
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
      "id": "F5",
      "text": "注册是可逆的副作用：提示词片段、工具 schema、适配器、提供方与监听器通过 ctx.effect() 或 ctx.on() 安装，reload 和 teardown 时按预期撤销；不存在需要打补丁的特权内核。",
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
      "id": "F6",
      "text": "ctx.waterfall 是环绕中间件，监听器接收 (...args, next)；调用 next() 执行下游监听器并可包装返回值，不调用 next() 直接返回则短路；仅标注或观察的监听器必须委托。",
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
      "id": "F7",
      "text": "插件可能因修改配置、热重载、显式资源释放或所需服务消失而卸载；通过 Cordis API 建立的注册属于 effect，会在所属插件卸载时撤销；API 之外管理的资源必须包装在 ctx.effect() 中并返回 disposer。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "sourcePath": "docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "blobSha": "877c7dc8bcd088ee21481a7105dd3dd8aab2df28"
    },
    {
      "id": "F8",
      "text": "定时器、连接与 watcher 属于 Cordis 未管理的资源，应在 ctx.effect() 中创建并返回清除函数；effect 主体在加载期间运行，返回的 disposer 在卸载期间运行，无需自行调用。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "sourcePath": "docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "blobSha": "877c7dc8bcd088ee21481a7105dd3dd8aab2df28"
    },
    {
      "id": "F9",
      "text": "ctx.on(event, listener) 的监听器在卸载时移除，ctx.use(child) 的子插件随父插件一同 dispose，服务注册与 ctx.tools.register(...) 返回的 disposer 也附着到调用插件上自动撤销。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "sourcePath": "docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "blobSha": "877c7dc8bcd088ee21481a7105dd3dd8aab2df28"
    },
    {
      "id": "F10",
      "text": "fiber 是每个已加载插件实例的运行时句柄，状态按 PENDING → LOADING → ACTIVE → UNLOADING → DISPOSED 转换，apply 或配置校验抛异常时进入 FAILED；fiber.dispose() 等待全部清理含异步 disposer 完成后才结束。0.4.1-alpha.1 起 UNLOADING 表示正在等待任务结束并执行 disposer，fiber.isLive 仅 LOADING 与 ACTIVE 为真，isReady 仅 ACTIVE 为真，isDisposed 表示释放已开始而非完成，重启前后与释放后 fiber.id 保持不变。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "sourcePath": "docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "blobSha": "877c7dc8bcd088ee21481a7105dd3dd8aab2df28"
    },
    {
      "id": "F11",
      "text": "disposer 按注册顺序的逆序启动，但多个异步 disposer 会并发运行；若拆除步骤有顺序要求，须把它们放在同一个 disposer 中依次等待每步完成。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "sourcePath": "docs/cordis-tutorial/02-lifecycle-and-effects.zh.md",
      "blobSha": "877c7dc8bcd088ee21481a7105dd3dd8aab2df28"
    },
    {
      "id": "F12",
      "text": "每个注册都应有对应的 disposer：要么从 ctx.effect() 返回一个，要么使用 Cordis 提供的辅助方法自动处理；teardown 顺序有要求时把相关工作放在同一个 effect 中。",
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
      "id": "F13",
      "text": "实践规则：把行为封装为插件，工具流水线事件属于 ctx.tools，模型流式输出属于 ctx.llm，实时 agent 协调属于 ctx.agents；拦截与策略优先使用事件，直接能力调用优先使用服务方法。",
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
      "id": "F14",
      "text": "Cordis 框架与基础库以源码 vendored 在 vendor/ 下并以 @deepseek-ai scope 发布，@deepseek-ai/cordis 对应上游 cordis 4.0.0-rc.12；每个 harness 包把框架声明为 peer dependency。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/rescope.zh.md",
      "sourcePath": "docs/rescope.zh.md",
      "blobSha": "eea6485d77f251f5e2aec280b0cb2cda746cc619"
    }
  ],
  "quickFacts": [
    {
      "label": "框架包名",
      "value": "@deepseek-ai/cordis",
      "factRef": "F1"
    },
    {
      "label": "可逆注册",
      "value": "ctx.effect() / ctx.on()",
      "factRef": "F5"
    },
    {
      "label": "分发模式",
      "value": "emit / waterfall / parallel / serial / bail",
      "factRef": "F4"
    },
    {
      "label": "Fiber 终态",
      "value": "DISPOSED / FAILED",
      "factRef": "F10"
    },
    {
      "label": "disposer 顺序",
      "value": "逆序启动，异步并发",
      "factRef": "F11"
    },
    {
      "label": "入口属性",
      "value": "name / inject / apply",
      "factRef": "F1"
    }
  ],
  "doc": [
    {
      "id": "re-d1",
      "heading": "五个核心概念与依赖注入",
      "conclusionZh": "插件通过稳定的 ctx 键与 inject 声明组合关系，加载顺序由服务依赖驱动。",
      "appliesLine": "编写 Cordis 插件或排查插件未激活原因。",
      "steps": [
        "用 name、inject 与 apply(ctx) 定义函数插件，或继承 Service。",
        "通过 ctx.<key> 查找服务，不导入具体实现。",
        "用 inject 声明所需服务，等待就绪后启动。"
      ],
      "boundaries": [
        "函数插件不需要 apply 方法，对象形态才要求 apply。",
        "PENDING 状态通常表示所需服务尚不可用。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F10"
      ]
    },
    {
      "id": "re-d2",
      "heading": "effect 与 disposer 契约",
      "conclusionZh": "每个注册对应一个 disposer，插件卸载时按预期撤销副作用。",
      "appliesLine": "注册定时器、连接、watcher 或自定义监听器。",
      "steps": [
        "优先使用已经是 effect 的内置 API，如 ctx.on、ctx.use 与 ctx.tools.register。",
        "对 Cordis 未管理的资源用 ctx.effect() 包装并返回释放函数。",
        "teardown 顺序有要求时把多步拆除放在同一个 disposer 中依次等待。"
      ],
      "boundaries": [
        "多个异步 disposer 并发运行。",
        "effect 主体在加载期间运行，disposer 在卸载期间运行。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9",
        "F11",
        "F12"
      ]
    },
    {
      "id": "re-d3",
      "heading": "事件分发与 waterfall",
      "conclusionZh": "分发模式是事件公开约定的一部分，waterfall 监听器必须调用 next() 才能委托。",
      "appliesLine": "设计拦截策略或包装下游决策。",
      "steps": [
        "按约定选择 emit、waterfall、parallel、serial 或 bail。",
        "在 waterfall 中通过 next() 接收并包装下游返回值。",
        "仅观察或标注的监听器调用 next()，策略监听在拥有决策权时可短路。"
      ],
      "boundaries": [
        "新事件通过 @mode 标签记录分发模式，供生成目录交叉校验。",
        "仅在监听器必须先于普通注册运行时才使用 prepend: true。"
      ],
      "factRefs": [
        "F4",
        "F6"
      ]
    },
    {
      "id": "re-d4",
      "heading": "fiber 与热替换边界",
      "conclusionZh": "修改配置、热重载、显式释放或服务消失都会使插件卸载并触发 disposer。",
      "appliesLine": "排查配置热替换后旧注册残留或异步清理顺序异常。",
      "steps": [
        "查看 fiber 状态判断插件处于 PENDING、LOADING、ACTIVE、UNLOADING 还是 DISPOSED。",
        "用 fiber.dispose() 等待含异步 disposer 在内的全部清理完成后再退出。",
        "把顺序敏感的拆除步骤收拢到同一个 effect 中。"
      ],
      "boundaries": [
        "apply 或配置校验抛异常会进入 FAILED。",
        "fiber.dispose() 会递归卸载它挂载的所有子插件。"
      ],
      "factRefs": [
        "F10",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "re-s1",
      "act": "起",
      "template": "T3",
      "title": "可逆与需包装资源",
      "summary": "区分内置 API 自动撤销与需自行登记 disposer 的资源。",
      "bullets": [
        "ctx.on 与 ctx.use 已属于 effect。",
        "定时器、连接与 watcher 需自行包装。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9"
      ],
      "docAnchor": "re-d2",
      "body": {
        "title": "可逆与需包装的资源",
        "groups": [
          {
            "id": "auto",
            "label": "内置 API 已属于 effect"
          },
          {
            "id": "wrap",
            "label": "需自行 ctx.effect() 包装"
          }
        ],
        "items": [
          {
            "id": "ek1",
            "label": "ctx.on(event, listener) 监听卸载时移除",
            "groupId": "auto"
          },
          {
            "id": "ek2",
            "label": "ctx.use(child) 子插件随父插件 dispose",
            "groupId": "auto"
          },
          {
            "id": "ek3",
            "label": "服务注册与 ctx.tools.register(...) disposer",
            "groupId": "auto"
          },
          {
            "id": "ek4",
            "label": "setInterval / setTimeout 定时器",
            "groupId": "wrap"
          },
          {
            "id": "ek5",
            "label": "网络连接",
            "groupId": "wrap"
          },
          {
            "id": "ek6",
            "label": "文件系统 watcher",
            "groupId": "wrap"
          }
        ]
      }
    },
    {
      "id": "re-s2",
      "act": "承",
      "template": "T1",
      "title": "Fiber 生命周期状态机",
      "summary": "从 PENDING 到 DISPOSED 的主干与 FAILED 分支。",
      "bullets": [
        "inject 依赖决定启动时机。",
        "dispose 等待异步清理完成。",
        "重声明插件可重新进入 PENDING。"
      ],
      "factRefs": [
        "F3",
        "F10"
      ],
      "docAnchor": "re-d4",
      "body": {
        "title": "Fiber 生命周期与可逆效应",
        "initialStateId": "e0",
        "states": [
          {
            "id": "e0",
            "label": "PENDING 等待 inject",
            "desc": "所需服务尚未就绪。"
          },
          {
            "id": "e1",
            "label": "LOADING 执行 apply",
            "desc": "安装 effect 与事件监听。"
          },
          {
            "id": "e2",
            "label": "ACTIVE 提供服务",
            "desc": "注册生效，参与运行。"
          },
          {
            "id": "e3",
            "label": "UNLOADING 运行 disposer",
            "desc": "配置变更、热重载或显式 dispose。"
          },
          {
            "id": "e4",
            "label": "DISPOSED 全部拆除",
            "desc": "子插件与资源均已撤销。"
          },
          {
            "id": "e5",
            "label": "FAILED 校验或 apply 异常",
            "desc": "异常终止加载。"
          }
        ],
        "actions": [
          {
            "id": "ea1",
            "label": "服务就绪",
            "from": "e0",
            "to": "e1",
            "noteZh": "inject 依赖满足后开始加载。",
            "factRef": "F3"
          },
          {
            "id": "ea2",
            "label": "apply 成功",
            "from": "e1",
            "to": "e2",
            "noteZh": "effect 主体运行并登记 disposer。",
            "factRef": "F8"
          },
          {
            "id": "ea3",
            "label": "apply 或配置校验抛错",
            "from": "e1",
            "to": "e5",
            "noteZh": "进入 FAILED。",
            "factRef": "F10"
          },
          {
            "id": "ea4",
            "label": "配置变化或热重载",
            "from": "e2",
            "to": "e3",
            "noteZh": "disposer 逆序启动。",
            "factRef": "F7"
          },
          {
            "id": "ea5",
            "label": "清理完成",
            "from": "e3",
            "to": "e4",
            "noteZh": "fiber.dispose() 等待异步 disposer 结束。",
            "factRef": "F10"
          },
          {
            "id": "ea6",
            "label": "重新声明插件",
            "from": "e4",
            "to": "e0",
            "noteZh": "新配置下重新进入 PENDING。",
            "factRef": "F7"
          },
          {
            "id": "ea7",
            "label": "所需服务消失",
            "from": "e2",
            "to": "e3",
            "noteZh": "服务依赖变化触发卸载。",
            "factRef": "F7"
          }
        ],
        "goalStateIds": [
          "e4",
          "e5"
        ]
      }
    },
    {
      "id": "re-s2b",
      "act": "承",
      "template": "T3",
      "title": "实践规则的服务归属",
      "summary": "按工具、模型流式与实时协调划分插件职责。",
      "bullets": [
        "拦截与策略优先使用事件。",
        "直接能力调用优先使用服务方法。"
      ],
      "factRefs": [
        "F13"
      ],
      "docAnchor": "re-d3",
      "body": {
        "title": "事件域归属对照",
        "groups": [
          {
            "id": "tool",
            "label": "ctx.tools"
          },
          {
            "id": "llm",
            "label": "ctx.llm"
          },
          {
            "id": "agent",
            "label": "ctx.agents"
          }
        ],
        "items": [
          {
            "id": "dk1",
            "label": "工具流水线事件",
            "groupId": "tool"
          },
          {
            "id": "dk2",
            "label": "工具注册表与执行策略",
            "groupId": "tool"
          },
          {
            "id": "dk3",
            "label": "模型流式输出",
            "groupId": "llm"
          },
          {
            "id": "dk4",
            "label": "模型适配器 seam",
            "groupId": "llm"
          },
          {
            "id": "dk5",
            "label": "实时 agent 协调",
            "groupId": "agent"
          },
          {
            "id": "dk6",
            "label": "活跃 Agent 注册表",
            "groupId": "agent"
          }
        ]
      }
    },
    {
      "id": "re-s3",
      "act": "承",
      "template": "T2",
      "title": "五种事件分发模式",
      "summary": "按观察、包装决策与按序短路三类目标选择分发模式。",
      "bullets": [
        "waterfall 用 next() 环绕委托。",
        "emit 与 parallel 无返回值。"
      ],
      "factRefs": [
        "F4",
        "F6"
      ],
      "docAnchor": "re-d3",
      "body": {
        "title": "分发模式选择",
        "controls": [
          {
            "id": "mode",
            "label": "分发模式",
            "options": [
              "emit",
              "waterfall",
              "parallel",
              "serial",
              "bail"
            ]
          },
          {
            "id": "goal",
            "label": "监听目标",
            "options": [
              "观察",
              "包装决策",
              "按序执行或短路"
            ]
          }
        ],
        "rules": [
          {
            "id": "er1",
            "when": {
              "mode": "emit",
              "goal": "观察"
            },
            "available": true,
            "resultZh": "不 await，按注册顺序观察，无返回值。",
            "actionZh": "用于 session/event 广播类观察。",
            "factRef": "F4"
          },
          {
            "id": "er2",
            "when": {
              "mode": "waterfall",
              "goal": "包装决策"
            },
            "available": true,
            "resultZh": "监听器接收 next()，包装下游返回值并继续向外返回。",
            "actionZh": "必须调用 next()，否则短路。",
            "factRef": "F6"
          },
          {
            "id": "er3",
            "when": {
              "mode": "parallel",
              "goal": "观察"
            },
            "available": true,
            "resultZh": "await 所有监听器并行观察，无返回值。",
            "actionZh": "用于互不依赖的并行扇出。",
            "factRef": "F4"
          },
          {
            "id": "er4",
            "when": {
              "mode": "serial",
              "goal": "按序执行或短路"
            },
            "available": true,
            "resultZh": "await 监听器按注册顺序执行并有返回值。",
            "actionZh": "用于 agent/turn-stopping 这类终态检查点。",
            "factRef": "F4"
          },
          {
            "id": "er5",
            "when": {
              "mode": "bail",
              "goal": "按序执行或短路"
            },
            "available": true,
            "resultZh": "不 await，按序观察直到某个监听器返回 bail 值。",
            "actionZh": "用于首个命中即停止的分发。",
            "factRef": "F4"
          },
          {
            "id": "er6",
            "when": {
              "mode": "emit",
              "goal": "包装决策"
            },
            "available": false,
            "resultZh": "emit 无返回值，不能包装决策。",
            "actionZh": "改用 waterfall。",
            "factRef": "F4"
          },
          {
            "id": "er7",
            "when": {
              "mode": "waterfall",
              "goal": "观察"
            },
            "available": true,
            "resultZh": "观察型监听仍须调用 next() 委托下游。",
            "actionZh": "通过 next() 透传结果。",
            "factRef": "F6"
          },
          {
            "id": "er8",
            "when": {
              "mode": "parallel",
              "goal": "包装决策"
            },
            "available": false,
            "resultZh": "parallel 并行观察且无返回值。",
            "actionZh": "改用 waterfall 或 serial。",
            "factRef": "F4"
          },
          {
            "id": "er9",
            "when": {
              "mode": "serial",
              "goal": "包装决策"
            },
            "available": false,
            "resultZh": "serial 按序执行并返回值，不采用 next() 环绕包装。",
            "actionZh": "改为 waterfall 环绕中间件。",
            "factRef": "F4"
          },
          {
            "id": "er10",
            "when": {
              "mode": "bail",
              "goal": "包装决策"
            },
            "available": false,
            "resultZh": "bail 停在首个 bail 值而非环绕委托。",
            "actionZh": "改用 waterfall。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "re-s4",
      "act": "转",
      "template": "T4",
      "title": "卸载现场分诊",
      "summary": "对定时器残留、异步清理错序与 waterfall 中断分流。",
      "bullets": [
        "顺序敏感拆除收拢到同一 disposer。"
      ],
      "factRefs": [
        "F6",
        "F8",
        "F11"
      ],
      "docAnchor": "re-d4",
      "body": {
        "title": "卸载现场分诊",
        "scenarios": [
          {
            "id": "ec1",
            "title": "热重载后定时器仍在触发",
            "symptom": "旧插件已卸载但后台仍输出 tick。",
            "factRef": "F8",
            "options": [
              {
                "label": "在 ctx.effect() 内创建定时器并返回 clearInterval / clearTimeout",
                "correct": true,
                "explain": "API 之外管理的资源必须包装在 effect 中。"
              },
              {
                "label": "在 apply 里直接 setInterval 并在全局数组里记住句柄",
                "correct": false,
                "explain": "Cordis 无法撤销未登记为 effect 的资源。"
              }
            ]
          },
          {
            "id": "ec2",
            "title": "异步清理后数据库连接仍被占用",
            "symptom": "两个 disposer 并发释放导致顺序错乱。",
            "factRef": "F11",
            "options": [
              {
                "label": "把有顺序要求的拆除放进同一个 disposer 中依次等待",
                "correct": true,
                "explain": "disposer 逆序启动但多个异步 disposer 并发运行。"
              },
              {
                "label": "给每个 disposer 加 sleep 延迟",
                "correct": false,
                "explain": "无法保证并发异步 disposer 的完成顺序。"
              }
            ]
          },
          {
            "id": "ec3",
            "title": "waterfall 下游监听器未执行",
            "symptom": "观察型监听返回后策略链中断。",
            "factRef": "F6",
            "options": [
              {
                "label": "在监听器末尾调用 next() 委托下游",
                "correct": true,
                "explain": "仅标注或观察的监听器必须委托。"
              },
              {
                "label": "改用 emit 分发",
                "correct": false,
                "explain": "emit 无返回值，不能承载 waterfall 决策。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "re-s5",
      "act": "转",
      "template": "T2",
      "title": "effect 形态选择",
      "summary": "按资源是否由 Cordis 管理决定是否需要手写 ctx.effect()。",
      "bullets": [
        "内置注册 API 本身已经是 effect。"
      ],
      "factRefs": [
        "F7",
        "F9",
        "F12"
      ],
      "docAnchor": "re-d2",
      "body": {
        "title": "资源来源与包装形态",
        "controls": [
          {
            "id": "src",
            "label": "资源来源",
            "options": [
              "Cordis API",
              "API 之外"
            ]
          },
          {
            "id": "order",
            "label": "拆除顺序要求",
            "options": [
              "无",
              "有"
            ]
          }
        ],
        "rules": [
          {
            "id": "rr1",
            "when": {
              "src": "Cordis API",
              "order": "无"
            },
            "available": true,
            "resultZh": "直接使用 ctx.on、ctx.use 或注册表 API，无需手写 disposer。",
            "actionZh": "随所属插件卸载自动撤销。",
            "factRef": "F9"
          },
          {
            "id": "rr2",
            "when": {
              "src": "Cordis API",
              "order": "有"
            },
            "available": true,
            "resultZh": "内置注册仍自动撤销，若多个 disposer 有依赖需收拢顺序。",
            "actionZh": "把共享状态的清理放在同一个 effect 中。",
            "factRef": "F12"
          },
          {
            "id": "rr3",
            "when": {
              "src": "API 之外",
              "order": "无"
            },
            "available": true,
            "resultZh": "用 ctx.effect() 创建资源并返回单个 disposer。",
            "actionZh": "卸载时由 Cordis 调用。",
            "factRef": "F8"
          },
          {
            "id": "rr4",
            "when": {
              "src": "API 之外",
              "order": "有"
            },
            "available": true,
            "resultZh": "在同一 ctx.effect() 的 disposer 中依次等待每步释放。",
            "actionZh": "避免多个异步 disposer 并发造成错序。",
            "factRef": "F11"
          }
        ]
      }
    },
    {
      "id": "re-s6",
      "act": "合",
      "template": "Q1",
      "title": "核心契约复核",
      "summary": "四道题覆盖可逆性、Fiber 顺序、waterfall 短路与 disposer 并发。",
      "bullets": [
        "以官方 Cordis 入门与教程为准。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F6",
        "F10",
        "F11"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "re-q1",
            "prompt": "Cordis 中注册属于什么性质？",
            "options": [
              "可逆副作用，随插件卸载撤销",
              "不可逆全局状态",
              "仅进程退出时释放"
            ],
            "correctIndex": 0,
            "factId": "F5"
          },
          {
            "id": "re-q2",
            "prompt": "fiber 的正常状态转换顺序是什么？",
            "options": [
              "PENDING → LOADING → ACTIVE → UNLOADING → DISPOSED",
              "ACTIVE → PENDING → FAILED → DISPOSED",
              "LOADING → PENDING → DISPOSED"
            ],
            "correctIndex": 0,
            "factId": "F10"
          },
          {
            "id": "re-q3",
            "prompt": "waterfall 监听器中不调用 next() 会产生什么效果？",
            "options": [
              "直接返回并短路下游",
              "自动委托下游",
              "抛出类型错误"
            ],
            "correctIndex": 0,
            "factId": "F6"
          },
          {
            "id": "re-q4",
            "prompt": "多个异步 disposer 的执行方式是什么？",
            "options": [
              "逆序启动但并发运行",
              "严格串行按注册顺序",
              "随机顺序运行"
            ],
            "correctIndex": 0,
            "factId": "F11"
          }
        ]
      }
    },
    {
      "id": "re-s7",
      "act": "合",
      "template": "Q1",
      "title": "分发与发布复核",
      "summary": "两道题核对 bail 语义与 vendored 包名。",
      "bullets": [
        "框架以 peer dependency 声明。"
      ],
      "factRefs": [
        "F4",
        "F14"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "re-q5",
            "prompt": "哪个分发模式会停在首个 bail 值？",
            "options": [
              "bail",
              "emit",
              "parallel"
            ],
            "correctIndex": 0,
            "factId": "F4"
          },
          {
            "id": "re-q6",
            "prompt": "Cordis 在 vendor 目录下以哪个名称发布？",
            "options": [
              "@deepseek-ai/cordis",
              "cordis",
              "@cordisjs/cordis"
            ],
            "correctIndex": 0,
            "factId": "F14"
          }
        ]
      }
    },
    {
      "id": "re-s8",
      "act": "转",
      "template": "T1",
      "title": "卸载清理执行链",
      "summary": "跟踪 disposer 逆序启动、异步并发与子插件递归卸载。",
      "bullets": [
        "顺序敏感步骤需合并到同一 disposer。"
      ],
      "factRefs": [
        "F10",
        "F11"
      ],
      "docAnchor": "re-d4",
      "body": {
        "title": "卸载时的 disposer 执行链",
        "initialStateId": "d0",
        "states": [
          {
            "id": "d0",
            "label": "触敏资源已登记 effect",
            "desc": "定时器返回清除函数。"
          },
          {
            "id": "d1",
            "label": "触发卸载",
            "desc": "配置变更、热重载或 fiber.dispose()。"
          },
          {
            "id": "d2",
            "label": "disposer 逆序启动",
            "desc": "异步 disposer 并发运行。"
          },
          {
            "id": "d3",
            "label": "子插件递归卸载",
            "desc": "子 fiber 的清理同步等待完成。"
          },
          {
            "id": "d4",
            "label": "资源全部释放",
            "desc": "fiber 进入 DISPOSED。"
          }
        ],
        "actions": [
          {
            "id": "da1",
            "label": "监听或自动撤销的注册",
            "from": "d0",
            "to": "d1",
            "noteZh": "ctx.on 与 ctx.tools.register 已附着 disposer。",
            "factRef": "F9"
          },
          {
            "id": "da2",
            "label": "开始逆序清理",
            "from": "d1",
            "to": "d2",
            "noteZh": "多个异步 disposer 并发启动。",
            "factRef": "F11"
          },
          {
            "id": "da3",
            "label": "递归处理子插件",
            "from": "d2",
            "to": "d3",
            "noteZh": "fiber.dispose() 等待所有清理完成。",
            "factRef": "F10"
          },
          {
            "id": "da4",
            "label": "清理全部结束",
            "from": "d3",
            "to": "d4",
            "noteZh": "进入 DISPOSED。",
            "factRef": "F10"
          },
          {
            "id": "da5",
            "label": "新配置重新挂载",
            "from": "d4",
            "to": "d0",
            "noteZh": "新实例重新登记 effect。",
            "factRef": "F7"
          }
        ],
        "goalStateIds": [
          "d4"
        ]
      }
    },
    {
      "id": "re-s9",
      "act": "合",
      "template": "T3",
      "title": "Cordis 词汇对照",
      "summary": "把容器与插件词汇同分发与清理词汇分组，便于定位文档与排查路径。",
      "bullets": [
        "服务键与依赖决定加载顺序。",
        "分发模式与 disposer 决定清理行为。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F4",
        "F10",
        "F11"
      ],
      "docAnchor": "re-d1",
      "body": {
        "title": "容器与事件词汇归属",
        "groups": [
          {
            "id": "container",
            "label": "容器与插件词汇"
          },
          {
            "id": "event",
            "label": "分发与清理词汇"
          }
        ],
        "items": [
          {
            "id": "tv1",
            "label": "ctx.<key> 稳定服务键与 inject 依赖",
            "groupId": "container"
          },
          {
            "id": "tv2",
            "label": "函数插件与 Service 子类两种形态",
            "groupId": "container"
          },
          {
            "id": "tv3",
            "label": "fiber 运行时句柄与五种状态",
            "groupId": "container"
          },
          {
            "id": "tv4",
            "label": "emit、waterfall、parallel、serial、bail",
            "groupId": "event"
          },
          {
            "id": "tv5",
            "label": "ctx.effect() 与 disposer 注册契约",
            "groupId": "event"
          },
          {
            "id": "tv6",
            "label": "逆序启动与异步并发的拆除语义",
            "groupId": "event"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "热重载后旧定时器或 watcher 仍运行",
      "cause": "资源在 ctx.effect() 之外创建，没有登记 disposer。",
      "firstStep": "在 ctx.effect() 内创建资源并返回 clearInterval、clearTimeout 或 watcher.close 释放函数。",
      "factRefs": [
        "F7",
        "F8"
      ]
    },
    {
      "symptom": "插件一直停留在 PENDING 无输出",
      "cause": "inject 声明的服务尚未就绪。",
      "firstStep": "核对所需服务的提供者是否已加载，并检查 inject 数组。",
      "factRefs": [
        "F3",
        "F10"
      ]
    },
    {
      "symptom": "卸载时多个异步清理互相争用资源",
      "cause": "disposer 逆序启动且多个异步 disposer 并发运行。",
      "firstStep": "把顺序敏感的拆除步骤放进同一个 disposer 中依次等待完成。",
      "factRefs": [
        "F11",
        "F12"
      ]
    },
    {
      "symptom": "waterfall 下游监听器没有执行",
      "cause": "上游观察型监听器直接返回未调用 next()。",
      "firstStep": "在观察或包装型监听中调用 next() 委托下游，仅策略监听在拥有决策权时短路。",
      "factRefs": [
        "F6"
      ]
    }
  ],
  "quiz": [
    {
      "question": "是否所有注册都要手写 disposer",
      "answer": "不需要，ctx.on、ctx.use、服务注册与 ctx.tools.register 已是 effect；只有 API 之外管理的资源才需包装在 ctx.effect() 中。",
      "factRefs": [
        "F8",
        "F9"
      ]
    },
    {
      "question": "fiber.dispose() 何时返回",
      "answer": "等待该插件全部清理含异步 disposer 完成，并递归卸载它挂载的所有子插件后才结束。",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "disposer 是否严格按注册顺序串行执行",
      "answer": "按注册顺序的逆序启动，但多个异步 disposer 会并发运行。",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "拦截策略该用事件还是服务方法",
      "answer": "拦截与策略优先使用事件，直接能力调用优先使用服务方法。",
      "factRefs": [
        "F13"
      ]
    }
  ],
  "faq": [
    {
      "question": "ctx.effect() 的 disposer 在何时运行？",
      "answer": "所属插件卸载期间",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "哪个分发模式是环绕中间件并接收 next()？",
      "answer": "waterfall",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "apply 或配置校验抛异常时 fiber 进入哪个状态？",
      "answer": "FAILED",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "ctx.use(child) 的子插件在父插件卸载时如何处理？",
      "answer": "随父插件一同 dispose",
      "factRefs": [
        "F9"
      ]
    }
  ]
};
