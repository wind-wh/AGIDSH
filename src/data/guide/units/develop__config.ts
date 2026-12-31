import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/config",
    "section": "develop",
    "slug": "config",
    "canonical": "/dsharness-guide/develop/config/",
    "title": "插件 Config Schema 与校验",
    "titleTag": "插件 Config Schema 与校验 - AGIDSH",
    "description": "依据 0.4.1-alpha.1 官方插件配置文档与本地 C2/C2b 隔离实机取证，说明 Config 类型与 Schemastery schema 成对导出、默认值填充、非法配置报错、层顺序整行替换与配置热替换。",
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
      "text": "插件导出 Config 类型与同名的 Schemastery schema，默认值直接写在 schema 中：Schema.object({ greeting: Schema.string().default('Hello'), maxRetries: Schema.number().default(3), verbose: Schema.boolean().default(false) })，apply(ctx: Context, config: Config) 接收校验后的配置。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d"
    },
    {
      "id": "F2",
      "text": "在 cordis.yml 新插入的插件行增加 config 字段（如 greeting: 'Hi there'、maxRetries: 5）；Cordis 加载时按导出的 schema 校验配置并填充未提供字段的默认值。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d"
    },
    {
      "id": "F3",
      "text": "不能导出普通对象作为 Config，因为它不满足 Cordis 要求的 Standard Schema 接口。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d"
    },
    {
      "id": "F4",
      "text": "严格校验场景可用 Schema.string().required() 与 Schema.union(['fast', 'accurate']).default('fast') 等组合；Schema 在插件加载时执行校验，配置不合法会让插件加载失败并给出明确错误信息。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d"
    },
    {
      "id": "F5",
      "text": "官方设计原则：凡是不同部署可能需要不同值的参数都必须定义为配置字段，检验标准是能否在 cordis.yml 中改变这个值而不需要修改代码；配置自身完备的约束应写在 schema 里，对服务或已注册资源的引用改走依赖注入。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d"
    },
    {
      "id": "F6",
      "text": "配置变更会触发插件热替换：修改 cordis.yml 中某插件的 config 后，框架卸载旧实例并加载新实例；由于注册都属于 effect 并会自动清理，替换后不会保留旧实例的注册。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d"
    },
    {
      "id": "F7",
      "text": "隔离环境本地运行验证（dsh 0.4.1-alpha.1 加载示例配置插件）：Config Schema 生效，输出 [w3-config] applied={\"greeting\":\"Hi there\",\"maxRetries\":5,\"verbose\":false}，其中 verbose 为 schema 默认值 false，未由 patch 提供。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c2_config.log",
      "imageKey": "w3-config-applied"
    },
    {
      "id": "F8",
      "text": "本地运行验证：把 maxRetries 写成 not-a-number 后，启动器在未激活提示里报 w3cfg (file:///…/cfg/index.js): ValidationError: invalid config: - $.maxRetries expected number but got not-a-number (at maxRetries)；隔离无密钥环境下另有 approval 与 permission 两项待定，所以该次提示为 dsh: warning: 3 entries did not activate；Host 仍启动并打印带令牌的 Web 地址，该插件未激活。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/basic/config.zh.md",
      "sourcePath": "docs/user/develop/basic/config.zh.md",
      "blobSha": "642a413950e2d8deb8591bc688968607604c050d",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c2b_bad_config.log",
      "imageKey": "w3-config-error"
    },
    {
      "id": "F9",
      "text": "Cordis 教程第 5 章围绕 cordis.yml 中经过校验的配置展开，配合 interface 描述配置字段、Schema<Config> 表示 schema 校验的对象字段，并在输入错误时明确报错。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/cordis-tutorial/05-config.zh.md",
      "sourcePath": "docs/cordis-tutorial/05-config.zh.md",
      "blobSha": "65e9ea73a5ce31776dc1603339fa7c1c0250f856"
    },
    {
      "id": "F10",
      "text": "后应用的层按行胜出，且 patch 会替换目标行的整个 config 值，不深度合并各键；覆盖前面各层的行必须重述该行需要的每一个键，而不是只写改动的那个。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/publish.zh.md",
      "sourcePath": "docs/user/develop/basic/publish.zh.md",
      "blobSha": "724578d3bc7ec16af93f300f86fa0bce2c2e9a42"
    },
    {
      "id": "F11",
      "text": "生效配置在空根之上按顺序逐层组合：profile bundles 列表所列组合包 patch、profile 自己的 cordis.patch.yml、$DSH_HOME/cordis.patch.yml、每个 --patch <path> overlay；应用参数不是另一层 patch。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/basic/publish.zh.md",
      "sourcePath": "docs/user/develop/basic/publish.zh.md",
      "blobSha": "724578d3bc7ec16af93f300f86fa0bce2c2e9a42"
    },
    {
      "id": "F12",
      "text": "Fiber.resolveConfig 在加载阶段求值配置；resolveConfig 抛出 ValidationError 时该条目不激活，其余条目可继续加载，启动器汇总提示未激活条目数。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/develop/framework/index.zh.md",
      "sourcePath": "docs/user/develop/framework/index.zh.md",
      "blobSha": "4c5e59d27f0ac9b2faafd42947ac70f2dd36ad98"
    }
  ],
  "quickFacts": [
    {
      "label": "导出约定",
      "value": "Config 类型 + 同名 Schemastery schema",
      "factRef": "F1"
    },
    {
      "label": "默认值位置",
      "value": "写在 schema 的 .default(...) 中",
      "factRef": "F1"
    },
    {
      "label": "C2 实测",
      "value": "verbose=false 由 schema 补默认值",
      "factRef": "F7"
    },
    {
      "label": "C2b 实测",
      "value": "非法 maxRetries 触发 ValidationError，该项未激活",
      "factRef": "F8"
    },
    {
      "label": "禁止写法",
      "value": "普通对象不能作为 Config 导出",
      "factRef": "F3"
    },
    {
      "label": "参数原则",
      "value": "部署期可变参数都进配置字段",
      "factRef": "F5"
    },
    {
      "label": "热替换",
      "value": "config 变更触发卸载旧实例并加载新实例",
      "factRef": "F6"
    },
    {
      "label": "层合并",
      "value": "patch 整行替换 config，不深度合并键",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "config-schema",
      "heading": "Config 类型与 Schemastery schema 成对导出",
      "conclusionZh": "导出同名 Config 类型与 schema 后，Cordis 在加载时校验并补齐默认值，apply 拿到的是已校验对象。",
      "appliesLine": "适用：0.4.1-alpha.1 所有需要用户参数的插件",
      "steps": [
        "先用 interface Config 声明 greeting、maxRetries、verbose 等字段。",
        "再导出 export const Config: Schema<Config> = Schema.object(...)，用 .default(...) 写默认值，用 .required() 标注必填项。",
        "apply(ctx: Context, config: Config) 直接读取 config，不手写默认值兜底。"
      ],
      "boundaries": [
        "不要导出普通对象作为 Config，Cordis 要求 Standard Schema 接口。",
        "仅做类型注解而未导出同名 schema 时，config 不会经过校验与默认填充。"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F4",
        "F9"
      ],
      "commands": [
        "export const Config: Schema<Config> = Schema.object({ ... })"
      ]
    },
    {
      "id": "patch-config",
      "heading": "在 cordis.yml 中传入配置并核对 C2 证据",
      "conclusionZh": "配置写在 insert 行的 config 键下，未提供字段由 schema 默认值补齐，本地 C2 已核实这一行为。",
      "appliesLine": "适用：--patch 开发覆盖层与 bundle 的 cordis.patch.yml",
      "steps": [
        "在 - insert 的目标行下添加 config，填写 greeting: 'Hi there' 与 maxRetries: 5。",
        "启动后核对 [w3-config] applied 一行，verbose 为 schema 默认值 false。",
        "改配置后框架卸载旧实例并加载新实例，旧实例注册随 effect 清理。"
      ],
      "boundaries": [
        "patch 替换目标行的整个 config 值，不深度合并键。",
        "覆盖旧行时必须重述该行需要的每一个键，包含那些依赖默认值的字段。"
      ],
      "factRefs": [
        "F2",
        "F6",
        "F7",
        "F10"
      ],
      "images": [
        {
          "imageKey": "w3-config-applied",
          "alt": "C2 实机日志：默认值与覆盖值"
        }
      ]
    },
    {
      "id": "validation-error",
      "heading": "配置校验失败时的 C2b 现场",
      "conclusionZh": "schema 校验在加载阶段执行，非法配置让该条目不激活并打印带 JSON 路径的 ValidationError。",
      "appliesLine": "适用：排查配置项拼错、类型不符或必填项缺失",
      "steps": [
        "C2b 把 maxRetries 设为 not-a-number，启动器打印未激活提示（本次隔离复现为 dsh: warning: 3 entries did not activate，其中两项是隔离无密钥环境下待定的 approval 与 permission）。",
        "错误正文给出 $.maxRetries expected number but got not-a-number (at maxRetries)。",
        "Host 仍启动，问题条目未激活；修正配置后重新加载即可恢复。"
      ],
      "boundaries": [
        "不要把字段类型放宽到 any 来绕过校验。",
        "对服务或已注册资源的依赖应声明 inject，不写进 config。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F8",
        "F12"
      ],
      "images": [
        {
          "imageKey": "w3-config-error",
          "alt": "C2b 实机日志：非法配置被拒绝"
        }
      ]
    },
    {
      "id": "layer-order",
      "heading": "层顺序与可调参数设计原则",
      "conclusionZh": "层顺序决定最终 config 值，配置字段的划分决定插件能否在不同 profile 中复用。",
      "appliesLine": "适用：多组合包叠加与 profile 定制",
      "steps": [
        "按空根之上的四层顺序理解来源：profile bundles、profile cordis.patch.yml、$DSH_HOME/cordis.patch.yml、各 --patch overlay。",
        "把部署期可能变化的值（超时、重试次数、开关、模式枚举）写成 schema 字段。",
        "用能否只改 cordis.yml 而不改代码来检验参数边界。"
      ],
      "boundaries": [
        "应用参数不是另一层 patch。",
        "后应用层的同名行胜出且整行替换 config，不是逐键合并。"
      ],
      "factRefs": [
        "F5",
        "F10",
        "F11"
      ],
      "relatedUrl": "/dsharness-guide/develop/publish/"
    }
  ],
  "screens": [
    {
      "id": "cfg-q1-basics",
      "act": "起",
      "template": "Q1",
      "title": "先确认 Config 导出的真实契约",
      "summary": "Config 必须是与类型同名的 Schemastery schema，普通对象不满足 Standard Schema 接口。",
      "bullets": [
        "默认值写在 schema 里。",
        "apply 第二参数接收校验后的 config。"
      ],
      "factRefs": [
        "F1",
        "F3"
      ],
      "docAnchor": "config-schema",
      "body": {
        "questions": [
          {
            "id": "cfg-q1-a",
            "prompt": "插件要让用户传入 greeting 与 maxRetries，正确的导出方式是什么？",
            "options": [
              "导出 interface Config 与同名的 Schema.object(...)",
              "导出一个普通默认对象作为 Config",
              "在 apply 里读 process.env"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方要求 Config 类型与同名 Schemastery schema 成对导出。"
          },
          {
            "id": "cfg-q1-b",
            "prompt": "为什么不能 export const Config = { greeting: 'Hello' }？",
            "options": [
              "因为 YAML 不支持对象",
              "因为不满足 Cordis 要求的 Standard Schema 接口",
              "因为 Node 不能导入对象"
            ],
            "correctIndex": 1,
            "factId": "F3",
            "explanation": "普通对象缺少校验与默认值填充契约。"
          }
        ]
      }
    },
    {
      "id": "cfg-t5-c2",
      "act": "起",
      "template": "T5",
      "title": "C2 实机配置生效日志热点",
      "summary": "C2 日志给出覆盖值与 schema 默认值共存的结果，verbose 未被 patch 提供却出现在输出里。",
      "bullets": [
        "greeting 与 maxRetries 来自 patch。",
        "verbose 由 schema 默认填充。"
      ],
      "factRefs": [
        "F2",
        "F7"
      ],
      "docAnchor": "patch-config",
      "body": {
        "title": "C2 实机日志 · 默认值与覆盖值",
        "imageKey": "w3-config-applied",
        "alt": "C2 实机日志 · Config Schema 默认值与覆盖",
        "points": [
          {
            "id": "cfg-p1",
            "n": 1,
            "label": "覆盖字段",
            "x": 36,
            "y": 32,
            "text": "greeting=Hi there 与 maxRetries=5 来自 cordis.yml 的 config 行。",
            "factRef": "F2"
          },
          {
            "id": "cfg-p2",
            "n": 2,
            "label": "默认填充",
            "x": 72,
            "y": 68,
            "text": "verbose=false 未写在 patch 中，由 schema 的 .default(false) 补齐。",
            "factRef": "F7"
          }
        ]
      }
    },
    {
      "id": "cfg-t2-defaults",
      "act": "承",
      "template": "T2",
      "title": "给定 patch 推导最终 config",
      "summary": "schema 默认值与 patch 覆盖共同决定 apply 收到的对象。",
      "bullets": [
        "未提供字段走 .default(...)。",
        "必填字段缺省会在加载时失败。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F4"
      ],
      "docAnchor": "patch-config",
      "body": {
        "title": "schema 与 patch 的组合",
        "controls": [
          {
            "id": "greeting",
            "label": "patch 中 greeting 字段",
            "options": [
              "omit",
              "given"
            ]
          },
          {
            "id": "retries",
            "label": "patch 中 maxRetries 字段",
            "options": [
              "omit",
              "valid",
              "bad"
            ]
          }
        ],
        "rules": [
          {
            "id": "cfg-r1",
            "when": {
              "greeting": "omit",
              "retries": "omit"
            },
            "available": true,
            "resultZh": "全部走 schema 默认：greeting=Hello、maxRetries=3、verbose=false。",
            "actionZh": "apply 收到完整 Config 对象。",
            "factRef": "F1"
          },
          {
            "id": "cfg-r2",
            "when": {
              "greeting": "given",
              "retries": "valid"
            },
            "available": true,
            "resultZh": "C2 现场：greeting=Hi there、maxRetries=5、verbose=false。",
            "actionZh": "apply 打印 applied JSON。",
            "factRef": "F7"
          },
          {
            "id": "cfg-r3",
            "when": {
              "retries": "bad"
            },
            "available": false,
            "resultZh": "加载阶段抛 ValidationError，该条目未激活。",
            "actionZh": "修正为 number 类型后重试。",
            "factRef": "F8"
          },
          {
            "id": "cfg-r4",
            "when": {
              "greeting": "given",
              "retries": "omit"
            },
            "available": true,
            "resultZh": "greeting 被覆盖，maxRetries 保留默认 3，verbose 保留默认 false。",
            "actionZh": "无需在 patch 中重复写默认值。",
            "factRef": "F2"
          }
        ]
      }
    },
    {
      "id": "cfg-t5-c2b",
      "act": "承",
      "template": "T5",
      "title": "C2b 非法配置报错热点",
      "summary": "报错正文带 JSON 路径与期望类型，启动器用 warning 汇总未激活条目数。",
      "bullets": [
        "Host 继续启动，问题条目未激活。",
        "token 与路径中的敏感信息已脱敏。"
      ],
      "factRefs": [
        "F8",
        "F12"
      ],
      "docAnchor": "validation-error",
      "body": {
        "title": "C2b 实机日志 · 非法配置被 Schema 拒绝",
        "imageKey": "w3-config-error",
        "alt": "C2b 实机日志 · 非法配置被 Schema 拒绝",
        "points": [
          {
            "id": "cfg-p3",
            "n": 1,
            "label": "未激活提示",
            "x": 28,
            "y": 22,
            "text": "dsh: warning: 3 entries did not activate，其中 w3cfg 校验失败未激活，Host 仍启动。",
            "factRef": "F8"
          },
          {
            "id": "cfg-p4",
            "n": 2,
            "label": "JSON 路径与类型",
            "x": 52,
            "y": 48,
            "text": "ValidationError: $.maxRetries expected number but got not-a-number。",
            "factRef": "F8"
          },
          {
            "id": "cfg-p5",
            "n": 3,
            "label": "失败阶段",
            "x": 34,
            "y": 78,
            "text": "堆栈落在 resolveConfig 与 Fiber.resolveConfig，属于加载阶段校验。",
            "factRef": "F12"
          }
        ]
      }
    },
    {
      "id": "cfg-t1-load",
      "act": "承",
      "template": "T1",
      "title": "配置从 patch 到 apply 的流转",
      "summary": "schema 求值在加载阶段执行，校验失败则条目不激活，成功则传入 apply 并触发热替换。",
      "bullets": [
        "配置变更触发卸载旧实例与加载新实例。",
        "失败不影响 Host 与其他条目启动。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F6",
        "F8",
        "F12"
      ],
      "docAnchor": "validation-error",
      "body": {
        "title": "配置求值与热替换",
        "initialStateId": "cf0",
        "states": [
          {
            "id": "cf0",
            "label": "读取目标行 config",
            "desc": "来自 bundle、profile 或 --patch 层。"
          },
          {
            "id": "cf1",
            "label": "resolveConfig 求值 schema",
            "desc": "校验类型、补齐默认值。"
          },
          {
            "id": "cf2",
            "label": "apply 收到 Config",
            "desc": "校验通过，插件进入 ACTIVE。"
          },
          {
            "id": "cf3",
            "label": "ValidationError 条目未激活",
            "desc": "启动器汇总 warning。"
          },
          {
            "id": "cf4",
            "label": "config 变更触发热替换",
            "desc": "旧实例 effect 清理后重载。"
          }
        ],
        "actions": [
          {
            "id": "cf-a1",
            "label": "加载插件行",
            "from": "cf0",
            "to": "cf1",
            "noteZh": "按层顺序得到最终行。",
            "factRef": "F11"
          },
          {
            "id": "cf-a2",
            "label": "校验通过",
            "from": "cf1",
            "to": "cf2",
            "noteZh": "apply(ctx, config) 执行。",
            "factRef": "F1"
          },
          {
            "id": "cf-a3",
            "label": "校验失败",
            "from": "cf1",
            "to": "cf3",
            "noteZh": "C2b 现场，打印字段路径。",
            "factRef": "F8"
          },
          {
            "id": "cf-a4",
            "label": "修正配置并重载",
            "from": "cf3",
            "to": "cf0",
            "noteZh": "重新进入求值。",
            "factRef": "F12"
          },
          {
            "id": "cf-a5",
            "label": "改写 cordis.yml 的 config",
            "from": "cf2",
            "to": "cf4",
            "noteZh": "HMR 卸载旧实例并加载新实例。",
            "factRef": "F6"
          },
          {
            "id": "cf-a6",
            "label": "新实例注册完成",
            "from": "cf4",
            "to": "cf2",
            "noteZh": "旧实例注册已随 effect 清理。",
            "factRef": "F6"
          }
        ],
        "goalStateIds": [
          "cf2"
        ]
      }
    },
    {
      "id": "cfg-t3-fields",
      "act": "转",
      "template": "T3",
      "title": "哪些参数该进 schema",
      "summary": "部署期可变值写进配置，跨服务引用交给 inject。",
      "bullets": [
        "检验标准是能否只改 cordis.yml。",
        "约束应在 schema 中表达完整。"
      ],
      "factRefs": [
        "F4",
        "F5"
      ],
      "docAnchor": "layer-order",
      "body": {
        "title": "参数归类",
        "groups": [
          {
            "id": "cfgfield",
            "label": "写成 Config 字段"
          },
          {
            "id": "injectfield",
            "label": "用 inject 获取"
          }
        ],
        "items": [
          {
            "id": "cfg-k1",
            "label": "timeoutMs 超时毫秒数",
            "groupId": "cfgfield"
          },
          {
            "id": "cfg-k2",
            "label": "mode: 'fast' | 'accurate' 联合枚举",
            "groupId": "cfgfield"
          },
          {
            "id": "cfg-k3",
            "label": "greeting 问候语文本",
            "groupId": "cfgfield"
          },
          {
            "id": "cfg-k4",
            "label": "verbose 布尔开关",
            "groupId": "cfgfield"
          },
          {
            "id": "cfg-k5",
            "label": "tools 工具注册表服务",
            "groupId": "injectfield"
          },
          {
            "id": "cfg-k6",
            "label": "llm 模型服务",
            "groupId": "injectfield"
          }
        ]
      }
    },
    {
      "id": "cfg-t2-layers",
      "act": "转",
      "template": "T2",
      "title": "四层叠加后的 config 由哪层决定",
      "summary": "后应用层按行胜出，且替换目标行的整个 config 值。",
      "bullets": [
        "覆盖行要重述全部需要的键。",
        "应用参数不参与 patch 层叠加。"
      ],
      "factRefs": [
        "F10",
        "F11"
      ],
      "docAnchor": "layer-order",
      "body": {
        "title": "层顺序推演",
        "controls": [
          {
            "id": "upper",
            "label": "是否存在后应用层覆盖同一 id",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "keys",
            "label": "覆盖行是否重述全部键",
            "options": [
              "full",
              "partial"
            ]
          }
        ],
        "rules": [
          {
            "id": "cfg-r5",
            "when": {
              "upper": "no",
              "keys": "full"
            },
            "available": true,
            "resultZh": "按原始 bundle 或 profile 行的 config 生效。",
            "actionZh": "缺省字段由 schema 默认值补齐。",
            "factRef": "F11"
          },
          {
            "id": "cfg-r6",
            "when": {
              "upper": "yes",
              "keys": "full"
            },
            "available": true,
            "resultZh": "后应用层整行胜出，得到完整 config。",
            "actionZh": "用户无需改动原 bundle 即可定制。",
            "factRef": "F10"
          },
          {
            "id": "cfg-r7",
            "when": {
              "upper": "yes",
              "keys": "partial"
            },
            "available": false,
            "resultZh": "patch 不深度合并键，遗漏的键不会从前一层保留。",
            "actionZh": "把该行需要的每一个键都写到覆盖行中。",
            "factRef": "F10"
          },
          {
            "id": "cfg-r8",
            "when": {
              "upper": "no",
              "keys": "partial"
            },
            "available": true,
            "resultZh": "仅当被省略键都有 schema 默认值时仍能工作。",
            "actionZh": "必填键不可省略，否则加载失败。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "cfg-t4-mistakes",
      "act": "转",
      "template": "T4",
      "title": "配置相关的四类现场分诊",
      "summary": "把类型错误、键遗漏、普通对象导出与环境差异拆开处理。",
      "bullets": [
        "报错信息通常带 JSON 路径。",
        "先辨明是层覆盖还是 schema 校验问题。"
      ],
      "factRefs": [
        "F3",
        "F8",
        "F10"
      ],
      "docAnchor": "validation-error",
      "body": {
        "title": "配置现场分诊",
        "scenarios": [
          {
            "id": "cfg-c1",
            "title": "情形一：把 maxRetries 写成字符串后该项未激活",
            "symptom": "启动器提示有条目未激活（entries did not activate），并列出 w3cfg 的 ValidationError。",
            "factRef": "F8",
            "options": [
              {
                "label": "按 ValidationError 的 JSON 路径把值改为 number",
                "correct": true,
                "explain": "C2b 日志给出 $.maxRetries expected number but got not-a-number。"
              },
              {
                "label": "把 schema 删掉让配置自由通过",
                "correct": false,
                "explain": "放弃校验会掩盖真正的类型错误。"
              }
            ]
          },
          {
            "id": "cfg-c2",
            "title": "情形二：在用户层只覆盖一个键，结果其他配置项丢了",
            "symptom": "插件行为回到默认值或行为异常。",
            "factRef": "F10",
            "options": [
              {
                "label": "patch 替换整个 config 值，需要重述该行全部键",
                "correct": true,
                "explain": "官方明确 patch 不深度合并各键。"
              },
              {
                "label": "加一个 merge: true 字段就能深度合并",
                "correct": false,
                "explain": "层机制没有按键合并的开关。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "cfg-t1-hmr",
      "act": "合",
      "template": "T1",
      "title": "修改配置后的热替换闭环",
      "summary": "config 变更走 effect 清理再重载，不会残留旧实例注册。",
      "bullets": [
        "旧实例与新实例不会同时持有工具注册。",
        "顺序依赖清理仍放在单一 effect 内。"
      ],
      "factRefs": [
        "F6",
        "F5"
      ],
      "docAnchor": "patch-config",
      "body": {
        "title": "配置驱动热替换",
        "initialStateId": "ch0",
        "states": [
          {
            "id": "ch0",
            "label": "实例 A 运行中",
            "desc": "持有 config v1 与全部注册。"
          },
          {
            "id": "ch1",
            "label": "cordis.yml 的 config 被修改",
            "desc": "检测到配置变化。"
          },
          {
            "id": "ch2",
            "label": "旧实例 effect 清理",
            "desc": "卸载实例 A 的全部注册。"
          },
          {
            "id": "ch3",
            "label": "新实例 B 用 config v2 加载",
            "desc": "apply 收到新配置。"
          }
        ],
        "actions": [
          {
            "id": "ch-a1",
            "label": "修改 config 字段",
            "from": "ch0",
            "to": "ch1",
            "noteZh": "触发热替换。",
            "factRef": "F6"
          },
          {
            "id": "ch-a2",
            "label": "框架卸载旧实例",
            "from": "ch1",
            "to": "ch2",
            "noteZh": "注册随 effect 自动清理。",
            "factRef": "F6"
          },
          {
            "id": "ch-a3",
            "label": "重新求值并加载",
            "from": "ch2",
            "to": "ch3",
            "noteZh": "新实例使用更新后的 config。",
            "factRef": "F1"
          },
          {
            "id": "ch-a4",
            "label": "继续修改 config",
            "from": "ch3",
            "to": "ch1",
            "noteZh": "可重复进入下一轮热替换。",
            "factRef": "F6"
          }
        ],
        "goalStateIds": [
          "ch3"
        ]
      }
    },
    {
      "id": "cfg-t3-checklist",
      "act": "合",
      "template": "T3",
      "title": "配置设计核对清单归类",
      "summary": "把官方设计原则按类型导出、约束表达与层覆盖三组核对。",
      "bullets": [
        "先用 schema 表达约束。",
        "跨服务依赖不写进配置。"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F5",
        "F10"
      ],
      "docAnchor": "layer-order",
      "body": {
        "title": "核对项分组",
        "groups": [
          {
            "id": "type",
            "label": "类型与导出"
          },
          {
            "id": "constraint",
            "label": "约束与注入"
          },
          {
            "id": "layer",
            "label": "层与覆盖"
          }
        ],
        "items": [
          {
            "id": "cfg-c3",
            "label": "Config 类型与同名 schema 成对出现",
            "groupId": "type"
          },
          {
            "id": "cfg-c4",
            "label": "不导出普通对象作为 Config",
            "groupId": "type"
          },
          {
            "id": "cfg-c5",
            "label": "默认值写在 .default(...)",
            "groupId": "constraint"
          },
          {
            "id": "cfg-c6",
            "label": "必填与枚举在 schema 内表达",
            "groupId": "constraint"
          },
          {
            "id": "cfg-c7",
            "label": "工具服务走 inject",
            "groupId": "constraint"
          },
          {
            "id": "cfg-c8",
            "label": "覆盖行重述全部键",
            "groupId": "layer"
          }
        ]
      }
    },
    {
      "id": "cfg-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对校验与层语义",
      "summary": "三道题覆盖 schema 默认值、校验失败表现与整行替换规则。",
      "bullets": [
        "C2 与 C2b 日志可直接对照。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F10"
      ],
      "docAnchor": "layer-order",
      "body": {
        "questions": [
          {
            "id": "cfg-fq1",
            "prompt": "C2 中 patch 只提供 greeting 与 maxRetries，verbose 为什么仍出现在 applied 输出中？",
            "options": [
              "schema 的 .default(false) 补齐了未提供字段",
              "patch 文件自动汇总了全部字段",
              "Node 补了环境变量"
            ],
            "correctIndex": 0,
            "factId": "F7",
            "explanation": "官方与 C2 均确认未提供字段由 schema 默认值填充。"
          },
          {
            "id": "cfg-fq2",
            "prompt": "C2b 出现 ValidationError 后，Host 的状态是什么？",
            "options": [
              "整个进程立刻退出",
              "Host 仍启动，问题条目未激活并打印 warning",
              "自动改用默认值继续激活"
            ],
            "correctIndex": 1,
            "factId": "F8",
            "explanation": "日志列出未激活条目与 w3cfg 的 ValidationError，且带令牌地址正常输出。"
          },
          {
            "id": "cfg-fq3",
            "prompt": "用户 profile 覆盖一个 bundle 行时只写一个改动键，会发生什么？",
            "options": [
              "与上一层按键深度合并",
              "整行替换 config，其余键不会从上一层继承",
              "自动报错退出"
            ],
            "correctIndex": 1,
            "factId": "F10",
            "explanation": "官方明确 patch 替换目标行整个 config 值，不深度合并。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "启动时出现 ValidationError: invalid config",
      "cause": "cordis.yml 的 config 字段类型与导出的 schema 不符，或必填键缺失。",
      "firstStep": "按错误中的 JSON 路径修正对应键的类型或补齐必填项，再重载配置。",
      "factRefs": [
        "F4",
        "F8"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "在用户层覆盖后插件其他配置项回到默认值",
      "cause": "patch 替换目标行的整个 config 值，不做逐键深度合并。",
      "firstStep": "在覆盖行中重述该插件需要的每一个键，缺省键交给 schema 默认值。",
      "factRefs": [
        "F10"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "Config 必须导出成什么才能通过 Cordis 校验？",
      "answer": "与 Config 类型同名的 Schemastery schema",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "C2b 中非法 maxRetries 导致的直接结果是什么？",
      "answer": "ValidationError 且该条目未激活",
      "factRefs": [
        "F8"
      ]
    },
    {
      "question": "不同部署可能变化的参数应放在哪里？",
      "answer": "写成 schema 配置字段",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "后应用层覆盖旧行时，config 如何合并？",
      "answer": "整行替换，不深度合并各键",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "faq": [
    {
      "question": "C2 与 C2b 是连真实模型跑出来的吗？",
      "answer": "没有。两项都在独立 DSH_HOME 与回环端口下启动本地 Web Host，只加载配置测试插件，token 已脱敏，日志保存在取证目录；C2 证明默认值填充，C2b 证明加载阶段校验与未激活提示。",
      "factRefs": [
        "F7",
        "F8"
      ]
    },
    {
      "question": "修改 cordis.yml 的 config 后需要手动删掉旧插件吗？",
      "answer": "不需要。配置变更触发插件热替换，框架卸载旧实例并加载新实例，旧实例的注册随 effect 自动清理。",
      "factRefs": [
        "F6"
      ]
    }
  ]
};
