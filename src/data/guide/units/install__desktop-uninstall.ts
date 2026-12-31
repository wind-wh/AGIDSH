import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "install/desktop-uninstall",
    "section": "install",
    "slug": "desktop-uninstall",
    "canonical": "/dsharness-guide/install/desktop-uninstall/",
    "title": "桌面客户端卸载步骤与数据目录清理",
    "titleTag": "DeepSeek Harness 桌面客户端卸载与数据目录清理 - AGIDSH",
    "description": "按官方卸载文档与 Windows 实机注册表核对桌面端卸载顺序：先移除 dsh 终端命令并退出进程，再从系统设置卸载应用，区分默认保留的用户主目录与可选清理的三个目录。",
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
      "text": "卸载桌面端前先结束使用桌面端内置 CLI 的命令；若曾通过桌面端安装 dsh 命令，先在应用菜单「管理 dsh 命令… → 移除」移除命令注册。",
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
      "id": "F2",
      "text": "「管理 dsh 命令」里的移除操作只移除桌面端的命令注册，不卸载通过 npm 等途径独立安装的 CLI 程序。",
      "surface": "cross",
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
      "id": "F3",
      "text": "卸载应用前需要退出 DeepSeek Harness 桌面端，使 Host 与后台进程停止运行。",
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
      "id": "F4",
      "text": "Windows 11 官方卸载入口为「设置 → 应用 → 已安装的应用」或「控制面板 → 程序 → 程序和功能」；macOS 在 Finder「应用程序」中删除应用。",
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
      "id": "F5",
      "text": "官方卸载指南把清理本地数据列为可选操作，卸载应用本身不等于执行彻底数据清理。",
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
      "id": "F6",
      "text": "官方 Windows 清理脚本处理三个路径：用户目录下的 .dsh、%APPDATA%\\@deepseek-ai\\dsh-desktop、%LOCALAPPDATA%\\@deepseek-aidsh-desktop-updater。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90"
    },
    {
      "id": "F7",
      "text": "官方清理脚本会永久删除会话、凭据、设置、插件、缓存以及与 CLI 共用的状态，删除后不能从回收站找回。",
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
      "id": "F8",
      "text": "如果用户自定义了 DSH_HOME 环境变量，清理脚本仍会删除默认的 ~/.dsh，但不会删除自定义 DSH_HOME 目录，后者需要单独检查。",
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
      "id": "F9",
      "text": "官方文档说明 Windows 卸载程序通常会删除两个应用数据目录，但保留 Harness 主目录（默认 ~/.dsh）；清理脚本用于清掉残留或卸载器未删的部分。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90"
    },
    {
      "id": "F10",
      "text": "Windows 清理脚本设置 ErrorActionPreference 为 Stop，首次报错即停止执行，后续列出的路径可能尚未清理；解决报错后需重跑并逐项确认。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90"
    },
    {
      "id": "F11",
      "text": "隔离的开发和测试数据目录不在官方清理脚本范围内，官方清理脚本只针对列出的默认路径。",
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
      "text": "清理脚本中列出的目录还包括 macOS 的 Application Support、Logs、Preferences、Caches 与 HTTPStorages 下对应的 DeepSeek 条目。",
      "surface": "desktop",
      "version": "0.4.1-alpha.1",
      "os": [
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
      "text": "本机 0.4.0-rc.2 注册表卸载项显示 DisplayVersion 0.4.0-rc.2，InstallLocation 为 D:\\Program Files\\DeepSeek Harness，UninstallString 为带 /currentuser 参数的 Uninstall DeepSeek Harness.exe（NSIS 每用户安装），证明安装目录可自定义，不等于数据目录。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F14",
      "text": "本机 0.4.0-rc.2 桌面端进程完全退出后（进程数 6→0），默认主目录 ~/.dsh（11 个顶层条目）与桌面壳目录 %APPDATA%\\@deepseek-ai\\dsh-desktop（26 个顶层条目）原样保留在磁盘上。",
      "surface": "desktop",
      "version": "0.4.0-rc.2",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "local-run",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "sourcePath": "docs/user/guide/desktop-uninstall-cleanup.zh.md",
      "blobSha": "461cfeb55477f2472cef4c563003dd8cbcc24f90",
      "evidencePath": "deliverables/guide-evidence/install/desktop-app/verification-log.md"
    },
    {
      "id": "F15",
      "text": "桌面端「管理 dsh 命令…」安装的终端命令对应注册表 HKCU\\Environment 用户 Path 中的目录 <安装目录>\\resources\\runtime\\cli\\bin（本机为 D:\\Program Files\\DeepSeek Harness\\resources\\runtime\\cli\\bin），不是 System32；0.4.0-rc.2 实机核对时未安装该命令，用户 Path 中不含此目录。",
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
      "id": "F16",
      "text": "桌面端与独立 CLI 共享默认 $DSH_HOME（~/.dsh）下的会话、设置、凭据、工作区与存储，因此保留该目录时独立 CLI 的会话数据也一并保留；可执行包、插件激活与锁文件彼此隔离。",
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
      "id": "F17",
      "text": "本页未在主力机执行卸载程序或清理脚本（避免误删真实会话与凭据）；目录删除结果引用官方卸载文档口径，并附只读核查命令供用户在自己机器上验证。",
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
      "id": "F18",
      "text": "Linux 上「管理 dsh 命令…」安装的 dsh 会在 ~/.local/bin/dsh 创建软链，不修改 shell 启动文件；软链缺失时重启应用，路径被文件或目录占用时按弹窗显示位置检查，两种情况下仍可移除已安装的命令。",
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
    }
  ],
  "quickFacts": [
    {
      "label": "标准顺序",
      "value": "移除 dsh 命令（若装过）→ 完全退出应用 → 系统设置里卸载",
      "factRef": "F1"
    },
    {
      "label": "终端命令清理",
      "value": "应用菜单「管理 dsh 命令… → 移除」，不影响独立安装的 CLI",
      "factRef": "F2"
    },
    {
      "label": "Windows 卸载入口",
      "value": "设置 → 应用 → 已安装的应用（或控制面板程序和功能）",
      "factRef": "F4"
    },
    {
      "label": "默认保留的数据",
      "value": "~/.dsh（含会话、凭据、工作区，与独立 CLI 共用）",
      "factRef": "F9"
    },
    {
      "label": "应用数据目录",
      "value": "%APPDATA%\\@deepseek-ai\\dsh-desktop 与 %LOCALAPPDATA%\\@deepseek-aidsh-desktop-updater",
      "factRef": "F6"
    },
    {
      "label": "清理脚本风险",
      "value": "永久删除且不进回收站；首次报错即停止后续清理",
      "factRef": "F7"
    },
    {
      "label": "自定义 DSH_HOME",
      "value": "脚本仍删默认 ~/.dsh，自定义目录需人工单独核查",
      "factRef": "F8"
    }
  ],
  "doc": [
    {
      "id": "before-uninstall-order",
      "heading": "卸载前的固定顺序与命令移除",
      "conclusionZh": "先移除桌面端注册的终端命令并退出程序，再运行系统卸载，顺序反了容易留下失效的 PATH 目录项。",
      "appliesLine": "适用：桌面客户端 desktop · 版本 0.4.1-alpha.1 · Windows 与 macOS 官方文档核对（2026-12-31）",
      "steps": [
        "先关闭正在运行的终端任务，确认没有进程仍在调用桌面端内置 CLI。",
        "打开桌面端顶部「应用」菜单，点「管理 dsh 命令…」，在弹窗中选择移除（若从未安装过命令可跳过）。",
        "通过应用菜单「退出」或系统托盘右键「退出 DeepSeek Harness」结束桌面端。",
        "在 Windows「设置 → 应用 → 已安装的应用」中找到 DeepSeek Harness 执行卸载，或在 macOS Finder「应用程序」中删除。"
      ],
      "commands": [
        "# 只读查看当前桌面端进程是否已全部退出（PowerShell）",
        "Get-Process -Name \"DeepSeek Harness\" -ErrorAction SilentlyContinue | Measure-Object | Select-Object -ExpandProperty Count"
      ],
      "images": [
        {
          "imageKey": "dsh-command-dialog",
          "alt": "管理 dsh 命令弹窗显示 Desktop 命令路径与取消按钮"
        },
        {
          "imageKey": "tray-menu",
          "alt": "托盘右键菜单含退出 DeepSeek Harness"
        }
      ],
      "boundaries": [
        "命令移除只撤销桌面端注册项，不会卸载通过 npm 单独安装的 CLI。",
        "无运行中任务时点托盘退出本机实测不弹确认框；有任务或定时提醒时官方文档注明会弹确认。",
        "本页不内联可一键复制的永久删除命令，防止未备份误删会话与凭据。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4",
        "F14",
        "F18"
      ]
    },
    {
      "id": "windows-uninstaller-entry",
      "heading": "Windows 卸载器入口与自定义安装路径",
      "conclusionZh": "本机桌面端为每用户 NSIS 安装，卸载入口注册在系统卸载列表中，安装路径可以自定义。",
      "appliesLine": "适用：桌面客户端 desktop · Windows 注册表只读核对（0.4.0-rc.2，2026-12-31）",
      "steps": [
        "在 Windows 11 打开「设置 → 应用 → 已安装的应用」，搜索 DeepSeek 找到对应条目。",
        "也可以在控制面板「程序和功能」里卸载，两者调用的是同一个卸载程序。",
        "自定义安装过目录的用户先记下原安装位置，卸载器按安装位置清理程序文件，与 ~/.dsh 数据目录无关。"
      ],
      "commands": [
        "# 只读查询当前用户桌面端卸载注册信息（不执行卸载）",
        "Get-ItemProperty \"HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*\" | Where-Object { $_.DisplayName -like \"*DeepSeek*\" } | Select-Object DisplayName, DisplayVersion, InstallLocation, UninstallString"
      ],
      "boundaries": [
        "本机 UninstallString 带 /currentuser 参数，说明是每用户安装，不写系统级目录。",
        "安装目录（如 D:\\Program Files\\DeepSeek Harness）和 ~/.dsh 用户数据目录是两个独立位置。"
      ],
      "factRefs": [
        "F4",
        "F13",
        "F15"
      ]
    },
    {
      "id": "three-data-directories",
      "heading": "卸载后磁盘上可能保留的三个目录",
      "conclusionZh": "官方卸载器通常保留 ~/.dsh 主目录，清理脚本针对默认主目录与两个桌面数据目录。",
      "appliesLine": "适用：桌面客户端 desktop · 版本 0.4.1-alpha.1 · 官方卸载文档口径（2026-12-31）",
      "steps": [
        "先确认第一处：用户主目录下的 .dsh 文件夹（即 %USERPROFILE%\\.dsh，保存会话、凭据、设置与工作区）。",
        "再确认第二处：漫游应用数据目录 %APPDATA%\\@deepseek-ai\\dsh-desktop（桌面壳缓存与窗口状态）。",
        "最后确认第三处：本地应用数据目录 %LOCALAPPDATA%\\@deepseek-aidsh-desktop-updater（自动更新下载缓存）。",
        "用下方只读命令逐个检查路径是否存在，确认无误后再决定保留还是手动备份后清理。"
      ],
      "commands": [
        "# 只读检查三个目录是否存在及大小（不会删除任何文件）",
        "$paths = @(\"$env:USERPROFILE\\.dsh\", \"$env:APPDATA\\@deepseek-ai\\dsh-desktop\", \"$env:LOCALAPPDATA\\@deepseek-aidsh-desktop-updater\")",
        "$paths | ForEach-Object { [PSCustomObject]@{ Path = $_; Exists = Test-Path -LiteralPath $_ } } | Format-Table -AutoSize"
      ],
      "boundaries": [
        "Windows 卸载器官方口径是通常删除两个应用数据目录但保留主目录，具体以卸载后实测为准。",
        "官方清理脚本直接永久删除，不经过回收站；执行前请先把需要留存的会话导出或整目录复制备份。"
      ],
      "factRefs": [
        "F5",
        "F6",
        "F7",
        "F9",
        "F14"
      ]
    },
    {
      "id": "dsh-home-and-cli-sharing",
      "heading": "DSH_HOME 自定义目录与独立 CLI 共享问题",
      "conclusionZh": "保留 ~/.dsh 意味着独立 CLI 的会话也保留；改了 DSH_HOME 的人不能只查默认目录。",
      "appliesLine": "适用：桌面客户端与 CLI cross · 版本 0.4.1-alpha.1 · 跨平台",
      "steps": [
        "先查环境变量 DSH_HOME 是否设置过：如果为空，桌面端和 CLI 默认都读写 ~/.dsh。",
        "如果设置过自定义 DSH_HOME，官方清理脚本仍会删除默认 ~/.dsh，而你的自定义目录需要单独检查。",
        "还要检查隔离的开发测试目录（例如自定义 profile 或测试工作区），官方清理脚本不处理这些目录。"
      ],
      "commands": [
        "# 查看当前会话的 DSH_HOME 环境变量（PowerShell）",
        "if ($env:DSH_HOME) { Write-Output $env:DSH_HOME } else { Write-Output \"DSH_HOME not set (using ~/.dsh)\" }"
      ],
      "boundaries": [
        "桌面端与 CLI 插件激活状态彼此独立，但删除共享的 ~/.dsh 会同时删掉两边的会话记录。",
        "只是想清理磁盘缓存而保留聊天记录时，不要对整个 ~/.dsh 直接执行删除。"
      ],
      "factRefs": [
        "F8",
        "F11",
        "F16"
      ]
    },
    {
      "id": "cleanup-errors-and-verification",
      "heading": "清理中途报错与结果验证",
      "conclusionZh": "Windows 清理脚本遇错即停，后面目录可能没删到，必须用只读检查逐项确认。",
      "appliesLine": "适用：桌面客户端 desktop · 版本 0.4.1-alpha.1 · Windows PowerShell",
      "steps": [
        "若在官方清理脚本运行时出现红字报错，脚本会在第一处失败处停止，不要假设其余目录已经清掉。",
        "常见原因包括某个目录里的文件仍被打开占用：先确认桌面端进程数为 0，再关闭正在浏览这些目录的资源管理器窗口。",
        "排除占用原因后重跑官方脚本，并重跑第 3 小节的 Test-Path 只读命令确认三处路径均返回 False。",
        "计划重装的用户在重装前确认路径清理结果；不重装的用户保留 ~/.dsh 即可直接安装新版本并沿用原会话。"
      ],
      "boundaries": [
        "脚本报错停止后不要跳过检查直接重装，残留的半成品目录状态可能干扰后续使用。",
        "只读 Test-Path 与 Get-Process 命令不修改文件，可反复执行。"
      ],
      "factRefs": [
        "F10",
        "F17",
        "F14"
      ]
    },
    {
      "id": "terminal-path-leftover",
      "heading": "终端里 dsh 命令仍残留怎么办",
      "conclusionZh": "桌面端 dsh 命令来自用户 Path 里的 cli\\bin 目录，不是往 System32 复制文件。",
      "appliesLine": "适用：桌面客户端 desktop · 版本 0.4.1-alpha.1 · Windows",
      "steps": [
        "先确认你之前是否单独用 npm 安装过 CLI：桌面端「移除 dsh 命令」只处理桌面端自己的注册项。",
        "如果卸载前忘了移除命令，卸载后打开新的 PowerShell 窗口执行 Get-Command dsh 查看还能否找到。",
        "桌面端命令目录在安装目录的 resources\\runtime\\cli\\bin，应用卸载后若该目录已不存在，残留 Path 项指向空目录，可在用户环境变量设置里删除对应旧路径。"
      ],
      "commands": [
        "# 只读查看 dsh 命令解析位置与用户 Path 中含 DeepSeek 的条目",
        "Get-Command dsh -ErrorAction SilentlyContinue | Select-Object Source",
        "[Environment]::GetEnvironmentVariable(\"Path\", \"User\") -split \";\" | Where-Object { $_ -like \"*DeepSeek*\" }"
      ],
      "boundaries": [
        "修改环境变量后已打开的终端窗口不会自动刷新，需新开终端再验证。",
        "独立安装的 CLI 有它自己的安装路径，不要把桌面端残留目录和 npm 全局目录混为一谈。"
      ],
      "factRefs": [
        "F2",
        "F15"
      ]
    }
  ],
  "screens": [
    {
      "id": "s01-order-quiz",
      "act": "起",
      "template": "Q1",
      "title": "卸载前先判断该做哪一步",
      "summary": "两道小题测一下卸载顺序和命令移除的作用范围。",
      "bullets": [
        "先移除命令再退出卸载",
        "命令移除不碰独立 CLI"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3"
      ],
      "docAnchor": "before-uninstall-order",
      "body": {
        "questions": [
          {
            "id": "u-q1",
            "prompt": "装过桌面端 dsh 命令的用户，卸载桌面端前第一步官方流程是什么？",
            "options": [
              "先在「管理 dsh 命令…」里移除命令注册",
              "先运行官方清理脚本删掉 ~/.dsh",
              "先直接删除安装目录文件夹"
            ],
            "correctIndex": 0,
            "explanation": "官方卸载文档第 1 节要求先结束内置 CLI 的使用并在应用菜单移除 dsh 命令。",
            "factId": "F1"
          },
          {
            "id": "u-q2",
            "prompt": "在「管理 dsh 命令」里点移除，会把独立 npm 安装的 CLI 一起卸载吗？",
            "options": [
              "会，两个 CLI 会一起消失",
              "不会，只移除桌面端的命令注册",
              "会顺带删除 ~/.dsh 里的会话"
            ],
            "correctIndex": 1,
            "explanation": "官方文档明确写出此操作不卸载独立安装的 CLI 程序。",
            "factId": "F2"
          }
        ]
      }
    },
    {
      "id": "s02-uninstall-tree",
      "act": "承",
      "template": "T2",
      "title": "按平台、命令状态与数据去留生成卸载步骤",
      "summary": "选择你的系统、是否装过 dsh 命令以及数据去留，查看对应的操作清单。",
      "bullets": [
        "数据保留与清理分支分开",
        "自定义 DSH_HOME 单独提示"
      ],
      "factRefs": [
        "F1",
        "F4",
        "F6",
        "F8",
        "F9"
      ],
      "docAnchor": "three-data-directories",
      "body": {
        "controls": [
          {
            "id": "os",
            "label": "操作系统",
            "options": [
              "windows",
              "macos"
            ]
          },
          {
            "id": "cmd",
            "label": "是否装过桌面端 dsh 命令",
            "options": [
              "yes",
              "no"
            ]
          },
          {
            "id": "data",
            "label": "卸载后本地数据怎么处理",
            "options": [
              "keep",
              "clear-default",
              "clear-custom"
            ]
          }
        ],
        "optionLabels": {
          "windows": "Windows 11",
          "macos": "macOS",
          "yes": "装过桌面端 dsh 命令",
          "no": "没装过 / 不确定",
          "keep": "保留会话与凭据数据",
          "clear-default": "清掉默认目录数据",
          "clear-custom": "清掉自定义 DSH_HOME 数据"
        },
        "rules": [
          {
            "id": "r-win-yes-keep",
            "when": {
              "os": "windows",
              "cmd": "yes",
              "data": "keep"
            },
            "available": true,
            "resultZh": "Windows + 装过命令 + 保留数据：命令移除 → 托盘退出 → 设置应用里卸载，~/.dsh 保持不动。",
            "actionZh": "卸载后检查 ~/.dsh 目录仍在，下次重装可直接沿用会话。",
            "factRef": "F9"
          },
          {
            "id": "r-win-no-keep",
            "when": {
              "os": "windows",
              "cmd": "no",
              "data": "keep"
            },
            "available": true,
            "resultZh": "Windows + 未装命令 + 保留数据：确认进程退出后直接走系统卸载，无需执行任何清理脚本。",
            "actionZh": "卸载后用 Test-Path 只读核对 ~/.dsh 仍存在。",
            "factRef": "F5"
          },
          {
            "id": "r-mac-yes-keep",
            "when": {
              "os": "macos",
              "cmd": "yes",
              "data": "keep"
            },
            "available": true,
            "resultZh": "macOS + 装过命令 + 保留数据：先移除 dsh 命令，再完全退出并在 Finder「应用程序」中移到废纸篓。",
            "actionZh": "保留 ~/.dsh 与 Library 下对应目录时无需跑清理脚本。",
            "factRef": "F4"
          },
          {
            "id": "r-mac-no-keep",
            "when": {
              "os": "macos",
              "cmd": "no",
              "data": "keep"
            },
            "available": true,
            "resultZh": "macOS + 未装命令 + 保留数据：退出应用后在 Finder 删除应用即可。",
            "actionZh": "保留主目录不影响以后重装恢复。",
            "factRef": "F5"
          },
          {
            "id": "r-win-yes-clear",
            "when": {
              "os": "windows",
              "cmd": "yes",
              "data": "clear-default"
            },
            "available": true,
            "resultZh": "Windows + 装过命令 + 清默认数据：必须先移除命令并确认 0 进程，卸载后再按官方文档核对三个目录。",
            "actionZh": "先备份 ~/.dsh；清理会永久删除凭据与会话，不进回收站。",
            "factRef": "F7"
          },
          {
            "id": "r-win-no-clear",
            "when": {
              "os": "windows",
              "cmd": "no",
              "data": "clear-default"
            },
            "available": true,
            "resultZh": "Windows + 未装命令 + 清默认数据：退出卸载后，核对默认 .dsh 与两个应用数据目录。",
            "actionZh": "若清理脚本报错，先处理占用再重跑并逐项 Test-Path。",
            "factRef": "F10"
          },
          {
            "id": "r-mac-clear",
            "when": {
              "os": "macos",
              "data": "clear-default"
            },
            "available": true,
            "resultZh": "macOS + 清默认数据：官方 macOS 脚本覆盖 ~/.dsh 及 Library 下的应用支持、日志、偏好设置与缓存项。",
            "actionZh": "逐项对照官方文档列表备份，不要把整个 Library 目录删掉。",
            "factRef": "F12"
          },
          {
            "id": "r-custom-home",
            "when": {
              "data": "clear-custom"
            },
            "available": false,
            "resultZh": "设置了自定义 DSH_HOME：官方清理脚本不会删自定义目录，但仍会删除默认 ~/.dsh。",
            "actionZh": "先记录自定义 DSH_HOME 的真实路径，单独备份并人工核对后再处理。",
            "factRef": "F8"
          }
        ]
      }
    },
    {
      "id": "s03-path-classify",
      "act": "承",
      "template": "T3",
      "title": "三个数据目录各自负责什么",
      "summary": "把目录和文件描述归入正确的类别，分清主数据、桌面壳数据与命令注册。",
      "bullets": [
        "主目录与 CLI 共享",
        "安装目录不等于数据目录"
      ],
      "factRefs": [
        "F6",
        "F9",
        "F13",
        "F15"
      ],
      "docAnchor": "three-data-directories",
      "body": {
        "groups": [
          {
            "id": "home",
            "label": "Harness 主目录 ~/.dsh"
          },
          {
            "id": "shell",
            "label": "桌面壳与更新缓存目录"
          },
          {
            "id": "install",
            "label": "程序安装与命令注册项"
          }
        ],
        "items": [
          {
            "id": "i1",
            "label": "会话记录、API 凭据与工作区设置",
            "groupId": "home"
          },
          {
            "id": "i2",
            "label": "%APPDATA%\\@deepseek-ai\\dsh-desktop",
            "groupId": "shell"
          },
          {
            "id": "i3",
            "label": "安装目录 resources\\runtime\\cli\\bin 下的 dsh.cmd",
            "groupId": "install"
          },
          {
            "id": "i4",
            "label": "%LOCALAPPDATA%\\@deepseek-aidsh-desktop-updater",
            "groupId": "shell"
          },
          {
            "id": "i5",
            "label": "默认情况下官方卸载器通常保留的目录",
            "groupId": "home"
          },
          {
            "id": "i6",
            "label": "注册表 InstallLocation（如 D:\\Program Files\\DeepSeek Harness）",
            "groupId": "install"
          },
          {
            "id": "i7",
            "label": "桌面窗口状态与更新下载临时文件",
            "groupId": "shell"
          },
          {
            "id": "i8",
            "label": "与独立 CLI 共用的存储状态",
            "groupId": "home"
          }
        ]
      }
    },
    {
      "id": "s04-leftover-detective",
      "act": "转",
      "template": "T4",
      "title": "卸载后的残留症状逐个排查",
      "summary": "针对三种常见的卸载后残留现象，选出第一步该做的核查动作。",
      "bullets": [
        "先只读核查不盲删",
        "报错即停与进程占用"
      ],
      "factRefs": [
        "F8",
        "F10",
        "F14",
        "F15"
      ],
      "docAnchor": "cleanup-errors-and-verification",
      "body": {
        "scenarios": [
          {
            "id": "sc1",
            "title": "现象一：卸载完成后打开终端 dsh 还有反应",
            "symptom": "终端仍能启动一个 dsh，但桌面应用已经被卸载了。",
            "factRef": "F2",
            "options": [
              {
                "label": "用 Get-Command dsh 查路径，判断是否另有独立安装的 CLI",
                "correct": true,
                "explain": "桌面端命令移除不卸载独立 CLI，先查路径归属再处理。"
              },
              {
                "label": "立刻删除整个 ~/.dsh 目录",
                "correct": false,
                "explain": "命令还能运行和 ~/.dsh 数据目录无关，删它只会丢失会话。"
              }
            ]
          },
          {
            "id": "sc2",
            "title": "现象二：清理脚本跑到第二个目录时报错中断",
            "symptom": "PowerShell 显示红字错误，脚本直接停止，第三个目录还没处理。",
            "factRef": "F10",
            "options": [
              {
                "label": "关掉占用文件的程序，重跑后用 Test-Path 逐项确认",
                "correct": true,
                "explain": "官方脚本设置 Stop，遇错即停，必须重跑并逐项检查。"
              },
              {
                "label": "认为已经清理完成直接重装",
                "correct": false,
                "explain": "报错点之后的目录可能原封未动，直接跳过会留下残留。"
              }
            ]
          },
          {
            "id": "sc3",
            "title": "现象三：改过 DSH_HOME 的用户跑了清理脚本",
            "symptom": "默认 ~/.dsh 已被删除，但自定义 DSH_HOME 目录里的会话还在。",
            "factRef": "F8",
            "options": [
              {
                "label": "单独备份并检查自定义 DSH_HOME 目录",
                "correct": true,
                "explain": "官方脚本只按默认路径和固定应用目录处理，自定义目录需人工核查。"
              },
              {
                "label": "再跑一遍脚本就会自动删掉自定义目录",
                "correct": false,
                "explain": "脚本路径清单是写死的，重跑多少次也不会碰自定义 DSH_HOME。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "s05-cleanup-sandbox",
      "act": "转",
      "template": "T1",
      "title": "在沙盘里走一遍安全卸载流程",
      "summary": "依次执行正规步骤，观察命令项、进程与三个数据目录的状态变化（不触碰真实磁盘）。",
      "bullets": [
        "沙盘模拟不动真实文件",
        "永久清理是显式终态"
      ],
      "factRefs": [
        "F1",
        "F6",
        "F9",
        "F14"
      ],
      "docAnchor": "before-uninstall-order",
      "body": {
        "initialStateId": "u0",
        "goalStateIds": [
          "u-keep-done",
          "u-clear-done"
        ],
        "terminalStates": [
          "u-clear-done"
        ],
        "states": [
          {
            "id": "u0",
            "label": "起点：桌面端运行中，命令已注册",
            "desc": "进程 6 个，dsh.cmd 在 Path 中，~/.dsh 与两个应用数据目录均存在。"
          },
          {
            "id": "u1",
            "label": "已移除 dsh 命令注册",
            "desc": "PATH 中桌面端 cli\\bin 目录项已移除，应用仍在运行。"
          },
          {
            "id": "u2",
            "label": "已完全退出桌面进程",
            "desc": "进程数 0，托盘图标消失，此时才可以运行系统卸载。"
          },
          {
            "id": "u3",
            "label": "已卸载应用，数据仍保留",
            "desc": "程序文件已移除；~/.dsh 与残留应用数据目录仍在磁盘上。"
          },
          {
            "id": "u-keep-done",
            "label": "目标达成：保留会话与凭据",
            "desc": "主目录 ~/.dsh 完整保留，下次重装可直接恢复使用。"
          },
          {
            "id": "u-clear-done",
            "label": "终态：已完成备份并彻底清理",
            "desc": "备份完成后三个默认目录已永久删除（沙盘终态，可用下方按钮重置）。"
          }
        ],
        "actions": [
          {
            "id": "ua1",
            "label": "在应用菜单移除 dsh 命令",
            "from": "u0",
            "to": "u1",
            "noteZh": "先撤销终端命令注册。",
            "factRef": "F1"
          },
          {
            "id": "ua2",
            "label": "跳过命令移除直接退出进程",
            "from": "u0",
            "to": "u2",
            "noteZh": "也能继续卸载，但已装命令的用户会在终端留下失效 PATH 项。",
            "factRef": "F15"
          },
          {
            "id": "ua3",
            "label": "从系统托盘右键退出 DeepSeek Harness",
            "from": "u1",
            "to": "u2",
            "noteZh": "确认进程数降到 0。",
            "factRef": "F14"
          },
          {
            "id": "ua4",
            "label": "在 Windows 设置中卸载应用",
            "from": "u2",
            "to": "u3",
            "noteZh": "卸载程序移除应用文件，通常保留 ~/.dsh。",
            "factRef": "F9"
          },
          {
            "id": "ua5",
            "label": "确认保留 ~/.dsh 完成卸载",
            "from": "u3",
            "to": "u-keep-done",
            "noteZh": "会话与凭据安全保留。",
            "factRef": "F9"
          },
          {
            "id": "ua6",
            "label": "备份后运行官方清理并逐项核对",
            "from": "u3",
            "to": "u-clear-done",
            "noteZh": "永久删除三个默认目录（模拟状态）。",
            "factRef": "F7"
          },
          {
            "id": "ua-reset",
            "label": "重置沙盘回到起点",
            "from": [
              "u1",
              "u2",
              "u3",
              "u-keep-done",
              "u-clear-done"
            ],
            "to": "u0",
            "noteZh": "沙盘重置不影响真实电脑。"
          }
        ]
      }
    },
    {
      "id": "s06-self-check",
      "act": "合",
      "template": "Q1",
      "title": "最后核对清理范围与边界",
      "summary": "确认你已经分清默认目录、自定义目录和共享数据。",
      "bullets": [
        "三条自测巩固要点",
        "答案同步在文档底部"
      ],
      "factRefs": [
        "F6",
        "F8",
        "F16"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "u-q3",
            "prompt": "以下哪个目录保存着桌面端与独立 CLI 共享的会话与凭据？",
            "options": [
              "%LOCALAPPDATA%\\@deepseek-aidsh-desktop-updater",
              "默认 ~/.dsh（$DSH_HOME）",
              "安装目录 resources\\runtime"
            ],
            "correctIndex": 1,
            "explanation": "~/.dsh 是共享主目录，删掉它两边会话都会丢失。",
            "factId": "F16"
          },
          {
            "id": "u-q4",
            "prompt": "官方 Windows 清理脚本一共针对几个固定路径（不含 DSH_HOME 自定义路径）？",
            "options": [
              "1 个",
              "3 个（.dsh 主目录 + 漫游数据 + 本地更新缓存）",
              "全部磁盘上的 .dsh 同名文件夹"
            ],
            "correctIndex": 1,
            "explanation": "脚本数组列出 USERPROFILE\\.dsh、APPDATA 与 LOCALAPPDATA 下三项。",
            "factId": "F6"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "卸载后 ~/.dsh 目录还在",
      "cause": "官方设计默认保留 Harness 主目录，避免误删用户会话与凭据；桌面端与 CLI 共用该目录。",
      "firstStep": "若还要用历史会话直接保留；确定不要时先复制备份再手动清理该目录。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F9",
        "F16"
      ]
    },
    {
      "symptom": "PowerShell 运行清理脚本中途红字停止",
      "cause": "脚本设置 ErrorActionPreference='Stop'，首个报错（多为文件被占用）即中断后续路径。",
      "firstStep": "确认桌面端 0 进程并关闭打开这些文件夹的窗口，重跑后逐路径执行 Test-Path。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F10"
      ]
    },
    {
      "symptom": "卸载桌面端后终端 dsh 命令仍能运行",
      "cause": "系统里另有独立安装的 CLI；桌面端命令移除只撤销桌面端自身的注册。",
      "firstStep": "执行 Get-Command dsh 查看实际路径，确认属于哪个安装来源。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F2",
        "F15"
      ]
    },
    {
      "symptom": "改了 DSH_HOME 后默认目录被删、自定义目录还在",
      "cause": "官方清理脚本路径清单固定包含 ~/.dsh，不包含自定义 DSH_HOME。",
      "firstStep": "打印 $env:DSH_HOME 找到自定义目录，单独备份并按需人工处理。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F8"
      ]
    }
  ],
  "quiz": [
    {
      "question": "标准卸载桌面端的完整顺序是什么？",
      "answer": "结束内置 CLI 命令的使用 → 在「管理 dsh 命令…」移除命令注册（若装过）→ 完全退出 DeepSeek Harness → 在 Windows 设置「应用」或控制面板卸载（macOS 在 Finder 删除应用）。",
      "factRefs": [
        "F1",
        "F3",
        "F4"
      ]
    },
    {
      "question": "卸载桌面端时 ~/.dsh 会自动被删掉吗？为什么有人卸载后还能看到它？",
      "answer": "标准卸载不会删掉 ~/.dsh。官方文档说明 Harness 主目录默认保留，且它与独立 CLI 共享会话和凭据；只有主动运行清理脚本或手动删除才会移除它。",
      "factRefs": [
        "F9",
        "F16"
      ]
    },
    {
      "question": "为什么本页不提供一键复制的 Remove-Item 清理命令？",
      "answer": "官方清理脚本永久删除会话、凭据与插件配置且不经过回收站，内联一键命令容易让用户在未备份时误执行。本页给出只读的 Test-Path 核查命令与官方原文链接，由用户在知情后备份处理。",
      "factRefs": [
        "F7",
        "F17"
      ]
    },
    {
      "question": "Windows 清理脚本报错停止后应该怎么做？",
      "answer": "先排查报错原因（常见是文件被进程或资源管理器占用），解决后重新运行脚本，再用 Test-Path 对脚本列出的所有路径逐一确认是否已不存在。",
      "factRefs": [
        "F10"
      ]
    }
  ],
  "faq": [
    {
      "question": "卸载桌面端会影响我另外安装的命令行版 dsh 吗？",
      "answer": "卸载应用本体和移除「管理 dsh 命令」都不卸载独立安装的 CLI 程序；但如果之后手动删除共享的 ~/.dsh，CLI 的会话与凭据也会一起被删掉。",
      "factRefs": [
        "F2",
        "F16"
      ]
    },
    {
      "question": "怎么确认桌面端已经彻底退出、没有后台进程占用文件？",
      "answer": "用托盘右键「退出 DeepSeek Harness」结束程序，再在 PowerShell 执行 Get-Process -Name \"DeepSeek Harness\" 查看，本机实测退出后进程数为 0。",
      "factRefs": [
        "F3",
        "F14"
      ]
    },
    {
      "question": "这个卸载页面在本机真的把桌面端卸载了吗？",
      "answer": "没有。为保留可继续使用的环境与真实会话数据，本机只做了注册表、目录与进程状态的只读核对，卸载行为与清理结果引用官方固定版本文档口径。",
      "factRefs": [
        "F13",
        "F17"
      ]
    },
    {
      "question": "官方桌面客户端指南和卸载页是什么关系？",
      "answer": "桌面客户端总览页负责安装、界面、后台运行与更新核对，卸载与数据清理的详细步骤集中在本页，两页互相补充。",
      "factRefs": [
        "F4",
        "F5"
      ]
    }
  ]
};
