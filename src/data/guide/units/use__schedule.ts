import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/schedule",
    "section": "use",
    "slug": "schedule",
    "canonical": "/dsharness-guide/use/schedule/",
    "title": "定时提醒创建与投递触发条件",
    "titleTag": "DeepSeek Harness 定时提醒创建与投递触发条件（0.4.1-alpha.1） - AGIDSH",
    "description": "结合官方 schedule 文档与 0.4.0-rc.2 实机界面，说明自动化任务创建、八类重复周期、宿主运行前提、收件箱投递与至少一次语义，并对照 0.4.1-alpha.1 的提醒工具分布与 Workspace 归属。",
    "level": "B",
    "sectionTitleZh": "日常使用",
    "baselineKeys": [
      "desktop-0.4.0-rc.2",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "发布的 Web profile（含桌面客户端）自带宿主 Schedule 服务与侧栏「自动化任务」页面；投递创建的新会话使用当前对话的 preset，并从当前对话所属 Workspace 开始，当前对话不属于任何 Workspace 时从其起始目录开始；请模型创建或管理提醒前需先配置好模型 provider。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F2",
      "text": "提醒工具只对 standard（传统）与 ptc（智能体）两个 preset 声明，提供 schedule_create、schedule_list、schedule_view、schedule_edit 四个工具与时钟上下文；minimal（极简）和 chat（聊天）两者都不声明，被委派 subagent 虽能看到这四个工具但每次调用都会被拒绝。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F3",
      "text": "桌面端 0.4.0-rc.2 自动化任务页顶部状态页签为「已开启」（默认选中）、「已暂停」、「已结束」、「全部」，右上角有「+ 新建」按钮，下方是「搜索自动化任务」搜索框；本机核对时列表为空，显示空态引导与新建入口。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "0f0a792c1dee491de6c4d2bdba38d0cbac42b49e",
      "imageKey": "schedule-page-tabs"
    },
    {
      "id": "F4",
      "text": "桌面端 0.4.0-rc.2「+ 新建」下拉菜单两项为「在会话中创建」和「手动创建」；点「在会话中创建」会在当前或最近使用的工作区打开新会话让你请模型建任务，点「手动创建」打开右侧编辑抽屉。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "0f0a792c1dee491de6c4d2bdba38d0cbac42b49e",
      "imageKey": "schedule-new-menu"
    },
    {
      "id": "F5",
      "text": "0.4.0-rc.2 实机手动创建抽屉字段为「名称」「内容」、「运行位置」下的「会话」（默认「新建并复用」）与「工作区」、运行时间里的「重复」（默认「仅一次」，日期为当天，时间约为当前时间之后，时区默认系统时区 UTC+08:00）；名称或内容为空时「创建」按钮置灰，点「取消」直接关抽屉不建任务。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "0f0a792c1dee491de6c4d2bdba38d0cbac42b49e",
      "imageKey": "schedule-manual-form"
    },
    {
      "id": "F6",
      "text": "0.4.0-rc.2 实机「会话」下拉只有两项：「新建并复用」（说明「首次运行时创建，之后沿用这个会话」）与「每次新建」（说明「每次运行都创建独立会话」）。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "0f0a792c1dee491de6c4d2bdba38d0cbac42b49e",
      "imageKey": "schedule-target-menu"
    },
    {
      "id": "F7",
      "text": "0.4.0-rc.2 实机「重复」下拉共 8 个选项：每周、周一至周五、每天、每 N 小时、每 N 分钟、每月、仅一次（当前勾选）、自定义（按菜单自上而下顺序）；选每月且指定 1–31 号时，某月没有该日期（如 2 月无 31 号）会在该月最后一天运行。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "0f0a792c1dee491de6c4d2bdba38d0cbac42b49e",
      "imageKey": "schedule-repeat-menu"
    },
    {
      "id": "F8",
      "text": "定时任务持久化存储位置：JSON 存储后端下写入 $DSH_HOME/storages/schedule.json（领域版本 v3、兼容 v1 与 v2）；SQLite 后端写入 u_schedule_tasks 表。新建目标可带 create.destination：workspace（带 workspaceId，同时决定新会话起始位置与归属 Workspace）、directory（带 cwd，不属于任何 Workspace）或 default（Host 项目目录）；v3 之前写入的行没有 destination，其 cwd 指代当时注册的 Workspace。v3 写入后 v1 与 v2 程序拒绝该存储。宿主重启后任务仍在，但宿主必须处于运行状态才会投递。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/schedule/schedule/README.zh.md",
      "sourcePath": "packages/schedule/schedule/README.zh.md",
      "blobSha": "b852401967d2330d1c31d2ab2407d421c39d008e"
    },
    {
      "id": "F9",
      "text": "宿主关闭期间调度停止；再次启动时检查存储任务：投递逾期的一次性提醒，对重复任务只投递最近一次错过的发生时点（不逐次补发所有漏掉的历史时点）；延迟投递不推迟下一次计划投递。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F10",
      "text": "投递间隔与并行限制：同一提醒相邻投递至少相隔 1 分钟（从上次计划时间或上次「立即执行」算）；每次新建会话（new 目标）默认最小运行间隔为 60 秒（newSessionIntervalSeconds 默认 60、范围 60–604800），且各次运行可并行执行、无并发上限；投递到同一复用会话的任务则共用执行槽直到 Agent 空闲。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/schedule/schedule/README.zh.md",
      "sourcePath": "packages/schedule/schedule/README.zh.md",
      "blobSha": "b852401967d2330d1c31d2ab2407d421c39d008e"
    },
    {
      "id": "F11",
      "text": "生命周期与状态流转：一次性任务在指令持久写入对话收件箱后变为「已结束」；重复任务在规则最后一个发生时点后结束；已暂停与已结束不再安排投递，但可通过详情「恢复任务」（仅暂停态）或「立即执行」（已暂停、已结束也可立即执行且保留原下次计划）处理；会话顶部时钟图标消失只说明无活动任务，不代表任务已删除。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F12",
      "text": "「任务运行记录」与「已保存投递」只确认指令已持久化到对话收件箱，不代表模型已执行完成：投递语义为至少一次（不保证恰好一次），收件箱写入后若崩溃或任务写入失败可能重复投递；关闭宿主会丢弃仍在对话收件箱中等待的消息，其已保存记录仍保留但模型收不到。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F13",
      "text": "运行记录保留与展示上限：详情中「任务运行记录」每次加载最新 20 条已保存记录（分页「加载更多」），只展示接收该投递的对话可用时打开它的入口与保存时指令快照；默认保留策略为 deliveryHistoryDays 30 天、deliveryHistoryRecords 每任务最新 200 条（有效范围分别为 1–3650 天、1–10000 条）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/schedule/schedule/README.zh.md",
      "sourcePath": "packages/schedule/schedule/README.zh.md",
      "blobSha": "b852401967d2330d1c31d2ab2407d421c39d008e"
    },
    {
      "id": "F14",
      "text": "编辑与删除规则：修改名称、内容、会话、工作区或运行时间先存在本地草稿，需点「保存修改」才提交（有未保存草稿时不能暂停、恢复、立即执行或删除），保留任务 id 与投递记录；规则改变后已结束任务重新变活动、已暂停保持暂停；Workspace 不变时保留已存储 preset，改换 Workspace 后使用默认 preset；删除任务会移除其已保存发送记录并停止未来投递，但不删除关联对话也不撤回已进入对话队列的消息。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F15",
      "text": "投递目标所属的 Workspace 被删除后，这条提醒的投递会失败，直到在任务编辑器里另选一个 Workspace；提醒有所属 Workspace 时，投递创建的对话属于该 Workspace，并以提醒名称作为标题（每次新建时标题还写出规则所用时区下的启动时间）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "windows",
        "macos",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638"
    },
    {
      "id": "F16",
      "text": "调度生命周期细节：Schedule 在操作进入宿主 FIFO 时登记为 fiber task，卸载时先停止接受新工作、等已入队操作完成，再释放 Session-controller 子插件并停止运行时；调用方 fiber.isDisposed 为真时 submit 以 FiberError 的 DISPOSED 错误码拒绝（旧行为为 INACTIVE_EFFECT）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "windows",
        "macos",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/schedule/schedule/README.zh.md",
      "sourcePath": "packages/schedule/schedule/README.zh.md",
      "blobSha": "b852401967d2330d1c31d2ab2407d421c39d008e"
    },
    {
      "id": "F17",
      "text": "0.4.1-alpha.1 实机（Web 界面）：自动化任务页空状态在「没有已开启的自动化任务」与「新建自动化任务」按钮下方新增「推荐」区，列出 8 个模板：每日简报（工作日 9:00）、每周回顾（周五 16:00）、Issue 扫描（工作日 10:00）、插件兼容检查（每天 10:00）、主题和论文追踪（每天 9:00）、分支和 worktree 清理（周五 17:00）、天气和出行（每天 7:30）、一周运动计划（周日 20:00）。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638",
      "imageKey": "alpha-schedule-recommend"
    },
    {
      "id": "F18",
      "text": "0.4.1-alpha.1 实机（Web 界面）：手动创建抽屉字段为名称、内容、运行位置（会话，默认新建并复用）与工作区、运行时间（重复默认仅一次、日期为当天、时区 UTC+08:00），「重复」下拉 8 项顺序为每周、周一至周五、每天、每 N 小时、每 N 分钟、每月、仅一次（勾选）、自定义，与 0.4.0-rc.2 一致。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/schedule.zh.md",
      "sourcePath": "docs/user/guide/schedule.zh.md",
      "blobSha": "32651c90ec27a0efd2d9d49f9d86e39e56065638",
      "imageKey": "alpha-schedule-repeat"
    }
  ],
  "quickFacts": [
    {
      "label": "页面入口",
      "value": "桌面左侧边栏「自动化任务」页，右上「+ 新建」",
      "factRef": "F4"
    },
    {
      "label": "支持预设",
      "value": "standard 与 ptc 有 4 个提醒工具；chat 与 minimal 没有",
      "factRef": "F2"
    },
    {
      "label": "会话 UI 文案",
      "value": "新建并复用（默认）或每次新建；「会话」下拉两项",
      "factRef": "F6"
    },
    {
      "label": "重复周期 8 项",
      "value": "仅一次、每周、周一至周五、每天、每 N 小时、每 N 分钟、每月、自定义",
      "factRef": "F7"
    },
    {
      "label": "宿主必须运行",
      "value": "关窗口进托盘仍可触发；完全退出桌面端即停止调度",
      "factRef": "F9"
    },
    {
      "label": "重启补发口径",
      "value": "一次性补发逾期任务；重复任务只补最近一次错过的时点",
      "factRef": "F9"
    },
    {
      "label": "记录含义",
      "value": "投递记录 = 消息已进对话收件箱，不等于模型已执行完",
      "factRef": "F12"
    },
    {
      "label": "工作区归属",
      "value": "新建目标按 Workspace、目录或宿主默认定位；Workspace 删除后投递失败直到另选",
      "factRef": "F15"
    },
    {
      "label": "工作区归属",
      "value": "新建目标按 Workspace、目录或宿主默认定位；Workspace 删除后投递失败直到另选",
      "factRef": "F15"
    },
    {
      "label": "工作区归属",
      "value": "新建目标按 Workspace、目录或宿主默认定位；Workspace 删除后投递失败直到另选",
      "factRef": "F15"
    }
  ],
  "doc": [
    {
      "id": "presets-and-create-paths",
      "heading": "哪些模式能请模型建提醒，以及两条创建路径",
      "conclusionZh": "想让模型调用提醒工具建任务，会话需使用传统模式（standard）或智能体模式（ptc）；不想消耗模型请求就用手动创建。",
      "appliesLine": "适用：桌面客户端与 Web UI · 0.4.1-alpha.1 官方 schedule 文档",
      "steps": [
        "路径一（请模型建）：在传统模式或智能体模式会话里直接说清时间、时区、重复频率、执行指令和投递位置，例如「每个工作日 Asia/Shanghai 09:00 提醒我检查构建，用新建并复用」。",
        "模型创建后回复下方会出现提醒卡片（显示名称与频率），点「打开」可在右侧栏查看详情；发现频率被建成了「仅一次」就当场让它改。",
        "路径二（手动建）：点左侧栏「自动化任务」，点右上「+ 新建」下拉选择「手动创建」（若无任务也可点页面中间的「新建自动化任务」按钮）。0.4.1-alpha.1 Web 界面空状态在该按钮下方另有「推荐」区，列出每日简报、每周回顾、Issue 扫描、插件兼容检查、主题和论文追踪、分支和 worktree 清理、天气和出行、一周运动计划 8 个模板。",
        "点「在会话中创建」的效果：在当前或最近使用的工作区打开一个新会话，你在里面用自然语言请模型创建该任务。"
      ],
      "boundaries": [
        "请求模型创建前必须先配好模型 provider（API 凭据或登录），否则模型无法发起工具调用。",
        "子代理（subagent）能看到 schedule_* 工具但调用都会被拒绝：不要把建提醒的任务委派给子代理。",
        "投递创建的新会话从当前对话所属 Workspace 开始，不属于任何 Workspace 时用起始目录。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4",
        "F17"
      ],
      "images": [
        {
          "imageKey": "schedule-new-menu",
          "alt": "自动化任务页右上角新建按钮展开在会话中创建和手动创建菜单"
        }
      ],
      "relatedUrl": "/dsharness-guide/use/modes-permissions/"
    },
    {
      "id": "manual-form-fields",
      "heading": "手动创建表单逐项说明与实机默认状态",
      "conclusionZh": "手动表单把名称、内容、会话、工作区与运行时间拆成显式字段，名称和内容都非空才能点「创建」。",
      "appliesLine": "适用：自动化任务页手动创建抽屉 · 0.4.0-rc.2 实机截图与 0.4.1-alpha.1 实机（Web 界面）",
      "steps": [
        "填「名称」：必填且去首尾空白后最长 120 字符；填「内容」：必填非空，写清楚要模型执行什么指令。",
        "在「运行位置」下选「会话」：默认「新建并复用」（第一次运行创建会话，以后复用），也可选「每次新建」（每次独立新会话）。",
        "核对「工作区」：决定新建会话使用哪个已注册工作区的目录；无工作区时显示「未分组」并使用宿主项目目录；新会话默认使用默认 preset（若工作区不变，模型创建的既有任务改规则保留已存 preset）。",
        "核对「运行时间」里的「重复」与「时区」：默认「仅一次」且时间为约一小时后（浏览器时区），时区下拉默认系统时区（本机显示 UTC+08:00），支持搜索 UTC 偏移、IANA 标识或城市名；确认无误点「创建」，不建点「取消」。"
      ],
      "boundaries": [
        "「运行位置」下的「会话」默认「新建并复用」；工作区改变时新会话使用默认 preset。",
        "日期和时间必须在未来（对一次性任务），否则宿主拒绝创建并在表单内保留输入说明原因。",
        "Workspace 被删除后任务投递失败，需在编辑器另选工作区；新会话归该 Workspace，改换后使用默认 preset。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F15",
        "F18"
      ],
      "images": [
        {
          "imageKey": "schedule-manual-form",
          "alt": "桌面手动创建自动化任务表单完整字段与默认重复选项"
        },
        {
          "imageKey": "alpha-schedule-repeat",
          "alt": "0.4.1-alpha.1 Web 界面手动创建抽屉与重复下拉 8 个选项"
        }
      ]
    },
    {
      "id": "recurrence-and-target-rules",
      "heading": "八种重复周期与投递频率限制",
      "conclusionZh": "周期规则按 IANA 时区本地钟表时间或固定间隔运行，投递间隔有下限约束，错过漏发在重启后只补最近一笔。",
      "appliesLine": "适用：重复规则与时区 · 官方 schedule 文档与包 README",
      "steps": [
        "仅一次：指定日期、时分秒与时区，运行一次后结束（不会变成重复任务）。",
        "每 N 分钟 / 每 N 小时：间隔至少 1，从保存任务所在的分钟起算；每天：间隔天数加时间（时/分两列）。",
        "每周 / 周一至周五：设置间隔周数并选星期（周一至周五一次选中五天）；每月：设置间隔月数和 1–31 日（无该日的月份落到最后一天）。",
        "自定义：写规则文本（模型工具走有界 RFC 5545 RRULE；Web/桌面自定义编辑器也接受带显式时区的五字段 Cron），其他选项表达不了的已有规则也会以「自定义」打开。"
      ],
      "boundaries": [
        "夏令时切换：IANA 时区下不存在的本地时间跳过，重复出现的本地时间取较早时刻。",
        "复用目标距上次触发至少间隔 1 分钟；新建会话目标最小间隔 60–604800 秒，可并行运行。",
        "新建目标的 create.destination 分 workspace、directory 与 default；v3 前按目录指代 Workspace 的行在首次投递扫描时改写。"
      ],
      "factRefs": [
        "F7",
        "F8",
        "F9",
        "F10"
      ],
      "images": [
        {
          "imageKey": "schedule-repeat-menu",
          "alt": "重复下拉展开的八项周期选项"
        }
      ]
    },
    {
      "id": "host-running-and-delivery",
      "heading": "宿主运行前提、重启补发与「至少一次」语义",
      "conclusionZh": "定时任务只在宿主进程运行时触发；投递记录确认消息已持久进入对话收件箱，不是任务执行完毕证明。",
      "appliesLine": "适用：桌面客户端后台与 CLI 宿主 · 重要边界",
      "steps": [
        "想让它按时跑：桌面端可以点窗口 × 关窗进托盘（Host 继续驻留），但不能彻底退出「DeepSeek Harness」进程。",
        "如果完全退出了 Host（关机、退出应用）：这段时间调度停止；下次启动时会补投逾期的一次性提醒，重复任务只补最近一次错过的时点，中间漏掉的日期不会依次重放。",
        "如果目标会话当时未打开：提醒仍保存在存储里，到期时宿主恢复或创建目标 Session 并排入 follow-up（排队消息），不打断该会话正在进行的轮次。",
        "看执行结果请打开「关联会话」或「最近运行会话」里的对话本身；「任务运行记录」列表只证明消息写入收件箱（保存顺序从新到旧，时钟回拨也不乱序）。"
      ],
      "boundaries": [
        "至少一次而非恰好一次：进程在收件箱持久化后崩溃，恢复后可能重复投递同一指令。",
        "关闭宿主会丢弃仍躺在收件箱里没被消费的排队消息：已保存投递记录还在，但模型不会收到它，也不会重发。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F12",
        "F13",
        "F16"
      ]
    },
    {
      "id": "manage-edit-pause-delete",
      "heading": "查看、立即执行、暂停、修改与删除的边界",
      "conclusionZh": "管理操作跨会话汇总在自动化任务页；立即执行不挪动原定下次计划，删除任务不动历史对话本身。",
      "appliesLine": "适用：自动化任务管理 · 官方文档核对",
      "steps": [
        "筛选与搜索：用顶部「已开启 / 已暂停 / 已结束 / 全部」过滤（已开启与已暂停任务排在前，行按下次计划时间排序），按任务名称、指令或所属对话 id 搜索。",
        "立即执行：打开任务详情，在「自动化任务操作」菜单选「立即执行」；已暂停或已结束任务也能这样投递一次且保留原计划，但刚投递后的最小间隔内该按钮禁用（悬停可看到恢复时间）。",
        "修改任务：在详情里直接改字段，底部出现「有未保存的修改」和「放弃 / 保存修改」；改完记得点保存，只有时间规则实际变化时才提交新规则。若提示「任务已在其他位置更新」，可点「保留修改并复核」或「放弃」。",
        "暂停、恢复与删除：「暂停任务」停掉后续投递；「恢复任务」重排下一次未来时点；「删除任务」经确认后连同已保存投递历史一起删掉，但保留目标对话和已经进入对话队列的消息。"
      ],
      "boundaries": [
        "有未保存草稿时，暂停、恢复、立即执行和删除按钮都需先保存或放弃草稿才能用。",
        "目标对话已归档、不可用或正在投递时，部分操作会被禁用；每次新建会话任务不因此整体禁用。"
      ],
      "factRefs": [
        "F3",
        "F11",
        "F13",
        "F14"
      ]
    }
  ],
  "screens": [
    {
      "id": "sch-q1-presets",
      "act": "起",
      "template": "Q1",
      "title": "先判断当前模式能不能建提醒",
      "summary": "核对四个提醒工具在智能体、聊天、传统、极简中的分布。",
      "bullets": [
        "两种模式带工具",
        "聊天与极简不带"
      ],
      "factRefs": [
        "F2"
      ],
      "docAnchor": "presets-and-create-paths",
      "body": {
        "questions": [
          {
            "id": "sch-q1-a",
            "prompt": "你在「聊天模式」会话里请模型创建一个每天早上的定时提醒，结果会怎样？",
            "options": [
              "模型调用 schedule_create 成功",
              "聊天模式没有声明 schedule_* 工具与模型时钟上下文，模型无法通过这四个工具建提醒",
              "自动切换到极简模式去建"
            ],
            "correctIndex": 1,
            "factId": "F2",
            "explanation": "官方明确 standard 与 ptc 才声明这四个工具与时钟上下文，chat 与 minimal 不声明。"
          },
          {
            "id": "sch-q1-b",
            "prompt": "被委派出去的子代理（subagent）尝试调用 schedule_list 查看你的定时任务，结果如何？",
            "options": [
              "返回全部任务",
              "每次调用都会被工具拒绝",
              "只能看到它自己建的"
            ],
            "correctIndex": 1,
            "factId": "F2",
            "explanation": "subagent 能看到四个工具但每个工具都拒绝来自 subagent 的调用。"
          }
        ]
      }
    },
    {
      "id": "sch-t5-form-spots",
      "act": "承",
      "template": "T5",
      "title": "手动创建抽屉界面热点",
      "summary": "在 0.4.0-rc.2 表单截图上定位各字段与默认值。",
      "bullets": [
        "字段与 0.4.1 官方文档一致",
        "截图来自 0.4.0-rc.2 实机"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7"
      ],
      "docAnchor": "manual-form-fields",
      "body": {
        "imageKey": "schedule-manual-form",
        "alt": "手动创建自动化任务抽屉界面热点图",
        "points": [
          {
            "id": "sch-p1",
            "n": 1,
            "label": "名称与内容",
            "x": 50,
            "y": 12,
            "text": "名称去空白后最多 120 字符，内容不能为空；空表单时「创建」按钮置灰。",
            "factRef": "F5"
          },
          {
            "id": "sch-p2",
            "n": 2,
            "label": "任务内容",
            "x": 50,
            "y": 22,
            "text": "写清每次投递给模型的指令（例如汇总清单并附链接），保存草稿后仍可改。",
            "factRef": "F5"
          },
          {
            "id": "sch-p3",
            "n": 3,
            "label": "会话下拉",
            "x": 68,
            "y": 40,
            "text": "默认「新建并复用」，另一项「每次新建」；决定到期时复用同一会话还是每次开新会话。",
            "factRef": "F6"
          },
          {
            "id": "sch-p4",
            "n": 4,
            "label": "工作区",
            "x": 68,
            "y": 47,
            "text": "决定新建会话使用哪个已注册工作区的目录；工作区改变时新会话使用默认 preset。",
            "factRef": "F5"
          },
          {
            "id": "sch-p5",
            "n": 5,
            "label": "重复与时区",
            "x": 30,
            "y": 65,
            "text": "默认「仅一次」、日期为当天、时区为系统时区（本机 UTC+08:00）；重复下拉共 8 项。",
            "factRef": "F7"
          },
          {
            "id": "sch-p6",
            "n": 6,
            "label": "取消与创建",
            "x": 80,
            "y": 96,
            "text": "名称或内容为空时「创建」置灰；点「取消」关抽屉不建任务（本机实测未创建任何任务）。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "sch-t2-delivery-choose",
      "act": "承",
      "template": "T2",
      "title": "按任务场景选会话位置与模式",
      "summary": "选择是否需要延续上下文与执行频率，查看投递目标行为与限制。",
      "bullets": [
        "区分复用与每次新建",
        "最小间隔约束可见"
      ],
      "factRefs": [
        "F6",
        "F10",
        "F11"
      ],
      "docAnchor": "recurrence-and-target-rules",
      "body": {
        "controls": [
          {
            "id": "goal",
            "label": "任务使用目的",
            "options": [
              "digest",
              "chat-followup",
              "parallel-clean"
            ]
          },
          {
            "id": "target",
            "label": "考虑的会话位置",
            "options": [
              "reuse",
              "each-new",
              "existing"
            ]
          }
        ],
        "rules": [
          {
            "id": "sch-r-reuse-ok",
            "when": {
              "target": "reuse"
            },
            "available": true,
            "resultZh": "新建并复用：首次投递创建一个以提醒命名的会话，后续沿用该会话；提醒有所属 Workspace 时新会话归属该 Workspace；运行记录里显示「最近运行会话」。",
            "actionZh": "首次运行前详情里关联会话显示「待创建」，首跑后才可点击打开。",
            "factRef": "F6"
          },
          {
            "id": "sch-r-new-ok",
            "when": {
              "target": "each-new",
              "goal": "digest"
            },
            "available": true,
            "resultZh": "每次新建可用于互不依赖的摘要：各次历史独立，不携带上次投递上下文；新会话从当前对话的 Workspace 开始（无 Workspace 时用起始目录）。",
            "actionZh": "新会话标题会附带规则时区下的启动时间；单次新建任务默认最小间隔 60 秒。",
            "factRef": "F10"
          },
          {
            "id": "sch-r-new-busy",
            "when": {
              "target": "each-new",
              "goal": "parallel-clean"
            },
            "available": true,
            "resultZh": "每次新建的运行可以并行执行（无并发上限），但受最小投递间隔约束（默认 60 秒，newSessionIntervalSeconds 可调范围 60–604800）。",
            "actionZh": "把间隔设在合理范围，避免高频任务堆积消耗 API 额度。",
            "factRef": "F10"
          },
          {
            "id": "sch-r-existing",
            "when": {
              "target": "existing"
            },
            "available": true,
            "resultZh": "投递到已有会话：相邻投递至少相隔 1 分钟，同一复用会话共用执行槽直到 Agent 空闲；若会话已归档，投递会被拒绝但任务详情与删除仍可用。",
            "actionZh": "归档目标会话前先在详情里留意归档状态说明，或改用其他会话位置。",
            "factRef": "F11"
          }
        ],
        "optionLabels": {
          "digest": "定期独立摘要（如每天早上汇总资讯）",
          "chat-followup": "紧跟着当前项目对话上下文追问",
          "parallel-clean": "高频独立检查（关注最小间隔）",
          "reuse": "新建并复用（首跑建会话后沿用）",
          "each-new": "每次新建（每跑建独立会话）",
          "existing": "投递到当前/指定已有会话"
        }
      }
    },
    {
      "id": "sch-t3-state-sort",
      "act": "承",
      "template": "T3",
      "title": "任务状态与界面元素归类",
      "summary": "分清「已开启」「已暂停」「已结束」与不再显示的时钟图标。",
      "bullets": [
        "时钟消失不等于删除",
        "立即执行保留原计划"
      ],
      "factRefs": [
        "F11",
        "F14"
      ],
      "docAnchor": "manage-edit-pause-delete",
      "body": {
        "groups": [
          {
            "id": "active",
            "label": "已开启（参与调度）"
          },
          {
            "id": "paused",
            "label": "已暂停（停止后续定时投递）"
          },
          {
            "id": "ended",
            "label": "已结束（到期结束）"
          }
        ],
        "items": [
          {
            "id": "sch-i1",
            "label": "「仅一次」任务持久写入收件箱后的状态",
            "groupId": "ended"
          },
          {
            "id": "sch-i2",
            "label": "详情点「恢复任务」后的原暂停任务状态",
            "groupId": "active"
          },
          {
            "id": "sch-i3",
            "label": "重复规则走到最后一个发生时点后的状态",
            "groupId": "ended"
          },
          {
            "id": "sch-i4",
            "label": "详情点「暂停任务」后的状态",
            "groupId": "paused"
          },
          {
            "id": "sch-i5",
            "label": "会话顶部提醒时钟图标与行标识只显示哪类任务",
            "groupId": "active"
          },
          {
            "id": "sch-i6",
            "label": "改时间规则并保存后重新变为活动的前已结束任务",
            "groupId": "active"
          },
          {
            "id": "sch-i7",
            "label": "改其他字段规则保存后仍保持暂停的原暂停任务",
            "groupId": "paused"
          }
        ]
      }
    },
    {
      "id": "sch-t4-offline-trouble",
      "act": "转",
      "template": "T4",
      "title": "没按时收到提醒怎么查",
      "summary": "四种「提醒好像没触发」的常见误判，选出正确核对动作。",
      "bullets": [
        "先确认宿主是否运行",
        "分清收件箱与执行结果"
      ],
      "factRefs": [
        "F9",
        "F11",
        "F12",
        "F13"
      ],
      "docAnchor": "host-running-and-delivery",
      "body": {
        "scenarios": [
          {
            "id": "sch-s1",
            "title": "情形一：下班关机，第二天开机发现昨晚的每小时提醒没跑 8 次",
            "symptom": "重复提醒在关机期间错过了多个时点。",
            "factRef": "F9",
            "options": [
              {
                "label": "这是预期行为：宿主关机时停止调度，重启后重复任务只投递最近一次错过的时点",
                "correct": true,
                "explain": "官方明确重启后重复任务只发送最近一次错过发生时点，不逐次补发全部漏项。"
              },
              {
                "label": "立刻反复点十次「立即执行」把昨晚的全补回来",
                "correct": false,
                "explain": "相邻投递受最小间隔限制，且连续投递会排队刷屏。"
              }
            ]
          },
          {
            "id": "sch-s2",
            "title": "情形二：会话顶部的时钟图标不见了，以为任务被删掉",
            "symptom": "刚过了自动提醒时间，会话顶部不再显示提醒时钟。",
            "factRef": "F11",
            "options": [
              {
                "label": "去自动化任务页把状态过滤切到「全部」或「已结束」查它是否已完成结束",
                "correct": true,
                "explain": "时钟与悬浮列表只显示活动任务，一次性任务投递完就变已结束但保留到手动删除。"
              },
              {
                "label": "重新建一个同名提醒（可能因此出现两条）",
                "correct": false,
                "explain": "旧任务若只是暂停或结束仍保留在列表里，重复建会产生多份。"
              }
            ]
          },
          {
            "id": "sch-s3",
            "title": "情形三：「任务运行记录」里有已保存记录，但对话里看不到模型回答",
            "symptom": "记录显示某个时间已投递，目标对话里却没有产出。",
            "factRef": "F12",
            "options": [
              {
                "label": "理解记录只证明消息已持久写入收件箱（不代表模型跑完），并检查宿主是否随后关闭丢弃了队列消息",
                "correct": true,
                "explain": "关闭宿主会丢弃仍在收件箱中等待的消息，已保存记录保留但模型收不到。"
              },
              {
                "label": "认定运行记录就是模型执行成功日志",
                "correct": false,
                "explain": "官方明确这些记录不描述模型执行结果。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "sch-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "最后核对持久化与管理边界",
      "summary": "确认存储位置、运行记录上限和删除影响范围。",
      "bullets": [
        "存储位置明确",
        "删除保留对话"
      ],
      "factRefs": [
        "F8",
        "F13",
        "F14"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "sch-fq1",
            "prompt": "JSON 存储后端下，定时任务持久化保存在哪个文件里？",
            "options": [
              "$DSH_HOME/storages/schedule.json",
              "安装目录下的 package.json",
              "浏览器 localStorage"
            ],
            "correctIndex": 0,
            "factId": "F8",
            "explanation": "Schedule 领域 v3 存储在 $DSH_HOME/storages/schedule.json，兼容 v1 与 v2，重启保留。"
          },
          {
            "id": "sch-fq2",
            "prompt": "默认配置下，每个任务最多保留多少条投递回执、保留多少天？",
            "options": [
              "只保留 1 条",
              "最新 200 条、30 天窗口（可配置范围分别为 1–10000 条、1–3650 天）",
              "永久无限保留不清理"
            ],
            "correctIndex": 1,
            "factId": "F13",
            "explanation": "官方默认 deliveryHistoryRecords=200、deliveryHistoryDays=30，最近一条始终保留。"
          },
          {
            "id": "sch-fq3",
            "prompt": "删除一条定时任务会不会把它创建过的会话对话一起删掉？",
            "options": [
              "会连同对话和消息全部删除",
              "不会删除对话，也不会撤回已进入队列的消息，但会移除该任务及其已保存投递记录",
              "会把整个工作区清空"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "官方明确删除只移除任务与已保存发送记录、停止未来投递。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "在聊天模式或极简模式请模型建提醒没反应",
      "cause": "chat 与 minimal preset 不声明 schedule_* 四个工具和时钟上下文，模型没有对应工具可用。",
      "firstStep": "新建一个「传统模式」或「智能体模式」会话，再请模型创建提醒，或改用自动化任务页「手动创建」。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F2"
      ]
    },
    {
      "symptom": "重启桌面端后漏掉的定时任务没有全部重跑",
      "cause": "宿主只在运行期间调度；重启后一次性任务补投逾期的一次，重复任务只补最近一次错过的时点。",
      "firstStep": "确认任务在「全部」列表中的下次计划时间已正确推到未来时点，无需手工补跑历史所有时点。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F9"
      ]
    },
    {
      "symptom": "手动创建时「创建」按钮一直灰色点不动",
      "cause": "「名称」或「内容」为空，或一次性任务日期时间不在未来。",
      "firstStep": "补齐名称与指令，把日期时间调到当前时间之后并确认时区选择无误。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F5"
      ]
    },
    {
      "symptom": "改了任务字段后没生效、按钮也锁住了",
      "cause": "编辑只改本地草稿且未点「保存修改」，或任务在其他位置被更新触发版本冲突。",
      "firstStep": "在详情底部点「保存修改」提交（或点「放弃」恢复已存值）；提示已在别处更新时复核后再保存。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F14"
      ]
    },
    {
      "symptom": "删掉某个工作区后，指向它的定时任务不再触发",
      "cause": "提醒的所属 Workspace 被删除，投递目标不可用，投递失败。",
      "firstStep": "打开任务编辑器另选一个 Workspace 并点「保存修改」，下次投递才会恢复。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F15"
      ]
    }
  ],
  "quiz": [
    {
      "question": "哪两个内置 preset 默认带 schedule_create、schedule_list、schedule_view、schedule_edit 四个提醒工具？",
      "answer": "传统模式（standard）与智能体模式（ptc）。极简（minimal）与聊天（chat）不声明这些工具和时钟上下文。",
      "factRefs": [
        "F2"
      ]
    },
    {
      "question": "桌面端关掉主窗口（进系统托盘）和完全退出 DeepSeek Harness，对定时提醒分别有什么影响？",
      "answer": "关窗默认只隐藏窗口，Host 驻留运行，提醒照常触发；完全退出 Host 后调度停止，直到下次启动时按逾期规则补投。",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "「任务运行记录」里出现一条已保存投递，能证明模型已经把指令执行完了吗？",
      "answer": "不能。记录只确认指令已持久化到目标对话收件箱，属于至少一次投递语义，不描述模型执行结果；执行结果要打开对应会话查看。",
      "factRefs": [
        "F12",
        "F13"
      ]
    },
    {
      "question": "为什么「每次新建」的提醒在各次运行记录里看不到上一次的聊天上下文？",
      "answer": "每次投递都创建独立新会话，其历史不包含之前的任何投递；新会话使用当前对话的 preset 并从其所属 Workspace 开始（不属于任何 Workspace 时用起始目录），在首条请求里发送自己的系统提示词。",
      "factRefs": [
        "F6",
        "F10",
        "F1"
      ]
    }
  ],
  "faq": [
    {
      "question": "本页有没有在本机桌面端真的创建一条定时任务让它触发？",
      "answer": "没有。本机在真实桌面 0.4.0-rc.2 上打开并核对了自动化任务列表页、「+ 新建」菜单、手动创建表单及会话与重复下拉截图，最后点击「取消」关闭抽屉（核实任务列表仍为空，没有留下测试任务）。投递与重启补发行为引用固定 commit 官方 schedule 文档与包 README；提醒工具分布与 Workspace 归属规则按 0.4.1-alpha.1 官方文档更新。另在 npm 安装的 0.4.1-alpha.1 Web 界面核对了自动化任务空状态新增的 8 个「推荐」模板与手动创建抽屉（重复下拉 8 项与 0.4.0-rc.2 一致），同样点「取消」未创建任务。",
      "factRefs": [
        "F3",
        "F5"
      ]
    },
    {
      "question": "「会话」下拉里的「新建并复用」与「每次新建」分别是什么含义？",
      "answer": "「新建并复用」在首次运行时创建会话，之后沿用这个会话；「每次新建」每次运行都创建独立会话。官方文档字段名同样是「会话」与「工作区」。",
      "factRefs": [
        "F6"
      ]
    },
    {
      "question": "每月 31 号执行的定时任务到 2 月会怎么办？",
      "answer": "官方说明「每月」重复选择 1 到 31 日中的一天时，若某月没有所选日期，任务在该月最后一天运行（例如 2 月最后一天）。",
      "factRefs": [
        "F7"
      ]
    },
    {
      "question": "定时任务到点投递时会不会打断正在进行的对话轮次？",
      "answer": "不会打断当前工作：到期时宿主恢复或创建目标会话并排入一条 follow-up 消息（会话未打开也可恢复或创建），排到当前工作之后执行。",
      "factRefs": [
        "F9"
      ]
    }
  ]
};
