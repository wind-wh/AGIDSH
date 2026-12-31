import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/desktop-app",
    "section": "install",
    "slug": "desktop-app",
    "canonical": "/dsharness-guide/install/desktop-app/",
    "title": "官方桌面客户端安装、界面与后台运行",
    "titleTag": "DeepSeek Harness 桌面客户端安装、界面与后台运行 - AGIDSH",
    "description": "官方桌面客户端 0.4.0-rc.2 安装包版本、Windows / macOS / Linux 系统与芯片架构要求、内置运行环境版本与主界面功能分区说明，并实机核对关窗后台运行、托盘菜单文字、终端命令注册方式、更新渠道名称与卸载数据保留规则。",
    "level": "A",
    "sectionTitleZh": "安装与配置",
    "baselineKeys": [
      "latest-prerelease-0.4.0-alpha.1",
      "desktop-0.4.0-rc.2",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "0.4.0-rc.2 实测：在 Windows 桌面端点击窗口右上角 × 仅隐藏主窗口，Host 与后台进程继续运行；要停止进程需走应用菜单「退出」或托盘菜单「退出 DeepSeek Harness」。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "tray-menu"
    },
    {
      "id": "F2",
      "text": "0.4.0-rc.2 实测：Windows 隐藏窗口后托盘图标位于任务栏右下角 ^ 溢出面板内（未固定在任务栏直显区）；右键点「打开 DeepSeek Harness」可唤回原窗口。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "tray-menu"
    },
    {
      "id": "F3",
      "text": "桌面壳是 Electron 壳并随包携带运行时；本机 0.4.0-rc.2 安装包内 resources\\runtime\\primary-runtime\\runtime.json 记录 desktopVersion 0.4.0-rc.2、Node 24.22.3、pnpm 11.28.5、Python 3.12.14 以及随包 Python 包清单（numpy、pandas、python-docx、python-pptx、openpyxl、Pillow、pypdf 等），使用应用本身不要求系统另装 Node.js 或 pnpm。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F4",
      "text": "桌面端与独立 CLI 共享 $DSH_HOME（默认 ~/.dsh）下的会话、设置、凭据、工作区和存储；可执行包、插件激活状态与锁文件彼此隔离。",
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
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1",
      "ref": "OFFICIAL_DESKTOP.paths.homeZh"
    },
    {
      "id": "F5",
      "text": "桌面端 Host 绑定 127.0.0.1 并使用系统分配的端口，默认不与 npx Web 的 3080 或系统保留端口冲突；可通过 webserver.config.port patch 覆盖。",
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
      "text": "2026-12-31 官网下载页提供 Windows（x64）、macOS（Apple 芯片）与 Linux（x64 AppImage）三个桌面端安装包入口，仍标注 Intel 芯片 Mac 暂不支持。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64",
        "macos-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://www.deepseek.com/download/",
      "ref": "OFFICIAL_DESKTOP.downloadPageUrl"
    },
    {
      "id": "F7",
      "text": "Windows 安装包要求 Windows 10 或更高版本（64 位），文件 deepseek-harness-0.4.0-rc.2-win-x64.exe，大小 313,306,880 字节（约 298.8 MiB），2026-12-29 11:38 UTC 更新。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-release",
      "sourceUrl": "https://www.deepseek.com/download/",
      "ref": "OFFICIAL_DESKTOP.installerVersion"
    },
    {
      "id": "F8",
      "text": "macOS 安装包要求 macOS 13 或更高版本（Apple 芯片），文件 deepseek-harness-0.4.0-rc.2-mac-arm64.dmg，大小 287,481,255 字节（约 274.2 MiB），2026-12-29 11:42 UTC 更新。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-release",
      "sourceUrl": "https://www.deepseek.com/download/"
    },
    {
      "id": "F9",
      "text": "2026-12-31 实测：固定 CDN 的 Linux x64 AppImage 直链返回 HTTP 200（deepseek-harness-0.4.0-rc.2-linux-x86_64.AppImage，411,680,540 字节，11:40 UTC 更新），官网下载页也新增了 Linux（x64）入口；Windows ARM64 直链仍返回 HTTP 404。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-arm64",
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://www.deepseek.com/download/",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F10",
      "text": "按官方卸载文档，标准卸载不删除 Harness 主目录 ~/.dsh（或自定义 DSH_HOME），会话、设置和凭据保留；文档称 Windows 卸载器通常会删除应用数据目录与更新缓存，本次未在主力机执行卸载实测，目录残留以目标环境为准。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90"
    },
    {
      "id": "F11",
      "text": "卸载前若安装过终端 dsh 命令，先在应用菜单「管理 dsh 命令...」中移除，再完全退出应用；只关闭窗口不会退出后台进程。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90"
    },
    {
      "id": "F12",
      "text": "官方卸载指南的彻底清理脚本会永久删除默认 ~/.dsh（含会话、凭据、设置、插件、缓存与共享 CLI 状态）及桌面端数据/缓存目录，不进回收站；自定义 DSH_HOME 需单独核查备份。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90"
    },
    {
      "id": "F13",
      "text": "打包应用启动后异步检查更新（常规约 10 分钟间隔加随机抖动），自动检查不弹窗也不下载安装包；用户确认后才下载与安装重启，安装重启前会提示将中断的运行中任务。",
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
      "id": "F14",
      "text": "桌面端启动后由 electron-updater 按 app-update.yml 中的 generic 源（https://download.deepseek.com/dsh-desk/feeds/win-x64/）检查更新，本机 0.4.0-rc.2 配置文件记录 channel: stable 与 publisherName；用户确认后才下载与安装重启。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F15",
      "text": "凭据文件（默认 $DSH_HOME/.credentials.yaml）被拒绝时 Host 停止启动，恢复框按序显示「重置并重启」「显示凭据文件」「获取诊断报告」「退出」，默认按钮为「重置并重启」；没有单独的「重启」或插件操作。「显示凭据文件」在文件管理器中定位文档并保持对话框打开；「重置并重启」先弹出默认「取消」的确认框，确认并等 Host 关闭后把文档在原目录改名为 <name>.bak-<时间戳>（重名时追加序号），再以空凭据重启：会话、任务、设置与插件状态保留，备份文件保留全部旧凭据需自行删除；没有其他凭据来源时进入欢迎页并提示一次凭据已重置。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md",
      "sourcePath": "apps/desktop/docs/diagnostics/README.zh.md",
      "blobSha": "2ac00118cebcd9b8ae52f984653f301caaf0f550"
    },
    {
      "id": "F16",
      "text": "致命错误恢复框中「禁用第三方插件、备份 profile patch 并重启」把 profile 的 cordis.patch.yml 重命名为 cordis.patch.yml.bak-<时间戳>（重名时追加序号），下次启动创建空 patch；已安装包与已有备份保留，home 级 patch 不变。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md",
      "sourcePath": "apps/desktop/docs/diagnostics/README.zh.md",
      "blobSha": "2ac00118cebcd9b8ae52f984653f301caaf0f550"
    },
    {
      "id": "F17",
      "text": "诊断报告文件形如 crash-<UTC时间>-<source>.log，日志目录只保留最新 10 份；原生弹窗详情最多 1,200 个 UTF-16 代码单元与八行诊断，Host 错误诊断只保留 stderr 最后 64 Ki 个字符；启动失败时 Host 消息是启动报告第一行，后面跟各失败条目报错（required 条目排最后，例如凭据文件权限问题给出 chmod 600 提示）；可能含插件输出，分享前需检查敏感信息。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/docs/diagnostics/README.zh.md",
      "sourcePath": "apps/desktop/docs/diagnostics/README.zh.md",
      "blobSha": "2ac00118cebcd9b8ae52f984653f301caaf0f550"
    },
    {
      "id": "F18",
      "text": "日志目录在 Windows 为 %APPDATA%\\@deepseek-ai\\dsh-desktop\\logs，macOS 为 ~/Library/Logs/DeepSeek Harness；壳配置与桌面数据目录分别在 %APPDATA%\\@deepseek-ai\\dsh-desktop 和 ~/Library/Application Support/@deepseek-ai/dsh-desktop。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/docs/diagnostics/README.zh.md",
      "sourcePath": "apps/desktop/docs/diagnostics/README.zh.md",
      "blobSha": "c593e5bdd8ec2ff406b936d89cfeb8d7d02a0fd1",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F19",
      "text": "0.4.0-rc.2 实机截图：应用菜单「关于 DeepSeek Harness」弹出窗口内对话框，标题为 DeepSeek Harness，正文仅显示「版本 V0.4.0-rc.2」（大写 V），不单独显示内核版本号，底部为黑色「确定」按钮，右上角带关闭 ×。",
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
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "about-dialog"
    },
    {
      "id": "F20",
      "text": "0.4.0-rc.2 实机截图：设置「通用设置」底部「版本与更新」卡片的渠道下拉显示「正式版」，说明文字为「正式版适合日常使用；开发版可提前体验新功能，但可能不稳定。」，版本行显示「当前版本：0.4.0-rc.2」（中文冒号、无 V 前缀）；展开下拉仅见「正式版」与「开发版」两项，当前勾选「正式版」。",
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
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "update-dropdown"
    },
    {
      "id": "F21",
      "text": "0.4.0-rc.2 实机截图：连点五次当前版本号弹出的对话框标题为「切换到每日构建更新渠道？」，正文提示每日构建包含未经充分验证的改动，可能出现崩溃、功能异常以及会话或本地数据与其他版本不兼容的情况，建议先备份重要数据再切换；按钮为「取消」与「切换到每日构建」，本次点「取消」后渠道保持「正式版」。",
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
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "nightly-risk-dialog"
    },
    {
      "id": "F22",
      "text": "0.4.0-rc.2 实机截图：应用菜单「管理 dsh 命令...」弹出的对话框标题为「将 dsh 命令添加到终端。」，正文以「安装位置：」标出启动器绝对路径 <安装目录>\\resources\\runtime\\cli\\bin\\dsh.cmd，按钮为黑色「安装」与灰色「取消」；本机安装在自定义目录 D:\\Program Files\\DeepSeek Harness，故路径随安装位置变化。",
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
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "dsh-command-dialog"
    },
    {
      "id": "F23",
      "text": "Windows 安装终端命令的机制是运行随包脚本 resources\\runtime\\cli\\command-path.ps1，把 <安装目录>\\resources\\runtime\\cli\\bin 目录写入注册表 HKCU\\Environment 的用户 Path，并用注册表键记录目录归属；移除时按归属清理，不覆盖非本程序管理的目录。0.4.0-rc.2 的脚本另带互斥锁与 PATH 指纹校验（确认后 PATH 再变会以 ESTALE 拒绝）。本次仅静态核对脚本源码，未点击安装，当前用户 Path 中也未包含该目录。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F24",
      "text": "0.4.0-rc.2 实机截图：应用菜单自上而下为「关于 DeepSeek Harness」「设置...」（标注 Ctrl+逗号）、「检查更新...」「管理 dsh 命令...」「开发者工具」（标注 Ctrl+Shift+I）与「退出」，其中「退出」菜单项旁未显示快捷键文字。",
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
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "app-menu"
    },
    {
      "id": "F25",
      "text": "0.4.0-rc.2 实测：在无运行中任务的状态下，从托盘菜单点击「退出 DeepSeek Harness」未弹出确认框，DeepSeek Harness.exe 进程数从 6 变为 0；退出后 ~/.dsh（11 个顶层条目）与 %APPDATA%\\@deepseek-ai\\dsh-desktop（26 个顶层条目）原样保留。官方文档另说明有运行中任务或定时提醒时才会弹退出确认框。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "tray-menu"
    },
    {
      "id": "F26",
      "text": "0.4.0-rc.2 实测：点击窗口右上角 × 后主窗口隐藏（IsWindowVisible 变为 0），而 DeepSeek Harness.exe 的 6 个进程全部继续运行；%APPDATA%\\@deepseek-ai\\dsh-desktop 下存在 background-close-confirmed 标记文件。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "cd084c84a9ad9cbeeb0ad252e7539eee8c37a200",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F27",
      "text": "0.4.0-rc.2 实机截图：主界面顶部有「应用」「编辑」菜单；左侧含「新会话」「插件」「自动化任务」「更多」与工作区列表；会话标题旁显示当前模式（截图为「标准模式」），下方有「对话」「轨迹」标签；输入区含「+」、权限下拉（显示「工作区内修改」）、模型选择器、麦克风与发送按钮，占位提示为「发消息或创建任务，/ 调用指令，@ 文件或对话」；底部状态栏显示轮次步数、tok/s、token 与缓存命中率（单次会话读数，非固定性能指标）。0.4.0-rc.2 的模式下拉仍为五项；0.4.1-alpha.1 官方文档改为智能体、聊天、传统三种内置模式。",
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
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "main-window"
    },
    {
      "id": "F28",
      "text": "0.4.0-rc.2 实机截图：插件页顶部为「我的」「发现」两个标签，右侧有「刷新」与「+ 添加插件」按钮；「我的」页左侧内置插件列出子智能体、网页搜索与获取、Agent 循环、终端、自动电脑操作五项，连接器分组列出飞书、企业微信、钉钉、腾讯会议、Notion、腾讯文档等，实验性分组含语音输入、语音朗读、自定义插件索引；选中「自定义插件索引」时右侧显示 v0.4.0-rc.2 实验性标记、说明与「停用插件」按钮。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "plugins-installed"
    },
    {
      "id": "F29",
      "text": "0.4.0-rc.2 实机截图：插件页「发现」标签在未添加任何索引源时显示「还没有插件索引」与「添加一个插件索引，即可在这里浏览和安装其中的插件」提示，中央按钮为「+ 添加索引源」；添加来源后顶部左侧出现来源下拉与「搜索插件」搜索框，右侧排序默认显示「默认顺序」。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/plugin-market.zh.md",
      "sourcePath": "docs/user/guide/plugin-market.zh.md",
      "blobSha": "399a8df5f5257cbb21cb4a4f773a0cef845b9afd",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md",
      "imageKey": "discover-empty"
    },
    {
      "id": "F30",
      "text": "2026-12-31 实机向「发现」页添加 https://www.agidsh.com/index.json 后，客户端拒绝加载并在列表区显示红字「此索引的格式无效」（右侧附「重试」按钮）；「索引源」对话框内该条下方以红字给出 https://www.agidsh.com/index.json: $.metadata.sortKeys.stars must be an object 校验错误。",
      "surface": "index-service",
      "version": "0.4.0-rc.2",
      "os": [
        "cross"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://www.agidsh.com/index.json",
      "evidencePath": "deliverables/guide-evidence/plugins/index-source/verification-log.md",
      "imageKey": "discover-format-error"
    },
    {
      "id": "F31",
      "text": "Linux 桌面端使用 x64 AppImage，以普通用户权限直接运行；安装命令会创建 ~/.local/bin/dsh 且不修改 shell 启动文件，新终端找不到命令时需把 ~/.local/bin 加入 PATH。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F32",
      "text": "Linux 上的 dsh 命令通过 Bash 与 util-linux 的 setsid、setpriv --pdeathsig 挂载私有软链 launch 指向 AppImage；软链缺失时重启应用，移动或重命名文件后需从新位置启动一次，切换版本前先完全退出，删除文件前通过「管理 dsh 命令… → 移除」恢复原命令。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F33",
      "text": "Linux 与 Windows 的「关于 DeepSeek Harness」使用窗口内弹窗显示产品名称与当前版本，macOS 使用带应用图标的原生关于面板；Linux 缺少 zenity 或 kdialog 时目录选择自动改用浏览模式。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F34",
      "text": "Linux 欢迎页提供最小化与关闭按钮，工作区与 Windows 一样显示「应用」「编辑」菜单；settings.json 的 linuxTrayEnabled 默认 true，设为 false 后点 × 始终最小化，Dock 退出、Alt+F4、Ctrl+Q 与菜单退出均请求退出整个应用。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "linux-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F35",
      "text": "快捷键与顶栏：F12（多媒体键盘 Fn+F12）、macOS Command+Option+I、Windows 与 Linux Ctrl+Shift+I 切换当前聚焦页面的 DevTools，打包版本同样支持；Windows 与 Linux 共用 40 DIP 顶栏，侧栏开关旁的「应用」「编辑」菜单在工作区加载后显示，「应用」含关于、设置、检查更新、开发者工具与退出（Windows 另有管理 dsh 命令），Linux 使用自绘窗口按钮。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "windows",
        "macos",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    },
    {
      "id": "F36",
      "text": "Windows 安装版把安装目录经 DSH_DESKTOP_INSTALLATION_DIRECTORY 传给 Host，desktop profile 据此配置 Workspace 控制器：在该目录或其子目录添加工作区，或把这样的文件夹加入工作区时，界面先询问「仍要添加」还是「重新选择」；macOS、Linux 与开发运行不传该目录。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "windows",
        "macos",
        "linux"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/apps/desktop/README.zh.md",
      "sourcePath": "apps/desktop/README.zh.md",
      "blobSha": "4012ef2f2130d20c1c89e889ee4fa508b7507fe1"
    }
  ],
  "quickFacts": [
    {
      "label": "规范地址与适用面",
      "value": "/dsharness-guide/install/desktop-app/ · 桌面客户端（desktop），不混入纯 CLI 行为"
    },
    {
      "label": "官网安装包版本",
      "value": "{{stat:desktopInstallerVersion}}（版本号取自服务端官方核对记录）"
    },
    {
      "label": "支持平台",
      "value": "Windows 10+ x64；macOS 13+ Apple 芯片（arm64）；Linux x64 AppImage。Intel Mac 官网标注暂不支持"
    },
    {
      "label": "下载入口",
      "value": "官网 https://www.deepseek.com/download/（2026-12-31 核对 EXE 313.3 MB、DMG 287.5 MB、AppImage 411.7 MB）"
    },
    {
      "label": "数据与运行时",
      "value": "主目录默认 ~/.dsh 与 CLI 共享；内置 Node 24.22.3 / pnpm 11.28.5 / Python 3.12.14"
    },
    {
      "label": "一句话记住窗口与退出",
      "value": "点 × 只是隐藏窗口；彻底退出用应用菜单「退出」或托盘「退出 DeepSeek Harness」"
    },
    {
      "label": "卸载数据边界",
      "value": "标准卸载保留 ~/.dsh；官方彻底清理脚本会永久删除 ~/.dsh，切勿未备份执行"
    },
    {
      "label": "Linux 桌面入口",
      "value": "x64 AppImage；安装命令创建 ~/.local/bin/dsh",
      "factRef": "F31"
    }
  ],
  "doc": [
    {
      "id": "close-vs-quit",
      "heading": "关窗口、退出进程和卸载的区别",
      "conclusionZh": "关闭窗口只收起界面，应用菜单或托盘菜单里的退出才结束桌面端进程。",
      "appliesLine": "适用：桌面客户端 desktop · 0.4.0-rc.2 实机核对（2026-12-31）与 0.4.1-alpha.1 官方 README",
      "steps": [
        "打开桌面端后点击右上角 ×（对应菜单行为是隐藏窗口）。",
        "在任务栏右下角点开 ^ 溢出面板，确认 DeepSeek 鲸鱼图标仍在运行，且任务未中断。",
        "需要结束后台任务时，右键该托盘图标选「退出 DeepSeek Harness」，或在顶部「应用」菜单点「退出」。"
      ],
      "commands": [
        "# 只读查看当前桌面端进程数量（PowerShell）",
        "Get-Process -Name \"DeepSeek Harness\" -ErrorAction SilentlyContinue | Measure-Object | Select-Object -ExpandProperty Count"
      ],
      "images": [
        {
          "imageKey": "tray-menu",
          "alt": "系统托盘右键菜单显示打开 DeepSeek Harness 与退出 DeepSeek Harness 两项"
        },
        {
          "imageKey": "app-menu",
          "alt": "应用菜单含关于、设置、检查更新、管理 dsh 命令、开发者工具与退出"
        }
      ],
      "boundaries": [
        "无运行中任务时点托盘退出不弹确认框（本机实测直接退出至 0 进程）。",
        "官方文档注明有运行中任务或定时提醒时会弹退出确认框，可在确认框取消。",
        "退出进程与卸载都会保留 ~/.dsh，但彻底清理脚本除外。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F24",
        "F25",
        "F26"
      ]
    },
    {
      "id": "desktop-vs-cli-web",
      "heading": "桌面客户端与命令行、Web 服务的组件关系",
      "conclusionZh": "桌面客户端是在 Electron 壳里运行的 DSH 应用，与独立命令行和 Web 服务共享部分数据但各自管理运行包。",
      "appliesLine": "适用：桌面客户端与 CLI 对照 · 版本 0.4.0-rc.2 · 跨产品面（surface 分别标注）",
      "steps": [
        "确认桌面壳角色：窗口只是 Electron 界面，真正的 Host 在后台运行。",
        "区分入口：桌面端从安装包启动并绑定随机端口；独立 Web 服务通过 npx 启动并默认使用 3080 端口。",
        "区分插件包：插件是安装进 profile 的功能包，不等同于桌面壳或 CLI 程序本体。"
      ],
      "commands": [],
      "images": [],
      "boundaries": [
        "桌面端与 CLI 的插件激活状态彼此独立，禁用一侧不会改动另一侧。",
        "桌面端 Electron 框架文件版本为 44.11.5（安装目录 version 文件），与 dsh 版本号不是同一口径。"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5",
        "F27"
      ]
    },
    {
      "id": "download-platforms",
      "heading": "支持系统、安装包大小与下载入口",
      "conclusionZh": "官网当前提供 Windows x64、macOS Apple 芯片与 Linux x64 AppImage 三类安装包，下载前核对系统版本和 CPU 架构。",
      "appliesLine": "适用：安装包下载与系统门槛 · 核对日 2026-12-31",
      "steps": [
        "在 Windows 上按 Win+I 打开系统设置，确认系统版本为 Windows 10 或更高，并在「系统信息」核对系统类型为 64 位。",
        "在 Mac 左上角苹果菜单打开「关于本机」，确认芯片为 Apple 芯片（arm64）且系统为 macOS 13 或更高。",
        "在 Linux 上下载 x64 AppImage（官网标注 Linux（x64）与 AppImage），或从官网下载页进入安装包下载，核对文件名中的平台与架构后缀。"
      ],
      "commands": [],
      "images": [],
      "boundaries": [
        "Intel Mac 在官网标注暂不支持；不要强装 arm64 DMG。",
        "固定 CDN 的 Win ARM64 直链实测仍返回 404；Linux x64 AppImage 已可下载。",
        "官网安装包版本与 GitHub 最新预发布标签可能相差一个小版本，以官网下载页文件名为准。"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F9"
      ]
    },
    {
      "id": "ui-overview",
      "heading": "主界面与插件页区域功能及首次配置顺序",
      "conclusionZh": "主界面由顶部菜单、左侧工作区、会话视图、输入区和底部状态栏组成，插件入口在左侧栏。",
      "appliesLine": "适用：界面功能导览 · 0.4.0-rc.2 实机截图于 2026-12-31（头像、昵称与工作区名已脱敏模糊处理）",
      "steps": [
        "先确认左侧工作区：在「工作区」列表选择要使用的目录，或点「新会话」在当前工作区开新会话。",
        "在会话标题旁确认当前模式（截图显示「标准模式」；0.4.0-rc.2 模式下拉仍为五项，0.4.1-alpha.1 官方文档改为智能体、聊天、传统三张卡片），需要回看调用过程时切换「轨迹」标签。",
        "发送任务前检查输入区权限范围下拉（实机为「工作区内修改」）与右侧模型选择器。",
        "进入「插件」页核对「我的」「发现」两个标签；「我的」页实验性分组里的「自定义插件索引」开关控制是否出现「发现」标签。"
      ],
      "commands": [],
      "images": [
        {
          "imageKey": "main-window",
          "alt": "脱敏后的 0.4.0-rc.2 主界面完整截图：左侧导航、标准模式、对话轨迹标签、输入区与底部状态栏"
        },
        {
          "imageKey": "plugins-installed",
          "alt": "插件页「我的」标签截图：自定义插件索引详情与停用插件按钮"
        },
        {
          "imageKey": "discover-empty",
          "alt": "插件页「发现」标签未添加索引源时的空白提示与添加索引源按钮"
        }
      ],
      "boundaries": [
        "底部 tok/s、token 与缓存命中率是单次会话读数，不代表机器固定性能。",
        "「发现」页未加源时为空态，添加不合规索引会提示「此索引的格式无效」。",
        "「自动电脑操作」开关允许智能体操作本机应用，截图时处于关闭状态。"
      ],
      "factRefs": [
        "F27",
        "F28",
        "F29",
        "F30",
        "F35"
      ]
    },
    {
      "id": "shared-dsh-home",
      "heading": "数据目录位置与桌面、CLI 共享边界",
      "conclusionZh": "桌面端和独立 CLI 默认读写同一个 ~/.dsh 主目录，但各自保留插件启用状态与运行包。",
      "appliesLine": "适用：数据目录与共享范围 · 桌面 0.4.0-rc.2 + 独立 CLI",
      "steps": [
        "确认主目录位置：未设置环境变量 DSH_HOME 时为 ~/.dsh（Windows 本机为 C:\\Users\\<用户名>\\.dsh，正文中统一记作 ~/.dsh）。",
        "在 ~/.dsh 下查看 sessions、profiles 等目录（不要打开或外发 .credentials.yaml 的内容）。",
        "查看桌面壳自身配置目录 %APPDATA%\\@deepseek-ai\\dsh-desktop，内含 desktop/settings.json 与日志目录。"
      ],
      "commands": [
        "# 只读列出 Harness 主目录顶层条目（PowerShell）",
        "Get-ChildItem -Force \"$env:USERPROFILE\\.dsh\" | Select-Object Name, Mode"
      ],
      "images": [],
      "boundaries": [
        "会话、设置与凭据共享，但桌面禁用一个插件不会替 CLI 禁用同一插件。",
        "若自定义了 DSH_HOME，桌面端与 CLI 需指向同一环境变量值才会读写同一目录。"
      ],
      "factRefs": [
        "F4",
        "F18"
      ]
    },
    {
      "id": "runtime-and-cli",
      "heading": "内置运行时版本与终端 dsh 命令注册",
      "conclusionZh": "桌面端自带 Node、pnpm 与 Python 运行时；注册终端命令只是把随包 cli\\bin 目录加进用户 PATH。",
      "appliesLine": "适用：内置运行时与 Windows 终端命令 · 0.4.0-rc.2 本机脚本与弹窗核对",
      "steps": [
        "打开应用菜单「管理 dsh 命令...」，弹窗标题显示「将 Desktop 命令添加到终端。」。",
        "在弹窗核对「安装位置：」后的路径：即当前安装目录下的 resources\\runtime\\cli\\bin\\dsh.cmd。",
        "如不需要终端命令，点「取消」或右上角 × 关闭弹窗；如需命令再点「安装」。"
      ],
      "commands": [
        "# 只读核对内置运行时版本（在桌面安装目录下执行）",
        "Get-Content \"D:\\Program Files\\DeepSeek Harness\\resources\\runtime\\primary-runtime\\runtime.json\""
      ],
      "images": [
        {
          "imageKey": "dsh-command-dialog",
          "alt": "将 dsh 命令添加到终端对话框显示安装位置 dsh.cmd 路径以及安装和取消按钮"
        }
      ],
      "boundaries": [
        "安装命令是把 cli\\bin 目录写入 HKCU\\Environment 的用户 Path 首部，不是往 System32 复制文件。",
        "安装后已打开的终端窗口需重开才会读到新的用户 PATH。",
        "本次核对未点击「安装」，避免改动华哥当前用户 PATH。"
      ],
      "factRefs": [
        "F3",
        "F22",
        "F23"
      ]
    },
    {
      "id": "background-process",
      "heading": "后台运行状态与进程驻留验证",
      "conclusionZh": "窗口隐藏后 Host 仍在后台驻留；本机实测隐藏窗口期间 6 个桌面进程持续存活。",
      "appliesLine": "适用：后台驻留验证 · Windows 0.4.0-rc.2 实机窗口句柄与进程计数核对",
      "steps": [
        "点击窗口右上角 × 隐藏窗口，确认桌面看不到 DeepSeek Harness 主窗口。",
        "在 PowerShell 执行进程计数命令，本机实测窗口隐藏后仍返回 6 个同名进程。",
        "右键托盘鲸鱼图标点「打开 DeepSeek Harness」，验证原窗口句柄重新可见。",
        "执行托盘「退出 DeepSeek Harness」后再次计数，本机实测返回 0。"
      ],
      "commands": [
        "tasklist /fi \"imagename eq DeepSeek Harness.exe\""
      ],
      "images": [],
      "boundaries": [
        "后台驻留期间会话与定时任务保持可用，这正是定时提醒需要应用运行的原因。",
        "托盘图标可能被系统收进 ^ 溢出面板，不必手动设置开机自启才能找到它。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F25",
        "F26"
      ]
    },
    {
      "id": "uninstall-cleanup",
      "heading": "标准卸载步骤与可选彻底清理",
      "conclusionZh": "标准卸载保留 ~/.dsh 主目录，官方彻底清理脚本会永久删除它，两者后果完全不同。",
      "appliesLine": "适用：卸载决策与边界 · 官方卸载指南口径 + 本机卸载器注册表只读核对（未执行卸载）",
      "steps": [
        "若安装过终端命令，先在「管理 dsh 命令...」中执行移除。",
        "通过应用菜单「退出」或托盘「退出 DeepSeek Harness」完全结束进程（本机实测退出后 ~/.dsh 不变）。",
        "在 Windows「设置 → 应用 → 已安装的应用」找到 DeepSeek Harness 执行卸载。",
        "如需清理残留，先完整备份 ~/.dsh（含 .credentials.yaml）并阅读官方卸载指南的目录清单再决定。"
      ],
      "commands": [
        "# 只读查看当前卸载注册项与安装位置（PowerShell，只查询不执行卸载）",
        "Get-ItemProperty \"HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*\" | Where-Object DisplayName -eq \"DeepSeek Harness\" | Select-Object DisplayVersion, InstallLocation, UninstallString"
      ],
      "images": [],
      "boundaries": [
        "官方文档称 Windows 卸载器通常会删除应用数据目录与更新缓存，本次未在主力机实测删除结果。",
        "本机卸载器为带 /currentuser 参数的 NSIS 程序；官方清理脚本不进回收站，自定义 DSH_HOME 需另查。",
        "本页不内联一键复制的删除命令，避免未备份误删会话与凭据。"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12",
        "F22"
      ],
      "relatedUrl": "/troubleshooting/#desktop-official"
    },
    {
      "id": "recovery-errors",
      "heading": "常见启动错误、凭据重置与诊断报告",
      "conclusionZh": "遇到恢复对话框时优先用备份和诊断按钮，不要直接删除主目录或整个配置目录。",
      "appliesLine": "适用：恢复对话框与日志位置 · 官方诊断指南固定 commit 核对",
      "steps": [
        "先读弹窗给出的文件路径与错误类别，区分凭据文件被拒、端口占用与插件启动失败。",
        "凭据文件被拒时恢复框按序为「重置并重启」「显示凭据文件」「获取诊断报告」「退出」，默认按钮是「重置并重启」；没有单独的重启按钮。",
        "「重置并重启」先弹默认「取消」的确认框，确认后把凭据文件改名为 <name>.bak-<时间戳>（同目录、重名追加序号）并以空凭据重启，会话、任务、设置与插件状态不变；备份文件仍含旧凭据，确认不再回退后自行删除。",
        "插件导致起不来时选「禁用第三方插件、备份 profile patch 并重启」：把 profile 的 cordis.patch.yml 改名为 cordis.patch.yml.bak-<时间戳> 并在下次启动创建空 patch，已安装包与备份保留，home 级 patch 不变。",
        "需要反馈问题时点「获取诊断报告」，到日志目录取最新的 crash-*.log 并先检查敏感内容（弹窗最多 1,200 个 UTF-16 代码单元与八行诊断，Host stderr 仅留最后 64 Ki 字符）。"
      ],
      "commands": [],
      "images": [],
      "boundaries": [
        "重置凭据生成的 .bak 文件仍包含旧密钥，确认不再回退后自行处理。",
        "凭据被拒时没有插件操作按钮，因为文档不变时重启只会同样失败；修正文件后可点「退出」再重新打开应用。",
        "诊断日志只保留最新 10 份，可能包含第三方插件 stderr 输出。"
      ],
      "factRefs": [
        "F15",
        "F16",
        "F17",
        "F18"
      ],
      "relatedUrl": "/troubleshooting/#desktop-official"
    },
    {
      "id": "updates-versions",
      "heading": "应用内更新机制、更新渠道与版本号核对",
      "conclusionZh": "核对桌面端版本要分开看安装包版本、关于弹窗版本、设置当前版本和 GitHub 标签。",
      "appliesLine": "适用：版本核对与更新渠道 · 本机 0.4.0-rc.2 实测与 2026-12-31 官网安装包",
      "steps": [
        "在应用菜单点「关于 DeepSeek Harness」，核对弹窗里的版本号（0.4.0-rc.2 实测为窗口内对话框，标题 DeepSeek Harness，正文「版本 V0.4.0-rc.2」，底部「确定」）。",
        "在应用菜单点「设置...」进入「通用设置」，滚动到「版本与更新」核对「当前版本」与更新渠道（0.4.0-rc.2 显示「当前版本：0.4.0-rc.2」，渠道「正式版」）。",
        "需要手动查更新时回到「应用」菜单点「检查更新...」（自动检查只查询不下载安装包）。",
        "不要随意连点五次当前版本号；如弹出「切换到每日构建更新渠道？」提示，确认了解风险才决定是否继续。"
      ],
      "commands": [],
      "images": [
        {
          "imageKey": "about-dialog",
          "alt": "关于弹窗显示版本 V0.4.0-rc.2"
        },
        {
          "imageKey": "update-card",
          "alt": "版本与更新卡片显示更新渠道正式版与当前版本 0.4.0-rc.2"
        },
        {
          "imageKey": "update-dropdown",
          "alt": "更新渠道下拉展开仅含正式版与开发版两项"
        },
        {
          "imageKey": "nightly-risk-dialog",
          "alt": "连点五次当前版本弹出切换到每日构建更新渠道风险提示对话框"
        }
      ],
      "boundaries": [
        "关于弹窗写「版本 V0.4.0-rc.2」，设置里写「当前版本：0.4.0-rc.2」，前缀格式不同但版本数值一致。",
        "界面中文叫「正式版 / 开发版 / 每日构建」，对应官方文档的 stable / develop / nightly 概念。",
        "切换更新渠道不会自动降级已安装版本；GitHub 预发布标签不代表桌面稳定包已带该改动。"
      ],
      "factRefs": [
        "F13",
        "F14",
        "F19",
        "F20",
        "F21",
        "F24",
        "F33"
      ]
    },
    {
      "id": "self-check",
      "heading": "本机版本、数据目录与托盘自检清单",
      "conclusionZh": "回到自己电脑核对版本号、主目录位置和托盘菜单三个位置，就能把本页规则落到本机。",
      "appliesLine": "适用：读者本机自检 · 全程只读或打开菜单查看，不执行删除或安装",
      "steps": [
        "打开「关于 DeepSeek Harness」记下弹窗中的版本号，并与设置里的「当前版本」对照。",
        "用只读命令查看 ~/.dsh 是否存在、%APPDATA%\\@deepseek-ai\\dsh-desktop 下是否有 desktop 与 logs 目录。",
        "点开系统托盘 ^ 面板找到鲸鱼图标，右键确认菜单文字为「打开 DeepSeek Harness」和「退出 DeepSeek Harness」。",
        "若你在「发现」页看到「无法读取此索引」或「此索引的格式无效」，记录当时顶部选择的索引源名称，再点「重试」并去「管理索引源…」看错误详情。"
      ],
      "commands": [],
      "images": [],
      "boundaries": [
        "自检清单不需要卸载应用，也不需要点「管理 dsh 命令」里的安装按钮。",
        "不同电脑的进程数会随打开窗口与后台组件变化，不必强行等于本机的 6 个。"
      ],
      "factRefs": [
        "F18",
        "F19",
        "F20",
        "F25",
        "F29"
      ]
    },
    {
      "id": "linux-desktop",
      "heading": "Linux 桌面端：AppImage、dsh 命令与托盘行为",
      "conclusionZh": "0.4.x 起官网提供 Linux x64 AppImage；安装命令写入 ~/.local/bin/dsh，窗口与托盘行为按 Linux 桌面规范单独实现。",
      "appliesLine": "适用：Linux x64 桌面会话 · 版本 0.4.1-alpha.1",
      "steps": [
        "下载 x64 AppImage 后以普通用户权限运行；需要终端命令时按安装流程创建 ~/.local/bin/dsh，新终端找不到命令就把 ~/.local/bin 加入 PATH。",
        "移动或重命名 AppImage 后，从新位置启动一次应用让命令软链自动更新；切换不同版本前先完全退出当前应用。",
        "托盘图标已显示时点 × 会隐藏窗口，否则最小化；将 desktop/settings.json 的 linuxTrayEnabled 设为 false 并重启可让 × 始终最小化。",
        "删除 AppImage 前先在「管理 dsh 命令… → 移除」恢复原命令；目录选择缺少 zenity 或 kdialog 时会自动使用浏览模式。",
        "退出请用 Dock 退出、Alt+F4、Ctrl+Q 或菜单里的退出；有运行中任务或已挂定时提醒时会先弹出退出确认。"
      ],
      "boundaries": [
        "Linux 的 dsh 命令依赖 Bash 与 util-linux；软链缺失时重启应用即可重建。",
        "Linux 与 Windows 的「关于」为窗口内弹窗，macOS 为原生关于面板。",
        "linuxTrayEnabled 默认 true，关闭后窗口不再隐藏到托盘而是最小化。"
      ],
      "factRefs": [
        "F31",
        "F32",
        "F33",
        "F34"
      ]
    }
  ],
  "screens": [
    {
      "id": "s01-close-question",
      "act": "起",
      "template": "Q1",
      "title": "点关闭按钮后任务可能仍在后台运行",
      "summary": "先判断窗口收起后进程是否还在：用进程计数与托盘菜单各看一次。",
      "bullets": [
        "点 × 后窗口隐藏，Host 不退出",
        "托盘菜单可直接打开或退出程序"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F25",
        "F26"
      ],
      "docAnchor": "close-vs-quit",
      "body": {
        "questions": [
          {
            "id": "q-s01-1",
            "prompt": "在 Windows 桌面端点窗口右上角 × 后，默认发生哪种行为？",
            "options": [
              "主窗口隐藏，后台进程与 Host 继续运行",
              "全部桌面进程立即结束",
              "自动执行应用卸载"
            ],
            "correctIndex": 0,
            "explanation": "本机实测点 × 后 IsWindowVisible 为 0，而 6 个 DeepSeek Harness.exe 进程仍在运行。",
            "factId": "F26"
          },
          {
            "id": "q-s01-2",
            "prompt": "无运行中任务时，用哪种方式可以让桌面端进程完全退出？",
            "options": [
              "再点一次窗口 ×",
              "在托盘右键菜单点「退出 DeepSeek Harness」",
              "最小化主窗口"
            ],
            "correctIndex": 1,
            "explanation": "本机实测从托盘菜单点退出后进程数从 6 降为 0，且无确认框。",
            "factId": "F25"
          }
        ]
      }
    },
    {
      "id": "s02-four-identities",
      "act": "起",
      "template": "T3",
      "title": "桌面客户端、终端命令、Web 服务与插件包的边界",
      "summary": "把四个概念条目归入对应的组件类别，分清壳、运行时与功能包。",
      "bullets": [
        "共享 ~/.dsh 不等于共用插件开关",
        "Host 绑定端口按产品面区分"
      ],
      "factRefs": [
        "F3",
        "F4",
        "F5"
      ],
      "docAnchor": "desktop-vs-cli-web",
      "body": {
        "groups": [
          {
            "id": "shell",
            "label": "桌面壳与窗口"
          },
          {
            "id": "cli",
            "label": "终端命令"
          },
          {
            "id": "web",
            "label": "Web 服务"
          },
          {
            "id": "pkg",
            "label": "插件包"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "Electron 窗口与应用菜单「退出」",
            "groupId": "shell"
          },
          {
            "id": "i2",
            "label": "cli\\bin\\dsh.cmd 与用户 PATH 目录项",
            "groupId": "cli"
          },
          {
            "id": "i3",
            "label": "通过 npx 启动并默认监听 3080 的服务",
            "groupId": "web"
          },
          {
            "id": "i4",
            "label": "装进 profile、声明 dsh.bundle.patch 的包",
            "groupId": "pkg"
          },
          {
            "id": "i5",
            "label": "关 × 后隐藏窗口但后台继续驻留的形态",
            "groupId": "shell"
          },
          {
            "id": "i6",
            "label": "「管理 dsh 命令」弹窗注册到 PATH 的启动器",
            "groupId": "cli"
          },
          {
            "id": "i7",
            "label": "浏览器访问的界面形态，默认端口与桌面随机端口不同",
            "groupId": "web"
          },
          {
            "id": "i8",
            "label": "桌面端与 CLI 各自管理启用开关的包",
            "groupId": "pkg"
          }
        ]
      }
    },
    {
      "id": "s03-platform-check",
      "act": "承",
      "template": "T2",
      "title": "先核对系统版本与芯片架构再下载安装包",
      "summary": "选择你的操作系统与 CPU 架构，查看官网当前是否提供对应直链安装包。",
      "bullets": [
        "官网直链有 Win x64、Mac arm64 与 Linux x64",
        "下载页明示 Intel Mac 暂不支持"
      ],
      "factRefs": [
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "docAnchor": "download-platforms",
      "body": {
        "controls": [
          {
            "id": "os",
            "label": "操作系统",
            "options": [
              "windows",
              "macos",
              "linux"
            ]
          },
          {
            "id": "arch",
            "label": "CPU 架构",
            "parentControlId": "os",
            "options": [
              "x64",
              "arm64",
              "intel"
            ],
            "optionsByParent": {
              "windows": [
                "x64",
                "arm64"
              ],
              "macos": [
                "arm64",
                "intel"
              ],
              "linux": [
                "x64"
              ]
            }
          }
        ],
        "optionLabels": {
          "windows": "Windows",
          "macos": "macOS",
          "linux": "Linux",
          "x64": "x64 (64 位 Intel/AMD)",
          "arm64": "ARM64",
          "intel": "Intel x86_64"
        },
        "rules": [
          {
            "id": "r-win-x64",
            "when": {
              "os": "windows",
              "arch": "x64"
            },
            "available": true,
            "resultZh": "官网提供 Windows x64 安装包：0.4.0-rc.2 EXE（313.3 MB），要求 Windows 10 及以上。",
            "actionZh": "到官网下载页下载文件名含 win-x64 的安装包，并核对 Windows 版本不低于 10。",
            "factRef": "F7"
          },
          {
            "id": "r-win-arm64",
            "when": {
              "os": "windows",
              "arch": "arm64"
            },
            "available": false,
            "resultZh": "官网下载页未提供 Win ARM64 入口；固定 CDN 的 dsh-latest-windows-arm64.exe 实测返回 404。",
            "actionZh": "不要下载不存在的直链；关注官方 Release 标签变化与后续下载页更新。",
            "factRef": "F9"
          },
          {
            "id": "r-mac-arm64",
            "when": {
              "os": "macos",
              "arch": "arm64"
            },
            "available": true,
            "resultZh": "官网提供 macOS arm64 DMG：0.4.0-rc.2（287.5 MB），要求 macOS 13 及以上。",
            "actionZh": "确认「关于本机」显示 Apple 芯片且系统版本不低于 macOS 13 后下载。",
            "factRef": "F8"
          },
          {
            "id": "r-mac-intel",
            "when": {
              "os": "macos",
              "arch": "intel"
            },
            "available": false,
            "resultZh": "官网下载页明确标注 Intel 芯片 Mac 暂不支持。",
            "actionZh": "不要强装 arm64 DMG；留意官网后续兼容说明。",
            "factRef": "F6"
          },
          {
            "id": "r-linux-x64",
            "when": {
              "os": "linux",
              "arch": "x64"
            },
            "available": true,
            "resultZh": "官网提供 Linux x64 AppImage：0.4.0-rc.2（411.7 MB），固定 CDN 直链实测返回 HTTP 200。",
            "actionZh": "下载 .AppImage 并赋予可执行权限后运行；最低发行版要求以官网下载页说明为准。",
            "factRef": "F9"
          }
        ]
      }
    },
    {
      "id": "s04-ui-hotspots",
      "act": "承",
      "template": "T5",
      "title": "主界面与插件页的功能区域分布",
      "summary": "点选截图上的编号热点查看对应区域职责；所有坐标按百分比定位，缩放不失真。",
      "bullets": [
        "头像、昵称与工作区名已模糊脱敏",
        "插件页「自定义插件索引」控制「发现」标签"
      ],
      "factRefs": [
        "F27",
        "F28",
        "F29"
      ],
      "docAnchor": "ui-overview",
      "body": {
        "imageKey": "main-window",
        "alt": "桌面客户端主界面六个功能热点导览图",
        "points": [
          {
            "id": "h1",
            "n": 1,
            "label": "应用菜单",
            "x": 2.5,
            "y": 2.5,
            "text": "左上角「应用」「编辑」菜单集中放置关于、设置、检查更新、管理 dsh 命令与退出入口（实机菜单原文见图）。",
            "factRef": "F24"
          },
          {
            "id": "h2",
            "n": 2,
            "label": "左侧主导航",
            "x": 4,
            "y": 20,
            "text": "「新会话」「插件」「自动化任务」「更多」：插件管理与实验性开关从「插件」进入。",
            "factRef": "F28"
          },
          {
            "id": "h3",
            "n": 3,
            "label": "工作区列表",
            "x": 3,
            "y": 33.5,
            "text": "「工作区」下列出本机目录工作区与会话（左侧名称区已脱敏模糊）；桌面端与 CLI 共享工作区记录。",
            "factRef": "F4"
          },
          {
            "id": "h4",
            "n": 4,
            "label": "运行模式",
            "x": 30,
            "y": 8,
            "text": "会话标题旁的「标准模式」下拉（位于窗口顶部）在 0.4.0-rc.2 仍控制 Agent 运行方式；0.4.1-alpha.1 官方文档改为智能体、聊天、传统三种内置模式，默认智能体模式。",
            "factRef": "F27"
          },
          {
            "id": "h5",
            "n": 5,
            "label": "对话与轨迹",
            "x": 26,
            "y": 11.8,
            "text": "会话顶部「对话」与「轨迹」标签：前者看消息流，后者看执行轨迹明细。",
            "factRef": "F27"
          },
          {
            "id": "h6",
            "n": 6,
            "label": "权限与模型",
            "x": 38,
            "y": 93,
            "text": "底部输入区左下有权限范围下拉（实机显示「工作区内修改」，点位即此处），右侧为模型选择器、麦克风与发送按钮；底部 tok/s 与缓存命中为单次会话读数。",
            "factRef": "F27"
          }
        ]
      }
    },
    {
      "id": "s05-shared-home",
      "act": "承",
      "template": "T1",
      "title": "桌面与 CLI 共用数据目录但插件开关独立",
      "summary": "在沙盘里按顺序操作，观察「共享目录」与「独立插件开关」如何同时成立。",
      "bullets": [
        "会话数据写入同一 ~/.dsh",
        "插件启用状态各管各的"
      ],
      "factRefs": [
        "F4",
        "F5"
      ],
      "docAnchor": "shared-dsh-home",
      "body": {
        "initialStateId": "st0",
        "goalStateIds": [
          "st-done"
        ],
        "states": [
          {
            "id": "st0",
            "label": "起点：桌面与 CLI 共用默认 ~/.dsh",
            "desc": "会话与凭据文件在主目录共享；当前桌面插件 P 为启用，CLI 插件 P 未启用。"
          },
          {
            "id": "st1",
            "label": "桌面端禁用了插件 P",
            "desc": "桌面 profile 中插件 P 停用；CLI 的插件启用状态未被改动。"
          },
          {
            "id": "st2",
            "label": "桌面端产生了新会话 S",
            "desc": "会话记录写入 ~/.dsh 下的会话存储目录。"
          },
          {
            "id": "st3",
            "label": "CLI 侧读到共享会话 S",
            "desc": "因为默认 DSH_HOME 相同，CLI 可读取主目录中的会话；但 CLI 的插件开关仍独立。"
          },
          {
            "id": "st-done",
            "label": "已分清共享层与隔离层",
            "desc": "你已完成对照：数据目录共享一层，插件激活与锁文件隔离一层。"
          }
        ],
        "actions": [
          {
            "id": "a1",
            "label": "在桌面端禁用插件 P",
            "from": "st0",
            "to": "st1",
            "noteZh": "只改桌面 profile 的插件启用状态。",
            "factRef": "F4"
          },
          {
            "id": "a2",
            "label": "在桌面端新建一条会话 S",
            "from": "st1",
            "to": "st2",
            "noteZh": "新会话写入共享主目录。",
            "factRef": "F4"
          },
          {
            "id": "a3",
            "label": "切到 CLI 读取主目录会话列表",
            "from": "st2",
            "to": "st3",
            "noteZh": "共享目录使会话可见。",
            "factRef": "F4"
          },
          {
            "id": "a4",
            "label": "完成核对",
            "from": "st3",
            "to": "st-done",
            "noteZh": "同时记住了数据共享与开关隔离。",
            "factRef": "F4"
          },
          {
            "id": "a-reset",
            "label": "回退到上一步初始态重新演示",
            "from": [
              "st1",
              "st2",
              "st3",
              "st-done"
            ],
            "to": "st0",
            "noteZh": "沙盘内重置演示状态，不影响真实文件。"
          }
        ]
      }
    },
    {
      "id": "s06-runtime-built-in",
      "act": "承",
      "template": "T2",
      "title": "桌面自带运行时，本机可不另装 Node",
      "summary": "选择你的使用方式，查看它会用到哪份运行时以及是否需要额外环境。",
      "bullets": [
        "内置 Node 24.22.3 与 pnpm 11.28.5",
        "终端命令指向安装目录内 dsh.cmd"
      ],
      "factRefs": [
        "F3",
        "F22",
        "F23"
      ],
      "docAnchor": "runtime-and-cli",
      "body": {
        "controls": [
          {
            "id": "usage",
            "label": "使用方式",
            "options": [
              "desktop-gui",
              "terminal-dsh",
              "standalone-web-cli"
            ]
          }
        ],
        "optionLabels": {
          "desktop-gui": "只用桌面客户端图形界面",
          "terminal-dsh": "在 PowerShell 里输入 dsh 命令",
          "standalone-web-cli": "独立用 npx 启动 Web 服务"
        },
        "rules": [
          {
            "id": "ru1",
            "when": {
              "usage": "desktop-gui"
            },
            "available": true,
            "resultZh": "直接使用应用内置运行时：runtime.json 实测记录 Node 24.22.3、pnpm 11.28.5、Python 3.12.14，不要求系统预装 Node。",
            "actionZh": "正常安装并启动桌面客户端即可。",
            "factRef": "F3"
          },
          {
            "id": "ru2",
            "when": {
              "usage": "terminal-dsh"
            },
            "available": true,
            "resultZh": "终端里的 dsh 来自安装目录 resources\\runtime\\cli\\bin\\dsh.cmd；安装动作是把该 cli\\bin 目录写入用户 PATH。",
            "actionZh": "在「管理 dsh 命令...」弹窗核对路径后点「安装」，并重开终端窗口让新 PATH 生效。",
            "factRef": "F23"
          },
          {
            "id": "ru3",
            "when": {
              "usage": "standalone-web-cli"
            },
            "available": true,
            "resultZh": "独立 npx Web 方式走本机 npx/npm 获取包，默认端口 3080；与桌面 Host 的随机端口分开。",
            "actionZh": "若只想用浏览器界面且不装桌面壳，再单独准备 npx 环境。",
            "factRef": "F5"
          }
        ]
      }
    },
    {
      "id": "s07-behavior-sandbox",
      "act": "转",
      "template": "T1",
      "title": "隐藏窗口、完全退出与卸载清理对照",
      "summary": "点击动作观察「窗口可见」「进程数量」「~/.dsh 是否保留」三项状态变化。",
      "bullets": [
        "沙盘只演示逻辑，不执行真实命令",
        "彻底清理是不可逆终态（可点重置沙盘重玩）"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F10",
        "F12",
        "F25",
        "F26"
      ],
      "docAnchor": "background-process",
      "body": {
        "initialStateId": "running",
        "goalStateIds": [
          "uninstalled-kept",
          "wiped"
        ],
        "terminalStates": [
          "wiped"
        ],
        "terminalNoteZh": "「彻底清理后」是不可逆终态：~/.dsh 已永久删除。真实环境只能事前备份恢复；沙盘可点下方「重置沙盘」回到初始状态。",
        "states": [
          {
            "id": "running",
            "label": "运行中：窗口可见",
            "metrics": {
              "window": "可见",
              "process": "驻留运行（本机实测 6 进程）",
              "home": "~/.dsh 完好"
            }
          },
          {
            "id": "hidden",
            "label": "点 × 后：窗口隐藏到托盘",
            "metrics": {
              "window": "隐藏（IsWindowVisible=0）",
              "process": "仍在后台运行（本机实测 6 进程）",
              "home": "~/.dsh 完好"
            }
          },
          {
            "id": "quit",
            "label": "完全退出：进程结束",
            "metrics": {
              "window": "已关闭",
              "process": "全部退出（本机实测 0 进程）",
              "home": "~/.dsh 保留"
            }
          },
          {
            "id": "uninstalled-kept",
            "label": "标准卸载后：应用移除、数据保留",
            "metrics": {
              "window": "应用已卸载",
              "process": "无进程",
              "home": "~/.dsh 按官方文档保留"
            }
          },
          {
            "id": "wiped",
            "label": "彻底清理后：~/.dsh 被永久删除",
            "metrics": {
              "window": "应用已卸载",
              "process": "无进程",
              "home": "~/.dsh 已永久删除（不进回收站）"
            }
          }
        ],
        "actions": [
          {
            "id": "b1",
            "label": "点击窗口右上角 ×",
            "from": "running",
            "to": "hidden",
            "noteZh": "只隐藏窗口，不结束进程。",
            "factRef": "F26"
          },
          {
            "id": "b2",
            "label": "点托盘菜单「打开 DeepSeek Harness」",
            "from": "hidden",
            "to": "running",
            "noteZh": "唤回原窗口句柄。",
            "factRef": "F2"
          },
          {
            "id": "b3",
            "label": "点托盘「退出 DeepSeek Harness」",
            "from": "hidden",
            "to": "quit",
            "noteZh": "无运行中任务时直接退出进程。",
            "factRef": "F25"
          },
          {
            "id": "b4",
            "label": "在应用菜单点「退出」",
            "from": "running",
            "to": "quit",
            "noteZh": "结束桌面进程，~/.dsh 不动。",
            "factRef": "F25"
          },
          {
            "id": "b5",
            "label": "重新启动桌面客户端",
            "from": "quit",
            "to": "running",
            "noteZh": "重新读取保留的 ~/.dsh。"
          },
          {
            "id": "b6",
            "label": "执行标准卸载（官方口径）",
            "from": "quit",
            "to": "uninstalled-kept",
            "noteZh": "卸载器移除程序；~/.dsh 保留，应用数据目录按官方说明通常清理。",
            "factRef": "F10"
          },
          {
            "id": "b7",
            "label": "重装桌面客户端并启动",
            "from": "uninstalled-kept",
            "to": "running",
            "noteZh": "重装后应用重新读取仍保留的 ~/.dsh。"
          },
          {
            "id": "b8",
            "label": "运行官方彻底清理脚本（危险演示）",
            "from": [
              "quit",
              "uninstalled-kept"
            ],
            "to": "wiped",
            "noteZh": "永久删除默认 ~/.dsh，不进回收站。",
            "factRef": "F12"
          }
        ]
      }
    },
    {
      "id": "s08-uninstall-order",
      "act": "转",
      "template": "T2",
      "title": "先备份再决定卸载保留还是彻底清理",
      "summary": "选择是否装过终端命令以及是否保留数据，生成分步卸载顺序。",
      "bullets": [
        "卸载前先移除命令并退出进程",
        "脚本永久删除，本页不给出可复制删除命令"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F12"
      ],
      "docAnchor": "uninstall-cleanup",
      "body": {
        "controls": [
          {
            "id": "hasCmd",
            "label": "是否安装过终端 dsh 命令",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "keepData",
            "label": "是否保留会话与凭据（~/.dsh）",
            "options": [
              "keep",
              "wipe"
            ]
          }
        ],
        "optionLabels": {
          "yes": "安装过（或不确定）",
          "no": "确定没装过",
          "keep": "保留 ~/.dsh 数据",
          "wipe": "不再保留、要彻底清理"
        },
        "rules": [
          {
            "id": "u-yk",
            "when": {
              "hasCmd": "yes",
              "keepData": "keep"
            },
            "available": true,
            "resultZh": "顺序：移除命令 → 完全退出 → 标准卸载。",
            "actionZh": "1. 应用菜单「管理 dsh 命令...」点「移除」；2. 托盘右键「退出 DeepSeek Harness」；3. 在系统已安装应用里卸载。完成后核对 ~/.dsh 仍在，勿运行清理脚本。",
            "factRef": "F11"
          },
          {
            "id": "u-nk",
            "when": {
              "hasCmd": "no",
              "keepData": "keep"
            },
            "available": true,
            "resultZh": "顺序：完全退出 → 标准卸载。",
            "actionZh": "1. 托盘右键「退出 DeepSeek Harness」确认退出（点 × 不算退出）；2. 系统设置中卸载；3. 核对 ~/.dsh 目录与文件未动。",
            "factRef": "F25"
          },
          {
            "id": "u-yw",
            "when": {
              "hasCmd": "yes",
              "keepData": "wipe"
            },
            "available": false,
            "resultZh": "不可逆高风险分支：彻底清理会删除共享主目录（含 CLI 数据）。",
            "actionZh": "先完整备份 ~/.dsh 与 .credentials.yaml 到别处并确认可打开备份；再按「yes + keep」顺序卸载，最后对照官方卸载指南的清理清单人工核对范围（自定义 DSH_HOME 单独核查）。",
            "factRef": "F12"
          },
          {
            "id": "u-nw",
            "when": {
              "hasCmd": "no",
              "keepData": "wipe"
            },
            "available": false,
            "resultZh": "不可逆高风险分支：脚本删除不进回收站。",
            "actionZh": "先备份 ~/.dsh；退出并卸载后阅读官方卸载指南的清理范围说明，自定义 DSH_HOME 目录脚本不会替你自动识别删除。",
            "factRef": "F12"
          }
        ]
      }
    },
    {
      "id": "s09-recovery-detective",
      "act": "转",
      "template": "T4",
      "title": "启动失败先按恢复框备份再处理",
      "summary": "根据恢复对话框给出的症状，选出风险最小的第一步（每个场景都有错误分支供对比）。",
      "bullets": [
        "优先定位原因与使用自动备份",
        "不要直接删 ~/.dsh 或运行清理脚本"
      ],
      "factRefs": [
        "F15",
        "F16",
        "F17"
      ],
      "docAnchor": "recovery-errors",
      "body": {
        "scenarios": [
          {
            "id": "sc1",
            "title": "场景一：启动提示 .credentials.yaml 凭据无效",
            "symptom": "恢复框提供「重置并重启」「显示凭据文件」「获取诊断报告」「退出」。",
            "factRef": "F15",
            "options": [
              {
                "label": "先点「显示凭据文件」或「获取诊断报告」核对路径与原因",
                "correct": true,
                "explain": "不丢会话与插件状态；恢复框按序是「重置并重启」「显示凭据文件」「获取诊断报告」「退出」，默认「重置并重启」，重置先弹默认「取消」的确认框，再把凭据文件改名 <name>.bak-<时间戳>。"
              },
              {
                "label": "直接删除整个 ~/.dsh 目录后重启",
                "correct": false,
                "explain": "会连会话、设置和共享 CLI 数据一起删掉，代价远大于凭据文件本身。"
              }
            ]
          },
          {
            "id": "sc2",
            "title": "场景二：装第三方插件后 Host 启动失败",
            "symptom": "恢复框提供「禁用第三方插件、备份 profile patch 并重启」选项。",
            "factRef": "F16",
            "options": [
              {
                "label": "选「禁用第三方插件、备份 profile patch 并重启」",
                "correct": true,
                "explain": "会把 profile 的 cordis.patch.yml 改名为 cordis.patch.yml.bak-<时间戳>，下次启动新建空 patch，已安装包与 home 级 patch 保留。"
              },
              {
                "label": "直接运行官方彻底清理脚本",
                "correct": false,
                "explain": "彻底清理会连共享主目录里的会话与凭据一起永久删除，没有必要。"
              }
            ]
          },
          {
            "id": "sc3",
            "title": "场景三：恢复框提示 listen EADDRINUSE",
            "symptom": "错误信息包含 EADDRINUSE（多见于手动把端口 patch 成固定端口后）。",
            "factRef": "F5",
            "options": [
              {
                "label": "退出其他正在运行的 DSH 实例或换回原随机端口配置",
                "correct": true,
                "explain": "官方恢复口径中端口占用提示退出占用实例；桌面默认随机端口一般不撞 3080。"
              },
              {
                "label": "点击禁用第三方插件按钮处理端口冲突",
                "correct": false,
                "explain": "官方诊断说明端口占用类恢复框给的是退出其他实例提示，而不是插件恢复按钮。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "s10-version-match",
      "act": "转",
      "template": "Q1",
      "title": "安装包、应用内版本与标签分面核对",
      "summary": "把界面格式差异、更新渠道中文名与 GitHub 预发布标签分开判断。",
      "bullets": [
        "关于面板与设置版本数值一致",
        "nightly 在中文界面叫「每日构建」"
      ],
      "factRefs": [
        "F14",
        "F19",
        "F20",
        "F21"
      ],
      "docAnchor": "updates-versions",
      "body": {
        "questions": [
          {
            "id": "q-s10-1",
            "prompt": "关于弹窗写「版本 V0.4.0-rc.2」，设置里写「当前版本：0.4.0-rc.2」，两者是什么关系？",
            "options": [
              "两处版本数值同为 0.4.0-rc.2，只是大小写 V 与冒号格式不同",
              "设置页内核版本比桌面壳旧了一个小版本",
              "说明应用被降级过"
            ],
            "correctIndex": 0,
            "explanation": "本次 0.4.0-rc.2 实机两个位置均为 0.4.0-rc.2，只是文案前缀格式不同；Windows 与 Linux 的关于为窗口内对话框，macOS 为原生面板。",
            "factId": "F20"
          },
          {
            "id": "q-s10-2",
            "prompt": "连点五次「当前版本」后想保持原更新渠道不变，应该怎么做？",
            "options": [
              "点「切换到每日构建」",
              "在弹出的「切换到每日构建更新渠道？」框点「取消」",
              "连点六次"
            ],
            "correctIndex": 1,
            "explanation": "实测点「取消」后弹窗关闭，更新渠道仍为「正式版」（前后截图区域像素一致）。",
            "factId": "F21"
          }
        ]
      }
    },
    {
      "id": "s11-final-quiz",
      "act": "合",
      "template": "Q1",
      "title": "用三道题核对窗口、进程与数据目录",
      "summary": "三道综合题对应文末自测区，覆盖关窗、退出、卸载保留与彻底清理。",
      "bullets": [
        "每题都对应公开事实表编号",
        "答错可直接看解析与事实编号"
      ],
      "factRefs": [
        "F1",
        "F4",
        "F10",
        "F12"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "q-fin-1",
            "prompt": "点了窗口 × 但任务还在跑，最准确的解释是？",
            "options": [
              "× 默认只隐藏窗口，进程与 Host 仍在运行",
              "系统把任务转移到了 CLI",
              "电脑进入了休眠"
            ],
            "correctIndex": 0,
            "explanation": "F1 / F26 实测：点 × 后窗口不可见但 6 个进程仍在运行。",
            "factId": "F1"
          },
          {
            "id": "q-fin-2",
            "prompt": "标准卸载桌面端后，~/.dsh 里的会话与凭据按官方文档会怎样？",
            "options": [
              "与卸载器一起删除",
              "默认保留（因为 ~/.dsh 与独立 CLI 共享）",
              "自动上传到 GitHub"
            ],
            "correctIndex": 1,
            "explanation": "F10：官方卸载文档口径为标准卸载保留 Harness 主目录 ~/.dsh。",
            "factId": "F10"
          },
          {
            "id": "q-fin-3",
            "prompt": "哪种操作会永久删除默认 ~/.dsh 且不进回收站？",
            "options": [
              "应用菜单「退出」",
              "托盘菜单「退出 DeepSeek Harness」",
              "官方卸载指南里的彻底清理脚本"
            ],
            "correctIndex": 2,
            "explanation": "F12：彻底清理脚本永久删除默认主目录，执行前必须先备份。",
            "factId": "F12"
          }
        ]
      }
    },
    {
      "id": "s12-action-checklist",
      "act": "合",
      "template": "Q1",
      "title": "回本机核对版本号、数据目录与托盘三处",
      "summary": "按三步只读清单在自己电脑上核对一遍，确认本页规则与你的实机一致。",
      "bullets": [
        "核对关于弹窗与设置当前版本",
        "核对 ~/.dsh 与桌面壳配置目录",
        "核对托盘两项菜单原文"
      ],
      "factRefs": [
        "F19",
        "F20",
        "F25",
        "F29"
      ],
      "docAnchor": "self-check",
      "body": {
        "checklist": [
          "第 1 处：应用菜单「关于 DeepSeek Harness」与设置「通用设置」底部的版本号。",
          "第 2 处：用资源管理器或只读命令查看 ~/.dsh 与 %APPDATA%\\@deepseek-ai\\dsh-desktop。",
          "第 3 处：任务栏右下角 ^ 溢出面板里的鲸鱼图标及右键两项菜单文字。"
        ],
        "questions": [
          {
            "id": "q-s12-1",
            "prompt": "如果你在插件页「发现」标签看到「无法读取此索引」，第一步应该记录什么？",
            "options": [
              "立即卸载桌面客户端并删除 ~/.dsh",
              "记录当前选中的索引源名称与地址，先点「重试」并在「管理索引源…」核对具体错误",
              "连点五次版本号"
            ],
            "correctIndex": 1,
            "explanation": "F29/F30：索引读取失败与桌面端卸载无关；保留报错与源地址信息便于核对索引可达性。",
            "factId": "F29"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "「发现」页红字提示「无法读取此索引」或「此索引的格式无效」（右侧附「重试」）",
      "cause": "「无法读取此索引」指索引内容未成功读取；「此索引的格式无效」指 JSON 已取到但字段未通过官方 format 1 校验（实机添加本站当前 JSON 即属后者）。",
      "firstStep": "先点「重试」，再打开左侧索引源下拉底部的「管理索引源…」，查看该源下方红字给出的错误详情与 JSON 路径。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F29",
        "F30"
      ]
    },
    {
      "symptom": "点了 × 或按 ⌘W 后窗口不见了（对应排错页 D01）",
      "cause": "默认行为是关闭主窗口即隐藏窗口，Host 与任务继续运行。",
      "firstStep": "Windows 点托盘 ^ 面板里的图标右键「打开 DeepSeek Harness」唤回；要停止后台用「退出 DeepSeek Harness」。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F1",
        "F2",
        "F25",
        "F26"
      ]
    },
    {
      "symptom": "卸载桌面端后，会话、凭据和插件配置还在（D02）",
      "cause": "卸载保留 Harness 主目录 ~/.dsh（与独立 CLI 共用），避免误删用户数据。",
      "firstStep": "若还要用数据就保留该目录；若确认彻底清空，先完整备份再按官方卸载指南核对清理范围。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F4",
        "F10",
        "F12"
      ]
    },
    {
      "symptom": "启动弹凭据文件无效恢复框 / .credentials.yaml 报错（D03）",
      "cause": "默认凭据文件校验失败，Host 拒绝继续启动并给出恢复选项。",
      "firstStep": "先点「显示凭据文件」核对位置；需要重置时点「重置并重启」并在确认框确认，生成 <name>.bak-<时间戳> 备份后再填密钥。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F15",
        "F17"
      ]
    },
    {
      "symptom": "安装第三方插件后桌面端起不来 / Host 崩溃（D04）",
      "cause": "插件变更触发 Host 启动失败，弹出致命错误恢复框。",
      "firstStep": "选「禁用第三方插件、备份 profile patch 并重启」，进插件页逐个排查最近安装的包。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F16",
        "F17"
      ]
    },
    {
      "symptom": "提示更新重启超时或更新渠道异常（D05）",
      "cause": "长连接插件可能使更新重启等待超时（官方 0.4.0-alpha.1 Release Notes 列为已修复项）。",
      "firstStep": "先在「关于 DeepSeek Harness」核对当前版本，再到应用菜单点「检查更新...」手动查询，确认前不会自动安装。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F13",
        "F14",
        "F19"
      ]
    }
  ],
  "quiz": [
    {
      "question": "点窗口右上角 × 与在托盘菜单点「退出 DeepSeek Harness」有什么本质区别？",
      "answer": "点 × 只隐藏主窗口，后台进程与 Host 继续运行（实测隐藏时 6 个进程仍在）；托盘「退出 DeepSeek Harness」结束进程（实测无运行中任务时直接退至 0 进程）。两者都不删除 ~/.dsh。",
      "factRefs": [
        "F1",
        "F25",
        "F26"
      ]
    },
    {
      "question": "「退出」「标准卸载」「运行官方彻底清理脚本」三者的数据后果如何排序？",
      "answer": "退出：不删任何目录；标准卸载：保留 ~/.dsh（Windows 应用数据目录按官方文档通常清理，本机未实测删除）；彻底清理脚本：永久删除默认 ~/.dsh 及桌面数据/缓存目录，不进回收站。",
      "factRefs": [
        "F10",
        "F12",
        "F25"
      ]
    },
    {
      "question": "桌面端已经内置了运行时，终端里的 dsh 命令来自哪里？",
      "answer": "在「管理 dsh 命令...」里安装后，Windows 把 <安装目录>\\resources\\runtime\\cli\\bin 写入用户 PATH，调用的是里面的 dsh.cmd，而不是另装一份独立运行时。",
      "factRefs": [
        "F3",
        "F22",
        "F23"
      ]
    },
    {
      "question": "为什么本页不把「发现」页默认源失败写成「桌面端网络故障」？",
      "answer": "因为实测现象只证明当前环境下从该源读不到索引（界面报「无法读取此索引」），外部根域 404 与界面失败之间缺少请求级抓包证据，不把相关性直接写成因果。",
      "factRefs": [
        "F29",
        "F30"
      ]
    }
  ],
  "faq": [
    {
      "question": "关于面板显示的版本号是多少？有没有单独的内核版本号？",
      "answer": "本机 0.4.0-rc.2 的「关于 DeepSeek Harness」对话框只显示「版本 V0.4.0-rc.2」，未单列内核版本；内置运行时的 Node/pnpm/Python 精确版本可在安装目录 resources\\runtime\\primary-runtime\\runtime.json 核对。0.4.0-rc.2 在 Windows 上关于为窗口内对话框，macOS 为带应用图标的原生面板。",
      "factRefs": [
        "F3",
        "F19"
      ]
    },
    {
      "question": "界面上的 stable、develop、nightly 对应什么中文？",
      "answer": "设置「更新渠道」下拉显示「正式版」与「开发版」；连续点击五次当前版本解锁的渠道在弹窗里叫「每日构建」。",
      "factRefs": [
        "F20",
        "F21"
      ]
    },
    {
      "question": "这台电脑装在 D 盘非默认目录会影响命令注册吗？",
      "answer": "弹窗显示的路径就是实际安装目录下的 dsh.cmd（例如 D:\\Program Files\\DeepSeek Harness\\resources\\runtime\\cli\\bin\\dsh.cmd）；PATH 写入的是该目录的 cli\\bin 子目录，随安装位置变化。",
      "factRefs": [
        "F22",
        "F23"
      ]
    },
    {
      "question": "本页截图做了哪些脱敏处理？",
      "answer": "所有完整窗口截图均对左下角头像与昵称、左侧工作区名称以及右上角环境卡中的工作区名做了像素化与模糊处理；仅保留菜单、按钮、路径结构与非个人配置文字。原始未脱敏截图只存于本地非公开证据目录。",
      "factRefs": [
        "F27",
        "F28"
      ]
    }
  ]
};
