import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/cordis-basics",
    "section": "develop",
    "slug": "cordis-basics",
    "canonical": "/dsharness-guide/develop/cordis-basics/",
    "title": "Cordis 框架七章教程",
    "titleTag": "Cordis 框架七章教程 - AGIDSH",
    "description": "依据官方 Cordis 七章教程与入门文档，说明无密钥临时目录启动器、副作用与插件句柄卸载、配置条目标识与热替换、等待状态诊断以及上下文扩展与隔离作用域，并给出静默停驻排查入口。",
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
      "text": "Cordis 是 DeepSeek Harness 底层以 vendor 方式引入的插件框架，工具、LLM 适配器、文件访问与 agent loop 都是挂载到共享上下文的插件；教程无需 API 密钥。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/index.zh.md",
      "sourcePath": "docs/cordis-tutorial/index.zh.md",
      "blobSha": "05f5469af53afdfb309fcbdf7b47d00258d127c0"
    },
    {
      "id": "F2",
      "text": "教程统一在 git 忽略的 tmp/cordis-tutorial 目录运行 node --import tsx ../../vendor/cordis/bin.js，启动器创建根 Context 并挂载 Loader 从当前目录读取 ./cordis.yml。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/index.zh.md",
      "sourcePath": "docs/cordis-tutorial/index.zh.md",
      "blobSha": "05f5469af53afdfb309fcbdf7b47d00258d127c0"
    },
    {
      "id": "F3",
      "text": "教程第 2 章说明插件可能因配置变更、热重载、显式资源释放或所需服务消失而卸载；Cordis API 建立的注册属于 effect，其余资源要包装在 ctx.effect() 中返回 disposer。",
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
      "id": "F4",
      "text": "ctx.use(heartbeat) 把函数作为插件挂载并返回 fiber；函数插件不需要 apply 方法，Cordis 直接调用该函数，只有对象形态才要求 apply 方法；fiber.dispose() 等所有清理完成后结束并递归卸载子插件。0.4.1-alpha.1 起 fiber 还提供 isLive、isReady、isDisposed 与保持不变的 id，用于判断能否继续注册工作、是否已提供服务以及释放是否已经开始。",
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
      "id": "F5",
      "text": "教程第 6 章的配置项除 name 与 config 外还接受 id 与 disabled；id 提供稳定标识，使 loader 能区分修改条目与删除后重加，disabled: true 卸载插件但不删除条目。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "sourcePath": "docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "blobSha": "d21c8720e9dafe9b0e7507e84e1d995c6d1968a0"
    },
    {
      "id": "F6",
      "text": "HMR 由 @deepseek-ai/dsh-hmr 监视文件：旧实例先卸载并回卷全部 effect，新代码随后加载并再次运行 apply；编辑 cordis.yml 时 loader 按 id 比较条目，只挂载、卸载或重配发生变化的部分。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "sourcePath": "docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "blobSha": "d21c8720e9dafe9b0e7507e84e1d995c6d1968a0"
    },
    {
      "id": "F7",
      "text": "HMR 通过 Cordis logger 服务记录日志，且 inject `std:timer` 服务去抖；缺少 @deepseek-ai/cordis-plugin-logger-console 时看不到消息，缺少 @deepseek-ai/cordis-plugin-timer 时会停在 PENDING 且不发提示。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "sourcePath": "docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "blobSha": "d21c8720e9dafe9b0e7507e84e1d995c6d1968a0"
    },
    {
      "id": "F8",
      "text": "诊断始终无法加载的插件可枚举 ctx.registry.values() 下的 runtime.fibers，筛出 fiber.state === FiberState.PENDING 并打印 fiber.name；PENDING 表示必需服务缺失，属于合法状态。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "sourcePath": "docs/cordis-tutorial/06-composition-and-hmr.zh.md",
      "blobSha": "d21c8720e9dafe9b0e7507e84e1d995c6d1968a0"
    },
    {
      "id": "F9",
      "text": "教程第 7 章在无密钥条件下向 harness 的 tools 服务注册 greet 工具，并用 ctx.tools.execute 驱动一次真实工具流水线调用，再由独立插件监听 tools/result 观察结果。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/07-into-the-harness.zh.md",
      "sourcePath": "docs/cordis-tutorial/07-into-the-harness.zh.md",
      "blobSha": "b12aae828af3ac14697008726a4142ed848698e5"
    },
    {
      "id": "F10",
      "text": "Cordis 入门五个核心概念：插件是实现 Service 的对象、上下文是服务容器、inject 声明服务依赖、类型化事件用于通信、注册是可逆副作用。",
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
      "text": "ctx 是代理，普通属性读取通过服务解析器进行；ctx.use 挂载子插件、ctx.inject 声明服务依赖，ctx.extend(meta) 创建带额外元数据的子上下文且不修改父上下文，ctx.isolate(name, label?) 为指定服务创建独立作用域，std:* 服务通过 ctx.std.* 访问。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-api/context.zh.md",
      "sourcePath": "docs/cordis-api/context.zh.md",
      "blobSha": "4ccf07f3bfba3502b63af1f1815a0cb8ef75bdd7"
    }
  ],
  "quickFacts": [
    {
      "label": "运行命令",
      "value": "node --import tsx ../../vendor/cordis/bin.js",
      "factRef": "F2"
    },
    {
      "label": "无密钥",
      "value": "七章教程全部可在无密钥环境运行",
      "factRef": "F1"
    },
    {
      "label": "可逆副作用",
      "value": "ctx.on / ctx.effect 注册随卸载撤销",
      "factRef": "F3"
    },
    {
      "label": "稳定标识",
      "value": "cordis.yml 的 id 让 HMR 精准比较条目",
      "factRef": "F5"
    },
    {
      "label": "诊断 PENDING",
      "value": "遍历 ctx.registry.values() 的 fibers",
      "factRef": "F8"
    },
    {
      "label": "HMR 依赖",
      "value": "logger-console 与 std:timer 两个辅助插件",
      "factRef": "F7"
    },
    {
      "label": "上下文 API",
      "value": "ctx.use、extend、isolate 与 ctx.std",
      "factRef": "F11"
    },
    {
      "label": "最后一章",
      "value": "注册 greet 并驱动工具执行流水线",
      "factRef": "F9"
    }
  ],
  "doc": [
    {
      "id": "tutorial-setup",
      "heading": "无密钥临时目录与统一启动器",
      "conclusionZh": "教程通过单文件启动器从 cordis.yml 组装应用，每章都在 git 忽略的临时目录里推进。",
      "appliesLine": "适用：Cordis 框架入门与插件作者训练",
      "steps": [
        "克隆仓库并安装依赖后创建 tmp/cordis-tutorial 目录。",
        "每章在该目录执行 node --import tsx ../../vendor/cordis/bin.js，由启动器创建根 Context 并挂载 Loader。",
        "熟悉函数、对象与 Service 类三种插件形态后进入生命周期章节。"
      ],
      "boundaries": [
        "--import tsx 让 Node 无需构建步骤即可运行 TypeScript 插件文件。",
        "要从 Cordis 教程进入 Harness 插件开发，应转到第一个 Harness 插件教程。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "relatedUrl": "/dsharness-guide/develop/first-plugin/"
    },
    {
      "id": "effects-hmr",
      "heading": "effect、fiber 与 HMR 的组合",
      "conclusionZh": "所有注册都是可逆副作用，HMR 先卸载旧实例回卷 effect 再加载新代码。",
      "appliesLine": "适用：配置变更、热重载与显式资源释放",
      "steps": [
        "定时器、连接与 watcher 用 ctx.effect 返回 disposer。",
        "ctx.use 返回 fiber，await fiber.dispose() 等待全部异步清理并递归卸载子插件。",
        "给 cordis.yml 条目写稳定 id，配合 @deepseek-ai/dsh-hmr 做精准更新。"
      ],
      "boundaries": [
        "未写 id 的条目在每次读取配置时获得新生成 id，编辑任意条目都会触发重新挂载。",
        "dispose 顺序敏感的资源要放进同一个 effect 处置器。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5",
        "F6"
      ]
    },
    {
      "id": "diagnose-pending",
      "heading": "诊断静默停驻与上下文作用域",
      "conclusionZh": "PENDING 是合法状态，诊断要枚举 fiber；上下文代理通过 extend 与 isolate 建立作用域。",
      "appliesLine": "适用：服务缺失排查与多实例配置",
      "steps": [
        "用 ctx.registry.values() 枚举 runtime.fibers，筛出 FiberState.PENDING 并打印名称。",
        "检查 HMR 的 logger-console 与 timer 辅助插件是否就位。",
        "需要独立服务实例时用 ctx.isolate 或 cordis-plugin-group 的 isolate 配置。"
      ],
      "boundaries": [
        "服务缺失不会自动报错，缺少 console 导出器时相关日志也可能不可见。",
        "extend 添加元数据，isolate 分离指定服务的作用域，两者都不修改父上下文。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "cb-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "Cordis 教程的运行前提",
      "summary": "七章都在无密钥临时目录中用同一条命令运行，从 cordis.yml 组装应用。",
      "bullets": [
        "统一命令使用 --import tsx。",
        "启动器创建根 Context 并挂载 Loader。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "docAnchor": "tutorial-setup",
      "body": {
        "questions": [
          {
            "id": "cb-q1-a",
            "prompt": "Cordis 教程每章的统一运行命令是什么？",
            "options": [
              "node --import tsx ../../vendor/cordis/bin.js",
              "pnpm run test:e2e",
              "dsh web --no-open"
            ],
            "correctIndex": 0,
            "factId": "F2",
            "explanation": "教程准备节给出这条在 tmp/cordis-tutorial 中执行的命令。"
          },
          {
            "id": "cb-q1-b",
            "prompt": "Cordis 入门总结的五个核心概念里，上下文承担什么角色？",
            "options": [
              "服务容器",
              "构建产物缓存",
              "模型密钥库"
            ],
            "correctIndex": 0,
            "factId": "F10",
            "explanation": "五个概念中上下文是服务的容器。"
          }
        ]
      }
    },
    {
      "id": "cb-t3-concepts",
      "act": "起",
      "template": "T3",
      "title": "五个核心概念归位",
      "summary": "插件、上下文、inject、事件与可逆副作用共同构成 Cordis 的编程模型。",
      "bullets": [
        "加载顺序通过依赖表达。",
        "注册在 reload 与 teardown 时撤销。"
      ],
      "factRefs": [
        "F10"
      ],
      "docAnchor": "tutorial-setup",
      "body": {
        "title": "概念归类",
        "groups": [
          {
            "id": "def",
            "label": "结构定义"
          },
          {
            "id": "runtime",
            "label": "运行期契约"
          }
        ],
        "items": [
          {
            "id": "cb-i1",
            "label": "插件是实现 Service 的对象",
            "groupId": "def"
          },
          {
            "id": "cb-i2",
            "label": "上下文是服务的容器",
            "groupId": "def"
          },
          {
            "id": "cb-i3",
            "label": "inject 声明服务依赖",
            "groupId": "runtime"
          },
          {
            "id": "cb-i4",
            "label": "类型化事件用于通信",
            "groupId": "runtime"
          },
          {
            "id": "cb-i5",
            "label": "注册是可逆副作用",
            "groupId": "runtime"
          }
        ]
      }
    },
    {
      "id": "cb-t1-effect",
      "act": "承",
      "template": "T1",
      "title": "effect 与 fiber 的卸载流转",
      "summary": "effect 主体在加载期间运行，disposer 在卸载期间运行，fiber.dispose 等待全部清理完成。",
      "bullets": [
        "ctx.use 返回 fiber 句柄。",
        "子插件随父 fiber 递归卸载。"
      ],
      "factRefs": [
        "F3",
        "F4"
      ],
      "docAnchor": "effects-hmr",
      "body": {
        "title": "effect 与卸载",
        "initialStateId": "cb-s0",
        "states": [
          {
            "id": "cb-s0",
            "label": "加载插件函数",
            "desc": "ctx.use(heartbeat) 返回 fiber。"
          },
          {
            "id": "cb-s1",
            "label": "effect 主体运行",
            "desc": "启动定时器并返回 disposer。"
          },
          {
            "id": "cb-s2",
            "label": "运行中",
            "desc": "定时器按周期产生输出。"
          },
          {
            "id": "cb-s3",
            "label": "触发卸载",
            "desc": "配置变更、HMR 或 fiber.dispose()。"
          },
          {
            "id": "cb-s4",
            "label": "disposer 执行完毕",
            "desc": "定时器清理且子插件递归卸载。"
          }
        ],
        "actions": [
          {
            "id": "cb-a1",
            "label": "注册 effect",
            "from": "cb-s0",
            "to": "cb-s1",
            "noteZh": "主体在加载期间执行。",
            "factRef": "F3"
          },
          {
            "id": "cb-a2",
            "label": "资源进入运行",
            "from": "cb-s1",
            "to": "cb-s2",
            "noteZh": "定时器开始 tick。",
            "factRef": "F4"
          },
          {
            "id": "cb-a3",
            "label": "调用 dispose 或重载",
            "from": "cb-s2",
            "to": "cb-s3",
            "noteZh": "进入卸载阶段。",
            "factRef": "F4"
          },
          {
            "id": "cb-a4",
            "label": "执行 disposer",
            "from": "cb-s3",
            "to": "cb-s4",
            "noteZh": "等待异步清理并递归卸载子插件。",
            "factRef": "F4"
          },
          {
            "id": "cb-a5",
            "label": "重新加载插件",
            "from": "cb-s4",
            "to": "cb-s0",
            "noteZh": "HMR 场景下的下一轮加载。",
            "factRef": "F6"
          }
        ],
        "goalStateIds": [
          "cb-s4"
        ]
      }
    },
    {
      "id": "cb-t2-config",
      "act": "承",
      "template": "T2",
      "title": "cordis.yml 条目元数据的影响",
      "summary": "id 提供稳定标识，disabled 控制挂载但不删除条目。",
      "bullets": [
        "HMR 按 id 比较条目。",
        "未写 id 的条目每次读取都会被视为重加。"
      ],
      "factRefs": [
        "F5",
        "F6"
      ],
      "docAnchor": "effects-hmr",
      "body": {
        "title": "条目元数据组合",
        "controls": [
          {
            "id": "hasId",
            "label": "条目是否声明 id",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "disabled",
            "label": "disabled 字段",
            "options": [
              "false",
              "true"
            ]
          }
        ],
        "rules": [
          {
            "id": "cb-r1",
            "when": {
              "hasId": "yes",
              "disabled": "false"
            },
            "available": true,
            "resultZh": "稳定标识生效，编辑 cordis.yml 时仅重配变化条目。",
            "actionZh": "HMR 精准挂载或卸载。",
            "factRef": "F5"
          },
          {
            "id": "cb-r2",
            "when": {
              "hasId": "no",
              "disabled": "false"
            },
            "available": false,
            "resultZh": "每次读取配置都会生成新 id，任何编辑都视为先删除再添加。",
            "actionZh": "为长期插件补上显式 id。",
            "factRef": "F6"
          },
          {
            "id": "cb-r3",
            "when": {
              "hasId": "yes",
              "disabled": "true"
            },
            "available": true,
            "resultZh": "插件卸载但条目保留，依赖其服务的插件进入 PENDING。",
            "actionZh": "改回 false 后插件与依赖方一起重新加载。",
            "factRef": "F5"
          },
          {
            "id": "cb-r4",
            "when": {
              "hasId": "no",
              "disabled": "true"
            },
            "available": true,
            "resultZh": "插件被跳过，但后续编辑仍会重挂未标 id 的条目。",
            "actionZh": "配合显式 id 使用以稳定诊断。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "cb-t3-chapter7",
      "act": "转",
      "template": "T3",
      "title": "第 7 章接入 harness 的两处关键接线",
      "summary": "工具插件声明 inject = ['tools'] 并注册 greet，观察插件监听 tools/result。",
      "bullets": [
        "全程无需密钥，也不调用模型。",
        "ctx.tools.execute 驱动真实流水线。"
      ],
      "factRefs": [
        "F9"
      ],
      "docAnchor": "diagnose-pending",
      "body": {
        "title": "第 7 章角色分工",
        "groups": [
          {
            "id": "provider",
            "label": "工具插件"
          },
          {
            "id": "observer",
            "label": "观察插件"
          }
        ],
        "items": [
          {
            "id": "cb-k1",
            "label": "inject: ['tools'] 等待注册表",
            "groupId": "provider"
          },
          {
            "id": "cb-k2",
            "label": "ctx.tools.register(defineTool(...))",
            "groupId": "provider"
          },
          {
            "id": "cb-k3",
            "label": "ctx.tools.execute 驱动一次调用",
            "groupId": "provider"
          },
          {
            "id": "cb-k4",
            "label": "监听 tools/result 观察调用结果",
            "groupId": "observer"
          }
        ]
      }
    },
    {
      "id": "cb-t4-pending",
      "act": "转",
      "template": "T4",
      "title": "HMR 静默与 PENDING 现场分诊",
      "summary": "静默停驻来自缺失辅助插件或服务提供方，先看 fiber 状态再改代码。",
      "bullets": [
        "缺少 timer 会停在 PENDING。",
        "缺少 logger 时日志不可见。"
      ],
      "factRefs": [
        "F7",
        "F8"
      ],
      "docAnchor": "diagnose-pending",
      "body": {
        "title": "静默现场分诊",
        "scenarios": [
          {
            "id": "cb-c1",
            "title": "情形一：加入 HMR 后编辑文件完全没有任何输出",
            "symptom": "保存 hello.ts 后终端安静。",
            "factRef": "F7",
            "options": [
              {
                "label": "检查是否加载 logger-console 与 timer；HMR 依赖前者输出日志、后者去抖",
                "correct": true,
                "explain": "教程第 6 章明确缺少 timer 会永远停在 PENDING 且不提示。"
              },
              {
                "label": "HMR 不支持 tsx 运行",
                "correct": false,
                "explain": "教程第 6 章要求在 tsx 下运行，问题在辅助插件缺失。"
              }
            ]
          },
          {
            "id": "cb-c2",
            "title": "情形二：某插件始终没有执行 apply",
            "symptom": "进程未报错，也没有该插件输出。",
            "factRef": "F8",
            "options": [
              {
                "label": "遍历 ctx.registry.values() 找 FiberState.PENDING 的 fiber",
                "correct": true,
                "explain": "PENDING 是合法等待状态，先定位缺失服务。"
              },
              {
                "label": "在 apply 里加 try/catch 就能让它执行",
                "correct": false,
                "explain": "依赖未满足时 apply 根本不会被调用。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "cb-t2-context",
      "act": "转",
      "template": "T2",
      "title": "extend 与 isolate 的作用域差异",
      "summary": "extend 添加元数据并继承属性，isolate 为指定服务名建立独立解析标签。",
      "bullets": [
        "两者都不修改父上下文。",
        "isolate 在新提供方就位前读取该服务会抛错。"
      ],
      "factRefs": [
        "F11"
      ],
      "docAnchor": "diagnose-pending",
      "body": {
        "title": "子上下文选择",
        "controls": [
          {
            "id": "need",
            "label": "需求",
            "options": [
              "metadata",
              "service-scope"
            ]
          },
          {
            "id": "provide",
            "label": "新作用域是否已有提供方",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "cb-r5",
            "when": {
              "need": "metadata",
              "provide": "yes"
            },
            "available": true,
            "resultZh": "ctx.extend(meta) 创建原型继承的子上下文，meta 自有属性遮蔽同名继承项。",
            "actionZh": "父上下文保持不变。",
            "factRef": "F11"
          },
          {
            "id": "cb-r6",
            "when": {
              "need": "service-scope",
              "provide": "yes"
            },
            "available": true,
            "resultZh": "ctx.isolate(name) 下对该服务的读写按新标签解析。",
            "actionZh": "可提供不同实现而不影响父作用域。",
            "factRef": "F11"
          },
          {
            "id": "cb-r7",
            "when": {
              "need": "service-scope",
              "provide": "no"
            },
            "available": false,
            "resultZh": "读取被隔离的服务会抛错，且不会回退到外层注入的同名服务。",
            "actionZh": "先在新作用域挂载提供方。",
            "factRef": "F11"
          },
          {
            "id": "cb-r8",
            "when": {
              "need": "metadata",
              "provide": "no"
            },
            "available": true,
            "resultZh": "extend 只依赖当前上下文，与新服务提供方无关。",
            "actionZh": "按元数据遮蔽规则使用。",
            "factRef": "F11"
          }
        ]
      }
    },
    {
      "id": "cb-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对教程与诊断结论",
      "summary": "三道题覆盖函数插件形态、稳定 id 与 PENDING 诊断入口。",
      "bullets": [
        "Cordis 入门与第 6 章相互印证。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F8"
      ],
      "docAnchor": "effects-hmr",
      "body": {
        "questions": [
          {
            "id": "cb-fq1",
            "prompt": "ctx.use(heartbeat) 直接传入函数时，是否要求函数带 apply 方法？",
            "options": [
              "不要求，函数插件由 Cordis 直接调用",
              "要求，所有插件都必须有 apply",
              "只有类插件才不要求"
            ],
            "correctIndex": 0,
            "factId": "F4",
            "explanation": "教程第 2 章明确只有对象形态才要求 apply 方法。"
          },
          {
            "id": "cb-fq2",
            "prompt": "为什么 cordis.yml 条目应显式写 id？",
            "options": [
              "为 loader 提供稳定标识，HMR 才能区分修改与删除重加",
              "id 会自动提供服务依赖",
              "id 用于加密配置"
            ],
            "correctIndex": 0,
            "factId": "F5",
            "explanation": "第 6 章说明不带 id 的条目每次读取都会获得新生成 id。"
          },
          {
            "id": "cb-fq3",
            "prompt": "枚举 fiber 状态诊断 PENDING 时使用哪个 API？",
            "options": [
              "ctx.registry.values()",
              "ctx.waterfall()",
              "ctx.emit()"
            ],
            "correctIndex": 0,
            "factId": "F8",
            "explanation": "第 6 章诊断插件遍历 runtime.fibers 并筛出 FiberState.PENDING。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "编辑插件文件后 HMR 没有任何提示",
      "cause": "缺少 cordis-plugin-logger-console 时 HMR 日志不可见，缺少 cordis-plugin-timer 时去抖依赖未满足而停在 PENDING。",
      "firstStep": "在 cordis.yml 补齐 logger-console 与 timer 两项辅助插件，再观察重载输出。",
      "factRefs": [
        "F7"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "某个配置项始终不执行 apply",
      "cause": "inject 的服务没有提供方，插件停留在合法 PENDING 状态。",
      "firstStep": "遍历 ctx.registry.values() 下的 fibers 找出 PENDING 条目，核对缺失服务名。",
      "factRefs": [
        "F8"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "Cordis 底层在 Harness 中以什么方式引入？",
      "answer": "vendor 方式引入的插件框架",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "effect 主体与返回的 disposer 分别在什么时候运行？",
      "answer": "主体在加载期间，disposer 在卸载期间",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "禁用条目但保留其配置项应使用哪个字段？",
      "answer": "disabled: true",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "ctx.extend 与 ctx.isolate 是否会修改父上下文？",
      "answer": "都不会",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "faq": [
    {
      "question": "学 Cordis 教程需要准备 API 密钥吗？",
      "answer": "不需要。教程准备节写明所有示例均可在无密钥环境中运行，第 7 章也用 ctx.tools.execute 直接驱动工具流水线而不调用模型。",
      "factRefs": [
        "F1",
        "F9"
      ]
    },
    {
      "question": "教程与第一个 Harness 插件教程该怎么衔接？",
      "answer": "Cordis 教程在临时目录用相对路径的 ./hello.ts 学习框架概念；进入 Harness 插件开发后改用 Web 覆盖层、绝对路径插件与 dsh web --patch 流程。",
      "factRefs": [
        "F2"
      ]
    }
  ]
};
