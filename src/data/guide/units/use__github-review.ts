import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/github-review",
    "section": "use",
    "slug": "github-review",
    "canonical": "/dsharness-guide/use/github-review/",
    "title": "GitHub 评审会话配置与运行方式",
    "titleTag": "GitHub 评审会话配置与运行方式 - AGIDSH",
    "description": "依据官方评审回调文档与固定版本源码，说明签名密钥生成、实验插件安装、隔离监听端点、拉取请求状态匹配规则、只读评审会话预设与响应语义边界，并列出核对版本与来源。",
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
      "text": "GitHub 评审 overlay 为 dsh web 增加一个签名 GitHub 端点；当已配置仓库的 pull request 从 draft 变为 ready for review 时，规则在该仓库的 Web Workspace 下创建带标题的根 Session 并启动只读评审提示词。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F2",
      "text": "前置条件包括可由 DSH 注册为 Web Workspace 的本地 checkout、通过 DSH_GITHUB_WEBHOOK_SECRET 凭据引用访问的高熵密钥、把单个公共 URL 转发到 loopback 的 TLS 反向代理或 tunnel，以及订阅 Pull requests 事件且 content type 为 application/json 的 GitHub webhook。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F3",
      "text": "overlay 默认使用启动目录作为 Workspace 并监听 127.0.0.1:3081，可通过 DSH_GITHUB_REVIEW_WORKSPACE 与 DSH_GITHUB_WEBHOOK_PORT 覆盖；主 Web UI 与 /api 继续位于端口 3080。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F4",
      "text": "需先安装 @deepseek-ai/dsh-webhook 与 @deepseek-ai/dsh-webhook-github 到 web profile，再用 --patch 指向随适配器发布的 github-review/cordis.yml；两个包不随 CLI 安装，也不出现在官方插件列表中。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F5",
      "text": "overlay 在隔离 realm 中挂载第二个 WebServer，只注册 POST /github，其他路径均返回 404；示例规则模块需从 profile 的安装目录加载以解析该 profile 安装的 peer。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F6",
      "text": "规则只接受来源 primary-github、仓库 deepseek-ai/deepseek-harness、事件 pull_request 与动作 ready_for_review；它把精确 head SHA 与选定 PR 字段传给评审提示词，把 JSON 标为不受信任的元数据，并禁止修改文件、分支、PR 或 GitHub 状态。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F7",
      "text": "Session 请求选择 standard agent preset 与 read-only permission preset；workspacePath 通过 WorkspaceRegistry.create() 规范化，首次匹配交付会在 Workspace 不存在时创建，后续交付复用它；若同一目录被多个 Workspace 使用则请求失败，此时改传 workspaceId 指定具体 Workspace。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F8",
      "text": "HTTP 202 表示签名与 JSON 已被接受、规则调用已在内存中调度；它不表示规则已经匹配，也不表示已创建 Session，HTTP 响应刻意弱于 Agent 结果。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F9",
      "text": "webhook runtime 不存储交付或执行状态；重复交付会运行规则并可能创建另一个 Session，崩溃会丢失尚未接纳提示词的规则调用。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    },
    {
      "id": "F10",
      "text": "webhook 密钥只验证入站 GitHub 数据，不会向规则代码或所创建 Agent 授予出站 GitHub 访问权；run() 是普通受信任 JavaScript，可查询内部策略服务或把仓库映射到不同本地路径。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/github-review.zh.md",
      "sourcePath": "docs/user/guide/github-review.zh.md",
      "blobSha": "8ecb5459150df8afa899748d77eecbbfd85a3141"
    }
  ],
  "quickFacts": [
    {
      "label": "Webhook 监听",
      "value": "127.0.0.1:3081",
      "factRef": "F3"
    },
    {
      "label": "主 Web UI",
      "value": "3080",
      "factRef": "F3"
    },
    {
      "label": "端点",
      "value": "POST /github",
      "factRef": "F5"
    },
    {
      "label": "权限预设",
      "value": "read-only",
      "factRef": "F7"
    },
    {
      "label": "Agent 预设",
      "value": "standard",
      "factRef": "F7"
    },
    {
      "label": "密钥变量",
      "value": "DSH_GITHUB_WEBHOOK_SECRET",
      "factRef": "F2"
    },
    {
      "label": "多 Workspace 同目录",
      "value": "请求改用 workspaceId 指定具体 Workspace",
      "factRef": "F7"
    }
  ],
  "doc": [
    {
      "id": "gh-d1",
      "heading": "安装与暴露端点",
      "conclusionZh": "安装两个实验包后以 --patch 启动，仅把 /github 暴露给 GitHub。",
      "appliesLine": "具备 TLS 反向代理或 tunnel、可注册为 Web Workspace 的本地 checkout。",
      "steps": [
        "生成高熵 DSH_GITHUB_WEBHOOK_SECRET 并在重启后沿用同一值。",
        "执行 dsh plugin --profile web add @deepseek-ai/dsh-webhook @deepseek-ai/dsh-webhook-github。",
        "设置 DSH_GITHUB_REVIEW_WORKSPACE 后以 --patch 指向适配器发布目录中的 cordis.yml，并在代理中只转发 /github。"
      ],
      "boundaries": [
        "包安装与提供 overlay 是两个独立步骤。",
        "不要把规则单独放到 profile 之外的任意目录运行。"
      ],
      "factRefs": [
        "F2",
        "F4",
        "F5"
      ]
    },
    {
      "id": "gh-d2",
      "heading": "规则匹配与权限",
      "conclusionZh": "只有 ready_for_review 动作匹配，评审会话以只读方式运行且 PR 数据按不可信元数据处理。",
      "appliesLine": "来源 primary-github、仓库 deepseek-ai/deepseek-harness 的 Pull requests 交付。",
      "steps": [
        "核对来源、仓库、事件与动作四个条件。",
        "把精确 head SHA 与选定 PR 字段交给评审提示词。",
        "WorkspaceRegistry.create() 创建或复用该仓库的 Web Workspace。"
      ],
      "boundaries": [
        "禁止修改文件、分支、PR 或 GitHub 状态。",
        "webhook 密钥不授予出站 GitHub 访问权。",
        "同一目录被多个 Workspace 使用时，会话请求需改传 workspaceId。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F10"
      ]
    },
    {
      "id": "gh-d3",
      "heading": "交付语义与程序化扩展",
      "conclusionZh": "202 仅说明签名与 JSON 被接受，runtime 不保存交付状态。",
      "appliesLine": "需要对交付做内部策略判断或仓库到路径映射的部署。",
      "steps": [
        "在 run() 中调用内部策略服务并按结果返回 null 或 Session 请求。",
        "用映射表把不同仓库指向不同本地路径。",
        "对重复交付做好可能创建多个 Session 的预期。"
      ],
      "boundaries": [
        "崩溃会丢失尚未接纳提示词的规则调用。",
        "提示词接纳后工作由 Session 日志、persistence、Workspace 与 Agent 生命周期拥有。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10"
      ]
    }
  ],
  "screens": [
    {
      "id": "gh-s1",
      "act": "起",
      "template": "T2",
      "title": "哪些交付会触发评审",
      "summary": "动作与签名两维组合，确定规则是否创建评审会话。",
      "bullets": [
        "仅 ready_for_review 匹配。",
        "签名失败直接拒绝。"
      ],
      "factRefs": [
        "F2",
        "F6"
      ],
      "docAnchor": "gh-d2",
      "body": {
        "title": "交付分诊",
        "controls": [
          {
            "id": "evt",
            "label": "pull_request 动作",
            "options": [
              "ready_for_review",
              "opened"
            ]
          },
          {
            "id": "sig",
            "label": "签名校验",
            "options": [
              "pass",
              "fail"
            ]
          }
        ],
        "rules": [
          {
            "id": "gr1",
            "when": {
              "evt": "ready_for_review",
              "sig": "pass"
            },
            "available": true,
            "resultZh": "规则匹配并创建只读评审 Session，响应 202。",
            "actionZh": "在 Web Workspace 查看评审会话。",
            "factRef": "F6"
          },
          {
            "id": "gr2",
            "when": {
              "evt": "opened",
              "sig": "pass"
            },
            "available": false,
            "resultZh": "动作不满足 ready_for_review，不创建评审 Session。",
            "actionZh": "等待 PR 标记为 ready for review。",
            "factRef": "F6"
          },
          {
            "id": "gr3",
            "when": {
              "evt": "ready_for_review",
              "sig": "fail"
            },
            "available": false,
            "resultZh": "签名校验未通过，交付不被接受。",
            "actionZh": "核对 DSH_GITHUB_WEBHOOK_SECRET 与 GitHub Secret 一致。",
            "factRef": "F2"
          },
          {
            "id": "gr4",
            "when": {
              "evt": "opened",
              "sig": "fail"
            },
            "available": false,
            "resultZh": "签名校验未通过且动作不匹配。",
            "actionZh": "先修正密钥与 content type。",
            "factRef": "F2"
          }
        ]
      }
    },
    {
      "id": "gh-s2",
      "act": "承",
      "template": "T1",
      "title": "签名交付到只读会话",
      "summary": "跟踪从 GitHub 交付到返回 202 的完整链路。",
      "bullets": [
        "第二个 WebServer 只暴露 /github。",
        "工作区经 WorkspaceRegistry.create() 规范化。",
        "202 不保证 Session 已建。"
      ],
      "factRefs": [
        "F5",
        "F7",
        "F8"
      ],
      "docAnchor": "gh-d1",
      "body": {
        "title": "Webhook 评审交付链",
        "initialStateId": "g0",
        "states": [
          {
            "id": "g0",
            "label": "GitHub 发出 pull_request 交付",
            "desc": "application/json 与签名随请求到达。"
          },
          {
            "id": "g1",
            "label": "POST /github 验签",
            "desc": "隔离 realm 中只注册该路由。"
          },
          {
            "id": "g2",
            "label": "规则判断动作",
            "desc": "仅 primary-github 与 ready_for_review 匹配。"
          },
          {
            "id": "g3",
            "label": "创建只读评审 Session",
            "desc": "standard preset 与 read-only preset。"
          },
          {
            "id": "g4",
            "label": "返回 HTTP 202",
            "desc": "签名与 JSON 已接受，规则在内存中调度。"
          }
        ],
        "actions": [
          {
            "id": "ga1",
            "label": "代理转发 /github",
            "from": "g0",
            "to": "g1",
            "noteZh": "其他路径返回 404。",
            "factRef": "F5"
          },
          {
            "id": "ga2",
            "label": "签名与 JSON 校验通过",
            "from": "g1",
            "to": "g2",
            "noteZh": "进入受信任 run()。",
            "factRef": "F8"
          },
          {
            "id": "ga3",
            "label": "四项条件全部匹配",
            "from": "g2",
            "to": "g3",
            "noteZh": "规范化 workspacePath 并创建根 Session。",
            "factRef": "F6"
          },
          {
            "id": "ga4",
            "label": "调度后响应",
            "from": "g3",
            "to": "g4",
            "noteZh": "202 不保证 Session 已创建。",
            "factRef": "F8"
          },
          {
            "id": "ga5",
            "label": "再次收到交付",
            "from": "g4",
            "to": "g0",
            "noteZh": "runtime 不存交付状态，重复交付会重跑规则。",
            "factRef": "F9"
          }
        ],
        "goalStateIds": [
          "g4"
        ]
      }
    },
    {
      "id": "gh-s3",
      "act": "转",
      "template": "T4",
      "title": "交付现场分诊",
      "summary": "区分 202 语义与 peer 解析路径两类常见误判。",
      "bullets": [
        "规则模块须从 profile 安装目录加载。"
      ],
      "factRefs": [
        "F4",
        "F8"
      ],
      "docAnchor": "gh-d3",
      "body": {
        "title": "常见现场分诊",
        "scenarios": [
          {
            "id": "gc1",
            "title": "202 已返回但页面没有评审会话",
            "symptom": "GitHub 显示交付成功，DSH 未见新 Session。",
            "factRef": "F8",
            "options": [
              {
                "label": "检查交付动作是否为 ready_for_review、来源与仓库是否匹配，并检查 rule run 是否返回 null",
                "correct": true,
                "explain": "202 只表示签名与 JSON 被接受，规则可能未匹配。"
              },
              {
                "label": "把 202 当作 Session 创建成功并反复重放同一交付",
                "correct": false,
                "explain": "HTTP 响应刻意弱于 Agent 结果。"
              }
            ]
          },
          {
            "id": "gc2",
            "title": "规则模块报找不到 peer",
            "symptom": "把 cordis.yml 拷贝到 profile 之外后运行失败。",
            "factRef": "F4",
            "options": [
              {
                "label": "从 profile 安装目录加载 --patch，或把示例两文件复制到 $DSH_HOME/profiles/web/github-review/",
                "correct": true,
                "explain": "规则模块需解析该 profile 安装的 peer。"
              },
              {
                "label": "把 peer 包全局安装到系统 Node",
                "correct": false,
                "explain": "官方要求规则模块从 profile 安装目录解析 peer。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "gh-s4",
      "act": "合",
      "template": "Q1",
      "title": "参数与语义复核",
      "summary": "三道题检查端口、预设与 202 边界。",
      "bullets": [
        "以官方 GitHub 评审文档为准。"
      ],
      "factRefs": [
        "F3",
        "F7",
        "F8"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "gh-q1",
            "prompt": "评审 Session 使用哪组预设？",
            "options": [
              "standard agent preset 与 read-only permission preset",
              "ptc 与 danger-full-access",
              "minimal 与 workspace-write"
            ],
            "correctIndex": 0,
            "factId": "F7"
          },
          {
            "id": "gh-q2",
            "prompt": "overlay 监听的 webhook 端口与路由是什么？",
            "options": [
              "127.0.0.1:3081 的 POST /github",
              "3080 的 POST /github",
              "3081 的 GET /api"
            ],
            "correctIndex": 0,
            "factId": "F3"
          },
          {
            "id": "gh-q3",
            "prompt": "HTTP 202 代表什么？",
            "options": [
              "签名与 JSON 已被接受、规则调用已在内存中调度",
              "Session 已创建且评审完成",
              "GitHub 已授予出站访问权"
            ],
            "correctIndex": 0,
            "factId": "F8"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "POST /github 返回 404",
      "cause": "overlay 仅在隔离 realm 注册 /github，且需通过 --patch 启动。",
      "firstStep": "核对 --patch 指向适配器发布目录中的 cordis.yml，并确认代理只转发 /github 到 3081。",
      "factRefs": [
        "F3",
        "F5"
      ]
    },
    {
      "symptom": "GitHub 交付返回 202 却没有评审会话",
      "cause": "202 仅确认签名与 JSON 已被接受，规则可能未匹配。",
      "firstStep": "检查来源 primary-github、仓库、pull_request 事件与 ready_for_review 动作。",
      "factRefs": [
        "F6",
        "F8"
      ]
    },
    {
      "symptom": "评审 Agent 尝试写入文件或 GitHub 状态",
      "cause": "规则配置与权限预设被改动。",
      "firstStep": "恢复 standard agent preset 与 read-only permission preset，并确认 JSON 标为不受信任元数据。",
      "factRefs": [
        "F6",
        "F7"
      ]
    }
  ],
  "quiz": [
    {
      "question": "两个 webhook 包是否随 CLI 安装",
      "answer": "不随 CLI 安装，也不出现在官方插件列表中，需要用 dsh plugin --profile web add 显式安装。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "重复交付会发生什么",
      "answer": "webhook runtime 不存储交付或执行状态，重复交付会运行规则并可能创建另一个 Session。",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "webhook 密钥能否给 Agent 出站访问 GitHub 的权限",
      "answer": "不能，密钥只验证入站 GitHub 数据，出站访问权需另行配置。",
      "factRefs": [
        "F10"
      ]
    },
    {
      "question": "如何按内部策略决定是否创建评审会话",
      "answer": "在 run() 这段受信任 JavaScript 中调用内部策略服务，返回 null 可跳过创建。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "faq": [
    {
      "question": "overlay 默认监听哪个地址与端口？",
      "answer": "127.0.0.1:3081",
      "factRefs": [
        "F3"
      ]
    },
    {
      "question": "规则只接受哪个 pull_request 动作？",
      "answer": "ready_for_review",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "webhook 密钥的作用范围是什么？",
      "answer": "只验证入站 GitHub 数据",
      "factRefs": [
        "F10"
      ]
    }
  ]
};
