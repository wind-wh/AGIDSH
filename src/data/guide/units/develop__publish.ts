import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "develop/publish",
    "section": "develop",
    "slug": "publish",
    "canonical": "/dsharness-guide/develop/publish/",
    "title": "插件组合包打包与 profile 安装",
    "titleTag": "插件组合包打包与 profile 安装 - AGIDSH",
    "description": "依据 0.4.1-alpha.1 打包安装教程、版本兼容指南与本地 C5/C5b 隔离取证，说明组合包与 profile 两种清单、配置层顺序、版本不兼容拒绝记录以及源码安装的构建授权边界。",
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
      "text": "组合包是附带配置层的 npm 包，在 package.json 的 dsh.bundle.patch 指向 patch 文件，回答「这个包贡献什么」；profile 位于 $DSH_HOME/profiles/<name>，dsh.profile.bundles 列出有序组合包，回答「这套配置由哪些组合包按什么顺序组成」。",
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
      "id": "F2",
      "text": "最小组合包含 package.json、cordis.patch.yml 与 index.js；patch 用 - insert: - id: hello - name: dsh-hello-plugin 按包名引用，使 Node 模块解析能找到已安装代码；patch 也接受有序文件列表。",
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
      "id": "F3",
      "text": "没有 dsh.bundle 声明的包仍可安装，但只作为普通依赖，dsh plugin 打印警告且不激活任何层；engines.dsh 用 SemVer 范围声明支持的 DSH 版本，安装与 profile 启动都会检查。",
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
      "id": "F4",
      "text": "dsh plugin --profile demo add ./hello-plugin 在 profile 目录内转发给 pnpm；首次使用初始化 profile（@deepseek-ai/dsh-base 为第一个组合包），pnpm 链接 checkout 并把新包追加进 dsh.profile.bundles。",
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
      "id": "F5",
      "text": "本地运行验证：dsh plugin --profile w3demo add ./hello-plugin 输出 dsh: initialized profile w3demo at <DSH_HOME>/profiles/w3demo 与 + dsh-hello-plugin <- ../../../../hello-plugin，初始化 w3demo profile 并链接 checkout；dsh --profile w3demo --dump-config 输出 # == dsh-hello-plugin 层，含 - id: hello 与 name: dsh-hello-plugin。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/basic/publish.zh.md",
      "sourcePath": "docs/user/develop/basic/publish.zh.md",
      "blobSha": "724578d3bc7ec16af93f300f86fa0bce2c2e9a42",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c5-profile-add.log",
      "imageKey": "w3-profile-add"
    },
    {
      "id": "F6",
      "text": "本地运行验证：engines.dsh 设为 >=99.0.0 的组合包被拒绝，输出 dsh: installation rejected: Plugin dsh-hello-plugin-bad@0.1.0 is incompatible with dsh 0.4.1-alpha.1: requirements {\"engines.dsh\":\">=99.0.0\"} 与 dsh: nothing was installed.，并提示可按精确版本豁免处理：dsh plugin --profile w3demo allow-version dsh-hello-plugin-bad@0.1.0 --dsh-version 0.4.1-alpha.1 --accept-risk；退出码 1。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/develop/basic/publish.zh.md",
      "sourcePath": "docs/user/develop/basic/publish.zh.md",
      "blobSha": "724578d3bc7ec16af93f300f86fa0bce2c2e9a42",
      "evidencePath": "deliverables/guide-evidence/develop/lab/c5b-engines.log",
      "imageKey": "w3-engines-reject"
    },
    {
      "id": "F7",
      "text": "层顺序：profile bundles 按列表顺序的 patch、profile 自己的 cordis.patch.yml、$DSH_HOME/cordis.patch.yml、每个 --patch overlay 按 argv 顺序；后应用按行胜出且替换目标行整个 config 值，不深度合并各键。",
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
      "id": "F8",
      "text": "从 GitHub 安装拉取源码而不运行 build，TypeScript 包到手时没有 lib/ 输出；作者需提供自包含的 prepare 脚本，用户需在 profile 的 pnpm-workspace.yaml 加 allowBuilds，该授权等于允许安装时在沙箱外执行包代码。",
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
      "id": "F9",
      "text": "避免构建授权的两种分发形式：发布到 npm（pnpm publish 时构建好 lib/）或交付 tarball（pnpm pack 后用 dsh plugin add ./hello-plugin-0.1.0.tgz 安装）。",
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
      "id": "F10",
      "text": "升级指南说明兼容性检查先读 engines.dsh，只有缺少它时才回退到 @deepseek-ai/dsh* peerDependencies；workspace: 值在 engines.dsh 中视为不兼容，拒绝记录把 peers 改名为 requirements。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/upgrade-guide/v0.2.1-alpha.3/plugin-engines-dsh/guide.zh.md",
      "sourcePath": "docs/upgrade-guide/v0.2.1-alpha.3/plugin-engines-dsh/guide.zh.md",
      "blobSha": "564f6b130a639383655ec7955169e019b9aa2ac6"
    },
    {
      "id": "F11",
      "text": "表层组合包可通过普通提供方插件持有命令行：导出 inject = ['cmdlineArgs']，调用 parseCmdline 后在 action 中提供应用自有服务；受参数配置的行用 `!!js` 读取该服务并写部署回退值。",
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
    }
  ],
  "quickFacts": [
    {
      "label": "组合包 manifest",
      "value": "dsh.bundle.patch 指向 patch 文件",
      "factRef": "F1"
    },
    {
      "label": "profile manifest",
      "value": "dsh.profile.bundles 列出有序组合包",
      "factRef": "F1"
    },
    {
      "label": "安装命令",
      "value": "dsh plugin --profile demo add ./hello-plugin",
      "factRef": "F4"
    },
    {
      "label": "C5 实测",
      "value": "--dump-config 出现 # == dsh-hello-plugin 层",
      "factRef": "F5"
    },
    {
      "label": "C5b 实测",
      "value": "engines.dsh 不兼容被拒绝，退出码 1",
      "factRef": "F6"
    },
    {
      "label": "层优先级",
      "value": "bundles → profile → home → --patch",
      "factRef": "F7"
    },
    {
      "label": "Git 安装门槛",
      "value": "prepare 脚本 + allowBuilds 授权",
      "factRef": "F8"
    },
    {
      "label": "免授权分发",
      "value": "npm 预构建包或 pnpm pack tarball",
      "factRef": "F9"
    }
  ],
  "doc": [
    {
      "id": "two-manifests",
      "heading": "组合包与 profile 两种 manifest",
      "conclusionZh": "组合包声明贡献什么层，profile 声明按什么顺序组合哪些组合包。",
      "appliesLine": "适用：0.4.1-alpha.1 可安装插件打包与 profile 管理",
      "steps": [
        "组合包 package.json 写 dsh: { bundle: { patch: './cordis.patch.yml' } }，patch 行按包名引用入口。",
        "用 dsh plugin --profile <name> add <package> 安装，由 pnpm 链接该包并追加进 dsh.profile.bundles。",
        "用 dsh --profile <name> --dump-config 查看最终层，再启动 profile。"
      ],
      "boundaries": [
        "没有东西同时是组合包与 profile。",
        "没有 dsh.bundle 声明的包只作普通依赖，不激活任何层。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4"
      ],
      "images": [
        {
          "imageKey": "w3-profile-add",
          "alt": "C5 实机日志：组合包安装进 profile"
        }
      ]
    },
    {
      "id": "engines-compat",
      "heading": "engines.dsh 兼容性检查与 C5b 证据",
      "conclusionZh": "安装与启动先读 engines.dsh 范围，缺失时才回退 peer 规则，拒绝时给出 requirements 明细。",
      "appliesLine": "适用：发布前版本范围声明与安装报错排查",
      "steps": [
        "在组合包 package.json 写 engines.dsh SemVer 范围，例如 >=0.2.0 <0.3.0。",
        "C5b 把范围设为 >=99.0.0，安装被拒绝并输出 requirements {\"engines.dsh\":\">=99.0.0\"}。",
        "拒绝时没有任何内容被安装，可修正范围或按提示做精确版本豁免。"
      ],
      "boundaries": [
        "workspace: 值出现在 engines.dsh 中视为不兼容。",
        "engines 不是对象或 engines.dsh 不是字符串时，该包会被拒绝。"
      ],
      "factRefs": [
        "F3",
        "F6",
        "F10"
      ],
      "images": [
        {
          "imageKey": "w3-engines-reject",
          "alt": "C5b 实机日志：engines.dsh 不兼容被拒绝"
        }
      ]
    },
    {
      "id": "layer-and-distribution",
      "heading": "层顺序与分发方式选择",
      "conclusionZh": "层顺序决定最终配置，分发形式决定是否要求用户授予构建权限。",
      "appliesLine": "适用：多组合包叠加与对外分发",
      "steps": [
        "按 bundles、profile cordis.patch.yml、$DSH_HOME/cordis.patch.yml、--patch overlay 的顺序理解覆盖关系。",
        "分发 npm 预构建包或 pnpm pack 得到的 tarball，用户无需授予构建权限。",
        "从 git 源码安装时，作者提供自包含 prepare 脚本，用户复制 pnpm 打印的确切包键写入 allowBuilds 并锁定 commit。"
      ],
      "boundaries": [
        "allowBuilds 等于允许安装时在 agent 沙箱之外执行该包代码，只给源码可信的包。",
        "后应用层替换目标行整个 config 值，覆盖时须重述全部键。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9"
      ],
      "relatedUrl": "/dsharness-guide/develop/config/"
    }
  ],
  "screens": [
    {
      "id": "pb-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "先分清组合包与 profile",
      "summary": "一个回答贡献什么层，一个回答按什么顺序组合哪些组合包。",
      "bullets": [
        "两者各由 package.json 的 dsh 键描述。",
        "没有东西同时是两者。"
      ],
      "factRefs": [
        "F1"
      ],
      "docAnchor": "two-manifests",
      "body": {
        "questions": [
          {
            "id": "pb-q1-a",
            "prompt": "组合包 manifest 的核心字段是什么？",
            "options": [
              "dsh.bundle.patch 指向 patch 文件",
              "dsh.profile.bundles 列出包顺序",
              "dsh.cli.entry 指定启动脚本"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "组合包用 dsh.bundle 回答贡献什么层。"
          },
          {
            "id": "pb-q1-b",
            "prompt": "profile 位于哪个目录？",
            "options": [
              "$DSH_HOME/profiles/<name>",
              "系统临时目录",
              "插件 npm 包内部"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方定义 profile 位于 $DSH_HOME/profiles/<name>。"
          }
        ]
      }
    },
    {
      "id": "pb-t5-c5",
      "act": "起",
      "template": "T5",
      "title": "C5 profile 安装日志热点",
      "summary": "日志依次记录 profile 初始化、pnpm 链接 checkout 与完成信息。",
      "bullets": [
        "首次使用会把 @deepseek-ai/dsh-base 作为第一个组合包。",
        "安装后还可用 --dump-config 验证层。"
      ],
      "factRefs": [
        "F4",
        "F5"
      ],
      "docAnchor": "two-manifests",
      "body": {
        "title": "C5 实机日志 · 组合包安装进 profile 并生成层",
        "imageKey": "w3-profile-add",
        "alt": "C5 实机日志 · 组合包安装进 profile 并生成层",
        "points": [
          {
            "id": "pb-p1",
            "n": 1,
            "label": "初始化 profile",
            "x": 38,
            "y": 24,
            "text": "dsh: initialized profile w3demo 于隔离 DSH_HOME 下。",
            "factRef": "F5"
          },
          {
            "id": "pb-p2",
            "n": 2,
            "label": "链接 checkout",
            "x": 36,
            "y": 58,
            "text": "+ dsh-hello-plugin <- ../../../../hello-plugin 由 pnpm 完成链接。",
            "factRef": "F4"
          },
          {
            "id": "pb-p3",
            "n": 3,
            "label": "层验证",
            "x": 34,
            "y": 82,
            "text": "dsh --profile w3demo --dump-config 输出 # == dsh-hello-plugin 层。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "pb-t1-install",
      "act": "承",
      "template": "T1",
      "title": "从安装到层生效的流转",
      "summary": "dsh plugin 在 profile 内转发 pnpm，链接 checkout 并追加进 bundles，随后导出配置层。",
      "bullets": [
        "remove 同时移除依赖与层。",
        "--dump-config 先于启动验证层。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F7"
      ],
      "docAnchor": "two-manifests",
      "body": {
        "title": "profile 安装与验证",
        "initialStateId": "pb-s0",
        "states": [
          {
            "id": "pb-s0",
            "label": "尚无目标 profile",
            "desc": "首次使用 dsh plugin --profile。"
          },
          {
            "id": "pb-s1",
            "label": "初始化 base profile",
            "desc": "@deepseek-ai/dsh-base 成为第一个组合包。"
          },
          {
            "id": "pb-s2",
            "label": "pnpm 链接安装包",
            "desc": "依赖指向本地 checkout 或远端包。"
          },
          {
            "id": "pb-s3",
            "label": "追加 dsh.profile.bundles",
            "desc": "新组合包声明了 dsh.bundle。"
          },
          {
            "id": "pb-s4",
            "label": "dump-config 显示新层",
            "desc": "C5 输出 # == dsh-hello-plugin。"
          }
        ],
        "actions": [
          {
            "id": "pb-a1",
            "label": "执行 dsh plugin add",
            "from": "pb-s0",
            "to": "pb-s1",
            "noteZh": "初始化 profile。",
            "factRef": "F4"
          },
          {
            "id": "pb-a2",
            "label": "转发 pnpm 链接",
            "from": "pb-s1",
            "to": "pb-s2",
            "noteZh": "C5 完成 checkout 链接。",
            "factRef": "F5"
          },
          {
            "id": "pb-a3",
            "label": "识别 dsh.bundle",
            "from": "pb-s2",
            "to": "pb-s3",
            "noteZh": "追加进 bundles 列表。",
            "factRef": "F4"
          },
          {
            "id": "pb-a4",
            "label": "运行 dump-config",
            "from": "pb-s3",
            "to": "pb-s4",
            "noteZh": "确认新层出现。",
            "factRef": "F5"
          },
          {
            "id": "pb-a5",
            "label": "执行 remove",
            "from": "pb-s4",
            "to": "pb-s1",
            "noteZh": "同时移除依赖与对应层。",
            "factRef": "F4"
          }
        ],
        "goalStateIds": [
          "pb-s4"
        ]
      }
    },
    {
      "id": "pb-t5-c5b",
      "act": "承",
      "template": "T5",
      "title": "C5b 兼容性拒绝日志热点",
      "summary": "拒绝信息列出 requirements 明细并明确 nothing was installed。",
      "bullets": [
        "退出码为 1。",
        "拒绝记录字段由 peers 改名为 requirements。"
      ],
      "factRefs": [
        "F6",
        "F10"
      ],
      "docAnchor": "engines-compat",
      "body": {
        "title": "C5b 实机日志 · engines.dsh 不兼容被拒绝安装",
        "imageKey": "w3-engines-reject",
        "alt": "C5b 实机日志 · engines.dsh 不兼容被拒绝安装",
        "points": [
          {
            "id": "pb-p4",
            "n": 1,
            "label": "拒绝结论",
            "x": 26,
            "y": 24,
            "text": "dsh: installation rejected: Plugin dsh-hello-plugin-bad@0.1.0 is incompatible。",
            "factRef": "F6"
          },
          {
            "id": "pb-p5",
            "n": 2,
            "label": "requirements 明细",
            "x": 54,
            "y": 52,
            "text": "requirements {\"engines.dsh\":\">=99.0.0\"}，对应当次运行的 dsh 0.4.1-alpha.1。",
            "factRef": "F10"
          },
          {
            "id": "pb-p6",
            "n": 3,
            "label": "零安装",
            "x": 26,
            "y": 80,
            "text": "dsh: nothing was installed.，并给出精确版本豁免命令提示。",
            "factRef": "F6"
          }
        ]
      }
    },
    {
      "id": "pb-t2-layers",
      "act": "转",
      "template": "T2",
      "title": "四层顺序决定最终配置",
      "summary": "后应用按行胜出且替换目标行整个 config 值。",
      "bullets": [
        "覆盖行要重述全部键。",
        "应用参数不是另一层 patch。"
      ],
      "factRefs": [
        "F7"
      ],
      "docAnchor": "layer-and-distribution",
      "body": {
        "title": "层顺序推演",
        "controls": [
          {
            "id": "src",
            "label": "覆盖来源",
            "options": [
              "bundle",
              "profile",
              "home",
              "patch-flag"
            ]
          },
          {
            "id": "sameRow",
            "label": "是否覆盖同一 id 行",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "pb-r1",
            "when": {
              "src": "bundle",
              "sameRow": "no"
            },
            "available": true,
            "resultZh": "按 dsh.profile.bundles 列表顺序应用，先 @deepseek-ai/dsh-base。",
            "actionZh": "作为基础层供后续层覆盖。",
            "factRef": "F7"
          },
          {
            "id": "pb-r2",
            "when": {
              "src": "profile",
              "sameRow": "yes"
            },
            "available": true,
            "resultZh": "profile 自己的 cordis.patch.yml 在所有组合包层之后应用并覆盖同名行。",
            "actionZh": "整行替换 config，不深度合并各键。",
            "factRef": "F7"
          },
          {
            "id": "pb-r3",
            "when": {
              "src": "home",
              "sameRow": "yes"
            },
            "available": true,
            "resultZh": "$DSH_HOME/cordis.patch.yml 为各 profile 共享的机器本地偏好，继续后应用。",
            "actionZh": "覆盖前层同名行。",
            "factRef": "F7"
          },
          {
            "id": "pb-r4",
            "when": {
              "src": "patch-flag",
              "sameRow": "yes"
            },
            "available": true,
            "resultZh": "每个 --patch overlay 按 argv 顺序最后应用，优先级最高。",
            "actionZh": "开发期覆盖 profile 中的行。",
            "factRef": "F7"
          },
          {
            "id": "pb-r5",
            "when": {
              "src": "patch-flag",
              "sameRow": "no"
            },
            "available": true,
            "resultZh": "新增条目按行加入，不影响既有条目。",
            "actionZh": "可用于 --patch 注入本地开发插件。",
            "factRef": "F7"
          }
        ]
      }
    },
    {
      "id": "pb-t3-dist",
      "act": "转",
      "template": "T3",
      "title": "三种分发方式按授权门槛归类",
      "summary": "npm 与 tarball 交付预构建产物，git 源码安装需要构建授权。",
      "bullets": [
        "allowBuilds 等于允许安装时执行代码。",
        "git 安装应锁定 commit。"
      ],
      "factRefs": [
        "F8",
        "F9"
      ],
      "docAnchor": "layer-and-distribution",
      "body": {
        "title": "分发方式归类",
        "groups": [
          {
            "id": "prebuilt",
            "label": "预构建产物分发"
          },
          {
            "id": "source",
            "label": "源码分发"
          }
        ],
        "items": [
          {
            "id": "pb-d1",
            "label": "pnpm publish 发布到 npm",
            "groupId": "prebuilt"
          },
          {
            "id": "pb-d2",
            "label": "pnpm pack 生成 tgz 后 dsh plugin add",
            "groupId": "prebuilt"
          },
          {
            "id": "pb-d3",
            "label": "github:you/hello-plugin 源码安装",
            "groupId": "source"
          },
          {
            "id": "pb-d4",
            "label": "作者提供自包含 prepare 脚本",
            "groupId": "source"
          },
          {
            "id": "pb-d5",
            "label": "用户在 pnpm-workspace.yaml 加 allowBuilds",
            "groupId": "source"
          },
          {
            "id": "pb-d6",
            "label": "锁定 github:you/hello-plugin#<sha>",
            "groupId": "source"
          }
        ]
      }
    },
    {
      "id": "pb-t4-traps",
      "act": "转",
      "template": "T4",
      "title": "安装与兼容性的四类现场",
      "summary": "把无层激活、构建产物缺失、版本拒绝与配置键丢失分开处理。",
      "bullets": [
        "先核对 manifest 类型。",
        "看 requirements 键判断检查规则。"
      ],
      "factRefs": [
        "F3",
        "F6",
        "F8",
        "F10"
      ],
      "docAnchor": "engines-compat",
      "body": {
        "title": "发布现场分诊",
        "scenarios": [
          {
            "id": "pb-c1",
            "title": "情形一：包安装成功但没有任何层生效",
            "symptom": "dsh plugin 打印警告，profile 里看不到新行。",
            "factRef": "F3",
            "options": [
              {
                "label": "检查 package.json 是否声明 dsh.bundle，缺省时只作普通依赖",
                "correct": true,
                "explain": "官方明确没有 dsh.bundle 声明的包不激活任何层。"
              },
              {
                "label": "把包名改成 dsh- 前缀即可",
                "correct": false,
                "explain": "层激活由 manifest 决定，与名称前缀无关。"
              }
            ]
          },
          {
            "id": "pb-c2",
            "title": "情形二：git 安装的 TypeScript 插件加载失败",
            "symptom": "包内没有 lib/ 输出。",
            "factRef": "F8",
            "options": [
              {
                "label": "作者补自包含 prepare 脚本，用户加 allowBuilds 或改用 npm 与 tarball",
                "correct": true,
                "explain": "git 安装拉取源码且不运行 build。"
              },
              {
                "label": "在用户机器上手动运行一次 pnpm install 即可",
                "correct": false,
                "explain": "pnpm ≥10 会拒绝未授权的 git 依赖构建脚本。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "pb-t2-compile",
      "act": "合",
      "template": "T2",
      "title": "兼容性来源与结果对照",
      "summary": "先读 engines.dsh，缺失时才回退 peerDependencies，拒绝记录统一用 requirements。",
      "bullets": [
        "workspace: 在 engines.dsh 中视为不兼容。",
        "C5b 走 engines.dsh 规则。"
      ],
      "factRefs": [
        "F6",
        "F10"
      ],
      "docAnchor": "engines-compat",
      "body": {
        "title": "兼容性规则推演",
        "controls": [
          {
            "id": "engines",
            "label": "是否声明 engines.dsh",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "range",
            "label": "范围是否匹配当前 dsh",
            "options": [
              "match",
              "mismatch"
            ]
          }
        ],
        "rules": [
          {
            "id": "pb-r6",
            "when": {
              "engines": "yes",
              "range": "match"
            },
            "available": true,
            "resultZh": "按 engines.dsh 规则通过，安装与启动继续。",
            "actionZh": "无需再看 peer 范围。",
            "factRef": "F10"
          },
          {
            "id": "pb-r7",
            "when": {
              "engines": "yes",
              "range": "mismatch"
            },
            "available": false,
            "resultZh": "C5b 现场：拒绝并记录 requirements {\"engines.dsh\":\">=99.0.0\"}。",
            "actionZh": "修正范围、升级插件或按提示做精确版本豁免。",
            "factRef": "F6"
          },
          {
            "id": "pb-r8",
            "when": {
              "engines": "no",
              "range": "match"
            },
            "available": true,
            "resultZh": "回退到 @deepseek-ai/dsh* peerDependencies 规则检查。",
            "actionZh": "requirements 键为对应 peer 包名。",
            "factRef": "F10"
          },
          {
            "id": "pb-r9",
            "when": {
              "engines": "no",
              "range": "mismatch"
            },
            "available": false,
            "resultZh": "peer 范围不匹配时同样被拒绝。",
            "actionZh": "对齐 peer 版本或声明合适的 engines.dsh。",
            "factRef": "F10"
          }
        ]
      }
    },
    {
      "id": "pb-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对打包与分发边界",
      "summary": "三道题覆盖 manifest 区分、层优先级与构建授权风险。",
      "bullets": [
        "C5 与 C5b 日志分别对应成功与拒绝路径。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F8"
      ],
      "docAnchor": "layer-and-distribution",
      "body": {
        "questions": [
          {
            "id": "pb-fq1",
            "prompt": "dsh --profile demo --dump-config 中 # == dsh-hello-plugin 表示什么？",
            "options": [
              "该组合包贡献的一个独立配置层",
              "一个运行中的模型会话",
              "pnpm 缓存目录"
            ],
            "correctIndex": 0,
            "factId": "F5",
            "explanation": "C5 与官方教程均把该行作为组合包层标记。"
          },
          {
            "id": "pb-fq2",
            "prompt": "四层叠加的先后顺序是？",
            "options": [
              "profile bundles → profile cordis.patch.yml → $DSH_HOME/cordis.patch.yml → --patch overlay",
              "--patch overlay 最先应用",
              "home 级层最后应用"
            ],
            "correctIndex": 0,
            "factId": "F7",
            "explanation": "官方按空根之上的这四层顺序逐层组合。"
          },
          {
            "id": "pb-fq3",
            "prompt": "在 pnpm-workspace.yaml 中为 git 依赖添加 allowBuilds 意味着什么？",
            "options": [
              "允许该包代码在安装时于本机执行，且不在 agent 沙箱内",
              "只跳过类型检查",
              "只允许下载不执行代码"
            ],
            "correctIndex": 0,
            "factId": "F8",
            "explanation": "官方要求把这项授权视为允许安装时执行代码。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "插件已安装但 profile 里没有任何层",
      "cause": "包缺少 dsh.bundle 声明，dsh plugin 只把它当普通依赖并打印警告。",
      "firstStep": "在 package.json 补 dsh.bundle.patch 指向 patch 文件，再重新安装。",
      "factRefs": [
        "F1",
        "F3"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "安装被拒绝并提示 requirements {\"engines.dsh\":...}",
      "cause": "组合包 engines.dsh 范围不含当前运行的 DSH 版本。",
      "firstStep": "修正或升级插件版本；C5b 中 >=99.0.0 与 0.4.1-alpha.1 不匹配，可按提示评估精确版本豁免。",
      "factRefs": [
        "F6",
        "F10"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "组合包在 package.json 中声明哪个字段指向 patch 文件？",
      "answer": "dsh.bundle.patch",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "C5 中用于验证组合包层的命令是？",
      "answer": "dsh --profile w3demo --dump-config",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "后应用层覆盖旧行时 config 如何合并？",
      "answer": "整行替换，不深度合并各键",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "哪两种分发形式不需要用户授予构建权限？",
      "answer": "npm 预构建包与 pnpm pack tarball",
      "factRefs": [
        "F9"
      ]
    }
  ],
  "faq": [
    {
      "question": "C5 与 C5b 的安装日志来自真实 npm 仓库吗？",
      "answer": "不是。C5 用 dsh plugin --profile w3demo add ./hello-plugin 链接本地 checkout，C5b 用带 engines.dsh >=99.0.0 的本地测试包验证拒绝路径；两项都在隔离 DSH_HOME 内执行，未发布包也未执行真实外网安装。",
      "factRefs": [
        "F5",
        "F6"
      ]
    },
    {
      "question": "allowBuilds 授权的风险边界是什么？",
      "answer": "官方明确该授权等于允许包代码在安装时于机器上执行，且不在 agent 运行的任何沙箱之内；只对源码可信的包授权，并锁定 commit，或改用 npm 与 tarball 分发避免该步骤。",
      "factRefs": [
        "F8",
        "F9"
      ]
    }
  ]
};
