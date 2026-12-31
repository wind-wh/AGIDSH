import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/tools",
    "section": "develop",
    "slug": "tools",
    "canonical": "/dsharness-guide/develop/tools/",
    "title": "自定义工具定义与执行",
    "titleTag": "自定义工具定义与执行 - AGIDSH",
    "description": "依据 0.4.1-alpha.1 官方工具开发教程与本地 C3/C7 取证，说明自定义工具如何声明依赖、校验参数、渲染结果与随 effect 清理，以及 URL 元信息核心逻辑的本地复现边界。",
    "level": "A",
    "sectionTitleZh": "插件开发与生态",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "自定义工具插件导出 name = 'greet-tool' 与 inject = ['tools']，在 apply(ctx) 中调用 ctx.tools.register(defineTool({...}))；inject 让 Cordis 等待工具注册表就绪。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/tool.zh.md",
      "sourcePath": "docs/user/develop/basic/tool.zh.md",
      "blobSha": "fbeff2911d0a645d0f066278848bb8f81b9f2fe8"
    },
    {
      "id": "F2",
      "text": "defineTool 的参数结构包含 name、description、parameters、output 与 async execute(args)；defineTool 根据 parameters 推导并校验 args，execute 返回 output.schema 声明的规范值，output.render 再转换成面向模型的内容。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/tool.zh.md",
      "sourcePath": "docs/user/develop/basic/tool.zh.md",
      "blobSha": "fbeff2911d0a645d0f066278848bb8f81b9f2fe8"
    },
    {
      "id": "F3",
      "text": "官方 greet 示例用 parameters: { name: { type: 'string', required: true, description: 'The name to greet' } }，output.schema 为 { type: 'string' }，output.render 返回 [{ type: 'text', text: value }]，execute 返回 `Hello, ${args.name}!`。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/tool.zh.md",
      "sourcePath": "docs/user/develop/basic/tool.zh.md",
      "blobSha": "fbeff2911d0a645d0f066278848bb8f81b9f2fe8"
    },
    {
      "id": "F4",
      "text": "运行 pnpm dsh web --patch ./scratch-plugin/cordis.yml 并打开 http://127.0.0.1:3080，输入 Use the greet tool to greet Ada. 后模型可调用 greet 并收到 `Hello, Ada!`。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/tool.zh.md",
      "sourcePath": "docs/user/develop/basic/tool.zh.md",
      "blobSha": "fbeff2911d0a645d0f066278848bb8f81b9f2fe8"
    },
    {
      "id": "F5",
      "text": "工具编写参考覆盖嵌套 schema、规范值、后台工作、策略钩子、PTC mode 与 UI 卡片等进阶主题。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-a-tool.zh.md",
      "sourcePath": "docs/cookbook/adding-a-tool.zh.md",
      "blobSha": "0a5f510230d0f0f84b143adc9ba0911568853ef2"
    },
    {
      "id": "F6",
      "text": "隔离环境本地运行验证：注册 greet 工具时输出 [w3-tool] registered=greet params=[\"type\",\"properties\",\"required\"] 与 [w3-tool] effect armed；进程收尾输出 [w3-tool] effect cleanup，证明工具注册随 effect 清理。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/basic/tool.zh.md",
      "sourcePath": "docs/user/develop/basic/tool.zh.md",
      "blobSha": "25538e42b7777fe3b05b361379a8bce70d6ec5f5",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c3_tools.log",
      "imageKey": "w3-tool-registered"
    },
    {
      "id": "F7",
      "text": "本地运行验证对 URL 元信息工具核心逻辑做了离线夹具复现：title=true、desc=true、summaryLen=120，rendered 返回 [{\"type\":\"text\",\"text\":\"Title: Wave 3 Local Fixture…\"}]，非法协议返回 Error: unsupported protocol，404 路径返回 Error: HTTP 404，http200WithFixture=true。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/cookbook/adding-a-tool.zh.md",
      "sourcePath": "docs/cookbook/adding-a-tool.zh.md",
      "blobSha": "d153bd4d6d7c6f2415a0e1db38b71ae77f367f8e",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c7-urlmeta.log",
      "imageKey": "w3-urlmeta"
    },
    {
      "id": "F8",
      "text": "Cordis 事件遵循 namespace/action 命名，如 tools/result；turn/*、step/*、tool/call、tool/result 与 compaction/* 是持久化会话事件类型，观察它们要监听 session/event 并检查 event.type。",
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
      "text": "官方日志插件示例监听 tools/result，回调收到 (exec, result)，从 exec.name 与 exec.arguments 打印工具调用，再把 result.content 中 type 为 text 的块拼成文本截取前 100 字符输出。",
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
      "id": "F10",
      "text": "工具目录与工具执行管线文档分别给出内置工具签名与调用链约束，编写新工具前应与现有注册表约定保持一致。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/tool-catalog.zh.md",
      "sourcePath": "docs/tool-catalog.zh.md",
      "blobSha": "7ed9ab72d129e02e82977c1bc8a0dac6128c4421"
    },
    {
      "id": "F11",
      "text": "工具执行管线文档描述参数校验、规范值生成与结果渲染的链路；工具注册项在所属插件卸载时随 effect 自动撤销，无需手动反注册。",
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
      "id": "F12",
      "text": "ctx.tools.register 与 ctx.on 一样属于由 ctx 追踪的注册，插件卸载时自动清理；配置变更触发热替换后不会保留旧实例的工具注册。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/tool.zh.md",
      "sourcePath": "docs/user/develop/basic/tool.zh.md",
      "blobSha": "fbeff2911d0a645d0f066278848bb8f81b9f2fe8"
    }
  ],
  "quickFacts": [
    {
      "label": "必需依赖",
      "value": "export const inject = ['tools']",
      "factRef": "F1"
    },
    {
      "label": "注册入口",
      "value": "ctx.tools.register(defineTool({ ... }))",
      "factRef": "F1"
    },
    {
      "label": "参数校验",
      "value": "defineTool 按 parameters 推导并校验 args",
      "factRef": "F2"
    },
    {
      "label": "值与呈现",
      "value": "execute 返回规范值，output.render 转模型内容",
      "factRef": "F2"
    },
    {
      "label": "C3 实测",
      "value": "registered=greet，effect armed / cleanup",
      "factRef": "F6"
    },
    {
      "label": "C7 复现",
      "value": "URL 元信息夹具标题与摘要渲染通过",
      "factRef": "F7"
    },
    {
      "label": "结果观察",
      "value": "监听 tools/result，会话事件走 session/event",
      "factRef": "F8"
    },
    {
      "label": "自动清理",
      "value": "工具注册随插件卸载自动撤销",
      "factRef": "F12"
    }
  ],
  "doc": [
    {
      "id": "define-tool",
      "heading": "defineTool 的四段契约",
      "conclusionZh": "工具定义把参数校验、执行返回值与模型可见呈现拆成三层，注册前必须声明 inject = ['tools']。",
      "appliesLine": "适用：0.4.1-alpha.1 自定义模型可调用工具",
      "steps": [
        "导出 name 与 inject = ['tools']，确保 apply 执行时 ctx.tools 已就绪。",
        "在 defineTool 中声明 name、description、parameters、output.schema、output.render 与 async execute(args)。",
        "execute 返回符合 output.schema 的规范值，output.render 把规范值转换为 [{ type: 'text', text }] 等模型可见内容。"
      ],
      "boundaries": [
        "parameters 描述的是模型侧入参，output.schema 描述的是 execute 的返回值。",
        "仅定义 execute 而不提供 output.render 时，模型侧呈现取决于注册表默认行为。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3"
      ],
      "commands": [
        "ctx.tools.register(defineTool({ ... }))"
      ]
    },
    {
      "id": "c3-effect",
      "heading": "C3 实机日志与 effect 清理",
      "conclusionZh": "C3 证明工具注册成功且随插件卸载执行 effect 清理，日志已脱敏留证。",
      "appliesLine": "适用：本地隔离开发循环与卸载行为核对",
      "steps": [
        "启动输出 [w3-tool] registered=greet params=[\"type\",\"properties\",\"required\"]。",
        "紧接着输出 [w3-tool] effect armed，说明自定义资源已交给框架托管。",
        "进程收尾输出 [w3-tool] effect cleanup，确认处置器被调用。"
      ],
      "boundaries": [
        "C3 只验证注册与清理，没有调用真实模型 API。",
        "本地实验绑定 127.0.0.1 高端口，token 已脱敏。"
      ],
      "factRefs": [
        "F6",
        "F12"
      ],
      "images": [
        {
          "imageKey": "w3-tool-registered",
          "alt": "C3 实机日志：自定义工具注册与 effect 清理"
        }
      ]
    },
    {
      "id": "urlmeta-repro",
      "heading": "URL 元信息工具的核心逻辑本地复现",
      "conclusionZh": "C7 用离线夹具复现 URL 元信息工具的标题、描述、摘要渲染与协议限制，不等同于真实网络抓取验证。",
      "appliesLine": "适用：理解旧案例 cases/02-arxiv 与 cases/03-url-meta 的工具核心",
      "steps": [
        "夹具输入下 title=true、desc=true，摘要截断长度 summaryLen=120。",
        "rendered 输出 [{\"type\":\"text\",\"text\":\"Title: Local Fixture...\"}]，符合文本块呈现方式。",
        "传入非 http/https 协议时返回 Error: unsupported protocol，http200WithFixture=true。"
      ],
      "boundaries": [
        "本次复现使用本地 HTTP 夹具，未做真实外网站点抓取。",
        "旧社区案例的完整兼容性与第三方站点结构差异未在本轮逐站验证。"
      ],
      "factRefs": [
        "F7",
        "F2",
        "F3"
      ],
      "images": [
        {
          "imageKey": "w3-urlmeta",
          "alt": "C7 实机日志：url-meta 工具核心本地复现"
        }
      ],
      "relatedUrl": "/dsharness-guide/develop/config/"
    },
    {
      "id": "observe-tools",
      "heading": "工具调用结果与会话事件观察",
      "conclusionZh": "Cordis 事件 tools/result 用于运行时日志，持久化的 tool/call 等会话事件通过 session/event 观察。",
      "appliesLine": "适用：工具调试、日志插件与结果审计",
      "steps": [
        "监听 ctx.on('tools/result', (exec, result))，从 exec.name 与 exec.arguments 打印调用信息。",
        "遍历 result.content，对 type 为 text 的块取 text 字段拼接输出。",
        "需要还原 turn/*、step/*、tool/call、tool/result 与 compaction/* 时监听 session/event 并检查 event.type。"
      ],
      "boundaries": [
        "tools/result 是 Cordis 事件，tool/result 是会话记录事件类型，两者同名不同层。",
        "监听器也是 effect，插件卸载时自动移除。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "tl-q1-contract",
      "act": "起",
      "template": "Q1",
      "title": "分清工具的入参、返回值与渲染",
      "summary": "parameters 校验模型入参，execute 返回规范值，output.render 生成模型可见内容。",
      "bullets": [
        "inject 保证工具注册表先就绪。",
        "三个契约各自独立。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "docAnchor": "define-tool",
      "body": {
        "questions": [
          {
            "id": "tl-q1-a",
            "prompt": "自定义工具插件为什么要写 export const inject = ['tools']？",
            "options": [
              "让 Cordis 等待工具注册表就绪后再执行 apply",
              "让工具自动变成内置命令",
              "跳过 schema 校验"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方说明 inject 让 Cordis 等待工具注册表就绪。"
          },
          {
            "id": "tl-q1-b",
            "prompt": "execute 的返回值与 output.render 的关系是什么？",
            "options": [
              "execute 返回 output.schema 声明的规范值，render 再转成模型可见内容",
              "两者都必须返回字符串",
              "render 在 execute 之前调用"
            ],
            "correctIndex": 0,
            "factId": "F2",
            "explanation": "defineTool 分层处理规范值与面向模型的内容。"
          }
        ]
      }
    },
    {
      "id": "tl-t5-c3",
      "act": "起",
      "template": "T5",
      "title": "C3 工具注册与清理日志热点",
      "summary": "日志同时给出 descriptor 键集合与 effect 生命周期两处证据。",
      "bullets": [
        "注册行给出 parameters 的键。",
        "收尾行确认 effect cleanup。"
      ],
      "factRefs": [
        "F6",
        "F12"
      ],
      "docAnchor": "c3-effect",
      "body": {
        "title": "C3 实机日志 · 自定义工具注册与 effect 清理",
        "imageKey": "w3-tool-registered",
        "alt": "C3 实机日志 · 自定义工具注册与 effect 清理",
        "points": [
          {
            "id": "tl-p1",
            "n": 1,
            "label": "注册行",
            "x": 34,
            "y": 28,
            "text": "registered=greet，params=[\"type\",\"properties\",\"required\"] 表明参数 schema 已生成。",
            "factRef": "F6"
          },
          {
            "id": "tl-p2",
            "n": 2,
            "label": "effect 武装",
            "x": 26,
            "y": 56,
            "text": "[w3-tool] effect armed，自定义资源交由框架托管。",
            "factRef": "F6"
          },
          {
            "id": "tl-p3",
            "n": 3,
            "label": "effect 清理",
            "x": 30,
            "y": 82,
            "text": "[w3-tool] effect cleanup，插件卸载时处置器被调用。",
            "factRef": "F12"
          }
        ]
      }
    },
    {
      "id": "tl-t3-anatomy",
      "act": "承",
      "template": "T3",
      "title": "把 greet 示例拆成五个部件",
      "summary": "按官方示例逐项归位 name、parameters、schema、render 与 execute。",
      "bullets": [
        "description 面向模型说明用途。",
        "required 标记必填参数。"
      ],
      "factRefs": [
        "F2",
        "F3"
      ],
      "docAnchor": "define-tool",
      "body": {
        "title": "defineTool 结构",
        "groups": [
          {
            "id": "meta",
            "label": "元信息与入参"
          },
          {
            "id": "run",
            "label": "执行与呈现"
          }
        ],
        "items": [
          {
            "id": "tl-i1",
            "label": "name: 'greet' 与 description",
            "groupId": "meta"
          },
          {
            "id": "tl-i2",
            "label": "parameters.name.type = 'string'",
            "groupId": "meta"
          },
          {
            "id": "tl-i3",
            "label": "parameters.name.required = true",
            "groupId": "meta"
          },
          {
            "id": "tl-i4",
            "label": "output.schema: { type: 'string' }",
            "groupId": "run"
          },
          {
            "id": "tl-i5",
            "label": "output.render 返回 text 块数组",
            "groupId": "run"
          },
          {
            "id": "tl-i6",
            "label": "async execute(args) 返回问候字符串",
            "groupId": "run"
          }
        ]
      }
    },
    {
      "id": "tl-t2-call",
      "act": "承",
      "template": "T2",
      "title": "给定入参推导工具输出",
      "summary": "defineTool 按 parameters 校验入参，execute 生成规范值，render 封装文本块。",
      "bullets": [
        "入参名缺失会先被 parameters 拦住。",
        "协议白名单由工具逻辑自行声明。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F7"
      ],
      "docAnchor": "urlmeta-repro",
      "body": {
        "title": "入参与结果推导",
        "controls": [
          {
            "id": "input",
            "label": "模型传入的参数",
            "options": [
              "valid",
              "missing-name"
            ]
          },
          {
            "id": "proto",
            "label": "URL 元信息工具协议",
            "options": [
              "http",
              "other"
            ]
          }
        ],
        "rules": [
          {
            "id": "tl-r1",
            "when": {
              "input": "valid",
              "proto": "http"
            },
            "available": true,
            "resultZh": "greet 返回 `Hello, Ada!`；URL 元信息夹具输出 Title 与 Description 文本块。",
            "actionZh": "output.render 生成 [{\"type\":\"text\",\"text\":...}]。",
            "factRef": "F3"
          },
          {
            "id": "tl-r2",
            "when": {
              "input": "missing-name",
              "proto": "http"
            },
            "available": false,
            "resultZh": "parameters 中 name 为 required，入参缺失时校验不通过。",
            "actionZh": "补齐 string 类型 name 后再调用。",
            "factRef": "F3"
          },
          {
            "id": "tl-r3",
            "when": {
              "input": "valid",
              "proto": "other"
            },
            "available": false,
            "resultZh": "C7 复现中非 http/https 协议返回 Error: unsupported protocol。",
            "actionZh": "仅传入受支持的 http 或 https 地址。",
            "factRef": "F7"
          }
        ]
      }
    },
    {
      "id": "tl-t5-c7",
      "act": "承",
      "template": "T5",
      "title": "C7 URL 元信息复现日志热点",
      "summary": "C7 逐项记录标题、描述、摘要长度、渲染文本块与非法协议处理结果。",
      "bullets": [
        "使用本地 HTTP 夹具。",
        "未做真实外网抓取验证。"
      ],
      "factRefs": [
        "F7"
      ],
      "docAnchor": "urlmeta-repro",
      "body": {
        "title": "C7 实机日志 · url-meta 工具核心本地复现",
        "imageKey": "w3-urlmeta",
        "alt": "C7 实机日志 · url-meta 工具核心本地复现",
        "points": [
          {
            "id": "tl-p4",
            "n": 1,
            "label": "抓取开关",
            "x": 28,
            "y": 24,
            "text": "title=true、desc=true、summaryLen=120，说明元数据提取与摘要截断逻辑生效。",
            "factRef": "F7"
          },
          {
            "id": "tl-p5",
            "n": 2,
            "label": "渲染文本块",
            "x": 52,
            "y": 52,
            "text": "rendered 返回 text 块，以 Title 与 Description 开头。",
            "factRef": "F7"
          },
          {
            "id": "tl-p6",
            "n": 3,
            "label": "协议限制",
            "x": 34,
            "y": 82,
            "text": "invalidProtocol=Error: unsupported protocol，http200WithFixture=true。",
            "factRef": "F7"
          }
        ]
      }
    },
    {
      "id": "tl-t1-lifecycle",
      "act": "转",
      "template": "T1",
      "title": "工具注册与 effect 清理流转",
      "summary": "注册随 ctx 追踪，配置热替换或插件卸载时先清理旧注册再加载新实例。",
      "bullets": [
        "C3 实测覆盖 armed 与 cleanup 两端。",
        "旧注册不会残留。"
      ],
      "factRefs": [
        "F6",
        "F12"
      ],
      "docAnchor": "c3-effect",
      "body": {
        "title": "工具注册与清理",
        "initialStateId": "t0",
        "states": [
          {
            "id": "t0",
            "label": "inject 等待 tools 服务",
            "desc": "服务未就绪时保持 PENDING。"
          },
          {
            "id": "t1",
            "label": "ctx.tools.register 完成",
            "desc": "输出 registered=greet 与参数键。"
          },
          {
            "id": "t2",
            "label": "工具可被模型调用",
            "desc": "execute 返回规范值并经 render 呈现。"
          },
          {
            "id": "t3",
            "label": "effect armed 并等待卸载",
            "desc": "自定义资源交由框架托管。"
          },
          {
            "id": "t4",
            "label": "effect cleanup 完成",
            "desc": "工具注册随插件卸载自动撤销。"
          }
        ],
        "actions": [
          {
            "id": "t-a1",
            "label": "tools 服务就绪",
            "from": "t0",
            "to": "t1",
            "noteZh": "apply 执行 register。",
            "factRef": "F1"
          },
          {
            "id": "t-a2",
            "label": "注册进入运行时",
            "from": "t1",
            "to": "t2",
            "noteZh": "模型侧可见 greet。",
            "factRef": "F3"
          },
          {
            "id": "t-a3",
            "label": "执行 effect 回调",
            "from": "t1",
            "to": "t3",
            "noteZh": "C3 输出 effect armed。",
            "factRef": "F6"
          },
          {
            "id": "t-a4",
            "label": "卸载或热替换",
            "from": "t3",
            "to": "t4",
            "noteZh": "C3 输出 effect cleanup。",
            "factRef": "F6"
          },
          {
            "id": "t-a5",
            "label": "重新加载新实例",
            "from": "t4",
            "to": "t0",
            "noteZh": "进入下一轮等待与注册。",
            "factRef": "F12"
          },
          {
            "id": "t-a6",
            "label": "注册 effect 回调",
            "from": "t2",
            "to": "t3",
            "noteZh": "effect armed 并等待卸载。",
            "factRef": "F6"
          }
        ],
        "goalStateIds": [
          "t4"
        ]
      }
    },
    {
      "id": "tl-t4-cases",
      "act": "转",
      "template": "T4",
      "title": "旧案例与本地复现的边界分诊",
      "summary": "区分已证实的本地核心复现与尚未逐站验证的外网行为。",
      "bullets": [
        "C7 用离线夹具而非外网。",
        "不要宣称为全量兼容证明。"
      ],
      "factRefs": [
        "F4",
        "F7"
      ],
      "docAnchor": "urlmeta-repro",
      "body": {
        "title": "案例证据边界",
        "scenarios": [
          {
            "id": "tl-c1",
            "title": "情形一：要说明 cases/03-url-meta 的工具核心是否可运行",
            "symptom": "旧案例文档与当前官方接口之间存在版本跨度。",
            "factRef": "F7",
            "options": [
              {
                "label": "引用 C7 本地离线夹具复现，明确只覆盖标题、描述、摘要与协议限制",
                "correct": true,
                "explain": "C7 日志逐项列出 title、desc、summaryLen、rendered 与 invalidProtocol。"
              },
              {
                "label": "写成已在所有外网站点完整通过",
                "correct": false,
                "explain": "本轮未做真实外网逐站抓取，超出证据边界。"
              }
            ]
          },
          {
            "id": "tl-c2",
            "title": "情形二：把官方 greet 示例接入本地开发循环",
            "symptom": "模型侧没有出现 greet 工具。",
            "factRef": "F4",
            "options": [
              {
                "label": "核对 inject、ctx.tools.register 与 --patch 路径，并按官方提示词调用",
                "correct": true,
                "explain": "官方给出完整命令与 Use the greet tool to greet Ada. 提示词。"
              },
              {
                "label": "工具必须发布到 npm 才能被本地模型调用",
                "correct": false,
                "explain": "--patch overlay 即可加载本地插件。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "tl-t3-events",
      "act": "合",
      "template": "T3",
      "title": "区分 Cordis 事件与会话事件",
      "summary": "工具运行日志走 tools/result，持久化会话记录通过 session/event 观察。",
      "bullets": [
        "命名规则 namespace/action 与 event.type 分属两层。",
        "监听器随插件卸载清理。"
      ],
      "factRefs": [
        "F8",
        "F9"
      ],
      "docAnchor": "observe-tools",
      "body": {
        "title": "事件归类",
        "groups": [
          {
            "id": "cordis",
            "label": "Cordis 事件"
          },
          {
            "id": "session",
            "label": "持久化会话事件类型"
          }
        ],
        "items": [
          {
            "id": "tl-e1",
            "label": "tools/result",
            "groupId": "cordis"
          },
          {
            "id": "tl-e2",
            "label": "agent/pre-step",
            "groupId": "cordis"
          },
          {
            "id": "tl-e3",
            "label": "tool/call",
            "groupId": "session"
          },
          {
            "id": "tl-e4",
            "label": "tool/result",
            "groupId": "session"
          },
          {
            "id": "tl-e5",
            "label": "turn/* 与 step/*",
            "groupId": "session"
          },
          {
            "id": "tl-e6",
            "label": "compaction/*",
            "groupId": "session"
          }
        ]
      }
    },
    {
      "id": "tl-t2-observer",
      "act": "合",
      "template": "T2",
      "title": "日志插件观察到的字段组合",
      "summary": "exec 提供工具名与参数，result.content 提供文本块内容。",
      "bullets": [
        "result.content 可能含非 text 块。",
        "截取长度由日志插件自行决定。"
      ],
      "factRefs": [
        "F9"
      ],
      "docAnchor": "observe-tools",
      "body": {
        "title": "tools/result 回调取值",
        "controls": [
          {
            "id": "field",
            "label": "读取字段",
            "options": [
              "exec",
              "result-content"
            ]
          },
          {
            "id": "type",
            "label": "内容块类型",
            "options": [
              "text",
              "other"
            ]
          }
        ],
        "rules": [
          {
            "id": "tl-r4",
            "when": {
              "field": "exec",
              "type": "text"
            },
            "available": true,
            "resultZh": "exec.name 与 JSON.stringify(exec.arguments) 组成调用日志。",
            "actionZh": "例如 [tool] greet({\"name\":\"Ada\"})。",
            "factRef": "F9"
          },
          {
            "id": "tl-r5",
            "when": {
              "field": "result-content",
              "type": "text"
            },
            "available": true,
            "resultZh": "把 type 为 text 的块拼接并截取前 100 字符输出。",
            "actionZh": "对应 [tool result] 行。",
            "factRef": "F9"
          },
          {
            "id": "tl-r6",
            "when": {
              "field": "result-content",
              "type": "other"
            },
            "available": false,
            "resultZh": "官方示例把非 text 块映射为空字符串，不产生可见文本。",
            "actionZh": "按块类型分别处理再拼接。",
            "factRef": "F9"
          },
          {
            "id": "tl-r7",
            "when": {
              "field": "exec",
              "type": "other"
            },
            "available": true,
            "resultZh": "exec 字段与内容块类型无关，照常输出调用名与参数。",
            "actionZh": "调用行与结果行分别组装。",
            "factRef": "F9"
          }
        ]
      }
    },
    {
      "id": "tl-t4-boundary",
      "act": "合",
      "template": "T4",
      "title": "工具证据能覆盖到哪一步",
      "summary": "把官方示例、本地 C3/C7 与尚未验证的外网案例分层陈述。",
      "bullets": [
        "事实文本标注 evidenceType。",
        "未验证项不写成已通过。"
      ],
      "factRefs": [
        "F4",
        "F6",
        "F7"
      ],
      "docAnchor": "urlmeta-repro",
      "body": {
        "title": "证据分层判断",
        "scenarios": [
          {
            "id": "tl-c3",
            "title": "情形一：页面要写 URL 元信息工具的真实网络抓取结论",
            "symptom": "手头只有本地夹具日志。",
            "factRef": "F7",
            "options": [
              {
                "label": "只写本地离线夹具复现的核心逻辑，并注明未做真实外网抓取",
                "correct": true,
                "explain": "C7 日志写明 http200WithFixture=true，证据类型是 local-run。"
              },
              {
                "label": "补一句已在全部站点验证通过",
                "correct": false,
                "explain": "没有对应取证，属于越界陈述。"
              }
            ]
          },
          {
            "id": "tl-c4",
            "title": "情形二：要证明工具注册不会在热替换后残留",
            "symptom": "担心旧实例工具仍可见。",
            "factRef": "F6",
            "options": [
              {
                "label": "引用 C3 的 effect cleanup 与官方 effect 自动清理约定",
                "correct": true,
                "explain": "C3 日志同时记录 armed 与 cleanup，官方明确注册属于 effect。"
              },
              {
                "label": "重启整机是唯一办法",
                "correct": false,
                "explain": "插件卸载与热替换会自动清理注册。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "tl-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对工具契约与事件层",
      "summary": "三道题串联 parameters、render 与事件命名两层。",
      "bullets": [
        "C3 与 C7 可作为回答依据。"
      ],
      "factRefs": [
        "F2",
        "F6",
        "F8"
      ],
      "docAnchor": "observe-tools",
      "body": {
        "questions": [
          {
            "id": "tl-fq1",
            "prompt": "在 defineTool 中，output.schema 与 output.render 分别约束什么？",
            "options": [
              "schema 约束 execute 的规范返回值，render 生成模型可见内容",
              "两者都约束模型入参",
              "schema 约束日志格式"
            ],
            "correctIndex": 0,
            "factId": "F2",
            "explanation": "官方说明 execute 返回 output.schema 声明的规范值，render 再转换。"
          },
          {
            "id": "tl-fq2",
            "prompt": "C3 日志中哪两行共同证明工具注册随插件生命周期清理？",
            "options": [
              "[w3-tool] effect armed 与 [w3-tool] effect cleanup",
              "token 与端口",
              "ValidationError 与 warning"
            ],
            "correctIndex": 0,
            "factId": "F6",
            "explanation": "armed 与 cleanup 分别对应资源托管与卸载处置。"
          },
          {
            "id": "tl-fq3",
            "prompt": "要观察持久化的 tool/call 与 turn/* 记录，应该监听哪个 Cordis 事件？",
            "options": [
              "session/event 并检查 event.type",
              "直接监听 tool/call",
              "监听 tools/register"
            ],
            "correctIndex": 0,
            "factId": "F8",
            "explanation": "官方明确这些是会话事件类型而非同名 Cordis 事件。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "模型侧看不到新注册的自定义工具",
      "cause": "可能缺少 export const inject = ['tools']，或 --patch 覆盖层路径未被 loader 找到。",
      "firstStep": "核对 inject 声明、ctx.tools.register 调用与 cordis.yml 的绝对路径，再看启动日志中的 registered 行。",
      "factRefs": [
        "F1",
        "F3",
        "F6"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "监听 tool/result 没有收到回调",
      "cause": "tool/result 是持久化会话事件类型，不是同名 Cordis 事件。",
      "firstStep": "监听 Cordis 的 tools/result，或监听 session/event 后按 event.type 过滤。",
      "factRefs": [
        "F8",
        "F9"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "自定义工具插件通过什么把工具加入注册表？",
      "answer": "ctx.tools.register(defineTool({...}))",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "defineTool 根据哪个字段推导并校验 args？",
      "answer": "parameters",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "C3 中证明注册与卸载清理的两条关键输出是？",
      "answer": "registered=greet 与 effect cleanup",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "URL 元信息工具在非 http/https 协议下的 C7 结果是？",
      "answer": "Error: unsupported protocol",
      "factRefs": [
        "F7"
      ]
    }
  ],
  "faq": [
    {
      "question": "这页是否证明旧社区案例 cases/02-arxiv 与 cases/03-url-meta 全量兼容？",
      "answer": "没有。本轮在本地用离线 HTTP 夹具复现了 URL 元信息工具的核心逻辑（标题、描述、摘要长度、文本块渲染与协议限制），没有做真实外网逐站抓取，也没有逐项复跑旧案例全部步骤；301 目标落在本页而证据口径按本地复现陈述。",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "工具注册后还要手动反注册吗？",
      "answer": "不用。ctx.tools.register 属于由 ctx 追踪的注册，插件卸载或配置热替换时自动清理；C3 日志的 effect armed 与 effect cleanup 对应这一过程。",
      "factRefs": [
        "F6",
        "F12"
      ]
    }
  ]
};
