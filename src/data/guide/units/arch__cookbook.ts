import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "arch/cookbook",
    "section": "arch",
    "slug": "cookbook",
    "canonical": "/dsharness-guide/arch/cookbook/",
    "title": "扩展开发手册与扩展点定位",
    "titleTag": "扩展开发手册与扩展点定位 - AGIDSH",
    "description": "依据官方扩展实操手册与添加包清单，说明按修改目标定位扩展点、工具与钩子五类形态、工具策略挂钩规则，以及新增 workspace 包的元数据、源码导入与 README 门禁。",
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
      "text": "扩展实操手册收录 harness 扩展的参考模式，代码片段省略 import 与辅助实现，无法直接复制运行；具体编写路径由包检查清单、工具教程、工具参考、系统消息指南、适配器指南与 Session 格式版本教程分别承载。",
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
    },
    {
      "id": "F2",
      "text": "工具在 ctx.tools 上注册；defineTool 是带注解的类型化辅助函数，提供类型化 execute 参数、结果构造与 run_in_background 模式；ctx.tools.register() 也直接接受原始 JSON Schema ToolDefinition。",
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
    },
    {
      "id": "F3",
      "text": "钩子插件拦截 tools/pre-execute 并返回类型化决策以允许或拒绝调用；沙箱、权限与 plan-mode 插件均可使用该扩展点，原生钩子是在拦截点上运行的普通 Cordis 插件。",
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
    },
    {
      "id": "F4",
      "text": "扩展点选择规则：tools/pre-execute 是可重排策略层，单调最终拒绝用 ctx.tools.guard()，包裹分发生命周期用 tools/execute，显式结果变换用 tools/post-execute，不可变最终结果观察用 tools/result。",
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
    },
    {
      "id": "F5",
      "text": "UI 插件把持久 session/event 记录与瞬态 agent/assistant-stream 帧组合，并通过 agent.followup() 与 agent.steer() 驱动输入；向 Web Client 贡献业务行需注册 ConversationNodeDefinition 与 keyed Chat renderer。",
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
    },
    {
      "id": "F6",
      "text": "协议驱动把协议对端接入 ctx.agents；stdio 驱动拥有 stdout，通过工厂创建或恢复 agent 并把协议请求映射为 followup() 或 cancel()，底层提示词请求返回持久入队回执，AgentHandle.dispose() 用于停稳。",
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
    },
    {
      "id": "F7",
      "text": "功能→机制映射覆盖钩子、/goal、/loop、上下文压缩、AGENTS.md、内置工具、ToolSearch、工具指标、沙箱、权限、Plan mode、subagent、MCP、skill、记忆、定时、UI、模型适配器与插件热重载。",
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
    },
    {
      "id": "F8",
      "text": "系统提示词可配置性通过 ctx.systemPrompt.section() 支持排序与作用域局部覆盖；ToolSearch 通过替换作用域化的 ctx.tools.restrict() 注册保持展示、查找与执行对齐。",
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
    },
    {
      "id": "F9",
      "text": "自动压力检查运行在串行 agent/pre-step，标准溢出恢复运行在 agent/request-finish，手动调用方使用同一个压缩服务；模型适配器通过 registerAdapter 注册 LlmAdapter 子类。",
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
    },
    {
      "id": "F10",
      "text": "添加 workspace 包的逐文件清单包含 package.json、tsconfig.json、src/index.ts、locale/en.json、locale/zh.json 与 README.md；packages/<group>/<pkg>/ 目录结构由包分组承载。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-a-package.zh.md",
      "sourcePath": "docs/cookbook/adding-a-package.zh.md",
      "blobSha": "7d1ac03e9c860a420181b827147753c6fd5885e6"
    },
    {
      "id": "F11",
      "text": "package.json 不变式由 pnpm run constraints 强制执行：private: true、version 与根一致、type: module、@deepseek-ai/cordis 同时出现在 peerDependencies 与 devDependencies 同范围，@deepseek-ai/schemastery 位于 dependencies。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-a-package.zh.md",
      "sourcePath": "docs/cookbook/adding-a-package.zh.md",
      "blobSha": "7d1ac03e9c860a420181b827147753c6fd5885e6"
    },
    {
      "id": "F12",
      "text": "包内相对导入在源码中使用显式 .ts 后缀，编译器在输出 JS 中重写为 .js，在声明文件中保留 .ts 后缀；根配置通过 pnpm run gen-tsconfig-paths 重新生成显式工作区 paths 映射。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-a-package.zh.md",
      "sourcePath": "docs/cookbook/adding-a-package.zh.md",
      "blobSha": "7d1ac03e9c860a420181b827147753c6fd5885e6"
    },
    {
      "id": "F13",
      "text": "新增可替换能力时当 Service Definition、Service Provider 与 Consumer 角色需独立演进应拆分到不同包；类角色与 ctx key 的单复数须一致，单一用途插件保持为一个包。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-a-package.zh.md",
      "sourcePath": "docs/cookbook/adding-a-package.zh.md",
      "blobSha": "7d1ac03e9c860a420181b827147753c6fd5885e6"
    },
    {
      "id": "F14",
      "text": "包 README 须按规范序列包含 Model Experience 的 Request context and condition、Token effect、KV Cache effect 与 Known Limitations and Deferred Work 章节，验证器强制执行所需结构。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cookbook/adding-a-package.zh.md",
      "sourcePath": "docs/cookbook/adding-a-package.zh.md",
      "blobSha": "7d1ac03e9c860a420181b827147753c6fd5885e6"
    }
  ],
  "quickFacts": [
    {
      "label": "工具注册",
      "value": "ctx.tools.register / defineTool",
      "factRef": "F2"
    },
    {
      "label": "单调守卫",
      "value": "ctx.tools.guard()",
      "factRef": "F4"
    },
    {
      "label": "提示词段落",
      "value": "ctx.systemPrompt.section()",
      "factRef": "F8"
    },
    {
      "label": "工具可见集",
      "value": "ctx.tools.restrict()",
      "factRef": "F8"
    },
    {
      "label": "压缩服务",
      "value": "ctx.compaction",
      "factRef": "F9"
    },
    {
      "label": "包约束门禁",
      "value": "pnpm run constraints",
      "factRef": "F11"
    }
  ],
  "doc": [
    {
      "id": "cb-d1",
      "heading": "按修改目标查找扩展点",
      "conclusionZh": "先确定修改目标，再在功能→机制映射中找对应扩展点，循环本身无需改动。",
      "appliesLine": "把产品行为需求落到具体 Cordis 扩展点。",
      "steps": [
        "在功能→机制映射表中按目标定位机制。",
        "区分拦截策略与直接能力调用。",
        "核对对应事件的分发模式与决策语义。"
      ],
      "boundaries": [
        "手册片段省略 import 与辅助实现，不能直接复制运行。",
        "system-prompt/assemble 返回值具有权威性，监听器须保留当前 PTC mode 的贡献。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F8"
      ]
    },
    {
      "id": "cb-d2",
      "heading": "五类扩展形态",
      "conclusionZh": "工具、钩子、UI、协议驱动与 Forge 评审扩展分别对应不同注册与生命周期。",
      "appliesLine": "实现新工具、策略钩子或外部协议接入。",
      "steps": [
        "第一方工具用 defineTool，MCP 工具走 ctx.tools.register()。",
        "权限门禁这类钩子监听 tools/pre-execute 并返回类型化决策。",
        "协议驱动通过 ctx.agents 的工厂与 followup / cancel 映射请求。"
      ],
      "boundaries": [
        "stdio 驱动拥有 stdout，入站提示词返回入队回执而非关联 turn/end 的结果。",
        "AgentHandle.dispose() 使拆除达到完全停稳。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F5",
        "F6"
      ]
    },
    {
      "id": "cb-d3",
      "heading": "新增 workspace 包清单",
      "conclusionZh": "按逐文件清单创建包，并通过 pnpm run constraints 与 tsconfig 路径生成收敛不变式。",
      "appliesLine": "在 packages/<group>/<pkg>/ 下新增一个 @deepseek-ai/dsh-<name> 包。",
      "steps": [
        "准备 package.json、tsconfig.json、src/index.ts、locale 与 README.md。",
        "执行 pnpm run gen-tsconfig-paths 更新显式工作区 paths 映射。",
        "按角色规范命名类与 ctx key，并写全 Model Experience 与 Known Limitations 章节。"
      ],
      "boundaries": [
        "分组只是纯容器，没有 package.json 与源文件。",
        "client 包需声明 dsh.client 并导出 ./client。"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12",
        "F13",
        "F14"
      ]
    }
  ],
  "screens": [
    {
      "id": "cb-s1",
      "act": "起",
      "template": "T3",
      "title": "新增包文件清单",
      "summary": "按元数据、源码与文档三组核对逐文件要求。",
      "bullets": [
        "@deepseek-ai/schemastery 位于 dependencies。"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12"
      ],
      "docAnchor": "cb-d3",
      "body": {
        "title": "新增包文件清单",
        "groups": [
          {
            "id": "meta",
            "label": "工程元数据"
          },
          {
            "id": "src",
            "label": "源码与本地化"
          },
          {
            "id": "doc",
            "label": "文档与门禁"
          }
        ],
        "items": [
          {
            "id": "ck1",
            "label": "package.json 与 tsconfig.json",
            "groupId": "meta"
          },
          {
            "id": "ck2",
            "label": "private: true 与同根 version",
            "groupId": "meta"
          },
          {
            "id": "ck3",
            "label": "cordis 同时在 peer 与 devDependencies",
            "groupId": "meta"
          },
          {
            "id": "ck4",
            "label": "src/index.ts 显式 .ts 相对导入",
            "groupId": "src"
          },
          {
            "id": "ck5",
            "label": "locale/en.json 与 locale/zh.json",
            "groupId": "src"
          },
          {
            "id": "ck6",
            "label": "README.md 含 Model Experience 章节",
            "groupId": "doc"
          },
          {
            "id": "ck7",
            "label": "Known Limitations and Deferred Work",
            "groupId": "doc"
          }
        ]
      }
    },
    {
      "id": "cb-s2",
      "act": "承",
      "template": "T1",
      "title": "扩展开发定位链",
      "summary": "从修改目标到扩展点、实现与门禁收敛。",
      "bullets": [
        "功能→机制映射是定位入口。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F11"
      ],
      "docAnchor": "cb-d1",
      "body": {
        "title": "扩展开发定位链",
        "initialStateId": "c0",
        "states": [
          {
            "id": "c0",
            "label": "确定修改目标",
            "desc": "从功能需求出发定位机制。"
          },
          {
            "id": "c1",
            "label": "选择扩展点",
            "desc": "事件、服务注册或 agent preset。"
          },
          {
            "id": "c2",
            "label": "编写插件与 disposer",
            "desc": "effect 随卸载撤销。"
          },
          {
            "id": "c3",
            "label": "运行约束与文档门禁",
            "desc": "constraints、doc-sync 与类型等价。"
          },
          {
            "id": "c4",
            "label": "挂载并验证行为",
            "desc": "通过 profile 组合加载。"
          }
        ],
        "actions": [
          {
            "id": "ca1",
            "label": "查功能→机制映射",
            "from": "c0",
            "to": "c1",
            "noteZh": "不修改循环本身。",
            "factRef": "F7"
          },
          {
            "id": "ca2",
            "label": "按形态实现",
            "from": "c1",
            "to": "c2",
            "noteZh": "工具、钩子、UI 或协议驱动。",
            "factRef": "F2"
          },
          {
            "id": "ca3",
            "label": "提交包清单与 README",
            "from": "c2",
            "to": "c3",
            "noteZh": "满足 package.json 不变式与 Model Experience 结构。",
            "factRef": "F11"
          },
          {
            "id": "ca4",
            "label": "门禁通过",
            "from": "c3",
            "to": "c4",
            "noteZh": "挂载到 profile 并验证。",
            "factRef": "F12"
          },
          {
            "id": "ca5",
            "label": "回到新需求",
            "from": "c4",
            "to": "c0",
            "noteZh": "按下一个修改目标继续。",
            "factRef": "F1"
          }
        ],
        "goalStateIds": [
          "c4"
        ]
      }
    },
    {
      "id": "cb-s3",
      "act": "转",
      "template": "T2",
      "title": "工具策略挂钩选择",
      "summary": "按策略目标与形态选择正确扩展点。",
      "bullets": [
        "tools/pre-execute 可重排。",
        "tools/result 仅观察。"
      ],
      "factRefs": [
        "F4"
      ],
      "docAnchor": "cb-d2",
      "body": {
        "title": "工具策略挂钩选择",
        "controls": [
          {
            "id": "need",
            "label": "策略目标",
            "options": [
              "允许或拒绝调用",
              "单调最终拒绝",
              "包裹超时重试与指标",
              "变换结果或附加上下文",
              "观察冻结结果"
            ]
          },
          {
            "id": "form",
            "label": "实现形态",
            "options": [
              "waterfall",
              "guard / around / result"
            ]
          }
        ],
        "rules": [
          {
            "id": "cr1",
            "when": {
              "need": "允许或拒绝调用",
              "form": "waterfall"
            },
            "available": true,
            "resultZh": "在 tools/pre-execute 返回类型化决策。",
            "actionZh": "可重排策略层。",
            "factRef": "F4"
          },
          {
            "id": "cr2",
            "when": {
              "need": "单调最终拒绝",
              "form": "guard / around / result"
            },
            "available": true,
            "resultZh": "使用 ctx.tools.guard()。",
            "actionZh": "保证单调拒绝。",
            "factRef": "F4"
          },
          {
            "id": "cr3",
            "when": {
              "need": "包裹超时重试与指标",
              "form": "guard / around / result"
            },
            "available": true,
            "resultZh": "用 tools/execute 包裹核心分发。",
            "actionZh": "仅 exec.signal 可替换。",
            "factRef": "F4"
          },
          {
            "id": "cr4",
            "when": {
              "need": "变换结果或附加上下文",
              "form": "waterfall"
            },
            "available": true,
            "resultZh": "用 tools/post-execute。",
            "actionZh": "accept、block、replace 或 add context。",
            "factRef": "F4"
          },
          {
            "id": "cr5",
            "when": {
              "need": "观察冻结结果",
              "form": "guard / around / result"
            },
            "available": true,
            "resultZh": "用 tools/result 观察不可变权威结果。",
            "actionZh": "受限观察，不做修改。",
            "factRef": "F4"
          },
          {
            "id": "cr6",
            "when": {
              "need": "单调最终拒绝",
              "form": "waterfall"
            },
            "available": false,
            "resultZh": "可重排 waterfall 不能保证单调最终拒绝。",
            "actionZh": "改用 ctx.tools.guard()。",
            "factRef": "F4"
          },
          {
            "id": "cr7",
            "when": {
              "need": "观察冻结结果",
              "form": "waterfall"
            },
            "available": false,
            "resultZh": "tools/result 是同步通知而非 waterfall。",
            "actionZh": "改用 tools/result。",
            "factRef": "F4"
          },
          {
            "id": "cr8",
            "when": {
              "need": "允许或拒绝调用",
              "form": "guard / around / result"
            },
            "available": true,
            "resultZh": "不可放宽的拒绝可用 guard，常规权限门禁走 tools/pre-execute。",
            "actionZh": "按是否需要单调性选择。",
            "factRef": "F4"
          },
          {
            "id": "cr9",
            "when": {
              "need": "包裹超时重试与指标",
              "form": "waterfall"
            },
            "available": false,
            "resultZh": "around dispatch 位于 tools/execute。",
            "actionZh": "改用 tools/execute。",
            "factRef": "F4"
          },
          {
            "id": "cr10",
            "when": {
              "need": "变换结果或附加上下文",
              "form": "guard / around / result"
            },
            "available": false,
            "resultZh": "显式结果变换位于 tools/post-execute waterfall。",
            "actionZh": "改用 tools/post-execute。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "cb-s4",
      "act": "合",
      "template": "Q1",
      "title": "扩展点复核",
      "summary": "三道题覆盖工具辅助函数、单调守卫与导入后缀。",
      "bullets": [
        "以官方扩展实操手册为准。"
      ],
      "factRefs": [
        "F2",
        "F4",
        "F12"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "cb-q1",
            "prompt": "第一方工具的类型化辅助函数是什么？",
            "options": [
              "defineTool",
              "ctx.waterfall",
              "registerAdapter"
            ],
            "correctIndex": 0,
            "factId": "F2"
          },
          {
            "id": "cb-q2",
            "prompt": "单调最终拒绝使用哪个接口？",
            "options": [
              "ctx.tools.guard()",
              "tools/post-execute",
              "tools/result"
            ],
            "correctIndex": 0,
            "factId": "F4"
          },
          {
            "id": "cb-q3",
            "prompt": "包内相对导入在源码中使用什么后缀？",
            "options": [
              "显式 .ts",
              "显式 .js",
              "无后缀"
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
      "symptom": "直接复制手册代码片段无法运行",
      "cause": "手册片段省略 import 与辅助实现。",
      "firstStep": "回到 adding-a-tool、adding-a-package 等具体分步指南补齐依赖与辅助函数。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "symptom": "权限拒绝被后续策略放宽",
      "cause": "使用了可重排的 tools/pre-execute waterfall 表达单调最终拒绝。",
      "firstStep": "单调拒绝改用 ctx.tools.guard() 注册守卫。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "symptom": "包约束或 tsconfig 路径门禁失败",
      "cause": "package.json 不变式不满足或显式工作区 paths 映射过期。",
      "firstStep": "执行 pnpm run gen-tsconfig-paths，并核对 peer/devDependencies 与 dependencies 分工。",
      "factRefs": [
        "F11",
        "F12"
      ]
    }
  ],
  "quiz": [
    {
      "question": "system-prompt/assemble 监听器需要注意什么",
      "answer": "其返回的装配结果具有权威性，监听器须保留当前 PTC mode 的贡献。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "ToolSearch 如何保持展示查找执行对齐",
      "answer": "当可见集变化时替换一个作用域化的 ctx.tools.restrict() 注册。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "协议驱动能否从入站提示词直接获得最终结果",
      "answer": "不能，底层提示词请求返回持久入队回执，整个 agent 状态应单独发布。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "包 README 的章节结构是否强制",
      "answer": "是，验证器强制执行 Model Experience 与 Known Limitations and Deferred Work 所需章节结构。",
      "factRefs": [
        "F14"
      ]
    }
  ],
  "faq": [
    {
      "question": "上下文压缩的自动压力检查运行在哪个事件上？",
      "answer": "agent/pre-step",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "工具截止时间、重试与指标通过哪个扩展点包裹？",
      "answer": "tools/execute",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "新增 workspace 包时由哪个脚本重新生成 tsconfig paths？",
      "answer": "pnpm run gen-tsconfig-paths",
      "factRefs": [
        "F12"
      ]
    }
  ]
};
