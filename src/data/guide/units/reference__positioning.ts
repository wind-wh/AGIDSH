import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "reference/positioning",
    "section": "reference",
    "slug": "positioning",
    "canonical": "/dsharness-guide/reference/positioning/",
    "title": "DeepSeek Harness 定位、功能范围与已知限制",
    "titleTag": "DeepSeek Harness 定位、功能范围与已知限制 - AGIDSH",
    "description": "依据官方 README、官网与桌面端文档，梳理 DeepSeek Harness 的开源智能体框架定位、开发者预览声明、三类运行入口、桌面壳前置条件以及共享目录与更新中断等边界事实。",
    "level": "B",
    "sectionTitleZh": "速查与术语",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "官方 README 将 DeepSeek Harness（dsh）定义为 DeepSeek AI 开发的开源 agent harness（智能体框架），构建于「一切皆插件」的架构之上，由 Cordis 驱动。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F2",
      "text": "官方 README 声明项目处于开发者预览阶段，正在快速迭代，未来将出现破坏兼容性的变更；运行前需阅读安全说明。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F3",
      "text": "npx @deepseek-ai/dsh web 默认在 http://127.0.0.1:3080 启动 Web UI，本机启动时用默认浏览器打开；通过 SSH 启动时只打印宿主机 URL，--no-open 可仅运行服务器。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F4",
      "text": "从源码运行需依次执行 git clone、pnpm install、pnpm run build 与 pnpm dsh web；pnpm run build 准备仓库产物，pnpm dsh web 直接使用已构建产物而不重新构建。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F5",
      "text": "官方仓库采用 MIT 许可证，第三方依赖及其许可证见 THIRD_PARTY_NOTICES.md；反馈与缺陷报告通过 GitHub Discussions 提交，插件仓库可添加 dsh-plugin 话题。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926"
    },
    {
      "id": "F6",
      "text": "官网定位写明支持后台运行和本地文件读写，并注明当前版本仍在持续迭代、部分功能和体验也在持续完善中（2026-12-31 官网核对）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://www.deepseek.com/harness/",
      "sourcePath": "https://www.deepseek.com/harness/"
    },
    {
      "id": "F7",
      "text": "官网下载页提供 Windows 64 位、macOS（Apple 芯片）与 Linux（x64 AppImage）三个桌面端入口，并标注 Intel 芯片 Mac 暂不支持（2026-12-31 官网核对）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://www.deepseek.com/download/",
      "sourcePath": "https://www.deepseek.com/download/"
    },
    {
      "id": "F8",
      "text": "桌面壳是完整 dsh Web 应用外的 Electron 壳，随包携带 Node 运行时模式与 pnpm 分发包，使用桌面应用本身不要求系统另装 Node.js 或 pnpm。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F9",
      "text": "桌面端 Host 绑定 127.0.0.1 并使用系统分配的随机端口，默认不与 npx Web 的 3080 端口冲突；关闭主窗口默认隐藏窗口，页面与 Host 继续运行。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F10",
      "text": "桌面端与独立 CLI 共享 $DSH_HOME（默认 ~/.dsh）下的会话、设置、凭据、工作区和存储，但可执行包、插件激活状态与锁文件彼此隔离。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F11",
      "text": "桌面端更新确认按情况提示：有运行中 agent 或排队输入时提示会话将中断（即使同时有后台任务），仅有后台任务时提示更新将停止后台任务；用户批准后 Host 阻止新 API 请求、等待在途请求最多 2 秒（无请求等 500 毫秒）再退出安装；渠道切换不降级，也不自动安装。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F12",
      "text": "官方架构文档将一切皆插件与 profile 组合包作为运行时基础；能力 seam 允许替换模型、shell、文件系统与 subagent 提供方。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/architecture.zh.md",
      "sourcePath": "docs/architecture.zh.md",
      "blobSha": "584a1d8d342237757d507a63e1333f20befb62c9"
    }
  ],
  "quickFacts": [
    {
      "label": "官方定位",
      "value": "开源 agent harness，一切皆插件",
      "factRef": "F1"
    },
    {
      "label": "阶段声明",
      "value": "开发者预览，存在破坏兼容性变更",
      "factRef": "F2"
    },
    {
      "label": "Web 默认",
      "value": "http://127.0.0.1:3080",
      "factRef": "F3"
    },
    {
      "label": "许可证",
      "value": "MIT",
      "factRef": "F5"
    },
    {
      "label": "桌面壳",
      "value": "Electron 壳，随包携带运行时模式",
      "factRef": "F8"
    },
    {
      "label": "桌面端口",
      "value": "127.0.0.1 加随机端口",
      "factRef": "F9"
    },
    {
      "label": "共享主目录",
      "value": "$DSH_HOME（默认 ~/.dsh）",
      "factRef": "F10"
    },
    {
      "label": "桌面安装包",
      "value": "Windows 64 位、macOS Apple 芯片、Linux x64 AppImage 三个入口",
      "factRef": "F7"
    }
  ],
  "doc": [
    {
      "id": "pos-d1",
      "heading": "官方定位与版本边界",
      "conclusionZh": "DSH 是开源 agent harness，官方明确标注开发者预览与破坏兼容性变更风险。",
      "appliesLine": "核对项目定位、许可证与阶段声明。",
      "steps": [
        "以官方 README 的「一切皆插件」与 Cordis 驱动表述描述架构来源。",
        "引用开发者预览声明时保留未来破坏兼容性变更的原意。",
        "许可证与第三方依赖声明按 README 原文核对。"
      ],
      "boundaries": [
        "官网关于部分功能与体验持续完善的说明属阶段表述。",
        "不把预览阶段的接口形态写成固定承诺。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F5",
        "F6"
      ]
    },
    {
      "id": "pos-d2",
      "heading": "运行入口与桌面壳范围",
      "conclusionZh": "npx Web、源码运行与 Electron 桌面壳各有前置条件与端口行为。",
      "appliesLine": "核对启动入口、是否另装 Node 与端口占用。",
      "steps": [
        "npx @deepseek-ai/dsh web 默认监听 127.0.0.1:3080 并打开本机浏览器。",
        "源码运行需 pnpm install 与 pnpm run build，随后 pnpm dsh web 使用已构建产物。",
        "桌面端随包携带 Node 运行时模式与 pnpm 分发包，Host 绑定 127.0.0.1 与随机端口。"
      ],
      "boundaries": [
        "官网下载页列 Windows 64 位、macOS Apple 芯片与 Linux x64 AppImage 三个入口，标注 Intel 芯片 Mac 暂不支持。",
        "关闭主窗口默认隐藏窗口，Host 与任务继续运行。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F7",
        "F8",
        "F9"
      ]
    },
    {
      "id": "pos-d3",
      "heading": "已知限制与状态隔离",
      "conclusionZh": "共享主目录与隔离激活、更新中断与预览阶段变更构成主要边界。",
      "appliesLine": "核对桌面端与 CLI 的数据关系及更新影响。",
      "steps": [
        "桌面端与 CLI 共享会话、设置、凭据、工作区和存储，但插件激活状态与锁文件彼此隔离。",
        "更新安装前会提示将被中断的运行中会话、排队消息或后台任务。",
        "更新渠道切换不降级已装版本，也不自动安装。"
      ],
      "boundaries": [
        "能力替换依托 profile 与 seam 机制。",
        "桌面端与独立 CLI 的激活状态需分别核对。"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12"
      ]
    }
  ],
  "screens": [
    {
      "id": "pos-s1",
      "act": "起",
      "template": "T3",
      "title": "定位与入口分组",
      "summary": "把官方定位、运行入口与桌面边界条目归组。",
      "bullets": [
        "一切皆插件由 Cordis 驱动。",
        "预览阶段存在破坏兼容性变更。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F5",
        "F8",
        "F10"
      ],
      "docAnchor": "pos-d1",
      "body": {
        "title": "定位与入口分组",
        "groups": [
          {
            "id": "identity",
            "label": "定位与阶段"
          },
          {
            "id": "entry",
            "label": "运行入口"
          },
          {
            "id": "boundary",
            "label": "桌面与边界"
          }
        ],
        "items": [
          {
            "id": "pi1",
            "label": "开源 agent harness 与一切皆插件",
            "groupId": "identity"
          },
          {
            "id": "pi2",
            "label": "开发者预览与破坏兼容性变更声明",
            "groupId": "identity"
          },
          {
            "id": "pi3",
            "label": "MIT 许可证与 GitHub Discussions",
            "groupId": "identity"
          },
          {
            "id": "pi4",
            "label": "npx @deepseek-ai/dsh web 默认 3080",
            "groupId": "entry"
          },
          {
            "id": "pi5",
            "label": "源码运行需 pnpm install 与 build",
            "groupId": "entry"
          },
          {
            "id": "pi6",
            "label": "Electron 壳自带运行时模式与 pnpm 分发包",
            "groupId": "boundary"
          },
          {
            "id": "pi7",
            "label": "共享 $DSH_HOME 但隔离插件激活",
            "groupId": "boundary"
          },
          {
            "id": "pi8",
            "label": "更新安装中断会话且不降级",
            "groupId": "boundary"
          }
        ]
      }
    },
    {
      "id": "pos-s2",
      "act": "承",
      "template": "T2",
      "title": "入口与前置条件核对",
      "summary": "按运行入口与系统 Node 前置条件核对实际行为。",
      "bullets": [
        "桌面端随包携带运行时模式。",
        "npx 与源码路径依赖 Node 环境。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F8"
      ],
      "docAnchor": "pos-d2",
      "body": {
        "title": "入口与前置条件核对",
        "controls": [
          {
            "id": "entry",
            "label": "运行入口",
            "options": [
              "npx Web",
              "源码运行",
              "官方桌面端"
            ]
          },
          {
            "id": "node",
            "label": "系统另装 Node 与 pnpm",
            "options": [
              "需要 Node",
              "不需要另装"
            ]
          }
        ],
        "rules": [
          {
            "id": "pe1",
            "when": {
              "entry": "npx Web",
              "node": "需要 Node"
            },
            "available": true,
            "resultZh": "安装 Node.js 后执行 npx @deepseek-ai/dsh web，默认监听 127.0.0.1:3080。",
            "actionZh": "本机启动会打开默认浏览器，--no-open 可关闭。",
            "factRef": "F3"
          },
          {
            "id": "pe2",
            "when": {
              "entry": "npx Web",
              "node": "不需要另装"
            },
            "available": false,
            "resultZh": "npx 路径依赖 Node.js 环境。",
            "actionZh": "改用随包携带运行时模式的官方桌面端入口。",
            "factRef": "F3"
          },
          {
            "id": "pe3",
            "when": {
              "entry": "源码运行",
              "node": "需要 Node"
            },
            "available": true,
            "resultZh": "需 Node.js 与 pnpm，执行 install、build 后 pnpm dsh web。",
            "actionZh": "pnpm dsh web 直接使用已构建产物。",
            "factRef": "F4"
          },
          {
            "id": "pe4",
            "when": {
              "entry": "源码运行",
              "node": "不需要另装"
            },
            "available": false,
            "resultZh": "源码构建与运行依赖 Node.js 与 pnpm。",
            "actionZh": "核对开发环境前置条件。",
            "factRef": "F4"
          },
          {
            "id": "pe5",
            "when": {
              "entry": "官方桌面端",
              "node": "不需要另装"
            },
            "available": true,
            "resultZh": "Electron 壳随包携带 Node 运行时模式与 pnpm 分发包。",
            "actionZh": "Host 绑定 127.0.0.1 与随机端口。",
            "factRef": "F8"
          },
          {
            "id": "pe6",
            "when": {
              "entry": "官方桌面端",
              "node": "需要 Node"
            },
            "available": true,
            "resultZh": "使用桌面应用本身不要求系统另装，但可选安装 dsh 终端命令时会注册内置运行时。",
            "actionZh": "按应用菜单「管理 dsh 命令…」核对注册状态。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "pos-s3",
      "act": "转",
      "template": "T4",
      "title": "边界现场分诊",
      "summary": "对激活隔离、端口并行与更新中断三类现象分诊。",
      "bullets": [
        "共享主目录不等于共享激活状态。"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F11"
      ],
      "docAnchor": "pos-d3",
      "body": {
        "title": "边界现场分诊",
        "scenarios": [
          {
            "id": "pc1",
            "title": "桌面端禁用插件后 CLI 仍加载该插件",
            "symptom": "两侧共用主目录却出现不同激活状态。",
            "factRef": "F10",
            "options": [
              {
                "label": "按桌面端与 CLI 分别核对插件激活状态与锁文件",
                "correct": true,
                "explain": "两侧共享会话与凭据，但可执行包、激活状态与锁文件彼此隔离。"
              },
              {
                "label": "删除 ~/.dsh 后重新启动两侧",
                "correct": false,
                "explain": "共享主目录含凭据与会话，删除有不可逆代价，且不会解释激活隔离。"
              }
            ]
          },
          {
            "id": "pc2",
            "title": "npx Web 与桌面端同时运行未撞端口",
            "symptom": "两者都使用 127.0.0.1。",
            "factRef": "F9",
            "options": [
              {
                "label": "核对 npx Web 的 3080 默认端口与桌面端系统分配的随机端口",
                "correct": true,
                "explain": "桌面端 Host 绑定 127.0.0.1 并使用随机端口。"
              },
              {
                "label": "认为桌面端禁用了 Web 服务",
                "correct": false,
                "explain": "桌面端本身即内嵌 dsh Web 应用。"
              }
            ]
          },
          {
            "id": "pc3",
            "title": "更新安装前有任务被打断提示",
            "symptom": "即将重启安装并提示运行中会话。",
            "factRef": "F11",
            "options": [
              {
                "label": "在确认前先处理运行中会话、排队消息或后台任务",
                "correct": true,
                "explain": "官方注明更新安装会中断这些任务。"
              },
              {
                "label": "切换到开发版渠道即可避免重启",
                "correct": false,
                "explain": "渠道切换不降级已装版本，也不自动安装。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "pos-s4",
      "act": "合",
      "template": "Q1",
      "title": "定位与限制复核",
      "summary": "四道题核对阶段声明、默认地址、共享目录与关窗行为。",
      "bullets": [
        "以官方 README 与桌面端 README 为准。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F9",
        "F10"
      ],
      "docAnchor": "pos-d3",
      "body": {
        "questions": [
          {
            "id": "pos-q1",
            "prompt": "官方 README 对 DSH 的阶段定位是什么？",
            "options": [
              "开发者预览，未来将出现破坏兼容性变更",
              "稳定版，接口长期不变",
              "仅浏览器插件"
            ],
            "correctIndex": 0,
            "factId": "F2"
          },
          {
            "id": "pos-q2",
            "prompt": "npx @deepseek-ai/dsh web 默认监听哪个地址？",
            "options": [
              "http://127.0.0.1:3080",
              "http://0.0.0.0:8080",
              "随机端口"
            ],
            "correctIndex": 0,
            "factId": "F3"
          },
          {
            "id": "pos-q3",
            "prompt": "桌面端与独立 CLI 的哪项状态是共享的？",
            "options": [
              "会话、设置与凭据",
              "插件激活状态",
              "锁文件"
            ],
            "correctIndex": 0,
            "factId": "F10"
          },
          {
            "id": "pos-q4",
            "prompt": "桌面端关闭主窗口后的默认行为是什么？",
            "options": [
              "隐藏窗口，页面与 Host 继续运行",
              "立即退出并结束全部任务",
              "释放 3080 端口"
            ],
            "correctIndex": 0,
            "factId": "F9"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "认为桌面端禁用插件会让 CLI 同步禁用",
      "cause": "桌面端与独立 CLI 的激活状态与锁文件彼此隔离。",
      "firstStep": "在两侧分别核对插件激活状态；共享主目录仅覆盖会话、设置、凭据、工作区与存储。",
      "factRefs": [
        "F10"
      ]
    },
    {
      "symptom": "无法从官网下载 Intel 芯片 Mac 安装包",
      "cause": "官网下载页提供 Windows 64 位、macOS Apple 芯片与 Linux x64 AppImage 三个入口，并标注 Intel 芯片 Mac 暂不支持。",
      "firstStep": "确认芯片为 Apple 芯片（arm64）后再用 macOS 安装包；Intel 芯片 Mac 目前没有官方安装包。",
      "factRefs": [
        "F7"
      ]
    },
    {
      "symptom": "更新安装打断正在进行的会话",
      "cause": "官方注明桌面端更新安装会中断运行中会话、排队消息或后台任务。",
      "firstStep": "在确认重启安装前先处理运行中的任务。",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "quiz": [
    {
      "question": "官方 README 中 DSH 的架构来源框架是什么？",
      "answer": "Cordis",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "官网下载页当前提供的桌面端入口是哪几个？",
      "answer": "Windows 64 位、macOS（Apple 芯片）与 Linux（x64 AppImage）三个",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "源码运行准备仓库产物的命令是什么？",
      "answer": "pnpm run build",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "更新渠道切换是否会降级已装版本？",
      "answer": "不会，也不自动安装",
      "factRefs": [
        "F11"
      ]
    }
  ],
  "faq": [
    {
      "question": "桌面端是否要求系统安装 Node.js 与 pnpm",
      "answer": "使用桌面应用本身不要求，Electron 壳随包携带 Node 运行时模式与 pnpm 分发包；npx Web 与源码运行路径仍依赖 Node.js 环境。",
      "factRefs": [
        "F3",
        "F4",
        "F8"
      ]
    },
    {
      "question": "官网与 README 关于后台运行的表述如何核对",
      "answer": "官网写明支持后台运行和本地文件读写，桌面端 README 记录关窗隐藏窗口且 Host 继续运行，两项表述可相互印证。",
      "factRefs": [
        "F6",
        "F9"
      ]
    },
    {
      "question": "能否把开发者预览阶段的配置写成长期承诺",
      "answer": "不能，官方 README 明确声明未来将出现破坏兼容性变更，核对时应保留版本与核对日期。",
      "factRefs": [
        "F2"
      ]
    }
  ]
};
