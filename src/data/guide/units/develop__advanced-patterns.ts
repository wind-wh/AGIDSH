import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/advanced-patterns",
    "section": "develop",
    "slug": "advanced-patterns",
    "canonical": "/dsharness-guide/develop/advanced-patterns/",
    "title": "能力分层与适配器模式",
    "titleTag": "能力分层与适配器模式 - AGIDSH",
    "description": "依据官方能力三角色设计、模型适配器手册与动态配置文档（对照 0.4.1-alpha.1），说明服务定义、提供方与消费方的 seam 边界、流式分片协议义务、密钥注入与持久化动态配置。",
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
      "text": "当能力需要可替换提供方时，Harness 区分 Service Definition、Service Provider 与 Consumer 三种角色；三者完整构成其 seam，任何单一角色都不是 seam。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/index.zh.md",
      "sourcePath": "docs/user/develop/practice/index.zh.md",
      "blobSha": "bdd1d446b575046cf828286a1dd4a04aa5fa409b"
    },
    {
      "id": "F2",
      "text": "Bash 能力示例：dsh-shell 是 Service Definition，定义服务与请求结果类型；dsh-bash-local 是 Provider，在本地执行命令；dsh-tool-bash 是 Consumer，把能力公开为模型工具并 inject ['shell']。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/index.zh.md",
      "sourcePath": "docs/user/develop/practice/index.zh.md",
      "blobSha": "bdd1d446b575046cf828286a1dd4a04aa5fa409b"
    },
    {
      "id": "F3",
      "text": "拆分带来提供方可替换、独立演进与依赖解耦；Provider 与 Consumer 互不依赖，都只依赖 Service Definition 包，更换提供方时定义与工具保持不变。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/index.zh.md",
      "sourcePath": "docs/user/develop/practice/index.zh.md",
      "blobSha": "bdd1d446b575046cf828286a1dd4a04aa5fa409b"
    },
    {
      "id": "F4",
      "text": "官方提醒不要预防性拆分：只有角色需要独立演进时才分不同包，简单工具插件无需拆分；Service Definition 拥有 Request/Result 类型，默认值处理应走显式 resolve(request): Spec 步骤。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/index.zh.md",
      "sourcePath": "docs/user/develop/practice/index.zh.md",
      "blobSha": "bdd1d446b575046cf828286a1dd4a04aa5fa409b"
    },
    {
      "id": "F5",
      "text": "三角色落地顺序：先写抽象 Service 子类与 Request/Result 接口，再写继承该抽象类的本地 Provider 并在 apply 中 ctx.use(MyCapLocal)，最后写 inject ['tools','myCap'] 的工具消费方。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/index.zh.md",
      "sourcePath": "docs/user/develop/practice/index.zh.md",
      "blobSha": "bdd1d446b575046cf828286a1dd4a04aa5fa409b"
    },
    {
      "id": "F6",
      "text": "LLM 适配器是继承 LlmAdapter 并实现 stream() 的类，把提供方无关请求转为具体 API 调用并把响应转为 StreamChunk；通过 ctx.llm.registerAdapter(config.providers, adapter) 注册。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/llm-adapter.zh.md",
      "sourcePath": "docs/user/develop/practice/llm-adapter.zh.md",
      "blobSha": "513c9fc2c6c7a8f9d388d9911e2e37005ff97a70"
    },
    {
      "id": "F7",
      "text": "适配器协议义务：在 finish 之前发出 usage，finish 之后不再发出任何内容；工具调用 arguments 全程为原始 JSON 字符串，流式片段用 argumentsDelta；块 index 按首次出现顺序分配并复用。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-an-llm-adapter.zh.md",
      "sourcePath": "docs/cookbook/adding-an-llm-adapter.zh.md",
      "blobSha": "114745b7e07e807cbdd894ed69014455914ca68f"
    },
    {
      "id": "F8",
      "text": "适配器错误有且仅有两条合法路径：从 stream() 抛出带稳定 code 的 LlmError，或以 finish {kind: 'error' | 'aborted'} 结束流；不支持的 GenerateOptions 字段应抛 LlmError(..., 'UNSUPPORTED_OPTION')，不可静默丢弃。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-an-llm-adapter.zh.md",
      "sourcePath": "docs/cookbook/adding-an-llm-adapter.zh.md",
      "blobSha": "114745b7e07e807cbdd894ed69014455914ca68f"
    },
    {
      "id": "F9",
      "text": "密钥采用 Cordis 原生方式管理：schemastery Config 带环境变量回退，通过 cordis.yml 的 `!!js process.env.MY_KEY` 注入；不要在代码中读取自行约定的密钥文件。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-an-llm-adapter.zh.md",
      "sourcePath": "docs/cookbook/adding-an-llm-adapter.zh.md",
      "blobSha": "114745b7e07e807cbdd894ed69014455914ca68f"
    },
    {
      "id": "F10",
      "text": "动态配置持久化插件需要智能体模式或传统模式提供 Plugin Manager 与只读运行时检查；官方示例在智能体模式准备提供 ping 的 Streamable HTTP MCP 服务器，通过提示词让 agent 写纯配置组合包插入 @deepseek-ai/dsh-mcp-client 并用 plugin_manager install_bundle 安装。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/dynamic-cordis.zh.md",
      "sourcePath": "docs/user/develop/practice/dynamic-cordis.zh.md",
      "blobSha": "fd65726684c6e3cab61213695761534bf4af1c32"
    },
    {
      "id": "F11",
      "text": "动态配置返回 restart-required 的已保存条目尚未激活；激活 HMR 时工具可出现在同一个运行中会话里，检查 application: applied 与 mcp__demo__ping 调用结果。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/practice/dynamic-cordis.zh.md",
      "sourcePath": "docs/user/develop/practice/dynamic-cordis.zh.md",
      "blobSha": "fd65726684c6e3cab61213695761534bf4af1c32"
    },
    {
      "id": "F12",
      "text": "实操手册目录覆盖添加工具、添加 LLM 适配器、会话格式版本与扩展手册等主题；0.4.1-alpha.1 删除了「动态工作流」一行，上下文压缩的溢出恢复挂在 agent/request-finish 瀑布事件上。",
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
      "label": "三角色",
      "value": "Service Definition / Provider / Consumer",
      "factRef": "F1"
    },
    {
      "label": "seam 定义",
      "value": "三种角色完整构成，单一角色不是 seam",
      "factRef": "F1"
    },
    {
      "label": "解耦关系",
      "value": "Provider 与 Consumer 互不依赖",
      "factRef": "F3"
    },
    {
      "label": "拆分纪律",
      "value": "角色需独立演进时才拆包",
      "factRef": "F4"
    },
    {
      "label": "适配器入口",
      "value": "extends LlmAdapter 实现 stream()",
      "factRef": "F6"
    },
    {
      "label": "流结束顺序",
      "value": "usage 在 finish 之前，finish 后无输出",
      "factRef": "F7"
    },
    {
      "label": "密钥注入",
      "value": "`!!js process.env.MY_KEY`",
      "factRef": "F9"
    },
    {
      "label": "动态配置",
      "value": "Plugin Manager + install_bundle",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "capability-seam",
      "heading": "能力三角色与 seam 的边界",
      "conclusionZh": "Service Definition 拥有类型，Provider 提供实现，Consumer 面向模型，三者共同构成可替换能力。",
      "appliesLine": "适用：Bash 之类需要多提供方的能力",
      "steps": [
        "先写 Service Definition：抽象 Service 子类与 Request/Result 接口。",
        "再写 Service Provider：继承抽象类，在 apply 中 ctx.use(MyCapLocal) 提供实现。",
        "最后写 Consumer：inject ['tools','myCap']，把能力注册成模型工具；在 cordis.yml 按行选择提供方。"
      ],
      "boundaries": [
        "不要预防性拆分，简单工具放一个包即可。",
        "Provider 与 Consumer 之间不建立直接依赖。"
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
      "id": "llm-adapter",
      "heading": "LLM 适配器的协议义务",
      "conclusionZh": "适配器以 StreamChunk 序列与两条错误路径对接运行时，密钥通过 Config 与 `!!js` 注入。",
      "appliesLine": "适用：接入新的模型提供方",
      "steps": [
        "实现 stream(options: GenerateOptions): AsyncIterable<StreamChunk>，把消息转成提供方格式并把响应转成分片。",
        "在 finish 之前发出 usage，工具 arguments 保持原始 JSON 字符串，按首次出现顺序分配块 index。",
        "传输或协议故障抛带稳定 code 的 LlmError，带内故障用 finish {kind: 'error' | 'aborted'} 结束流。"
      ],
      "boundaries": [
        "不支持的 options 字段要抛 UNSUPPORTED_OPTION，不可静默忽略。",
        "不要在代码中读取自行约定的密钥文件。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "relatedUrl": "/dsharness-guide/develop/config/"
    },
    {
      "id": "dynamic-cordis",
      "heading": "通过提示词配置持久化插件",
      "conclusionZh": "Plugin Manager 让 agent 写纯配置组合包并安装进当前 profile，HMR 决定何时生效。",
      "appliesLine": "适用：智能体模式与传统模式的动态配置",
      "steps": [
        "在智能体模式准备提供 ping 的 Streamable HTTP MCP 服务器，并把实际端点写进提示词。",
        "agent 编写插入 @deepseek-ai/dsh-mcp-client 的纯配置 patch，通过 plugin_manager install_bundle 安装。",
        "核对 application: applied 与 mcp__demo__ping 结果；遇到 restart-required 时先处理待激活条目。"
      ],
      "boundaries": [
        "插件配置属于当前 profile，影响其会话并在进程重启后保留。",
        "修改配置前先读取组合包 patch，停用或移除条目走 Plugin Manager。"
      ],
      "factRefs": [
        "F10",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "ap-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "先确定是否该拆分能力",
      "summary": "三角色拆分服务于可替换提供方，简单场景保持单包。",
      "bullets": [
        "三者合起来才是 seam。",
        "Provider 与 Consumer 互不依赖。"
      ],
      "factRefs": [
        "F1",
        "F4"
      ],
      "docAnchor": "capability-seam",
      "body": {
        "questions": [
          {
            "id": "ap-q1-a",
            "prompt": "在 Harness 能力分层里，seam 指什么？",
            "options": [
              "Service Definition、Service Provider 与 Consumer 三者的完整构成",
              "单独一个工具类",
              "一个 npm 包名"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方明确任何单一角色都不是 seam。"
          },
          {
            "id": "ap-q1-b",
            "prompt": "什么时候应把角色拆成不同包？",
            "options": [
              "角色需要独立演进或替换时",
              "每个插件一律拆三包",
              "文件超过一百行时"
            ],
            "correctIndex": 0,
            "factId": "F4",
            "explanation": "官方提醒不要预防性拆分。"
          }
        ]
      }
    },
    {
      "id": "ap-t3-seam",
      "act": "起",
      "template": "T3",
      "title": "Bash 能力三角色归位",
      "summary": "定义类型、本地执行与模型工具各占一个角色。",
      "bullets": [
        "工具端点 inject ['shell']。",
        "换提供方不改定义与工具。"
      ],
      "factRefs": [
        "F2",
        "F3"
      ],
      "docAnchor": "capability-seam",
      "body": {
        "title": "Bash seam 归类",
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
            "id": "ap-i1",
            "label": "dsh-shell 定义服务与请求结果类型",
            "groupId": "def"
          },
          {
            "id": "ap-i2",
            "label": "MyCapRequest 与 MyCapResult 接口",
            "groupId": "def"
          },
          {
            "id": "ap-i3",
            "label": "dsh-bash-local 在本地执行命令",
            "groupId": "prov"
          },
          {
            "id": "ap-i4",
            "label": "MyCapLocal 继承抽象 Service",
            "groupId": "prov"
          },
          {
            "id": "ap-i5",
            "label": "dsh-tool-bash 公开为模型可调用工具",
            "groupId": "cons"
          },
          {
            "id": "ap-i6",
            "label": "工具插件 inject ['tools','myCap']",
            "groupId": "cons"
          }
        ]
      }
    },
    {
      "id": "ap-t2-replace",
      "act": "承",
      "template": "T2",
      "title": "替换提供方时的改动范围",
      "summary": "改动集中在 cordis.yml 的提供方行，定义包与消费包保持不变。",
      "bullets": [
        "Provider 与 Consumer 互不依赖。",
        "默认值在 resolve 步骤显式处理。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5"
      ],
      "docAnchor": "capability-seam",
      "body": {
        "title": "替换范围推演",
        "controls": [
          {
            "id": "layer",
            "label": "变更位置",
            "options": [
              "provider-row",
              "definition",
              "consumer"
            ]
          },
          {
            "id": "contract",
            "label": "是否保持 Definition 契约",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "ap-r1",
            "when": {
              "layer": "provider-row",
              "contract": "yes"
            },
            "available": true,
            "resultZh": "只替换 cordis.yml 中的提供方行，定义与工具保持不变。",
            "actionZh": "新的 Service Provider 实现同一抽象服务。",
            "factRef": "F3"
          },
          {
            "id": "ap-r2",
            "when": {
              "layer": "definition",
              "contract": "yes"
            },
            "available": true,
            "resultZh": "定义稳定时很少改动，Request/Result 类型由 Definition 拥有。",
            "actionZh": "Provider 与 Consumer 继续只依赖定义包。",
            "factRef": "F4"
          },
          {
            "id": "ap-r3",
            "when": {
              "layer": "consumer",
              "contract": "yes"
            },
            "available": true,
            "resultZh": "Consumer 可独立调整能力向模型呈现的方式。",
            "actionZh": "保持 inject 指向定义中的服务名。",
            "factRef": "F3"
          },
          {
            "id": "ap-r4",
            "when": {
              "layer": "provider-row",
              "contract": "no"
            },
            "available": false,
            "resultZh": "提供方不遵守 Service Definition 时，Consumer 无法按约定调用。",
            "actionZh": "先对齐 Request/Result 与服务名再替换。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "ap-t1-adapter",
      "act": "承",
      "template": "T1",
      "title": "LLM 适配器的流分片顺序",
      "summary": "block-start、text-delta、block-end、usage 与 finish 有严格先后约束。",
      "bullets": [
        "finish 之后不再发出任何内容。",
        "arguments 保持原始 JSON 字符串。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8"
      ],
      "docAnchor": "llm-adapter",
      "body": {
        "title": "StreamChunk 顺序",
        "initialStateId": "ap-s0",
        "states": [
          {
            "id": "ap-s0",
            "label": "stream 开始生成",
            "desc": "按首次出现顺序分配块 index。"
          },
          {
            "id": "ap-s1",
            "label": "块开始与增量输出",
            "desc": "block-start 后多次 text-delta 或 argumentsDelta。"
          },
          {
            "id": "ap-s2",
            "label": "块结束",
            "desc": "block-end 携带完整块，工具参数仍为 JSON 字符串。"
          },
          {
            "id": "ap-s3",
            "label": "发出 usage",
            "desc": "必须在 finish 之前。"
          },
          {
            "id": "ap-s4",
            "label": "finish 结束流",
            "desc": "此后不再发出任何分片。"
          }
        ],
        "actions": [
          {
            "id": "ap-a1",
            "label": "发出 block-start",
            "from": "ap-s0",
            "to": "ap-s1",
            "noteZh": "index 按首次出现顺序分配。",
            "factRef": "F7"
          },
          {
            "id": "ap-a2",
            "label": "发送增量分片",
            "from": "ap-s1",
            "to": "ap-s1",
            "noteZh": "同块 delta 复用 index。",
            "factRef": "F7"
          },
          {
            "id": "ap-a3",
            "label": "发出 block-end",
            "from": "ap-s1",
            "to": "ap-s2",
            "noteZh": "arguments 全程保持原始 JSON 字符串。",
            "factRef": "F7"
          },
          {
            "id": "ap-a4",
            "label": "缓冲并 flush usage",
            "from": "ap-s2",
            "to": "ap-s3",
            "noteZh": "usage 先于 finish。",
            "factRef": "F7"
          },
          {
            "id": "ap-a5",
            "label": "发出 finish",
            "from": "ap-s3",
            "to": "ap-s4",
            "noteZh": "finish 后不再输出。",
            "factRef": "F7"
          }
        ],
        "goalStateIds": [
          "ap-s4"
        ]
      }
    },
    {
      "id": "ap-t4-errors",
      "act": "转",
      "template": "T4",
      "title": "适配器错误与选项不支持怎么走",
      "summary": "两条错误路径按故障类别选择，不支持的选项不能静默丢弃。",
      "bullets": [
        "传输与协议故障用 LlmError。",
        "带内故障用 finish 的 error 或 aborted。"
      ],
      "factRefs": [
        "F8",
        "F9"
      ],
      "docAnchor": "llm-adapter",
      "body": {
        "title": "适配器故障分诊",
        "scenarios": [
          {
            "id": "ap-c1",
            "title": "情形一：提供方不支持 stop 列表却收到该字段",
            "symptom": "如果不处理，停止序列会被静默忽略。",
            "factRef": "F8",
            "options": [
              {
                "label": "抛出 LlmError(..., 'UNSUPPORTED_OPTION')",
                "correct": true,
                "explain": "官方明确不支持的字段要显式报错，不可静默丢弃。"
              },
              {
                "label": "过滤掉 stop 继续请求",
                "correct": false,
                "explain": "静默丢弃不符合协议义务。"
              }
            ]
          },
          {
            "id": "ap-c2",
            "title": "情形二：密钥写死在插件源码里",
            "symptom": "不同部署要改代码才能换密钥。",
            "factRef": "F9",
            "options": [
              {
                "label": "改为 schemastery Config 并经 cordis.yml 的 `!!js process.env.MY_KEY` 注入",
                "correct": true,
                "explain": "官方采用 Cordis 原生密钥管理方式。"
              },
              {
                "label": "插件自行读取约定的密钥文件",
                "correct": false,
                "explain": "官方明确不要读取自行约定的密钥文件。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ap-t3-dynamic",
      "act": "转",
      "template": "T3",
      "title": "动态配置与静态安装分组",
      "summary": "区分需要 Plugin Manager 的运行时配置与随 profile 持久化的安装结果。",
      "bullets": [
        "动态配置属于当前 profile。",
        "restart-required 条目尚未激活。"
      ],
      "factRefs": [
        "F10",
        "F11"
      ],
      "docAnchor": "dynamic-cordis",
      "body": {
        "title": "配置方式归类",
        "groups": [
          {
            "id": "dynamic",
            "label": "对话驱动的动态配置"
          },
          {
            "id": "result",
            "label": "状态与生效条件"
          }
        ],
        "items": [
          {
            "id": "ap-d1",
            "label": "agent 编写纯配置组合包",
            "groupId": "dynamic"
          },
          {
            "id": "ap-d2",
            "label": "plugin_manager install_bundle",
            "groupId": "dynamic"
          },
          {
            "id": "ap-d3",
            "label": "配置属于当前 profile 且跨重启保留",
            "groupId": "result"
          },
          {
            "id": "ap-d4",
            "label": "application: applied 表示管理成功",
            "groupId": "result"
          },
          {
            "id": "ap-d5",
            "label": "restart-required 条目未激活",
            "groupId": "result"
          },
          {
            "id": "ap-d6",
            "label": "HMR 开启时工具可出现在同一会话",
            "groupId": "result"
          }
        ]
      }
    },
    {
      "id": "ap-t2-checks",
      "act": "合",
      "template": "T2",
      "title": "适配器实现核对组合",
      "summary": "按流式顺序、错误路径与密钥来源三组条件核对实现。",
      "bullets": [
        "finish 之后的输出属于协议违例。",
        "每种不支持字段都要显式处理。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "docAnchor": "llm-adapter",
      "body": {
        "title": "适配器核对项",
        "controls": [
          {
            "id": "stage",
            "label": "核对阶段",
            "options": [
              "stream",
              "error",
              "config"
            ]
          },
          {
            "id": "ok",
            "label": "是否按约定实现",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "ap-r5",
            "when": {
              "stage": "stream",
              "ok": "yes"
            },
            "available": true,
            "resultZh": "usage 先于 finish，arguments 为原始 JSON 字符串，块 index 按首次出现分配。",
            "actionZh": "进入真实提供方测试。",
            "factRef": "F7"
          },
          {
            "id": "ap-r6",
            "when": {
              "stage": "stream",
              "ok": "no"
            },
            "available": false,
            "resultZh": "finish 后输出或重复分配 index 会破坏消费方解析。",
            "actionZh": "缓冲 finish 与 usage 直到提供方流结束标记。",
            "factRef": "F7"
          },
          {
            "id": "ap-r7",
            "when": {
              "stage": "error",
              "ok": "yes"
            },
            "available": true,
            "resultZh": "按故障类别选择抛出 LlmError 或 finish error/aborted。",
            "actionZh": "不支持字段抛 UNSUPPORTED_OPTION。",
            "factRef": "F8"
          },
          {
            "id": "ap-r8",
            "when": {
              "stage": "config",
              "ok": "yes"
            },
            "available": true,
            "resultZh": "密钥来自 schemastery Config 与 `!!js` 环境变量注入。",
            "actionZh": "不读取自定义密钥文件。",
            "factRef": "F9"
          },
          {
            "id": "ap-r9",
            "when": {
              "stage": "config",
              "ok": "no"
            },
            "available": false,
            "resultZh": "自定义密钥读取路径与部署期配置脱节。",
            "actionZh": "改为 Config 字段并补环境变量回退。",
            "factRef": "F9"
          }
        ]
      }
    },
    {
      "id": "ap-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对能力分层与协议",
      "summary": "三道题覆盖 seam、适配器 finish 顺序与动态配置生效条件。",
      "bullets": [
        "按官方一手文档口径核对。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F11"
      ],
      "docAnchor": "dynamic-cordis",
      "body": {
        "questions": [
          {
            "id": "ap-fq1",
            "prompt": "关于 Service Definition、Provider 与 Consumer，以下哪一项正确？",
            "options": [
              "三者完整构成 seam，Provider 与 Consumer 互不依赖",
              "三者都必须放在同一个包",
              "Consumer 直接依赖 Provider 实现"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方明确单一角色不是 seam，Provider 与 Consumer 互不依赖。"
          },
          {
            "id": "ap-fq2",
            "prompt": "LLM 适配器发出 usage 与 finish 的先后顺序应是？",
            "options": [
              "usage 在 finish 之前，finish 之后不再输出",
              "finish 在 usage 之前",
              "usage 与 finish 顺序任意"
            ],
            "correctIndex": 0,
            "factId": "F7",
            "explanation": "协议义务明确先 usage 后 finish。"
          },
          {
            "id": "ap-fq3",
            "prompt": "Plugin Manager 安装结果返回 restart-required 时，条目状态是什么？",
            "options": [
              "已保存但尚未激活",
              "已激活且工具立即可用",
              "已被删除"
            ],
            "correctIndex": 0,
            "factId": "F11",
            "explanation": "官方写明返回 restart-required 的已保存条目尚未激活。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "LLM 适配器流式输出后消费方报错",
      "cause": "常见原因是 finish 后才发出 usage，或同一内容块复用了不同 index。",
      "firstStep": "缓冲 finish 与 usage 直到提供方流结束标记，按首次出现顺序分配并复用块 index。",
      "factRefs": [
        "F7"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "动态配置已保存但新工具没有出现",
      "cause": "安装结果返回 restart-required，条目尚未激活。",
      "firstStep": "检查 application: applied 与 mcp__demo__ping 调用，按提示完成激活或重启后再核对。",
      "factRefs": [
        "F11"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "能力 seam 由哪些角色完整构成？",
      "answer": "Service Definition、Service Provider 与 Consumer",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "工具调用 arguments 在 StreamChunk 中应保持什么形式？",
      "answer": "原始 JSON 字符串",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "cordis.yml 注入环境变量密钥应使用哪种语法？",
      "answer": "`!!js process.env.MY_KEY`",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "动态配置插件属于哪个作用域并跨重启保留？",
      "answer": "当前 profile",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "faq": [
    {
      "question": "所有工具插件都要拆成三个包吗？",
      "answer": "不用。官方明确不要预防性拆分，只有角色需要独立演进或替换时才分不同包；简单工具插件一个包即可。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "适配器遇到提供方不支持的选项时该如何处理？",
      "answer": "抛出带 UNSUPPORTED_OPTION 的 LlmError，不能静默丢弃该字段；错误路径只有从 stream 抛出与以 finish error/aborted 结束流两种。",
      "factRefs": [
        "F8"
      ]
    }
  ]
};
