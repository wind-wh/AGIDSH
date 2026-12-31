import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "plugins/clients-and-tools",
    "section": "plugins",
    "slug": "clients-and-tools",
    "canonical": "/dsharness-guide/plugins/clients-and-tools/",
    "title": "社区客户端与工具仓库对照",
    "titleTag": "社区客户端与工具仓库对照 - AGIDSH",
    "description": "基于 2026-12-25 GitHub REST API 对 32 个社区仓库的实时核对快照，对照桌面与终端、Web UI 与消息集成、市场与辅助工具三类仓库的星标、许可与推送时间，并说明官方索引来源核验边界。",
    "level": "S",
    "sectionTitleZh": "插件与索引",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "2026-12-25 通过 GitHub REST API /repos/{owner}/{repo} 逐一核对 32 个社区仓库，31 个返回元数据，loongsuite/loongsuite-dsh-plugin 返回 404；本页只陈述已核对成功的仓库，以该日期快照为准，不沿用旧页面星标。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/anywhere-labs/dsh-desktop",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F2",
      "text": "桌面客户端与终端方向快照：anywhere-labs/dsh-desktop stars=38209、MIT、pushed=2026-12-24；dataelement/dsh-desktop stars=19040、MIT、pushed=2026-12-25；ccch1mneyyy/dsh-TUI stars=9449、MIT、pushed=2026-12-25。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/anywhere-labs/dsh-desktop",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F3",
      "text": "Web UI 与消息集成方向快照：zhu1090093659/dsh-web-ui stars=10897、Apache-2.0、pushed=2026-12-24；xmanrui/dsh-im stars=4197、MIT、pushed=2026-12-14；tencent-connect/dsh-qqbot stars=697、MIT、pushed=2026-12-18。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/zhu1090093659/dsh-web-ui",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F4",
      "text": "市场与辅助工具方向快照：dsh-market/dsh-market stars=15443、MIT、pushed=2026-12-24；Javis603/token-monitor stars=4946、MIT、pushed=2026-12-25；omdsh-dev/dsh-plugin-check stars=25、MIT、pushed=2026-09-10。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/dsh-market/dsh-market",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F5",
      "text": "31 个成功仓库的许可分布为 MIT 22 个、Apache-2.0 5 个、NOASSERTION 3 个、AGPL-3.0 1 个；Apache-2.0 含 zhu1090093659/dsh-web-ui、huiliyi37/dsh-tianshu-tui、photon-hq/dsh-imessage 与 Zilliztech/dsh-milvus，AGPL-3.0 为 plutokeating/dsh-lark-bot。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/zhu1090093659/dsh-web-ui",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F6",
      "text": "31 个成功仓库中 pushed_at 落在 2026-12-24 至 2026-12-25 的有 9 个；2026-08 仍停留在旧推送的含 openguardrails/dsh-tui、boxeryao/dsh-mini-tui、Tom6814/dsh-web 与 omdsh-dev/dsh-open-in-vscode。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/dataelement/dsh-desktop",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F7",
      "text": "loongsuite/loongsuite-dsh-plugin 在 2026-12-25 核对时返回 HTTP 404，未通过仓库存在性检查；本页不引用其历史星标或描述，也不为不存在的仓库补写说明。",
      "surface": "index-service",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "site-db",
      "sourceUrl": "https://api.github.com/repos/loongsuite/loongsuite-dsh-plugin",
      "evidencePath": "deliverables/guide-evidence/plugins/clients-and-tools/github-repos.json",
      "historical": true,
      "historicalNote": "基于 dsh 0.3.0-rc.5 的站点快照数据（2026-12-25），未在 0.4.1 复跑。"
    },
    {
      "id": "F8",
      "text": "官方插件索引文档明确索引是第三方内容：每个插件的标题、描述、图标、作者和来源都由索引决定，DSH 检查文件格式但不验证这些声明；安装前需在确认框核对 npm 包与注册表或 Git 仓库、提交与目录。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "617a7f24167087b6001a52268136ad11049f7c6b"
    },
    {
      "id": "F9",
      "text": "官方索引约定统一定义 github_stars 为仓库的 GitHub star 数、npm_weekly_downloads 为公共 npm 包在 last-week 时间窗口内的下载量，两者均为非负整数；周下载量不是月下载量，缺失值在升序与降序中都排在最后。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "617a7f24167087b6001a52268136ad11049f7c6b"
    },
    {
      "id": "F10",
      "text": "官方用户指南把桌面客户端与 Web UI 作为主入口，第三方客户端、消息集成与开发工具属于社区项目；阅读社区仓库信息时需与官方安装包边界区分，并以插件索引确认框中的来源作为安装依据。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/index.zh.md",
      "sourcePath": "docs/user/guide/index.zh.md",
      "blobSha": "8174c1bc7df17b050e6716b1e1d7dd0bae7ce4a8"
    }
  ],
  "quickFacts": [
    {
      "label": "核对方式",
      "value": "GitHub REST API /repos/{owner}/{repo} 实时快照",
      "factRef": "F1"
    },
    {
      "label": "核对结果",
      "value": "32 项中 31 项成功，1 项 404",
      "factRef": "F1"
    },
    {
      "label": "许可分布",
      "value": "MIT 22、Apache-2.0 5、NOASSERTION 3、AGPL-3.0 1",
      "factRef": "F5"
    },
    {
      "label": "近两日推送",
      "value": "9 个仓库 pushed_at 为 12-24 或 12-25",
      "factRef": "F6"
    },
    {
      "label": "排序键口径",
      "value": "github_stars 与 npm_weekly_downloads 均为非负整数",
      "factRef": "F9"
    },
    {
      "label": "第三方声明",
      "value": "索引标题作者来源由索引决定，DSH 只校验格式",
      "factRef": "F8"
    },
    {
      "label": "边界",
      "value": "社区仓库与官方安装包入口相区分",
      "factRef": "F10"
    },
    {
      "label": "404 处理",
      "value": "loongsuite/loongsuite-dsh-plugin 不引用历史数据",
      "factRef": "F7"
    }
  ],
  "doc": [
    {
      "id": "snapshot-method",
      "heading": "核对方法与证据口径",
      "conclusionZh": "所有星标、许可与推送日期都来自 2026-12-25 的 GitHub REST API 快照，并保存为可复核 JSON。",
      "appliesLine": "适用：阅读社区客户端、消息集成与开发工具目录",
      "steps": [
        "逐一请求 /repos/{owner}/{repo}，记录 stars、license.spdx_id、pushed_at、archived 与 html_url。",
        "32 个仓库中 31 个成功，1 个返回 404；失败项不沿用历史星标或描述。",
        "把核对日期与来源写在事实文本中，避免把快照当作实时数值。"
      ],
      "boundaries": [
        "star 与推送时间会变化，引用时应注明快照日期。",
        "本页只核对仓库存在性与基础元数据，不代表功能兼容性认证。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F9"
      ]
    },
    {
      "id": "client-groups",
      "heading": "客户端、集成与辅助工具三类仓库",
      "conclusionZh": "按桌面与终端、Web UI 与消息集成、市场与辅助工具分组陈述已核对仓库。",
      "appliesLine": "适用：定位社区入口与辅助工具",
      "steps": [
        "桌面与终端方向核对了 anywhere-labs/dsh-desktop、dataelement/dsh-desktop 与 ccch1mneyyy/dsh-TUI 等仓库。",
        "Web UI 与消息集成方向核对了 zhu1090093659/dsh-web-ui、xmanrui/dsh-im 与 tencent-connect/dsh-qqbot 等仓库。",
        "市场与辅助工具方向核对了 dsh-market/dsh-market、Javis603/token-monitor 与 omdsh-dev/dsh-plugin-check 等仓库。"
      ],
      "boundaries": [
        "社区项目与官方安装包入口不同，安装前以确认框来源为准。",
        "未逐一评测各仓库功能，也不对第三方代码作安全背书。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F4",
        "F10"
      ]
    },
    {
      "id": "license-activity",
      "heading": "许可与活跃时间的核对结论",
      "conclusionZh": "许可分布与最近推送时间可作为阅读社区仓库的客观维度，不用于产品排名。",
      "appliesLine": "适用：评估社区仓库的许可与维护节奏",
      "steps": [
        "31 个成功仓库的许可分布：MIT 22、Apache-2.0 5、NOASSERTION 3、AGPL-3.0 1。",
        "9 个仓库在 2026-12-24 至 2026-12-25 有推送；4 个仓库停留在 2026-08。",
        "NOASSERTION 表示 GitHub 未能识别为标准 SPDX 许可，需打开仓库自行核对许可文本。"
      ],
      "boundaries": [
        "许可与推送时间都不等于功能正确或来源安全。",
        "github_stars 与 npm_weekly_downloads 是索引排序键，不是质量结论。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F9"
      ],
      "relatedUrl": "/dsharness-guide/plugins/find-and-verify/"
    }
  ],
  "screens": [
    {
      "id": "ct-q1-method",
      "act": "起",
      "template": "Q1",
      "title": "先确认数据快照的来源与边界",
      "summary": "本页所有数字来自 2026-12-25 的 GitHub REST API 核对，失败项不作推断。",
      "bullets": [
        "31 项成功，1 项 404。",
        "不代表功能兼容认证。"
      ],
      "factRefs": [
        "F1",
        "F7"
      ],
      "docAnchor": "snapshot-method",
      "body": {
        "questions": [
          {
            "id": "ct-q1-a",
            "prompt": "本页核对 32 个社区仓库的结果是什么？",
            "options": [
              "31 个返回元数据，loongsuite/loongsuite-dsh-plugin 返回 404",
              "全部 32 个成功",
              "全部返回 404"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "github-repos.json 记录 31 项成功与 1 项 HTTP 404。"
          },
          {
            "id": "ct-q1-b",
            "prompt": "对于核对时返回 404 的仓库，本页如何处理？",
            "options": [
              "不引用其历史星标或描述，也不补写说明",
              "沿用旧页面星标",
              "按相似名称推断"
            ],
            "correctIndex": 0,
            "factId": "F7",
            "explanation": "未通过存在性检查的仓库不进入陈述范围。"
          }
        ]
      }
    },
    {
      "id": "ct-t3-groups",
      "act": "起",
      "template": "T3",
      "title": "已核对仓库按方向归类",
      "summary": "桌面与终端、Web UI 与消息集成、市场与辅助工具三组各举已核对仓库。",
      "bullets": [
        "每组只列已核对成功的仓库。",
        "星标均为快照日期数值。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F4"
      ],
      "docAnchor": "client-groups",
      "body": {
        "title": "社区仓库方向分组",
        "groups": [
          {
            "id": "desktop",
            "label": "桌面与终端"
          },
          {
            "id": "web",
            "label": "Web UI 与消息集成"
          },
          {
            "id": "tool",
            "label": "市场与辅助工具"
          }
        ],
        "items": [
          {
            "id": "ct-i1",
            "label": "anywhere-labs/dsh-desktop（stars=38209）",
            "groupId": "desktop"
          },
          {
            "id": "ct-i2",
            "label": "dataelement/dsh-desktop（stars=19040）",
            "groupId": "desktop"
          },
          {
            "id": "ct-i3",
            "label": "ccch1mneyyy/dsh-TUI（stars=9449）",
            "groupId": "desktop"
          },
          {
            "id": "ct-i4",
            "label": "zhu1090093659/dsh-web-ui（stars=10897）",
            "groupId": "web"
          },
          {
            "id": "ct-i5",
            "label": "xmanrui/dsh-im（stars=4197）",
            "groupId": "web"
          },
          {
            "id": "ct-i6",
            "label": "tencent-connect/dsh-qqbot（stars=697）",
            "groupId": "web"
          },
          {
            "id": "ct-i7",
            "label": "dsh-market/dsh-market（stars=15443）",
            "groupId": "tool"
          },
          {
            "id": "ct-i8",
            "label": "Javis603/token-monitor（stars=4946）",
            "groupId": "tool"
          },
          {
            "id": "ct-i9",
            "label": "omdsh-dev/dsh-plugin-check（stars=25）",
            "groupId": "tool"
          }
        ]
      }
    },
    {
      "id": "ct-t2-license",
      "act": "承",
      "template": "T2",
      "title": "按许可与推送时间筛选快照",
      "summary": "许可分布与最近推送时间给出客观阅读维度，不用于排序背书。",
      "bullets": [
        "NOASSERTION 需自行核对许可文本。",
        "推送时间不等于功能正确。"
      ],
      "factRefs": [
        "F5",
        "F6"
      ],
      "docAnchor": "license-activity",
      "body": {
        "title": "许可与时间组合",
        "controls": [
          {
            "id": "license",
            "label": "许可标识",
            "options": [
              "MIT",
              "Apache-2.0",
              "NOASSERTION",
              "AGPL-3.0"
            ]
          },
          {
            "id": "recent",
            "label": "pushed_at 是否在 12-24 至 12-25",
            "options": [
              "yes",
              "no"
            ]
          }
        ],
        "rules": [
          {
            "id": "ct-r1",
            "when": {
              "license": "MIT",
              "recent": "yes"
            },
            "available": true,
            "resultZh": "MIT 且近两日有推送，例如 anywhere-labs/dsh-desktop 与 Javis603/token-monitor。",
            "actionZh": "按快照日期阅读许可与元数据。",
            "factRef": "F5"
          },
          {
            "id": "ct-r2",
            "when": {
              "license": "Apache-2.0",
              "recent": "yes"
            },
            "available": true,
            "resultZh": "Apache-2.0 且近两日有推送，例如 zhu1090093659/dsh-web-ui。",
            "actionZh": "打开仓库核对许可文本与版本。",
            "factRef": "F5"
          },
          {
            "id": "ct-r3",
            "when": {
              "license": "NOASSERTION",
              "recent": "no"
            },
            "available": true,
            "resultZh": "GitHub 未识别标准许可，例如 labring/sealos 归类为 NOASSERTION。",
            "actionZh": "需打开仓库自行核对许可条款。",
            "factRef": "F5"
          },
          {
            "id": "ct-r4",
            "when": {
              "license": "AGPL-3.0",
              "recent": "yes"
            },
            "available": true,
            "resultZh": "plutokeating/dsh-lark-bot 为 AGPL-3.0 且 pushed=2026-12-25。",
            "actionZh": "按 AGPL-3.0 条款理解使用边界。",
            "factRef": "F5"
          },
          {
            "id": "ct-r5",
            "when": {
              "license": "MIT",
              "recent": "no"
            },
            "available": true,
            "resultZh": "MIT 但推送较早，例如 omdsh-dev/dsh-open-in-vscode 停留在 2026-08。",
            "actionZh": "结合维护节奏与自身需求判断。",
            "factRef": "F6"
          }
        ]
      }
    },
    {
      "id": "ct-t1-verify",
      "act": "转",
      "template": "T1",
      "title": "从旧清单到可信快照的核验流转",
      "summary": "先按仓库逐一请求 API，再区分成功与 404，最后归档为按日期标注的快照。",
      "bullets": [
        "失败项不推断历史值。",
        "社区仓库与官方入口分开陈述。"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F10"
      ],
      "docAnchor": "snapshot-method",
      "body": {
        "title": "仓库核验流转",
        "initialStateId": "ct-s0",
        "states": [
          {
            "id": "ct-s0",
            "label": "收集旧清单仓库名",
            "desc": "来自客户端、集成与开发工具三组。"
          },
          {
            "id": "ct-s1",
            "label": "逐项请求 GitHub API",
            "desc": "记录 stars、license、pushed_at 等字段。"
          },
          {
            "id": "ct-s2",
            "label": "按响应分流",
            "desc": "31 项成功，1 项 404。"
          },
          {
            "id": "ct-s3",
            "label": "写入带日期的快照 JSON",
            "desc": "保存完整证据到 github-repos.json。"
          },
          {
            "id": "ct-s4",
            "label": "按成功项撰写课件",
            "desc": "失败项不引用历史星标或描述。"
          }
        ],
        "actions": [
          {
            "id": "ct-a1",
            "label": "执行 API 核对",
            "from": "ct-s0",
            "to": "ct-s1",
            "noteZh": "32 个仓库逐一请求。",
            "factRef": "F1"
          },
          {
            "id": "ct-a2",
            "label": "获得 HTTP 响应",
            "from": "ct-s1",
            "to": "ct-s2",
            "noteZh": "区分成功与 404。",
            "factRef": "F1"
          },
          {
            "id": "ct-a3",
            "label": "归档快照",
            "from": "ct-s2",
            "to": "ct-s3",
            "noteZh": "保存可复核 JSON。",
            "factRef": "F1"
          },
          {
            "id": "ct-a4",
            "label": "按成功项成文",
            "from": "ct-s3",
            "to": "ct-s4",
            "noteZh": "404 项仅说明未通过核对。",
            "factRef": "F7"
          },
          {
            "id": "ct-a5",
            "label": "下一轮重新核对",
            "from": "ct-s4",
            "to": "ct-s0",
            "noteZh": "快照会随时间变化。",
            "factRef": "F9"
          }
        ],
        "goalStateIds": [
          "ct-s4"
        ]
      }
    },
    {
      "id": "ct-t4-boundary",
      "act": "转",
      "template": "T4",
      "title": "社区仓库与官方入口的四类边界",
      "summary": "把第三方声明、许可标识、快照时间与官方安装包入口分开处理。",
      "bullets": [
        "安装确认框是来源核对位置。",
        "索引排序键不是质量结论。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10"
      ],
      "docAnchor": "license-activity",
      "body": {
        "title": "阅读边界分诊",
        "scenarios": [
          {
            "id": "ct-c1",
            "title": "情形一：某社区仓库 README 声称与官方同源",
            "symptom": "仅凭文字无法判断来源。",
            "factRef": "F10",
            "options": [
              {
                "label": "区分官方安装包入口与社区项目，安装前核对确认框中的 npm 包或 Git 提交",
                "correct": true,
                "explain": "官方指南以桌面端与 Web UI 为主入口，索引来源由确认框显示。"
              },
              {
                "label": "以 README 声明为准",
                "correct": false,
                "explain": "第三方声明不由 DSH 验证。"
              }
            ]
          },
          {
            "id": "ct-c2",
            "title": "情形二：用 star 数高低直接给社区项目排位",
            "symptom": "把快照数值当作质量结论。",
            "factRef": "F9",
            "options": [
              {
                "label": "把 github_stars 与 npm_weekly_downloads 作为索引排序键，并注明快照日期",
                "correct": true,
                "explain": "官方定义两者为非负整数排序键，周下载量不是月下载量。"
              },
              {
                "label": "星标越高功能越安全",
                "correct": false,
                "explain": "星标与许可、安全、兼容性没有直接等价关系。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "ct-t3-metrics",
      "act": "合",
      "template": "T3",
      "title": "把指标与元数据按性质归类",
      "summary": "区分 API 原始字段、索引排序键与需要人工核对的声明。",
      "bullets": [
        "NOASSERTION 不是无许可。",
        "排序键不等于质量结论。"
      ],
      "factRefs": [
        "F1",
        "F5",
        "F8",
        "F9"
      ],
      "docAnchor": "snapshot-method",
      "body": {
        "title": "数据性质归类",
        "groups": [
          {
            "id": "raw",
            "label": "API 原始元数据"
          },
          {
            "id": "sort",
            "label": "索引排序键"
          },
          {
            "id": "claim",
            "label": "第三方声明"
          }
        ],
        "items": [
          {
            "id": "ct-m1",
            "label": "stars 与 pushed_at",
            "groupId": "raw"
          },
          {
            "id": "ct-m2",
            "label": "license.spdx_id 与 404 状态",
            "groupId": "raw"
          },
          {
            "id": "ct-m3",
            "label": "github_stars 非负整数",
            "groupId": "sort"
          },
          {
            "id": "ct-m4",
            "label": "npm_weekly_downloads 为 last-week 窗口",
            "groupId": "sort"
          },
          {
            "id": "ct-m5",
            "label": "索引中的标题、描述、图标、作者",
            "groupId": "claim"
          },
          {
            "id": "ct-m6",
            "label": "确认框中的 npm 包或 Git 提交来源",
            "groupId": "claim"
          }
        ]
      }
    },
    {
      "id": "ct-t2-verify",
      "act": "合",
      "template": "T2",
      "title": "从索引卡片推导核对动作",
      "summary": "结合快照日期与确认框来源，决定是否需要进一步打开仓库核查。",
      "bullets": [
        "缺失排序值排在最后。",
        "许可需按条款理解。"
      ],
      "factRefs": [
        "F5",
        "F8",
        "F9"
      ],
      "docAnchor": "license-activity",
      "body": {
        "title": "核对动作选择",
        "controls": [
          {
            "id": "signal",
            "label": "卡片或仓库信号",
            "options": [
              "star-snapshot",
              "noassertion",
              "third-party"
            ]
          },
          {
            "id": "step",
            "label": "核对动作",
            "options": [
              "note-date",
              "read-license",
              "check-confirm"
            ]
          }
        ],
        "rules": [
          {
            "id": "ct-r6",
            "when": {
              "signal": "star-snapshot",
              "step": "note-date"
            },
            "available": true,
            "resultZh": "标注 2026-12-25 快照后再引用星标数值。",
            "actionZh": "不把快照写成实时数据。",
            "factRef": "F1"
          },
          {
            "id": "ct-r7",
            "when": {
              "signal": "noassertion",
              "step": "read-license"
            },
            "available": true,
            "resultZh": "NOASSERTION 需打开仓库自行核对许可文本。",
            "actionZh": "不将其理解为无许可。",
            "factRef": "F5"
          },
          {
            "id": "ct-r8",
            "when": {
              "signal": "third-party",
              "step": "check-confirm"
            },
            "available": true,
            "resultZh": "索引声明由第三方决定，安装前核对确认框中的来源。",
            "actionZh": "核对 npm 包与注册表或 Git 仓库、提交与目录。",
            "factRef": "F8"
          },
          {
            "id": "ct-r9",
            "when": {
              "signal": "star-snapshot",
              "step": "read-license"
            },
            "available": true,
            "resultZh": "星标快照与许可是两个独立维度，仍可按许可条款核对。",
            "actionZh": "分别记录许可标识与数值日期。",
            "factRef": "F9"
          }
        ]
      }
    },
    {
      "id": "ct-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对社区目录口径",
      "summary": "三道题覆盖 404 处理、许可分布与官方排序键定义。",
      "bullets": [
        "按 2026-12-25 快照作答。"
      ],
      "factRefs": [
        "F1",
        "F5",
        "F9"
      ],
      "docAnchor": "snapshot-method",
      "body": {
        "questions": [
          {
            "id": "ct-fq1",
            "prompt": "31 个成功仓库的许可分布中，MIT 与 Apache-2.0 各有多少？",
            "options": [
              "MIT 22 个，Apache-2.0 5 个",
              "MIT 5 个，Apache-2.0 22 个",
              "MIT 31 个"
            ],
            "correctIndex": 0,
            "factId": "F5",
            "explanation": "github-repos.json 的许可统计为 MIT 22、Apache-2.0 5、NOASSERTION 3、AGPL-3.0 1。"
          },
          {
            "id": "ct-fq2",
            "prompt": "npm_weekly_downloads 在官方索引口径中表示什么？",
            "options": [
              "公共 npm 包在 last-week 时间窗口内的下载量",
              "月下载量",
              "仓库 star 总数"
            ],
            "correctIndex": 0,
            "factId": "F9",
            "explanation": "官方明确周下载量不是月下载量，且与 github_stars 均为非负整数。"
          },
          {
            "id": "ct-fq3",
            "prompt": "关于 loongsuite/loongsuite-dsh-plugin，页面应如何处理？",
            "options": [
              "只说明核对时返回 404，不引用历史星标或描述",
              "补写历史星标",
              "按同名仓库推断"
            ],
            "correctIndex": 0,
            "factId": "F7",
            "explanation": "未通过存在性检查的仓库不进入陈述。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "社区仓库 README 与官方安装包入口难以区分",
      "cause": "第三方仓库的标题与描述由各自作者维护，DSH 索引不验证这些声明。",
      "firstStep": "以官方用户指南的主入口为界，安装前核对确认框中的 npm 包与注册表或 Git 仓库、提交与目录。",
      "factRefs": [
        "F8",
        "F10"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "按旧页面星标找不到对应社区仓库",
      "cause": "仓库可能已更名、迁移或删除，本轮核对中 loongsuite/loongsuite-dsh-plugin 即返回 404。",
      "firstStep": "以 GitHub REST API 重新核对仓库存在性，未通过检查的条目不引用历史数据。",
      "factRefs": [
        "F1",
        "F7"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "本轮 GitHub REST API 核对成功与失败的数量分别是？",
      "answer": "31 成功、1 个 404",
      "factRefs": [
        "F1"
      ]
    },
    {
      "question": "31 个成功仓库中哪个许可标识数量为 22？",
      "answer": "MIT",
      "factRefs": [
        "F5"
      ]
    },
    {
      "question": "2026-12-25 快照中 stars=38209 的仓库是？",
      "answer": "anywhere-labs/dsh-desktop",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "官方索引中 github_stars 与 npm_weekly_downloads 的定义要求它们是？",
      "answer": "非负整数",
      "factRefs": [
        "F9"
      ]
    }
  ],
  "faq": [
    {
      "question": "这些星标数字会长期有效吗？",
      "answer": "不会。它们是 2026-12-25 通过 GitHub REST API 取得的快照，保存在 github-repos.json 中可复核；引用时注明快照日期，后续变化需重新核对。",
      "factRefs": [
        "F1",
        "F9"
      ]
    },
    {
      "question": "为什么本页没有写 loongsuite/loongsuite-dsh-plugin 的功能介绍？",
      "answer": "该仓库在 2026-12-25 核对时返回 HTTP 404，未通过仓库存在性检查。页面只陈述已核对成功的仓库，也不沿用旧页面的星标或描述。",
      "factRefs": [
        "F7"
      ]
    }
  ]
};
