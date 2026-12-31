import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/testing",
    "section": "develop",
    "slug": "testing",
    "canonical": "/dsharness-guide/develop/testing/",
    "title": "测试分层与本地验证",
    "titleTag": "测试分层与本地验证 - AGIDSH",
    "description": "依据 0.4.1-alpha.1 官方测试策略、AGENTS.md 与本地 C6 取证，说明七类测试命令与门禁定位、无密钥覆盖率与快照回放、真实入口产物冒烟、mock 边界及并行资源清理。",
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
      "text": "官方测试分层命令：pnpm run test 运行 vitest 单元测试，pnpm run test:coverage 为门禁级按文件 100% 覆盖，pnpm run test:e2e 为带真实 API 密钥的端到端测试，缺少密钥时自动跳过使 keyless CI 保持绿色。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F2",
      "text": "pnpm run test:expected 运行无录制会话往返的无密钥组装 CLI 与进程预期；pnpm run test:bench 是必需的 Linux PR 门禁；pnpm run test:snapshot 回放已录制会话；pnpm run test:web 用 Chromium 比较 Web 快照，且 CI 强制只读 DSH_SNAPSHOT=replay。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F3",
      "text": "单元测试优先覆盖边界情况、错误路径、事件顺序、并发竞态与约定回归；每个注册表都有 HMR 安全测试，对向该注册表贡献内容的 fiber 执行 dispose 并断言清理完成。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F4",
      "text": "行覆盖率是必要条件但不是充分条件：未覆盖行往往是门禁标出的死代码；packages/shell/pwsh-local/src 的按文件 100% 覆盖需要真实 pwsh，缺少时执行器套件自动跳过并由 vitest.config.ts 豁免。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F5",
      "text": "带密钥策略强调真实 API 冒烟测试：启动已交付的 dsh profile、发送提示词并检查外部世界，用于捕获单元测试全绿而产品损坏的问题；自动跳过不是成本信号。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F6",
      "text": "测试原则要求优先真实实现而非 mock，只 mock 开销高或不确定的边界（LLM 适配器、网络、时钟）；e2e 断言应重新运行命令或从外部重新读取文件，而非对 agent 输出做关键词探测。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F7",
      "text": "真实入口路径指已发布产物：包的 bin 运行构建后的 lib/bin.js 并由普通 node 执行，从而暴露 tsx 会掩盖的模块解析与加载失败；产品可见的插件必须有非单元的真实组合测试。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F8",
      "text": "解析规则要求 vitest 配置将 vite-tsconfig-paths 指向 tsconfig.base.json，工作区包裸导入解析到 src，避免经由包 exports 加载陈旧 lib 造成第二份模块单例。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F9",
      "text": "本地运行验证：在隔离目录用 Node 原生 node --test --test-reporter=tap tests/config.test.mjs 跑两项无密钥单元测试（config schema fills defaults and validates override、defineTool exposes name, description and parameters），结果 # tests 2 / # pass 2 / # fail 0。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/AGENTS.md",
      "sourcePath": "AGENTS.md",
      "blobSha": "c8e84d67ef2f7d0f932ac38e3cb507bed54f5f65",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c6-node-test.log",
      "imageKey": "w3-node-test"
    },
    {
      "id": "F10",
      "text": "AGENTS.md 摘要命令列出 pnpm run test、pnpm run test:snapshot、pnpm run test:docs，并指出 test:coverage 而非 test 是 CI 覆盖率门禁；完整脚本清单见 package.json、docs/development.md 与 docs/testing.md。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/AGENTS.md",
      "sourcePath": "AGENTS.md",
      "blobSha": "599e699dad0408540684dfbf5d0236f8a026fd10"
    },
    {
      "id": "F11",
      "text": "fork 进程与覆盖率分区并发运行，自托管执行机共用宿主机与存储卷；仅进程被隔离，端口、可预测路径、外部命名空间与继承的子进程都不隔离。每个占用的资源需自行在 teardown 释放，只在单独运行时通过的 spec 属于测试缺陷。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    },
    {
      "id": "F12",
      "text": "CI 默认对失败的 Vitest spec 用例重试一次，预期失败的用例除外，重试时跳过仍算失败；Web 回放会在原分片内用新进程从头重跑符合条件的 E2E 文件，只有首轮失败的用例计入重试，报告保留最终状态、重试次数与可获取的首次错误。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/testing.zh.md",
      "sourcePath": "docs/testing.zh.md",
      "blobSha": "d6b6346f3cf815f33c6b010fcaa65fd9304f4f8a"
    }
  ],
  "quickFacts": [
    {
      "label": "单元与门禁",
      "value": "test 与 test:coverage 分开",
      "factRef": "F1"
    },
    {
      "label": "真实验证",
      "value": "test:e2e 缺密钥自动跳过",
      "factRef": "F1"
    },
    {
      "label": "快照双轨",
      "value": "test:snapshot 与 test:web",
      "factRef": "F2"
    },
    {
      "label": "C6 实测",
      "value": "node --test 2 pass / 0 fail",
      "factRef": "F9"
    },
    {
      "label": "mock 边界",
      "value": "只 mock 模型、网络、时钟",
      "factRef": "F6"
    },
    {
      "label": "覆盖边界",
      "value": "按文件 100% 是必要非充分条件",
      "factRef": "F4"
    },
    {
      "label": "真实入口",
      "value": "已发布 lib/bin.js 由普通 node 执行",
      "factRef": "F7"
    },
    {
      "label": "资源清理",
      "value": "端口与路径不隔离，自行 teardown",
      "factRef": "F11"
    },
    {
      "label": "CI 重试",
      "value": "失败 spec 默认重试一次，跳过仍算失败",
      "factRef": "F12"
    }
  ],
  "doc": [
    {
      "id": "test-tiers",
      "heading": "七类测试命令与门禁定位",
      "conclusionZh": "单元、覆盖率、真实 API e2e、预期输出、性能基准、快照与 Web 快照各自回答不同问题。",
      "appliesLine": "适用：0.4.1-alpha.1 仓库贡献与插件回归",
      "steps": [
        "本地快速反馈用 pnpm run test，CI 覆盖率门禁用 pnpm run test:coverage。",
        "无密钥组装预期走 test:expected，已录制会话回放走 test:snapshot，浏览器快照走 test:web。",
        "带真实密钥的 test:e2e 在缺少密钥时自动跳过，Linux PR 门禁包含 test:bench 与 test:web。"
      ],
      "boundaries": [
        "pnpm run test 不是 CI 覆盖率门禁。",
        "行覆盖率证明行被执行过，不证明功能按交付预期工作。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F4",
        "F10"
      ]
    },
    {
      "id": "c6-local",
      "heading": "C6 无密钥本地测试取证",
      "conclusionZh": "C6 用 Node 原生测试运行器验证 Config schema 与 defineTool descriptor，不依赖模型密钥。",
      "appliesLine": "适用：隔离环境快速核对纯函数与 schema 契约",
      "steps": [
        "在隔离环境运行 node --test tests/config.test.mjs。",
        "两项测试分别验证 schema 默认值与覆盖校验、defineTool 暴露 name、description 与 parameters。",
        "结果为 TAP version 13、2 pass、0 fail，进程正常结束。"
      ],
      "boundaries": [
        "C6 只覆盖两项纯函数契约，不等于仓库完整 test:coverage 门禁。",
        "本地日志未包含任何 token 或用户数据。"
      ],
      "factRefs": [
        "F9"
      ],
      "images": [
        {
          "imageKey": "w3-node-test",
          "alt": "C6 实机日志：node --test 本地无密钥测试"
        }
      ]
    },
    {
      "id": "test-principles",
      "heading": "真实实现、外部世界断言与资源清理",
      "conclusionZh": "减少 mock 范围，从外部验证结果，并为占用的端口与路径负责到 teardown。",
      "appliesLine": "适用：编写可靠 e2e 与组合测试",
      "steps": [
        "只 mock 模型适配器、网络与时钟等高开销或不确定边界，下游保持真实。",
        "e2e 断言重新运行命令或重新读取文件，检查未修改文件逐字节一致。",
        "在测试中创建 harness 并在 afterEach 中 dispose，共享 fixture 放普通 tests/harness.ts。"
      ],
      "boundaries": [
        "不要导入另一个 *.e2e.ts 共享 fixture，否则会重复注册 describe。",
        "只隔离进程，端口和路径不隔离，单跑才绿的 spec 属于测试缺陷。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "ts-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "先分清七类测试回答什么",
      "summary": "单元测试、覆盖率门禁、带密钥 e2e 与快照回放各有独立命令与职责。",
      "bullets": [
        "test 不是覆盖率门禁。",
        "缺密钥时 e2e 自动跳过。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F10"
      ],
      "docAnchor": "test-tiers",
      "body": {
        "questions": [
          {
            "id": "ts-q1-a",
            "prompt": "CI 覆盖率门禁对应哪条命令？",
            "options": [
              "pnpm run test:coverage",
              "pnpm run test",
              "pnpm run test:bench"
            ],
            "correctIndex": 0,
            "factId": "F10",
            "explanation": "AGENTS.md 明确 test:coverage 而非 test 是门禁。"
          },
          {
            "id": "ts-q1-b",
            "prompt": "pnpm run test:e2e 在缺少 API 密钥时的行为是？",
            "options": [
              "套件自动跳过，使 keyless CI 保持绿色",
              "立刻报错失败",
              "改用随机假密钥"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方各 e2e 套件由自己的密钥控制，缺密钥自动跳过。"
          }
        ]
      }
    },
    {
      "id": "ts-t3-tiers",
      "act": "起",
      "template": "T3",
      "title": "把命令按验证目标归类",
      "summary": "源码行为、构建产物、会话预期与浏览器呈现分属不同验证层。",
      "bullets": [
        "test:expected 不含录制会话往返。",
        "test:web 强制只读回放。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "docAnchor": "test-tiers",
      "body": {
        "title": "测试目标归类",
        "groups": [
          {
            "id": "code",
            "label": "源码与覆盖率"
          },
          {
            "id": "product",
            "label": "组装与真实入口"
          },
          {
            "id": "visual",
            "label": "录制与 UI 快照"
          }
        ],
        "items": [
          {
            "id": "ts-i1",
            "label": "pnpm run test",
            "groupId": "code"
          },
          {
            "id": "ts-i2",
            "label": "pnpm run test:coverage",
            "groupId": "code"
          },
          {
            "id": "ts-i3",
            "label": "pnpm run test:e2e",
            "groupId": "product"
          },
          {
            "id": "ts-i4",
            "label": "pnpm run test:expected",
            "groupId": "product"
          },
          {
            "id": "ts-i5",
            "label": "pnpm run test:snapshot",
            "groupId": "visual"
          },
          {
            "id": "ts-i6",
            "label": "pnpm run test:web",
            "groupId": "visual"
          }
        ]
      }
    },
    {
      "id": "ts-t5-c6",
      "act": "承",
      "template": "T5",
      "title": "C6 无密钥测试日志热点",
      "summary": "TAP 输出列出两项通过的子测试与汇总计数。",
      "bullets": [
        "使用 Node 原生测试运行器。",
        "验证 schema 与工具 descriptor。"
      ],
      "factRefs": [
        "F9"
      ],
      "docAnchor": "c6-local",
      "body": {
        "title": "C6 实机日志 · node --test 本地无密钥测试",
        "imageKey": "w3-node-test",
        "alt": "C6 实机日志 · node --test 本地无密钥测试",
        "points": [
          {
            "id": "ts-p1",
            "n": 1,
            "label": "子测试 1",
            "x": 34,
            "y": 26,
            "text": "ok 1 - config schema fills defaults and validates override。",
            "factRef": "F9"
          },
          {
            "id": "ts-p2",
            "n": 2,
            "label": "子测试 2",
            "x": 34,
            "y": 52,
            "text": "ok 2 - defineTool exposes name, description and parameters。",
            "factRef": "F9"
          },
          {
            "id": "ts-p3",
            "n": 3,
            "label": "汇总",
            "x": 26,
            "y": 80,
            "text": "# tests 2 / # pass 2 / # fail 0，不依赖模型密钥。",
            "factRef": "F9"
          }
        ]
      }
    },
    {
      "id": "ts-t2-gate",
      "act": "承",
      "template": "T2",
      "title": "给定改动推导应补的测试层",
      "summary": "按是否改变模型可见输出、协议行为或构建入口选择验证层。",
      "bullets": [
        "非平凡可见变更要补快照。",
        "构建产物要跑真实入口冒烟。"
      ],
      "factRefs": [
        "F2",
        "F6",
        "F7"
      ],
      "docAnchor": "test-principles",
      "body": {
        "title": "变更类型与验证层",
        "controls": [
          {
            "id": "change",
            "label": "改动类型",
            "options": [
              "pure-fn",
              "visible",
              "built-entry"
            ]
          },
          {
            "id": "key",
            "label": "是否具备真实 API 密钥",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "ts-r1",
            "when": {
              "change": "pure-fn",
              "key": "no"
            },
            "available": true,
            "resultZh": "单元测试覆盖边界情况与错误路径即可。",
            "actionZh": "C6 就是无密钥纯函数核对示例。",
            "factRef": "F9"
          },
          {
            "id": "ts-r2",
            "when": {
              "change": "visible",
              "key": "no"
            },
            "available": true,
            "resultZh": "补无密钥录制会话快照与 test:web，CI 强制 DSH_SNAPSHOT=replay。",
            "actionZh": "审查所有结果差异。",
            "factRef": "F2"
          },
          {
            "id": "ts-r3",
            "when": {
              "change": "visible",
              "key": "yes"
            },
            "available": true,
            "resultZh": "运行真实 API e2e 冒烟，从外部检查世界状态。",
            "actionZh": "启动已交付 profile、发送提示词并验证结果。",
            "factRef": "F6"
          },
          {
            "id": "ts-r4",
            "when": {
              "change": "built-entry",
              "key": "no"
            },
            "available": true,
            "resultZh": "对构建后的 lib/bin.js 用普通 node 做产物冒烟。",
            "actionZh": "暴露 tsx 会掩盖的结算竞态与模块解析问题。",
            "factRef": "F7"
          },
          {
            "id": "ts-r5",
            "when": {
              "change": "pure-fn",
              "key": "yes"
            },
            "available": true,
            "resultZh": "纯函数单测仍必要，但不足以证明交付产品可用。",
            "actionZh": "另补真实入口路径的组合测试。",
            "factRef": "F7"
          }
        ]
      }
    },
    {
      "id": "ts-t4-mocks",
      "act": "转",
      "template": "T4",
      "title": "mock 与 fixture 的典型误用",
      "summary": "缩小 mock 范围，避免共享 spec 文件与关键词探测式断言。",
      "bullets": [
        "共享 fixture 放 tests/harness.ts。",
        "断言从外部重新读取结果。"
      ],
      "factRefs": [
        "F5",
        "F6"
      ],
      "docAnchor": "test-principles",
      "body": {
        "title": "测试缺陷分诊",
        "scenarios": [
          {
            "id": "ts-c1",
            "title": "情形一：导入另一个 *.e2e.ts 复用测试夹具",
            "symptom": "真实 API 调用被执行了两遍。",
            "factRef": "F6",
            "options": [
              {
                "label": "把共享夹具放到普通 tests/harness.ts，不要导入 spec 文件",
                "correct": true,
                "explain": "导入 spec 会重新注册其 describe，导致重复调用。"
              },
              {
                "label": "把 describe 改成条件跳过",
                "correct": false,
                "explain": "未消除重复注册根因。"
              }
            ]
          },
          {
            "id": "ts-c2",
            "title": "情形二：只对 agent 回复文本做关键词探测",
            "symptom": "回复里出现关键词但实际文件未改动。",
            "factRef": "F6",
            "options": [
              {
                "label": "重新运行命令或从外部重新读取文件验证结果",
                "correct": true,
                "explain": "官方要求验证外部世界，而非 agent 自我报告。"
              },
              {
                "label": "增加更多关键词",
                "correct": false,
                "explain": "关键词探测会让作弊的 agent 通过。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ts-t3-coverage",
      "act": "转",
      "template": "T3",
      "title": "覆盖率与资源隔离的边界归类",
      "summary": "覆盖率行数是必要非充分条件，进程隔离之外还要自行清理端口与路径。",
      "bullets": [
        "未覆盖行可能是死代码。",
        "单跑才绿属于测试缺陷。"
      ],
      "factRefs": [
        "F4",
        "F11"
      ],
      "docAnchor": "test-principles",
      "body": {
        "title": "约束归类",
        "groups": [
          {
            "id": "cov",
            "label": "覆盖率口径"
          },
          {
            "id": "iso",
            "label": "并行隔离口径"
          }
        ],
        "items": [
          {
            "id": "ts-k1",
            "label": "按文件 100% 覆盖是门禁级要求",
            "groupId": "cov"
          },
          {
            "id": "ts-k2",
            "label": "未覆盖行往往是应删除的死代码",
            "groupId": "cov"
          },
          {
            "id": "ts-k3",
            "label": "缺少真实 pwsh 时对应套件跳过并豁免",
            "groupId": "cov"
          },
          {
            "id": "ts-k4",
            "label": "fork worker 仅隔离进程",
            "groupId": "iso"
          },
          {
            "id": "ts-k5",
            "label": "端口与可预测路径需自行 teardown",
            "groupId": "iso"
          },
          {
            "id": "ts-k6",
            "label": "只单独运行通过的 spec 属于测试缺陷",
            "groupId": "iso"
          }
        ]
      }
    },
    {
      "id": "ts-t2-resolve",
      "act": "合",
      "template": "T2",
      "title": "解析模式与资源占用组合",
      "summary": "源码测试解析到 src，构建产物测试显式使用 lib，两者不混用。",
      "bullets": [
        "产物测试用普通 node 启动。",
        "外部命名空间需 teardown。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F11"
      ],
      "docAnchor": "test-principles",
      "body": {
        "title": "解析与启动组合",
        "controls": [
          {
            "id": "plane",
            "label": "测试平面",
            "options": [
              "source",
              "artifact"
            ]
          },
          {
            "id": "resource",
            "label": "是否占用端口或路径",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "ts-r6",
            "when": {
              "plane": "source",
              "resource": "no"
            },
            "available": true,
            "resultZh": "vite-tsconfig-paths 指向 tsconfig.base.json，裸导入解析到 src。",
            "actionZh": "避免经由 exports 加载陈旧 lib 单例。",
            "factRef": "F8"
          },
          {
            "id": "ts-r7",
            "when": {
              "plane": "artifact",
              "resource": "no"
            },
            "available": true,
            "resultZh": "bin 指向构建后的 lib/bin.js 并由普通 node 执行。",
            "actionZh": "暴露 tsx 会掩盖的加载失败。",
            "factRef": "F7"
          },
          {
            "id": "ts-r8",
            "when": {
              "plane": "source",
              "resource": "yes"
            },
            "available": true,
            "resultZh": "源码解析正确，但端口与路径仍需在 teardown 归还。",
            "actionZh": "自行分配并释放资源。",
            "factRef": "F11"
          },
          {
            "id": "ts-r9",
            "when": {
              "plane": "artifact",
              "resource": "yes"
            },
            "available": true,
            "resultZh": "产物冒烟同时占用外部命名空间时更需严格 teardown。",
            "actionZh": "在 afterEach 或进程退出前释放。",
            "factRef": "F11"
          }
        ]
      }
    },
    {
      "id": "ts-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对测试策略口径",
      "summary": "三道题覆盖门禁命令、C6 结果与外部世界断言。",
      "bullets": [
        "按官方 testing 文档口径作答。"
      ],
      "factRefs": [
        "F6",
        "F9",
        "F10"
      ],
      "docAnchor": "c6-local",
      "body": {
        "questions": [
          {
            "id": "ts-fq1",
            "prompt": "关于 pnpm run test 与 pnpm run test:coverage，哪项准确？",
            "options": [
              "后者才是 CI 覆盖率门禁，且按文件 100% 覆盖",
              "两者完全相同",
              "前者是门禁"
            ],
            "correctIndex": 0,
            "factId": "F10",
            "explanation": "AGENTS.md 与 testing 文档均明确区分两者。"
          },
          {
            "id": "ts-fq2",
            "prompt": "C6 的本地无密钥测试结果是什么？",
            "options": [
              "2 项通过、0 项失败",
              "2 项失败",
              "因缺密钥跳过"
            ],
            "correctIndex": 0,
            "factId": "F9",
            "explanation": "C6 TAP 日志显示 # pass 2 / # fail 0。"
          },
          {
            "id": "ts-fq3",
            "prompt": "e2e 断言应主要验证什么？",
            "options": [
              "重新运行命令或从外部重新读取文件得到的世界状态",
              "模型回复里的关键词数量",
              "测试代码自身变量"
            ],
            "correctIndex": 0,
            "factId": "F6",
            "explanation": "官方要求验证外部世界而非 agent 自我报告。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "单元测试单独运行通过，并入 CI 后偶发失败",
      "cause": "fork worker 仅隔离进程，端口、可预测路径与外部命名空间共享，资源未在 teardown 归还。",
      "firstStep": "为每个占用资源负责到 teardown，按可靠性规范分配端口与状态恢复。",
      "factRefs": [
        "F11"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "CI 覆盖率门禁报未覆盖行",
      "cause": "未覆盖行往往是门禁正确标出的死代码。",
      "firstStep": "先判断该行是否应删除，再考虑补测；行覆盖率通过不等于功能符合预期。",
      "factRefs": [
        "F4"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "哪项命令是 CI 按文件 100% 覆盖率门禁？",
      "answer": "pnpm run test:coverage",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "C6 本地验证的两项内容是什么？",
      "answer": "Config schema 默认值与覆盖校验、defineTool descriptor",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "官方对 mock 范围的要求是什么？",
      "answer": "只 mock 模型适配器、网络与时钟等高开销或不确定边界",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "CI 对 test:web 的快照模式约束是？",
      "answer": "强制只读 DSH_SNAPSHOT=replay",
      "factRefs": [
        "F2"
      ]
    }
  ],
  "faq": [
    {
      "question": "C6 能代替官方完整测试套件吗？",
      "answer": "不能。C6 只在隔离环境用 Node 原生测试运行两项纯函数契约，证明 Config schema 与 defineTool descriptor 的本地行为；仓库完整门禁仍需按官方 test、test:coverage、test:snapshot、test:bench 与 test:web 流程执行。",
      "factRefs": [
        "F9",
        "F10"
      ]
    },
    {
      "question": "为什么带密钥的真实 API 测试仍然必要？",
      "answer": "官方指出无密钥测试只能证明底层通路，真实 API 冒烟能捕获单元测试全绿而交付产品损坏的问题；缺少密钥时自动跳过只是为了让 keyless CI 不受阻塞，并非成本信号。",
      "factRefs": [
        "F5"
      ]
    }
  ]
};
