import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/python-sdk",
    "section": "use",
    "slug": "python-sdk",
    "canonical": "/dsharness-guide/use/python-sdk/",
    "title": "Python SDK 安装与同步调用示例",
    "titleTag": "Python SDK 安装与同步调用示例 - AGIDSH",
    "description": "依据官方软件开发工具包文档与固定版本源码，说明原生运行时安装、同步调用上下文管理器、极简配置组合的工具权限边界、补丁挂载方式与会话日志落盘位置。",
    "level": "B",
    "sectionTitleZh": "日常使用与外部工具",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "Python SDK 安装内容为 deepseek-harness-sdk，附带匹配的原生运行时 wheel 与 dsh 命令；普通 SDK 运行不需要系统 Node.js，前置条件为 Python 3.10 及以上、Git、DeepSeek 兼容 API 凭据，以及隔离的 workspace 与 Harness home。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F2",
      "text": "官方支持平台为 Linux x64、Linux arm64、macOS 14 arm64 与 Windows x64；安装命令为 python -m pip install deepseek-harness-sdk，Windows PowerShell 使用 py -3.10 -m venv .venv 后激活虚拟环境。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F3",
      "text": "DeepSeekHarness 上下文管理器接收 provider、model、max_tokens、cwd、dsh_home、profile 等参数，并延迟启动内置 dsh --profile sdk-minimal 进程，复用到上下文管理器退出；result.final_response 返回最终 assistant 文本。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F4",
      "text": "官方示例 python/sdk/examples/minimal.py 需显式传入 --workspace、--dsh-home 与 --session-id；示例与 SDK 绝不会静默读取 ~/.dsh，所选 home 保存生成的 sdk-minimal profile、已安装插件与 sessions 下的未压缩 JSONL 日志。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F5",
      "text": "sdk-minimal 组合包不包含 dsh-base，系统提示词取 DSH_SYSTEM_PROMPT，未设置时为 You are a helpful software engineer assistant.；模型由 --model、DSH_MODEL、deepseek-v4-flash 依次决定；面向模型的工具为 Linux 与 macOS 的持久 bash 或 Windows 的 pwsh，以及 read_image。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F6",
      "text": "sdk-minimal 的 shell 超时为 300 秒，上下文压缩自动执行并通过额外模型请求生成较早历史摘要，会话持久化为 <dsh_home>/sessions 下的未压缩 JSONL；该 profile 固定使用 danger-full-access，应使用一次性 checkout 或容器。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F7",
      "text": "持久插件依赖用 dsh plugin --profile sdk-minimal add file:<path> 管理，先执行 dsh --profile sdk-minimal --dump-default-config 初始化独立 profile；只有执行此管理命令时才需要 pnpm，启动已安装 SDK 不需要。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64",
        "macos-arm64",
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F8",
      "text": "sdk-minimal 默认不挂载 str_replace_editor；通过 patches 元组传入含 insert: tool-str-replace-editor 的 editor.patch.yml 后，模型请求会在默认工具之外包含该工具，本地文件系统后端不会将访问限制在运行时目录内。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F9",
      "text": "Agent Teams 需要标准 sdk profile，sdk-minimal 不包含子代理与 Team 服务；启用时将 agent-team 的 defaultEnabled 设为 true 并以绝对路径传入 patches，恢复已有 Session 会保留其保存的模式。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F10",
      "text": "DeepSeek 会话日志贡献器默认随 DeepSeek 请求上传未接受的日志事件，每次请求最多 maxBytes 8 MiB；在 profile patch 中设置 session-log-deepseek.enabled: false 可关闭。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    },
    {
      "id": "F11",
      "text": "已安装 wheel 仍打包完整 web profile 与前端产物；dsh web 是独立 CLI 应用，不能为 Python SDK client 提供服务。",
      "surface": "python-sdk",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/python-sdk.zh.md",
      "sourcePath": "docs/user/guide/python-sdk.zh.md",
      "blobSha": "805b16aacdaf916326c8761333b69fc46bb77e10"
    }
  ],
  "quickFacts": [
    {
      "label": "安装命令",
      "value": "python -m pip install deepseek-harness-sdk",
      "factRef": "F1"
    },
    {
      "label": "默认 profile",
      "value": "sdk-minimal",
      "factRef": "F3"
    },
    {
      "label": "凭据变量",
      "value": "DEEPSEEK_API_KEY",
      "factRef": "F1"
    },
    {
      "label": "Shell 超时",
      "value": "300 秒",
      "factRef": "F6"
    },
    {
      "label": "会话日志",
      "value": "<dsh_home>/sessions 未压缩 JSONL",
      "factRef": "F4"
    },
    {
      "label": "默认权限",
      "value": "danger-full-access",
      "factRef": "F6"
    }
  ],
  "doc": [
    {
      "id": "sdk-d1",
      "heading": "安装与最小调用",
      "conclusionZh": "SDK 自带原生运行时与 dsh 命令，以显式 home 与 workspace 启动 sdk-minimal。",
      "appliesLine": "Python 3.10 及以上，隔离工作区与独立 Harness home。",
      "steps": [
        "在虚拟环境中执行 python -m pip install deepseek-harness-sdk。",
        "导出 DEEPSEEK_API_KEY，需要兼容代理时再设置 DEEPSEEK_BASE_URL。",
        "用 DeepSeekHarness 上下文管理器调用 harness.run(..., session_id=...)，读取 result.final_response。"
      ],
      "boundaries": [
        "示例与 SDK 不会静默读取 ~/.dsh。",
        "普通 SDK 运行不需要系统 Node.js。"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F4"
      ]
    },
    {
      "id": "sdk-d2",
      "heading": "极简 profile 的能力边界",
      "conclusionZh": "sdk-minimal 从空根插入完整配置树，不含 dsh-base，工具与权限范围由该组合包固定。",
      "appliesLine": "需要可预测的沙箱外自动化或容器隔离的脚本调用。",
      "steps": [
        "核对 DSH_SYSTEM_PROMPT 与默认模型 deepseek-v4-flash。",
        "按平台确认持久 bash 或 pwsh 与 read_image 两项工具。",
        "将工作区设为一次性 checkout 或容器后再运行。"
      ],
      "boundaries": [
        "文本文件工具、settings、托管凭据、OTel 遥测、Web 工具与 subagent 均不存在。",
        "danger-full-access 下持久 shell 可修改运行时可见的任何路径。"
      ],
      "factRefs": [
        "F5",
        "F6"
      ]
    },
    {
      "id": "sdk-d3",
      "heading": "挂载插件与切换 profile",
      "conclusionZh": "持久插件通过 dsh plugin 管理，Team 模式需要标准 sdk profile 与显式 patch。",
      "appliesLine": "需要 str_replace_editor 或 Agent Teams 的程序化运行。",
      "steps": [
        "设置 DSH_HOME 后先运行 dsh --profile sdk-minimal --dump-default-config 初始化 profile。",
        "用 dsh plugin --profile sdk-minimal add file:<path> 安装 bundle。",
        "将 editor.patch.yml 或 team-mode.yml 绝对路径传入 patches 元组。"
      ],
      "boundaries": [
        "另一个 profile 只有包含 @deepseek-ai/dsh-sdk-app 或 JSON-RPC server 配置项时才有效。",
        "web profile 不能为 Python SDK client 提供服务。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9",
        "F11"
      ]
    }
  ],
  "screens": [
    {
      "id": "sdk-s1",
      "act": "起",
      "template": "T3",
      "title": "SDK 交付与隔离边界",
      "summary": "把 wheel 自带内容与必须显式隔离的目录分开核对，可避免误读 ~/.dsh。",
      "bullets": [
        "wheel 自带原生运行时与 dsh 命令。",
        "workspace 与 dsh_home 必须显式给出。",
        "普通运行无需系统 Node.js。"
      ],
      "factRefs": [
        "F1",
        "F4",
        "F11"
      ],
      "docAnchor": "sdk-d1",
      "body": {
        "title": "事实归类",
        "groups": [
          {
            "id": "g1",
            "label": "随 wheel 提供"
          },
          {
            "id": "g2",
            "label": "需显式隔离"
          },
          {
            "id": "g3",
            "label": "可选开启"
          }
        ],
        "items": [
          {
            "id": "k1",
            "label": "匹配原生运行时与 dsh 命令",
            "groupId": "g1"
          },
          {
            "id": "k2",
            "label": "完整 web profile 与前端产物",
            "groupId": "g1"
          },
          {
            "id": "k3",
            "label": "显式 workspace 与 dsh_home",
            "groupId": "g2"
          },
          {
            "id": "k4",
            "label": "session_id 与 DEEPSEEK_API_KEY",
            "groupId": "g2"
          },
          {
            "id": "k5",
            "label": "str_replace_editor patch",
            "groupId": "g3"
          },
          {
            "id": "k6",
            "label": "Agent Teams 配置 patch",
            "groupId": "g3"
          }
        ]
      }
    },
    {
      "id": "sdk-s2",
      "act": "承",
      "template": "T1",
      "title": "一次同步调用的状态链",
      "summary": "从虚拟环境安装到上下文管理器退出，跟踪 dsh 子进程的生命周期。",
      "bullets": [
        "延迟启动内置 dsh 进程。",
        "harness.run 返回 final_response。",
        "会话日志写入未压缩 JSONL。"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F4"
      ],
      "docAnchor": "sdk-d1",
      "body": {
        "title": "Python SDK 调用链",
        "initialStateId": "s0",
        "states": [
          {
            "id": "s0",
            "label": "准备隔离 workspace 与 home",
            "desc": "一次性目录与独立 DSH_HOME。"
          },
          {
            "id": "s1",
            "label": "安装 SDK 与导出凭据",
            "desc": "wheel 自带 dsh 命令与原生运行时。"
          },
          {
            "id": "s2",
            "label": "启动 sdk-minimal 并运行任务",
            "desc": "上下文管理器持有 dsh 子进程。"
          },
          {
            "id": "s3",
            "label": "会话写入 JSONL",
            "desc": "<dsh_home>/sessions 保存未压缩日志。"
          },
          {
            "id": "s4",
            "label": "退出管理器释放进程",
            "desc": "复用的 dsh 进程随上下文退出。"
          }
        ],
        "actions": [
          {
            "id": "a1",
            "label": "进入虚拟环境安装",
            "from": "s0",
            "to": "s1",
            "noteZh": "pip 安装 deepseek-harness-sdk。",
            "factRef": "F1"
          },
          {
            "id": "a2",
            "label": "构造 DeepSeekHarness",
            "from": "s1",
            "to": "s2",
            "noteZh": "延迟启动 dsh --profile sdk-minimal。",
            "factRef": "F3"
          },
          {
            "id": "a3",
            "label": "harness.run 完成",
            "from": "s2",
            "to": "s3",
            "noteZh": "返回 final_response，日志落盘。",
            "factRef": "F4"
          },
          {
            "id": "a4",
            "label": "退出 with 块",
            "from": "s3",
            "to": "s4",
            "noteZh": "dsh 进程释放。",
            "factRef": "F3"
          },
          {
            "id": "a5",
            "label": "新会话重启隔离环境",
            "from": "s4",
            "to": "s0",
            "noteZh": "独立工作使用新的 home 与 session id。",
            "factRef": "F11"
          }
        ],
        "goalStateIds": [
          "s4"
        ]
      }
    },
    {
      "id": "sdk-s3",
      "act": "承",
      "template": "T2",
      "title": "profile 与 patch 分支",
      "summary": "按运行需求切换 sdk-minimal 与标准 sdk，确定 patch 是否可行。",
      "bullets": [
        "sdk-minimal 不含 Team 服务。",
        "editor patch 对两个 profile 均适用。"
      ],
      "factRefs": [
        "F8",
        "F9"
      ],
      "docAnchor": "sdk-d3",
      "body": {
        "title": "profile 与 patch 组合",
        "controls": [
          {
            "id": "prof",
            "label": "profile",
            "options": [
              "sdk-minimal",
              "sdk"
            ]
          },
          {
            "id": "need",
            "label": "运行需求",
            "options": [
              "仅默认工具",
              "需要 str_replace_editor",
              "需要 Team"
            ]
          }
        ],
        "rules": [
          {
            "id": "r1",
            "when": {
              "prof": "sdk-minimal",
              "need": "仅默认工具"
            },
            "available": true,
            "resultZh": "默认工具为平台持久 shell 与 read_image，系统提示词取 DSH_SYSTEM_PROMPT。",
            "actionZh": "直接构造 DeepSeekHarness 并 run。",
            "factRef": "F5"
          },
          {
            "id": "r2",
            "when": {
              "prof": "sdk-minimal",
              "need": "需要 str_replace_editor"
            },
            "available": true,
            "resultZh": "需传入 editor.patch.yml，insert tool-str-replace-editor 条目。",
            "actionZh": "在 patches 元组中加入绝对路径。",
            "factRef": "F8"
          },
          {
            "id": "r3",
            "when": {
              "prof": "sdk-minimal",
              "need": "需要 Team"
            },
            "available": false,
            "resultZh": "sdk-minimal 不含子代理与 Team 服务。",
            "actionZh": "改用标准 sdk profile。",
            "factRef": "F9"
          },
          {
            "id": "r4",
            "when": {
              "prof": "sdk",
              "need": "需要 Team"
            },
            "available": true,
            "resultZh": "需要 agent-team 的 defaultEnabled: true patch，且替换整个 agent-team 配置。",
            "actionZh": "自定义 maxTasks 也写在同一映射中。",
            "factRef": "F9"
          },
          {
            "id": "r5",
            "when": {
              "prof": "sdk",
              "need": "仅默认工具"
            },
            "available": true,
            "resultZh": "标准 sdk profile 带完整基础组合包，仍通过显式 DSH_HOME 隔离。",
            "actionZh": "按独立任务指定 session_id。",
            "factRef": "F11"
          },
          {
            "id": "r6",
            "when": {
              "prof": "sdk",
              "need": "需要 str_replace_editor"
            },
            "available": true,
            "resultZh": "editor.patch.yml 同样适用于标准 sdk profile。",
            "actionZh": "在 patches 元组中加入绝对路径。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "sdk-s4",
      "act": "转",
      "template": "Q1",
      "title": "关键约束核对",
      "summary": "三道题覆盖默认工具、默认 profile 与日志位置。",
      "bullets": [
        "以官方 Python SDK 文档为准。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F8"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "sdk-q1",
            "prompt": "sdk-minimal 默认不挂载哪个内置工具，需通过 patch 显式加入？",
            "options": [
              "str_replace_editor",
              "bash",
              "read_image"
            ],
            "correctIndex": 0,
            "factId": "F8"
          },
          {
            "id": "sdk-q2",
            "prompt": "Python SDK 启动的 dsh 进程使用哪个 profile？",
            "options": [
              "sdk-minimal",
              "web",
              "desktop"
            ],
            "correctIndex": 0,
            "factId": "F3"
          },
          {
            "id": "sdk-q3",
            "prompt": "示例运行后会话日志保存于何处？",
            "options": [
              "所选 <dsh_home>/sessions 下未压缩 JSONL",
              "系统 ~/.dsh 压缩目录",
              "临时内存"
            ],
            "correctIndex": 0,
            "factId": "F4"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "运行时报缺少 dsh 命令或 Node 依赖",
      "cause": "未使用对应平台的原生运行时 wheel，或混淆了仓库贡献者工作流。",
      "firstStep": "在 Python 3.10 虚拟环境中执行 python -m pip install deepseek-harness-sdk。",
      "factRefs": [
        "F1"
      ]
    },
    {
      "symptom": "model 请求缺少 str_replace_editor",
      "cause": "sdk-minimal 的默认 Cordis 树未挂载该工具。",
      "firstStep": "将含 insert: tool-str-replace-editor 的 editor.patch.yml 绝对路径传入 patches。",
      "factRefs": [
        "F8"
      ]
    },
    {
      "symptom": "需要子代理协作却无 Team 工具",
      "cause": "sdk-minimal 不包含子代理与 Team 服务。",
      "firstStep": "切换到 profile='sdk' 并传入 agent-team defaultEnabled: true 的 patch。",
      "factRefs": [
        "F9"
      ]
    }
  ],
  "quiz": [
    {
      "question": "普通 SDK 运行是否需要系统 Node.js",
      "answer": "不需要。安装内容包含匹配的原生运行时 wheel 与 dsh 命令，只有执行 dsh plugin 管理命令时才需要 pnpm。",
      "factRefs": [
        "F1",
        "F7"
      ]
    },
    {
      "question": "sdk-minimal 的权限边界是什么",
      "answer": "固定使用 danger-full-access，按平台选择的持久 shell 可以修改运行时可见的任何路径，应使用一次性 checkout 或容器。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "能否用 wheel 内的 dsh web 给 SDK 客户端提供服务",
      "answer": "不能。dsh web 是独立 CLI 应用，需要浏览器应用时针对显式 DSH_HOME 单独运行。",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "会话日志上传如何关闭",
      "answer": "在 profile patch 中设置 session-log-deepseek.enabled: false，可关闭默认随 DeepSeek 请求上传未接受日志事件的行为。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "faq": [
    {
      "question": "sdk-minimal 的 shell 超时是多少秒？",
      "answer": "300 秒",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "DeepSeek 会话日志贡献器每次请求最多上传多少未接受日志事件？",
      "answer": "8 MiB",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "启用 Agent Teams 需要哪个 profile？",
      "answer": "sdk",
      "factRefs": [
        "F9"
      ]
    }
  ]
};
