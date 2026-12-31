import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/version-upgrade",
    "section": "install",
    "slug": "version-upgrade",
    "canonical": "/dsharness-guide/install/version-upgrade/",
    "title": "桌面客户端版本升级与更新渠道核对",
    "titleTag": "DeepSeek Harness 桌面客户端版本升级与更新渠道核对 - AGIDSH",
    "description": "核对桌面端 0.4.0-rc.2 安装包与 0.4.1-alpha.1 官方文档下的正式版与开发版渠道、每日构建解锁条件、自动与手动检查更新差异、重启前任务收尾规则，以及重启保护细节，并说明独立 npm CLI 的版本标签选择与默认版本解析差异。",
    "level": "B",
    "sectionTitleZh": "安装与配置",
    "baselineKeys": [
      "desktop-0.4.0-rc.2",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "0.4.0-rc.2 实机截图：桌面端设置 → 通用设置 →「版本与更新」卡片含「更新渠道」下拉（当前「正式版」）与「当前版本：0.4.0-rc.2」行（无 V 前缀），关于对话框则显示「版本 V0.4.0-rc.2」。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "imageKey": "version-update-card"
    },
    {
      "id": "F2",
      "text": "更新渠道中「正式版」（stable）与「开发版」（develop）无需解锁即可在设置下拉中选择；「每日构建」（nightly）要求本地壳配置 version 为 \"1\" 且 updates.channelUnlocked 为 true。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F3",
      "text": "连续点击五次设置里的「当前版本」会打开风险弹窗（提示崩溃、功能异常、会话或本地数据不兼容），确认后写入 nightly 渠道与解锁资格；公开渠道切换保留已有有效资格。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F4",
      "text": "桌面壳本地配置文件位于 Electron userData 下的 desktop/settings.json：Windows 默认 %APPDATA%\\@deepseek-ai\\dsh-desktop\\desktop\\settings.json，macOS 在 ~/Library/Application Support/@deepseek-ai/dsh-desktop/desktop/settings.json，Linux 在 $XDG_CONFIG_HOME/@deepseek-ai/dsh-desktop/desktop/settings.json（配置目录默认 ~/.config）；DSH_HOME 不改变此文件位置，安装更新会保留该文件，Windows 卸载会删除它。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F5",
      "text": "打包应用启动后异步检查当前有效更新渠道；常规轮询基础间隔为 10 分钟，每次独立采样 ±20% 随机抖动（默认 0.2），每次检查失败基础延迟翻倍、上限 1 小时，成功后重置。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F6",
      "text": "自动检查从不弹窗，也从不下载安装包；手动点击「检查更新…」（Windows 与 Linux 可从顶栏「应用」菜单进入）立即执行并复用正在进行的检查，手动检查会显示正在检查、失败或含已安装版本号的无更新反馈。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F7",
      "text": "本机桌面客户端（0.4.0-rc.2）点击「应用」菜单「检查更新...」实测弹出窗口内对话框「已是最新版本 / 当前版本：0.4.0-rc.2 / 确定」，未自动下载或重启。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "imageKey": "manual-update-check-dialog"
    },
    {
      "id": "F8",
      "text": "左下角账户行显示更新可用、加载图标与下载百分比、验证、就绪状态或红色重试操作；下载准备成功后自动弹出壳拥有的重启确认，关闭后保留就绪状态且不重复自动弹窗。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F9",
      "text": "重启确认弹窗的中断提示分三态：有运行中的 agent 或排队输入时提示会话将中断（即使同时有后台任务也以会话提示为准）；仅有运行中或停止中的后台任务时提示更新将停止后台任务；仅有 API 请求不触发警告。用户批准后 Host 阻止新 API 请求，若仍有请求在处理最多等 2 秒，全部完成后立即继续，无请求时等待 500 毫秒；重启会中断未完成的操作和确认期间新启动的任务，不再询问。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F10",
      "text": "任务状态未知或 Host 未能正常退出时不安装；Host 确认收尾完成后立即退出，插件遗留的打开句柄不占期限。若任务收尾失败但 Host 已退出，安装被拒，壳会在允许再次确认重启前恢复当前版本 Host；Host 正常停止后安装器启动失败走同一恢复路径。替代 Host 启动并完成认证后，壳重新加载原有应用地址，页面加载失败时打开原生致命故障恢复弹窗；未确认进程退出时绝不允许启动替代 Host，已下载目标保留以供重试。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F11",
      "text": "渠道切换成功时先收尾检查、下载并撤销旧安装资格，再检查新渠道；切换不降级也不自动安装，安装准备期间拒绝 UI 切换渠道。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F12",
      "text": "首次启动在文件缺失时写入包的默认渠道（例如 stable）；外部手动编辑或删除 settings.json 只在下次启动时读取，不运行文件监视器；启动初始化会把无版本且有效的文件迁移为 version: \"1\"，并把无版本的 nightly 渠道重置为 stable。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F13",
      "text": "npm 仓库实时 dist-tags 于 2026-12-31 核对为 latest=0.4.0-rc.2、next=0.4.0-rc.2、alpha=0.4.1-alpha.1：不带版本标签运行 npx @deepseek-ai/dsh 默认解析到 latest（0.4.0-rc.2），与官网桌面安装包版本一致；要试 0.4.1-alpha.1 需显式写 @alpha 或 @0.4.1-alpha.1。",
      "surface": "web-cli",
      "version": "0.4.0-rc.2",
      "os": [
        "linux-x64",
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/README.zh.md",
      "sourcePath": "README.zh.md",
      "blobSha": "3adc57ce89b3c30e6a6dbaa14dc35df944d52926",
      "evidencePath": "deliverables/guide-evidence/install/version-upgrade/npm-dist-tags.json"
    },
    {
      "id": "F14",
      "text": "独立 npm CLI 与桌面客户端是两条更新轨道：CLI 通过 npx 包版本或包管理器更新，桌面端使用自身内置运行时与内置 CLI 检查壳更新；桌面端注册的 dsh 命令复用桌面已安装的运行时与普通 dsh CLI，桌面应用关闭后也可使用；Linux 上安装命令创建 ~/.local/bin/dsh 并挂载私有软链 launch 指向 AppImage，不修改 shell 启动文件。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F15",
      "text": "官方 README 中桌面更新与 npm CLI 的打包发布者按独立渠道选择版本：正式版渠道也可提供 alpha 或 RC 版本（例如本机 0.4.0-rc.2 就出现在正式版渠道）。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F16",
      "text": "0.4.1-alpha.1 实机：在 WSL（Node 24.22.3）用 npm install @deepseek-ai/dsh@0.4.1-alpha.1 安装成功，dsh --version 输出 0.4.1-alpha.1；用 dsh web --no-open --port 4391 启动本地 Web 界面后，设置 → 通用设置 → 版本与更新显示「当前版本：0.4.1-alpha.1」，该 Web 界面没有桌面端的「更新渠道」下拉。",
      "surface": "web-cli",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://www.npmjs.com/package/@deepseek-ai/dsh/v/0.4.1-alpha.1",
      "evidencePath": "deliverables/ops/guide-rewrite-20261231/evidence-041/alpha-web/VERIFY-041.md",
      "imageKey": "alpha-settings-version"
    }
  ],
  "quickFacts": [
    {
      "label": "看当前版本",
      "value": "设置 → 通用设置 → 版本与更新（0.4.0-rc.2 显示「当前版本：0.4.0-rc.2」）",
      "factRef": "F1"
    },
    {
      "label": "免解锁渠道",
      "value": "正式版（stable）、开发版（develop）直接在下拉里选",
      "factRef": "F2"
    },
    {
      "label": "每日构建解锁",
      "value": "连点 5 次「当前版本」→ 确认风险弹窗（经 IPC 直接写入并切到 nightly）",
      "factRef": "F3"
    },
    {
      "label": "自动检查节奏",
      "value": "约 10 分钟 ±20% 抖动；失败翻倍退避上限 1 小时；从不下载安装包",
      "factRef": "F5"
    },
    {
      "label": "手动检查更新",
      "value": "应用菜单「检查更新…」立即检查并复用进行中的检查；显示检查中、失败或含版本号的无更新反馈",
      "factRef": "F6"
    },
    {
      "label": "切换渠道原则",
      "value": "不降级、不自动安装；安装准备期间拒绝切换",
      "factRef": "F11"
    },
    {
      "label": "CLI 默认版本",
      "value": "npx @deepseek-ai/dsh 跟随 npm latest（2026-12-31 核对为 0.4.0-rc.2）",
      "factRef": "F13"
    }
  ],
  "doc": [
    {
      "id": "check-version-and-channels",
      "heading": "核对当前版本与选择更新渠道",
      "conclusionZh": "日常在「设置 → 通用设置 → 版本与更新」里查看当前版本并切换渠道；正式版与开发版直接可选，每日构建需先通过版本号连点解锁。",
      "appliesLine": "适用：官方桌面客户端 · 0.4.0-rc.2 界面截图与安装包 · Windows 与 macOS",
      "steps": [
        "打开桌面端「应用」菜单点「设置...」（菜单标注快捷键 Ctrl+,），左侧选「通用设置」，向下滚动到「版本与更新」分组。",
        "直接查看「当前版本：0.4.0-rc.2」确认本机版本（此处无字母 V，关于对话框里是「版本 V0.4.0-rc.2」；读数以实际安装为准）。",
        "切换「正式版」或「开发版」：点击「更新渠道」下拉直接选择即可，无需解锁。",
        "如需「每日构建」（nightly）：连续点击五次「当前版本」文字，阅读风险弹窗（提示崩溃、功能异常、会话或本地数据不兼容）后确认写入解锁。",
        "确认解锁资格后，再在「更新渠道」下拉中选择「每日构建」。"
      ],
      "boundaries": [
        "未解锁或旧版留下的 nightly 设置在启动时按 stable 处理；无版本文件会被迁移成 version: \"1\" 并重置无版本 nightly。",
        "「正式版」渠道也可能提供 alpha 或 RC 后缀版本：发布者独立于版本后缀选择版本，0.4.0-rc.2 就出现在正式版渠道。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F12",
        "F15"
      ],
      "images": [
        {
          "imageKey": "version-update-card",
          "alt": "设置中版本与更新卡片显示更新渠道正式版与当前版本 0.4.0-rc.2"
        },
        {
          "imageKey": "nightly-risk-dialog",
          "alt": "连点五次版本号后出现的每日构建风险确认弹窗"
        }
      ],
      "relatedUrl": "/dsharness-guide/install/desktop-app/"
    },
    {
      "id": "settings-file-location",
      "heading": "桌面壳 settings.json 的位置与边界",
      "conclusionZh": "更新渠道与解锁标记保存在桌面 Electron 壳自己的 settings.json 中，不在 ~/.dsh 里，也不随 DSH_HOME 变量移动。",
      "appliesLine": "适用：桌面客户端本地壳配置 · 跨 Windows / macOS",
      "steps": [
        "Windows 路径：%APPDATA%\\@deepseek-ai\\dsh-desktop\\desktop\\settings.json。",
        "macOS 路径：~/Library/Application Support/@deepseek-ai/dsh-desktop/desktop/settings.json；Linux 路径：$XDG_CONFIG_HOME/@deepseek-ai/dsh-desktop/desktop/settings.json（配置目录默认 ~/.config）。",
        "文件首次启动（含升级后首次启动）缺失时会写入基础结构（version 为 \"1\"，allowTestAuthPopupWindow 为 false，并按包默认渠道写入 channel，例如 stable）。",
        "若直接外部编辑该文件，需在完全退出桌面应用并重启后才读取生效（启动时读一次，无文件监听器），外部编辑不要与设置界面保存同时进行。"
      ],
      "boundaries": [
        "安装更新保留这个用户数据文件；Windows 卸载桌面端按卸载规则会删除它。",
        "修改 DSH_HOME 不会改变 settings.json 的位置；损坏的 JSON 或无效结构不会被启动迁移覆盖。"
      ],
      "factRefs": [
        "F4",
        "F12"
      ],
      "commands": [
        "# Windows PowerShell 只读查看桌面壳设置文件（不修改内容）",
        "Get-Content \"$env:APPDATA\\@deepseek-ai\\dsh-desktop\\desktop\\settings.json\" -Raw"
      ]
    },
    {
      "id": "auto-vs-manual-check",
      "heading": "自动检查与手动「检查更新…」的区别",
      "conclusionZh": "后台自动轮询只查清单不打扰用户，手动「检查更新…」立即检查并给出状态弹窗。",
      "appliesLine": "适用：桌面端自动更新机制 · 0.4.1-alpha.1 官方桌面 README",
      "steps": [
        "后台机制：启动后异步检查当前渠道更新清单，常规间隔 10 分钟并加 ±20% 随机抖动；检查失败后基础间隔翻倍退避（上限 1 小时），成功后恢复。",
        "回到前台或系统从休眠恢复时同样遵守单调时钟截止时间，不会无节制频繁请求。",
        "手动检查：点窗口顶栏「应用」菜单（macOS 在应用主菜单对应位置）→「检查更新…」，立即触发并复用正在进行的检查请求。",
        "手动检查结果可能是正在检查、检查失败，或包含已安装版本号的「已是最新版本」弹窗（本机实测见下图）。"
      ],
      "boundaries": [
        "自动检查从不弹窗也不下载安装包：看到左下角更新提示前，后台只会静默查询清单。",
        "下载或校验进行中点「检查更新…」只显示当前状态提示；关闭提示不影响后台下载或校验。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7"
      ],
      "images": [
        {
          "imageKey": "manual-update-check-dialog",
          "alt": "点击检查更新后弹出已是最新版本对话框显示当前版本 0.4.0-rc.2"
        }
      ]
    },
    {
      "id": "download-restart-drain",
      "heading": "从下载到重启：中断警告与收尾保护",
      "conclusionZh": "选择可用版本开始下载后由你确认重启才安装；存在运行中任务或未收尾成功时会阻止或拒绝安装。",
      "appliesLine": "适用：桌面客户端壳更新流程 · 0.4.1-alpha.1 官方桌面 README",
      "steps": [
        "发现可用版本后，左下角账户行显示更新可用或下载百分比；点击选择可用版本即开始下载（或点更新提示里的选择）。",
        "下载期间可以继续使用应用，左下角显示进度；准备成功后自动弹出重启确认。若手动关掉该确认，就绪状态保留，之后点左下角就绪入口可再次打开。",
        "看清重启确认里的中断提示：有运行中的 agent 或排队输入时提示会话将中断；仅有运行中或停止中的后台任务时提示会停止后台任务；仅有 API 请求不触发警告。",
        "同意后 Host 先阻止新 API 请求：有请求在处理时最多等 2 秒，全部完成立即继续；无请求则等 500 毫秒再检查任务。任务状态未知或 Host 未正常退出时不安装。",
        "若任务收尾失败但 Host 已退出，安装被拒且壳先恢复当前版本 Host；Host 正常停止后安装器启动失败也走同一恢复路径，替代 Host 认证完成后壳重新加载原应用地址。"
      ],
      "boundaries": [
        "运行普通「退出」菜单会先询问可中断工作再停止 Host，从不顺带安装更新；安装只走更新重启确认路径。",
        "Host 确认收尾后立即退出，插件遗留句柄不占期限；替代 Host 认证后重新加载应用地址。"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10"
      ]
    },
    {
      "id": "channel-switch-and-cli-track",
      "heading": "渠道切换限制与独立 CLI 的版本选择",
      "conclusionZh": "切换更新渠道只改变后续检查目标，不会把客户端降级或自动装上新版；命令行 dsh 用 npm 标签独立管理。",
      "appliesLine": "适用：桌面渠道切换与独立 npm CLI · 2026-12-31 实测（0.4.0-rc.2 桌面端 + 0.4.1-alpha.1 npm 包）",
      "steps": [
        "切渠道前知道两条规则：切换成功时先收尾当前检查与下载并撤销旧安装资格再查新渠道；切换不降级，也不自动安装。",
        "如果当前已有更新正在安装准备中，界面会暂时拒绝切换渠道，等安装准备结束再操作。",
        "核对独立 CLI 版本：在终端运行 npx @deepseek-ai/dsh --version，注意不带标签默认跟随 npm latest（2026-12-31 核对 latest 与 next 均为 0.4.0-rc.2）。",
        "想用与桌面安装包一致的 0.4.0-rc.2 CLI：显式指定 npx @deepseek-ai/dsh@0.4.0-rc.2 或 @next；想试预发布线可用 @alpha（2026-12-31 核对 alpha 指向 0.4.1-alpha.1）。",
        "2026-12-31 在 WSL（Node 24.22.3）用 npm install @deepseek-ai/dsh@0.4.1-alpha.1 装好预发布 CLI，dsh --version 输出 0.4.1-alpha.1；用 dsh web --no-open --port 4391 启动后，「设置 → 通用设置 → 版本与更新」显示「当前版本：0.4.1-alpha.1」，Web 界面没有桌面端的「更新渠道」下拉。"
      ],
      "boundaries": [
        "桌面端「管理 dsh 命令…」安装的命令复用桌面内置运行时与普通 dsh CLI，桌面应用关闭后也能用；它不是 npm 全局安装的另一份 CLI。",
        "alpha 标签（2026-12-31 核对为 0.4.1-alpha.1）属于更高版本线的预发布分支，不应当作 0.4.0-rc.2 的简单小升级。",
        "Linux 上「管理 dsh 命令…」把命令装到 ~/.local/bin/dsh 并挂载指向 AppImage 的私有软链，不改 shell 启动文件。"
      ],
      "factRefs": [
        "F11",
        "F13",
        "F14",
        "F16"
      ],
      "commands": [
        "# 只读查看 npm dist-tags 与指定版本 CLI 版本号",
        "npm view @deepseek-ai/dsh dist-tags",
        "npx --yes @deepseek-ai/dsh@0.4.0-rc.2 --version",
        "# 安装 0.4.1-alpha.1 并启动本地 Web 界面（DSH_HOME 可用环境变量隔离）",
        "npm install @deepseek-ai/dsh@0.4.1-alpha.1",
        "npx --yes @deepseek-ai/dsh@0.4.1-alpha.1 --version",
        "npx --yes @deepseek-ai/dsh@0.4.1-alpha.1 web --no-open --port 4391"
      ],
      "relatedUrl": "/dsharness-guide/install/web-ui/",
      "images": [
        {
          "imageKey": "alpha-settings-version",
          "alt": "0.4.1-alpha.1 Web 界面通用设置底部：数据管理与版本与更新显示当前版本 0.4.1-alpha.1"
        }
      ]
    }
  ],
  "screens": [
    {
      "id": "vu-q1-start",
      "act": "起",
      "template": "Q1",
      "title": "先判断渠道与自动检查规则",
      "summary": "两道题分清正式版渠道内容与后台自动检查行为。",
      "bullets": [
        "正式版也可发 RC 版",
        "自动检查不下载包"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F15"
      ],
      "docAnchor": "check-version-and-channels",
      "body": {
        "questions": [
          {
            "id": "vu-q1-a",
            "prompt": "桌面端设置里的「正式版」渠道会提供什么版本？",
            "options": [
              "只提供带正式后缀绝不带 RC 的版本",
              "发布者按渠道独立选版，正式版也可提供 alpha 或 RC 版本",
              "只提供每日构建 nightly"
            ],
            "correctIndex": 1,
            "factId": "F15",
            "explanation": "官方 README 明确正式版也可提供 alpha 或 RC 版本，0.4.0-rc.2 就是带 rc 的版本号。"
          },
          {
            "id": "vu-q1-b",
            "prompt": "后台自动检查发现有新版本时，默认会怎么做？",
            "options": [
              "立刻弹窗并后台开始下载",
              "直接重启安装",
              "不弹窗也不下载安装包"
            ],
            "correctIndex": 2,
            "factId": "F6",
            "explanation": "官方文档明确自动检查从不弹窗或下载安装包。"
          }
        ]
      }
    },
    {
      "id": "vu-t5-hotspots",
      "act": "承",
      "template": "T5",
      "title": "界面上的版本与渠道位置",
      "summary": "在设置「版本与更新」卡片上点热点，核对每个字段的含义。",
      "bullets": [
        "当前版本无 V 前缀",
        "渠道下拉就在这里改"
      ],
      "factRefs": [
        "F1",
        "F2"
      ],
      "docAnchor": "check-version-and-channels",
      "body": {
        "imageKey": "version-update-card",
        "alt": "桌面设置版本与更新卡片热点图（0.4.0-rc.2 界面）",
        "points": [
          {
            "id": "vu-p1",
            "n": 1,
            "label": "更新渠道下拉",
            "x": 82,
            "y": 36,
            "text": "点这里选正式版（stable）或开发版（develop）；0.4.0-rc.2 未解锁时下拉仅见这两项。",
            "factRef": "F2"
          },
          {
            "id": "vu-p2",
            "n": 2,
            "label": "渠道副标题说明",
            "x": 35,
            "y": 52,
            "text": "卡片说明文字为「正式版适合日常使用；开发版可提前体验新功能，但可能不稳定。」",
            "factRef": "F2"
          },
          {
            "id": "vu-p3",
            "n": 3,
            "label": "当前版本号",
            "x": 32,
            "y": 82,
            "text": "截图显示「当前版本：0.4.0-rc.2」；连点五次此处打开每日构建风险确认对话框。",
            "factRef": "F3"
          }
        ]
      },
      "alt": "桌面设置版本与更新卡片热点图（0.4.0-rc.2 界面）"
    },
    {
      "id": "vu-t2-channel-tree",
      "act": "承",
      "template": "T2",
      "title": "按解锁状态与目标渠道查操作路径",
      "summary": "选择当前是否已解锁 nightly 与想切的渠道，看对应做法与限制。",
      "bullets": [
        "区分稳定、开发、每日构建",
        "切渠道不降级"
      ],
      "factRefs": [
        "F2",
        "F3",
        "F11",
        "F12"
      ],
      "docAnchor": "check-version-and-channels",
      "body": {
        "controls": [
          {
            "id": "unlocked",
            "label": "当前是否已解锁每日构建",
            "options": [
              "no",
              "yes"
            ]
          },
          {
            "id": "want",
            "label": "想切换到的渠道",
            "options": [
              "stable",
              "develop",
              "nightly"
            ]
          }
        ],
        "rules": [
          {
            "id": "vu-r-stable",
            "when": {
              "want": "stable"
            },
            "available": true,
            "resultZh": "正式版无需解锁可直接选；若来自 develop/nightly 切换不会降级版本号，也不会自动安装旧包。",
            "actionZh": "在「更新渠道」下拉选正式版，切换后按新渠道重新检查更新清单。",
            "factRef": "F11"
          },
          {
            "id": "vu-r-dev",
            "when": {
              "want": "develop"
            },
            "available": true,
            "resultZh": "开发版（develop）无需解锁即可直接选择；同样遵循不自动安装原则。",
            "actionZh": "在下拉里直接点「开发版」即可。",
            "factRef": "F2"
          },
          {
            "id": "vu-r-nightly-no",
            "when": {
              "unlocked": "no",
              "want": "nightly"
            },
            "available": false,
            "resultZh": "当前未解锁：下拉不授予 nightly 资格，旧版或未解锁的 nightly 设置会被按 stable 处理。",
            "actionZh": "先连续点击五次「当前版本」并在风险弹窗中确认，写入解锁标记后再选每日构建。",
            "factRef": "F3"
          },
          {
            "id": "vu-r-nightly-yes",
            "when": {
              "unlocked": "yes",
              "want": "nightly"
            },
            "available": true,
            "resultZh": "已解锁状态可直接在「更新渠道」下拉选「每日构建」；公开渠道切换保留既有有效解锁资格。",
            "actionZh": "注意 nightly 构建可能带来崩溃、功能异常或数据兼容问题，重要工作前留意会话备份。",
            "factRef": "F2"
          }
        ],
        "optionLabels": {
          "no": "未解锁（默认新装状态）",
          "yes": "已连点版本号确认过风险",
          "stable": "正式版（stable）",
          "develop": "开发版（develop）",
          "nightly": "每日构建（nightly）"
        }
      }
    },
    {
      "id": "vu-t3-file-home",
      "act": "承",
      "template": "T3",
      "title": "桌面壳文件与主目录别混淆",
      "summary": "把设置文件、更新缓存与用户数据目录归入正确归属。",
      "bullets": [
        "settings.json 不随 DSH_HOME",
        "更新保留壳设置文件"
      ],
      "factRefs": [
        "F4",
        "F10"
      ],
      "docAnchor": "settings-file-location",
      "body": {
        "groups": [
          {
            "id": "shell-settings",
            "label": "桌面壳配置（settings.json）"
          },
          {
            "id": "harness-home",
            "label": "Harness 主目录（$DSH_HOME，默认 ~/.dsh）"
          },
          {
            "id": "update-cache",
            "label": "更新器下载缓存与安装包文件"
          }
        ],
        "items": [
          {
            "id": "vu-i1",
            "label": "Windows %APPDATA%\\@deepseek-ai\\dsh-desktop\\desktop\\settings.json",
            "groupId": "shell-settings"
          },
          {
            "id": "vu-i2",
            "label": "保存会话、模型凭据、插件激活与工作区",
            "groupId": "harness-home"
          },
          {
            "id": "vu-i3",
            "label": "updates.channel 与 updates.channelUnlocked 字段所在处",
            "groupId": "shell-settings"
          },
          {
            "id": "vu-i4",
            "label": "位置不受环境变量 DSH_HOME 影响",
            "groupId": "shell-settings"
          },
          {
            "id": "vu-i5",
            "label": "下载好的安装包保留供失败后重试",
            "groupId": "update-cache"
          },
          {
            "id": "vu-i6",
            "label": "安装更新时被保留的用户数据文件",
            "groupId": "shell-settings"
          },
          {
            "id": "vu-i7",
            "label": "桌面端与独立 CLI 默认共享的会话状态目录",
            "groupId": "harness-home"
          },
          {
            "id": "vu-i8",
            "label": "Linux $XDG_CONFIG_HOME/@deepseek-ai/dsh-desktop/desktop/settings.json（默认 ~/.config）",
            "groupId": "shell-settings"
          }
        ]
      }
    },
    {
      "id": "vu-t1-upgrade-sandbox",
      "act": "转",
      "template": "T1",
      "title": "沙盘走一遍安全的升级重启",
      "summary": "模拟发现更新、下载、收尾检查到完成重启的流程（不触发真实安装）。",
      "bullets": [
        "观察任务中断警告",
        "收尾失败有恢复分支"
      ],
      "factRefs": [
        "F8",
        "F9",
        "F10"
      ],
      "docAnchor": "download-restart-drain",
      "body": {
        "states": [
          {
            "id": "u0",
            "label": "起点：正在使用当前版本",
            "desc": "有一个 agent 正在运行中，后台尚无新版本就绪。"
          },
          {
            "id": "u1",
            "label": "发现可用新版本并开始下载",
            "desc": "左下角显示下载百分比，可继续使用应用。"
          },
          {
            "id": "u2",
            "label": "下载与校验完成，弹重启确认",
            "desc": "弹窗提示有运行中的 agent，继续将中断会话；若同时有后台任务也以会话提示为准。"
          },
          {
            "id": "u3",
            "label": "Host 锁定新请求并等待收尾",
            "desc": "先阻止新 API 请求；有请求在处理最多等 2 秒，无请求时等 500 毫秒，再检查任务。"
          },
          {
            "id": "u-bad",
            "label": "收尾超时或任务状态未知：拒绝安装",
            "desc": "任务状态未知或 Host 未正常退出不安装；收尾失败但 Host 已退出时安装被拒，壳恢复当前版本 Host，已下载目标保留。"
          },
          {
            "id": "u-ok",
            "label": "目标达成：完成更新重启",
            "desc": "Host 正常收尾退出，安装器启动新版本；替代 Host 认证后壳重新加载应用地址。"
          }
        ],
        "actions": [
          {
            "id": "vu-a1",
            "label": "点击可用版本更新开始下载",
            "from": "u0",
            "to": "u1",
            "noteZh": "下载期间继续使用应用。",
            "factRef": "F8"
          },
          {
            "id": "vu-a2",
            "label": "下载完成进入重启确认弹窗",
            "from": "u1",
            "to": "u2",
            "noteZh": "准备成功后自动弹出一次重启确认。",
            "factRef": "F8"
          },
          {
            "id": "vu-a3",
            "label": "点取消稍后手动点左下角就绪入口重开",
            "from": "u2",
            "to": "u2",
            "noteZh": "关闭确认保留就绪状态，不重复自动弹窗。"
          },
          {
            "id": "vu-a4",
            "label": "批准安装让 Host 开始收尾",
            "from": "u2",
            "to": "u3",
            "noteZh": "Host 阻止新 API 请求并按 2 秒 / 500 毫秒窗口等待收尾。",
            "factRef": "F9"
          },
          {
            "id": "vu-a5",
            "label": "模拟收尾超时或任务状态未知",
            "from": "u3",
            "to": "u-bad",
            "noteZh": "查看安装被拒后的恢复路径。",
            "factRef": "F10"
          },
          {
            "id": "vu-a6",
            "label": "从恢复状态再次发起升级并顺利收尾",
            "from": "u-bad",
            "to": "u3",
            "noteZh": "已下载目标保留，可直接重试。"
          },
          {
            "id": "vu-a7",
            "label": "Host 收尾完成并退出进入安装器",
            "from": "u3",
            "to": "u-ok",
            "noteZh": "Host 正常停止后才启动安装器。",
            "factRef": "F10"
          },
          {
            "id": "vu-a-reset",
            "label": "重置沙盘",
            "from": [
              "u1",
              "u2",
              "u3",
              "u-bad",
              "u-ok"
            ],
            "to": "u0",
            "noteZh": "沙盘状态复位，不影响真实客户端。"
          }
        ],
        "initialStateId": "u0",
        "goalStateIds": [
          "u-ok"
        ]
      }
    },
    {
      "id": "vu-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "核对桌面与 CLI 两条版本轨道",
      "summary": "最后确认你不把 npm 默认版本和桌面内置版本混为一谈。",
      "bullets": [
        "npx 默认跟 latest",
        "npm dist-tags 实时值"
      ],
      "factRefs": [
        "F13",
        "F14"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "vu-fq1",
            "prompt": "2026-12-31 核对日 npm 上 @deepseek-ai/dsh 的 latest 与 next 都是 0.4.0-rc.2、alpha 是 0.4.1-alpha.1，执行 npx @deepseek-ai/dsh web 默认会拉哪个版本？",
            "options": [
              "0.4.0-rc.2（跟随 latest dist-tag）",
              "0.4.1-alpha.1（自动取最大版本号）",
              "0.4.0（去掉 rc 后缀的正式版号）"
            ],
            "correctIndex": 0,
            "factId": "F13",
            "explanation": "npx 不带版本标签默认解析 npm 的 latest dist-tag，核对日为 0.4.0-rc.2。"
          },
          {
            "id": "vu-fq2",
            "prompt": "桌面端「管理 dsh 命令…」安装到 PATH 里的 dsh 命令来自哪里？",
            "options": [
              "每次运行临时去 npm 下载最新 alpha",
              "复用桌面已安装的运行时与普通 dsh CLI，桌面关闭后也能用",
              "调用系统 Python 里的 pip 包"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "官方 README 明确命令复用桌面已安装运行时与普通 dsh CLI。"
          },
          {
            "id": "vu-fq3",
            "prompt": "手动把 settings.json 里的 channelUnlocked 改成 true 后，立即生效的前提是什么？",
            "options": [
              "完全退出并重启桌面应用",
              "在运行中的终端执行 export 命令即可",
              "不用重启，DSH 每秒监听一次文件"
            ],
            "correctIndex": 0,
            "factId": "F12",
            "explanation": "settings.json 在启动时读取一次，无文件监听器。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "下拉里没有「每日构建」选项或选了变成正式版",
      "cause": "nightly 需要 version:\"1\" 且 updates.channelUnlocked:true；未解锁、无版本旧文件或配置损坏时会回退到 stable。",
      "firstStep": "连点五次「当前版本」并在风险弹窗确认；若手改过 settings.json 确认 JSON 合法且版本字段为 \"1\" 后重启应用。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F2",
        "F3",
        "F12"
      ]
    },
    {
      "symptom": "后台一直自动检查但从不弹窗也不下载",
      "cause": "这是官方设计：自动检查只查询更新清单，从不弹窗或下载安装包；且间隔约 10 分钟加 ±20% 抖动。",
      "firstStep": "需要立即确认更新时点「应用 → 检查更新…」手动触发检查。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F5",
        "F6"
      ]
    },
    {
      "symptom": "点了重启安装却提示拒绝安装并恢复了当前版本",
      "cause": "任务状态未知、Host 未正常退出，或任务收尾失败但 Host 已退出（安装被拒并恢复当前版本 Host），壳都会阻止安装。",
      "firstStep": "先结束运行中的长任务并确认队列清空；若曾提示任务收尾失败，先确认已恢复的当前版本 Host 可用，再点左下角就绪入口重试（已下载目标仍保留）。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F9",
        "F10"
      ]
    },
    {
      "symptom": "npx @deepseek-ai/dsh 跑起来的版本和桌面端不一致",
      "cause": "npx 不带标签默认拉 npm latest（2026-12-31 核对为 0.4.0-rc.2），而桌面端内置 CLI 随桌面安装包走，两条更新轨道未必同步。",
      "firstStep": "CLI 想对齐桌面版本请显式写 npx @deepseek-ai/dsh@0.4.0-rc.2 或 @latest。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F13",
        "F14"
      ]
    }
  ],
  "quiz": [
    {
      "question": "在设置里切换更新渠道（比如从正式版换到开发版或反向换）会自动降级或立即安装吗？",
      "answer": "都不会。官方明确切换不降级、也不自动安装；切换成功时先收尾当前检查与下载并撤销旧安装资格，再检查新渠道清单。",
      "factRefs": [
        "F11"
      ]
    },
    {
      "question": "「每日构建」怎么解锁，配置存在哪个文件里？",
      "answer": "连续点击五次「当前版本」并在风险弹窗确认后写入解锁。配置保存在桌面壳 userData/desktop/settings.json（Windows 在 %APPDATA%\\@deepseek-ai\\dsh-desktop\\desktop\\settings.json），不受 DSH_HOME 影响，安装更新会保留它。",
      "factRefs": [
        "F3",
        "F4"
      ]
    },
    {
      "question": "重启确认弹窗里哪些情况会触发中断警告？",
      "answer": "有运行中的 agent 或排队输入时提示会话将中断（即使同时有后台任务也以会话提示为准）；仅有运行中或停止中的后台任务时提示更新将停止后台任务；仅有 API 请求不会触发警告。",
      "factRefs": [
        "F9"
      ]
    },
    {
      "question": "CLI 用户想运行与桌面客户端安装包相同的 0.4.0-rc.2 版本，npx 命令怎么写？",
      "answer": "写 npx --yes @deepseek-ai/dsh@0.4.0-rc.2（或 @next，2026-12-31 核对 latest 与 next 都指向 0.4.0-rc.2）。省略版本标签时默认跟随 latest，目前也解析到 0.4.0-rc.2。",
      "factRefs": [
        "F13"
      ]
    }
  ],
  "faq": [
    {
      "question": "「正式版」渠道为什么给我提供的是 0.4.0-rc.2 这种带 rc 的版本号？",
      "answer": "官方桌面 README 明确说明发布者独立于版本后缀和包内渠道标记选择版本，正式版渠道也可提供 alpha 或 RC 版本。2026-12-31 官网安装包 0.4.0-rc.2 就是带 rc 的版本号，本机安装后也显示在正式版渠道下。",
      "factRefs": [
        "F15",
        "F1"
      ]
    },
    {
      "question": "点「检查更新…」之后弹出的窗口不小心关掉了，下载会取消吗？",
      "answer": "不会。官方文档写明关闭状态提示不影响更新操作；下载或校验期间再点「检查更新…」会显示当前状态，下载完成后就绪入口仍在左下角。",
      "factRefs": [
        "F6",
        "F8"
      ]
    },
    {
      "question": "卸载桌面客户端时 settings.json 和会话目录会怎样？",
      "answer": "两者位置不同：安装更新保留壳 settings.json，而 Windows 卸载按卸载规则删除桌面壳应用数据（含 settings.json），默认保留 ~/.dsh 主目录（会话与凭据）。",
      "factRefs": [
        "F4"
      ]
    },
    {
      "question": "本页有没有在本机真的执行一次版本升级安装？",
      "answer": "没有。本机 0.4.0-rc.2 实测了设置卡片读取、渠道下拉展开（正式版与开发版）、连点五次风险对话框与「检查更新...」对话框（显示已是最新版本 0.4.0-rc.2），并在风险对话框点取消；下载、收尾与安装保护逻辑引用固定 commit 官方桌面 README 口径，未在 0.4.0-rc.2 上执行真实下载安装。",
      "factRefs": [
        "F7",
        "F8"
      ]
    }
  ]
};
