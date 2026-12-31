import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "plugins/find-and-verify",
    "section": "plugins",
    "slug": "find-and-verify",
    "canonical": "/dsharness-guide/plugins/find-and-verify/",
    "title": "插件发现页与来源核验",
    "titleTag": "插件发现页与来源核验 - AGIDSH",
    "description": "依据 0.4.1-alpha.1 官方插件索引文档与 0.4.0-rc.2 桌面端实机截图，说明自定义插件索引开关、索引源 URL 与格式规则、默认展示版本与确认框来源核对，以及本站 format 1 索引与目录 JSON 的用途区分。",
    "level": "B",
    "sectionTitleZh": "插件与索引",
    "baselineKeys": [
      "desktop-0.4.0-rc.2",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "打开插件页「实验性插件」下的「自定义插件索引」开关后，「已安装」旁出现「发现」标签页，智能体模式获得只读 plugin_market 工具；关闭该开关会一并移除两者。",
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
      "id": "F2",
      "text": "DSH 不内置任何索引源。添加索引源时 URL 必须使用 http: 或 https:，且不能包含用户名、密码或 # 片段；经由不受你控制的网络访问时应使用 https:，因为 http: 索引的安装 spec 可能被中途改写。",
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
      "id": "F3",
      "text": "每个索引源属于当前 profile；工具栏左侧索引菜单用于切换源并打开「管理索引源…」，其中显示每个源最近一次的错误；搜索匹配名称、作者、关键词及所有语言的标题、描述、分类与标签，并容忍拼写错误。",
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
      "id": "F4",
      "text": "卡片默认展示的版本是：与当前运行的 DSH 兼容且非预发布的最高版本；没有非预发布版本时取兼容的最高预发布版本。「安装」打开确认框，显示 npm 包与注册表或 Git 仓库、提交与目录，确认后才开始安装并检查兼容性。",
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
      "id": "F5",
      "text": "索引是第三方内容：标题、描述、图标、作者与来源都由索引决定，DSH 检查文件格式但不验证这些声明；只添加可信索引源，并在安装前核对确认框中的来源。",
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
      "id": "F6",
      "text": "索引是 UTF-8 编码的 JSON 文件，默认不超过 128 MiB，以 2xx 状态码返回且不经过重定向；顶层 format 固定为 1，title 必填，plugins 数组必填。违反任何规则时 DSH 拒绝整个索引，并在管理索引源中该源下方显示原因及违规值的 JSON 路径。",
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
      "id": "F7",
      "text": "参考生成器 apps/plugin-market-generator 从纯文本列表构建索引；只下载和读取文件，从不安装包或运行其代码；设置 GITHUB_TOKEN 才采集 GitHub star 数，无令牌时不输出 github_stars，npm 周下载量仍保持启用。",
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
      "id": "F8",
      "text": "桌面端 0.4.0-rc.2 实机截图「我的」标签：左侧为内置插件、连接器与实验性插件列表（「自定义插件索引」在实验性分组内），右侧为「管理和配置你的插件」空态提示；截图从 x=320 起裁剪，已去掉账号与工作区区域。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-plugin-market/README.zh.md",
      "sourcePath": "packages/client/ui-plugin-market/README.zh.md",
      "evidencePath": "deliverables/guide-evidence/plugins/find-and-verify/screenshots/plugins-installed-tab.png",
      "imageKey": "plugins-installed-tab"
    },
    {
      "id": "F9",
      "text": "桌面端 0.4.0-rc.2 实机截图「发现」标签：开启自定义插件索引后出现索引来源下拉、搜索框、排序菜单与插件列表，每张卡片带安装按钮；索引源与确认框来源需要在安装前逐项核对。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-plugin-market/README.zh.md",
      "sourcePath": "packages/client/ui-plugin-market/README.zh.md",
      "evidencePath": "deliverables/guide-evidence/plugins/find-and-verify/screenshots/plugins-discover-tab.png",
      "imageKey": "plugins-discover-tab"
    },
    {
      "id": "F10",
      "text": "本站提供的官方 format 1 市场索引可直接加入桌面端「发现」页；top-rank.json 等目录 JSON 用于统计浏览，不等于索引源格式。当前全库收录 {{stat:pluginTotal}} 条、精选 {{stat:curatedCount}} 条、按 {{stat:sceneCount}} 个业务场景整理。",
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
    }
  ],
  "quickFacts": [
    {
      "label": "开启入口",
      "value": "实验性插件中的「自定义插件索引」开关",
      "factRef": "F1"
    },
    {
      "label": "同步效果",
      "value": "出现「发现」标签与只读 plugin_market 工具",
      "factRef": "F1"
    },
    {
      "label": "内置源数量",
      "value": "DSH 不内置任何索引源",
      "factRef": "F2"
    },
    {
      "label": "URL 约束",
      "value": "http/https，不含用户名密码与 # 片段",
      "factRef": "F2"
    },
    {
      "label": "默认展示版本",
      "value": "兼容且非预发布的最高版本",
      "factRef": "F4"
    },
    {
      "label": "第三方声明",
      "value": "DSH 校验格式，不验证标题作者与来源声明",
      "factRef": "F5"
    },
    {
      "label": "索引格式",
      "value": "format 固定 1，title 与 plugins 必填",
      "factRef": "F6"
    },
    {
      "label": "实时口径",
      "value": "全库 {{stat:pluginTotal}} 条、精选 {{stat:curatedCount}} 条",
      "factRef": "F10"
    }
  ],
  "doc": [
    {
      "id": "enable-discover",
      "heading": "开启发现页与实机界面位置",
      "conclusionZh": "实验性开关同时控制「发现」标签页与智能体模式只读工具，关闭即一并撤除。",
      "appliesLine": "适用：桌面端 0.4.0-rc.2 实机插件页与 0.4.1-alpha.1 官方文档",
      "steps": [
        "打开插件页「我的」标签，在左侧「实验性」分组找到「自定义插件索引」并确认其处于开启状态。",
        "「我的」旁随即出现「发现」标签，智能体模式获得只读 plugin_market 工具。",
        "首次进入「发现」页时添加索引源 URL，再用工具栏左侧菜单切换或管理来源。"
      ],
      "boundaries": [
        "索引源归属于当前 profile，换 profile 后需重新添加。",
        "截图从 x=320 起裁剪，已去掉账号与工作区区域。"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F8",
        "F9"
      ],
      "images": [
        {
          "imageKey": "plugins-installed-tab",
          "alt": "插件页「我的」标签与左侧实验性插件分组"
        },
        {
          "imageKey": "plugins-discover-tab",
          "alt": "插件页「发现」标签与索引来源下拉、搜索与插件列表"
        }
      ]
    },
    {
      "id": "add-and-verify",
      "heading": "添加索引源与安装前的来源核验",
      "conclusionZh": "索引是第三方内容，格式校验与来源真实性是两件事，安装前要核对确认框。",
      "appliesLine": "适用：添加本站官方格式市场索引或团队自建索引",
      "steps": [
        "点击「添加索引源」，输入符合 http/https 且不含凭据与片段的 URL；跨不受控网络应使用 https。",
        "在卡片中看默认展示的版本，点「安装」后核对确认框显示的 npm 包与注册表，或 Git 仓库、提交与目录。",
        "若索引被拒绝，到「管理索引源…」读取原因与违规值的 JSON 路径。"
      ],
      "boundaries": [
        "DSH 检查文件格式，不验证插件标题、描述、图标、作者与来源声明。",
        "http: 索引在传输途中可能被改写安装 spec，来源不可控时避免明文协议。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F4",
        "F5",
        "F6"
      ],
      "relatedUrl": "/dsharness-guide/plugins/index-source/"
    },
    {
      "id": "market-json",
      "heading": "官方格式索引与目录 JSON 的用途区分",
      "conclusionZh": "桌面端「发现」页读取 format 1 索引；本站目录 JSON 用于统计浏览，两者用途不同。",
      "appliesLine": "适用：把本站索引加入桌面端与核对动态统计",
      "steps": [
        "本站提供的 format 1 市场索引可直接作为索引源 URL 添加；目录 JSON 用于按场景与 L0 体检浏览。",
        "动态统计使用 {{stat:pluginTotal}}、{{stat:curatedCount}} 与 {{stat:sceneCount}} 令牌，不写死数字。",
        "团队自建索引可参考官方参考生成器，从纯文本包名或 Git 仓库列表生成。"
      ],
      "boundaries": [
        "参考生成器只下载与读取文件，不安装插件或运行其代码。",
        "未提供 GITHUB_TOKEN 时生成器不输出 github_stars，npm 周下载量仍启用。"
      ],
      "factRefs": [
        "F7",
        "F10"
      ]
    }
  ],
  "screens": [
    {
      "id": "fv-q1-entry",
      "act": "起",
      "template": "Q1",
      "title": "发现页由哪个开关控制",
      "summary": "实验性插件开关同时决定「发现」标签与只读 plugin_market 工具。",
      "bullets": [
        "DSH 不内置任何索引源。",
        "索引源归属于当前 profile。"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "docAnchor": "enable-discover",
      "body": {
        "questions": [
          {
            "id": "fv-q1-a",
            "prompt": "开启「自定义插件索引」后会发生什么？",
            "options": [
              "「我的」旁出现「发现」标签，智能体模式获得只读 plugin_market 工具",
              "自动安装全部社区插件",
              "自动关闭插件页"
            ],
            "correctIndex": 0,
            "factId": "F1",
            "explanation": "官方与实机均确认开关同时控制标签页与只读工具。"
          },
          {
            "id": "fv-q1-b",
            "prompt": "添加索引源 URL 时哪项限制是正确的？",
            "options": [
              "必须使用 http 或 https，且不含用户名、密码与 # 片段",
              "可以使用任意本地文件路径",
              "允许在 URL 中带访问凭据"
            ],
            "correctIndex": 0,
            "factId": "F2",
            "explanation": "官方明确协议与凭据、片段限制。"
          }
        ]
      }
    },
    {
      "id": "fv-t5-installed",
      "act": "起",
      "template": "T5",
      "title": "插件页「我的」标签热点导览",
      "summary": "实机截图展示「我的」标签下的内置、连接器与实验性插件分组，以及右侧详情空态。",
      "bullets": [
        "截图已裁掉账号与工作区信息。",
        "自定义插件索引位于实验性分组。"
      ],
      "factRefs": [
        "F8"
      ],
      "docAnchor": "enable-discover",
      "body": {
        "title": "插件页「我的」标签热点导览",
        "imageKey": "plugins-installed-tab",
        "alt": "插件页「我的」标签下的内置、连接器与实验性插件分组",
        "points": [
          {
            "id": "fv-p1",
            "n": 1,
            "label": "插件标签栏",
            "x": 9,
            "y": 3,
            "text": "「我的」标签当前选中；开启实验性开关后旁边会出现「发现」。",
            "factRef": "F1"
          },
          {
            "id": "fv-p2",
            "n": 2,
            "label": "实验性插件分组",
            "x": 11,
            "y": 84,
            "text": "左侧「实验性」分组列出语音输入、语音朗读与自定义插件索引，后者控制发现页与只读工具。",
            "factRef": "F8"
          },
          {
            "id": "fv-p3",
            "n": 3,
            "label": "右侧详情区",
            "x": 66,
            "y": 53,
            "text": "未选中插件时右侧显示「管理和配置你的插件」空态；点选左侧条目可查看详情与开关。",
            "factRef": "F8"
          }
        ]
      },
      "alt": "插件页「我的」标签下的内置、连接器与实验性插件分组"
    },
    {
      "id": "fv-t5-discover",
      "act": "承",
      "template": "T5",
      "title": "发现页热点导览",
      "summary": "开启开关后出现索引来源下拉、搜索与插件列表以及安装入口。",
      "bullets": [
        "每个索引源属于当前 profile。",
        "安装前必须核对确认框来源。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F9"
      ],
      "docAnchor": "enable-discover",
      "body": {
        "title": "插件页「发现」标签热点导览",
        "imageKey": "plugins-discover-tab",
        "alt": "插件页「发现」标签下的索引来源下拉、插件列表与安装按钮",
        "points": [
          {
            "id": "fv-p4",
            "n": 1,
            "label": "索引来源下拉",
            "x": 24,
            "y": 20,
            "text": "工具栏左侧菜单切换索引源，或打开「管理索引源…」查看最近错误。",
            "factRef": "F3"
          },
          {
            "id": "fv-p5",
            "n": 2,
            "label": "插件列表",
            "x": 52,
            "y": 52,
            "text": "卡片默认展示与当前 DSH 兼容的版本，按索引声明的分类、标签与排序键呈现。",
            "factRef": "F4"
          },
          {
            "id": "fv-p6",
            "n": 3,
            "label": "安装入口",
            "x": 80,
            "y": 52,
            "text": "「安装」打开确认框，显示 npm 包与注册表或 Git 仓库、提交与目录。",
            "factRef": "F4"
          }
        ]
      }
    },
    {
      "id": "fv-t2-source",
      "act": "承",
      "template": "T2",
      "title": "索引 URL 与协议约束推演",
      "summary": "不符合协议、凭据或片段规则的 URL 会被拒绝，跨不受控网络要用 https。",
      "bullets": [
        "索引源属于当前 profile。",
        "违规值的 JSON 路径会出现在管理索引源中。"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F6"
      ],
      "docAnchor": "add-and-verify",
      "body": {
        "title": "索引源输入判断",
        "controls": [
          {
            "id": "scheme",
            "label": "协议与 URL 组成",
            "options": [
              "https-clean",
              "http-clean",
              "bad-url"
            ]
          },
          {
            "id": "net",
            "label": "网络路径是否受你控制",
            "options": [
              "trusted",
              "untrusted"
            ]
          }
        ],
        "rules": [
          {
            "id": "fv-r1",
            "when": {
              "scheme": "https-clean",
              "net": "trusted"
            },
            "available": true,
            "resultZh": "可添加，TLS 保护索引内容与安装 spec。",
            "actionZh": "在「发现」页确认卡片并核对安装来源。",
            "factRef": "F2"
          },
          {
            "id": "fv-r2",
            "when": {
              "scheme": "https-clean",
              "net": "untrusted"
            },
            "available": true,
            "resultZh": "不受控网络下仍应使用 https 索引。",
            "actionZh": "安装前核对确认框中的来源。",
            "factRef": "F2"
          },
          {
            "id": "fv-r3",
            "when": {
              "scheme": "http-clean",
              "net": "untrusted"
            },
            "available": false,
            "resultZh": "http: 索引在传输途中可能被改写安装 spec，存在来源风险。",
            "actionZh": "改用 https 源或可控网络。",
            "factRef": "F2"
          },
          {
            "id": "fv-r4",
            "when": {
              "scheme": "http-clean",
              "net": "trusted"
            },
            "available": true,
            "resultZh": "协议满足要求，但仅适用于受控网络。",
            "actionZh": "通过索引格式校验后仍须核对安装确认框。",
            "factRef": "F2"
          },
          {
            "id": "fv-r5",
            "when": {
              "scheme": "bad-url",
              "net": "trusted"
            },
            "available": false,
            "resultZh": "含用户名、密码、# 片段或使用非 http/https 协议时会被拒绝。",
            "actionZh": "去掉凭据与片段并改为合法协议。",
            "factRef": "F2"
          },
          {
            "id": "fv-r6",
            "when": {
              "scheme": "bad-url",
              "net": "untrusted"
            },
            "available": false,
            "resultZh": "非法 URL 在任何网络路径下都会被拒绝。",
            "actionZh": "改用不含凭据与片段的 https 索引源。",
            "factRef": "F2"
          }
        ]
      }
    },
    {
      "id": "fv-t1-install",
      "act": "转",
      "template": "T1",
      "title": "从开启发现到安装确认的流转",
      "summary": "开启开关、添加源、校验索引、核对确认框后才进入常规安装与兼容性检查。",
      "bullets": [
        "默认展示版本由兼容性与预发布状态共同决定。",
        "未经确认不会安装任何内容。"
      ],
      "factRefs": [
        "F1",
        "F4",
        "F5",
        "F6"
      ],
      "docAnchor": "add-and-verify",
      "body": {
        "title": "发现到安装流程",
        "initialStateId": "fv-s0",
        "states": [
          {
            "id": "fv-s0",
            "label": "已安装页",
            "desc": "「发现」标签尚未出现。"
          },
          {
            "id": "fv-s1",
            "label": "开启自定义插件索引",
            "desc": "出现「发现」标签与只读工具。"
          },
          {
            "id": "fv-s2",
            "label": "添加索引源并校验格式",
            "desc": "format 1、title 与 plugins 必填，2xx 且无重定向。"
          },
          {
            "id": "fv-s3",
            "label": "浏览卡片与默认展示版本",
            "desc": "展示兼容且非预发布的最高版本。"
          },
          {
            "id": "fv-s4",
            "label": "安装确认与兼容性检查",
            "desc": "核对来源后执行常规安装。"
          }
        ],
        "actions": [
          {
            "id": "fv-a1",
            "label": "打开实验性开关",
            "from": "fv-s0",
            "to": "fv-s1",
            "noteZh": "同步获得只读 plugin_market 工具。",
            "factRef": "F1"
          },
          {
            "id": "fv-a2",
            "label": "输入合法索引 URL",
            "from": "fv-s1",
            "to": "fv-s2",
            "noteZh": "按 format 1 规则整体校验。",
            "factRef": "F6"
          },
          {
            "id": "fv-a3",
            "label": "校验通过",
            "from": "fv-s2",
            "to": "fv-s3",
            "noteZh": "卡片列出默认展示的版本与来源。",
            "factRef": "F4"
          },
          {
            "id": "fv-a4",
            "label": "点击安装并核对确认框",
            "from": "fv-s3",
            "to": "fv-s4",
            "noteZh": "确认后才执行兼容性检查与安装。",
            "factRef": "F4"
          },
          {
            "id": "fv-a5",
            "label": "索引规则违规",
            "from": "fv-s2",
            "to": "fv-s1",
            "noteZh": "管理索引源显示原因与 JSON 路径，需修正源。",
            "factRef": "F6"
          },
          {
            "id": "fv-a6",
            "label": "关闭实验性开关",
            "from": "fv-s4",
            "to": "fv-s0",
            "noteZh": "撤除发现标签与只读工具。",
            "factRef": "F1"
          }
        ],
        "goalStateIds": [
          "fv-s4"
        ]
      }
    },
    {
      "id": "fv-t4-reject",
      "act": "转",
      "template": "T4",
      "title": "索引被拒与来源存疑怎么分",
      "summary": "格式校验失败显示 JSON 路径，来源真实性则依赖索引源可信度与确认框核对。",
      "bullets": [
        "DSH 检查格式但不验证声明。",
        "拒绝整个索引而不是跳过个别条目。"
      ],
      "factRefs": [
        "F5",
        "F6"
      ],
      "docAnchor": "add-and-verify",
      "body": {
        "title": "索引异常分诊",
        "scenarios": [
          {
            "id": "fv-c1",
            "title": "情形一：管理索引源显示 reason 与违规值 JSON 路径",
            "symptom": "整个索引没有加载出任何插件卡片。",
            "factRef": "F6",
            "options": [
              {
                "label": "按 JSON 路径修正索引文件；违反规则时 DSH 拒绝整个索引",
                "correct": true,
                "explain": "格式规则覆盖 format、title、plugins、大小与响应状态码。"
              },
              {
                "label": "只删除报错的那一行插件即可",
                "correct": false,
                "explain": "拒绝作用于整个索引，不是单条跳过。"
              }
            ]
          },
          {
            "id": "fv-c2",
            "title": "情形二：卡片标题与作者看起来像官方发布",
            "symptom": "无法仅凭卡片判断来源是否可信。",
            "factRef": "F5",
            "options": [
              {
                "label": "核对确认框中的 npm 包与注册表或 Git 仓库、提交与目录，并只添加可信索引源",
                "correct": true,
                "explain": "标题、描述、图标、作者与来源都由第三方索引决定，DSH 不验证声明。"
              },
              {
                "label": "标题含官方字样即视为官方插件",
                "correct": false,
                "explain": "声明由索引掌控，不代表官方背书。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "fv-t3-usage",
      "act": "合",
      "template": "T3",
      "title": "把索引能力按用途归类",
      "summary": "区分客户端发现安装、索引格式校验与统计浏览三类用途。",
      "bullets": [
        "format 1 索引用于客户端添加。",
        "目录 JSON 用于统计与场景浏览。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F10"
      ],
      "docAnchor": "market-json",
      "body": {
        "title": "用途归类",
        "groups": [
          {
            "id": "client",
            "label": "桌面端发现与安装"
          },
          {
            "id": "publish",
            "label": "索引发布与生成"
          },
          {
            "id": "browse",
            "label": "网站统计浏览"
          }
        ],
        "items": [
          {
            "id": "fv-u1",
            "label": "「发现」标签卡片与安装确认框",
            "groupId": "client"
          },
          {
            "id": "fv-u2",
            "label": "管理索引源查看最近错误",
            "groupId": "client"
          },
          {
            "id": "fv-u3",
            "label": "format 1、2xx、无重定向、128 MiB 上限",
            "groupId": "publish"
          },
          {
            "id": "fv-u4",
            "label": "参考生成器从纯文本列表产出索引",
            "groupId": "publish"
          },
          {
            "id": "fv-u5",
            "label": "top-rank.json 精选池与目录 JSON",
            "groupId": "browse"
          },
          {
            "id": "fv-u6",
            "label": "动态统计令牌 pluginTotal、curatedCount 与 sceneCount",
            "groupId": "browse"
          }
        ]
      }
    },
    {
      "id": "fv-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "收尾核对来源核验口径",
      "summary": "三道题覆盖第三方声明、默认展示版本与安装确认边界。",
      "bullets": [
        "以官方索引文档与实机截图为准。"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F10"
      ],
      "docAnchor": "market-json",
      "body": {
        "questions": [
          {
            "id": "fv-fq1",
            "prompt": "关于第三方插件索引中的标题与作者声明，哪项准确？",
            "options": [
              "由索引决定，DSH 检查格式但不验证声明",
              "由 DSH 官方逐条审核签发",
              "由安装包自动反向生成"
            ],
            "correctIndex": 0,
            "factId": "F5",
            "explanation": "官方明确索引是第三方内容，声明由索引决定。"
          },
          {
            "id": "fv-fq2",
            "prompt": "卡片默认展示版本的规则是？",
            "options": [
              "与当前 DSH 兼容且非预发布的最高版本",
              "star 数最高的版本",
              "发布时间最早的版本"
            ],
            "correctIndex": 0,
            "factId": "F4",
            "explanation": "官方定义无兼容非预发布版本时才取兼容最高预发布版本。"
          },
          {
            "id": "fv-fq3",
            "prompt": "本站目录 JSON 与 format 1 市场索引的关系是？",
            "options": [
              "目录 JSON 用于统计浏览，format 1 索引供桌面端发现页添加",
              "两者完全相同",
              "目录 JSON 可直接用于客户端添加"
            ],
            "correctIndex": 0,
            "factId": "F10",
            "explanation": "官方格式索引与统计浏览用途分开。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "「发现」标签没有出现",
      "cause": "「自定义插件索引」实验性开关未打开。",
      "firstStep": "在插件页「我的」标签左侧的「实验性」分组中开启该开关；关闭它会一并移除发现页与只读工具。",
      "factRefs": [
        "F1",
        "F8"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    },
    {
      "symptom": "管理索引源显示格式违规和 JSON 路径",
      "cause": "索引违反 format 1 规则，如缺少 title、plugins、format 不为 1，或响应非 2xx 与发生重定向。",
      "firstStep": "按提示的 JSON 路径修正文件并重新以 2xx、无重定向方式发布。",
      "factRefs": [
        "F6"
      ],
      "troubleHref": "https://www.agidsh.com/troubleshooting/"
    }
  ],
  "quiz": [
    {
      "question": "DSH 默认内置多少个插件索引源？",
      "answer": "0 个",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "索引顶层 format 字段的固定值是什么？",
      "answer": "1",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "安装前核对来源应重点看哪个界面？",
      "answer": "「安装」打开的确认框",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "参考生成器是否会安装包或运行其代码？",
      "answer": "不会，只下载和读取文件",
      "factRefs": [
        "F7"
      ]
    }
  ],
  "faq": [
    {
      "question": "这两张桌面截图包含账号或工作区信息吗？",
      "answer": "没有。截图从 x=320 起裁剪，去掉了左侧账号头像、昵称与工作区区域，仅保留插件页「我的」与「发现」内容。",
      "factRefs": [
        "F8",
        "F9"
      ]
    },
    {
      "question": "为什么不能在索引 URL 里带用户名密码？",
      "answer": "官方明确索引源 URL 不能包含用户名、密码或 # 片段；同时网络路径上的任何人都能修改 http: 索引中的安装 spec，因此跨不受控网络应使用 https。",
      "factRefs": [
        "F2"
      ]
    }
  ]
};
