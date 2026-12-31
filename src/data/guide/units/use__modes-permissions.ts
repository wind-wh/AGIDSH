import type { CourseUnit } from "../course-unit";

export const UNIT: CourseUnit = {
  "schemaVersion": 1,
  "meta": {
    "unitId": "use/modes-permissions",
    "section": "use",
    "slug": "modes-permissions",
    "canonical": "/dsharness-guide/use/modes-permissions/",
    "title": "运行模式预设与权限范围设置",
    "titleTag": "DeepSeek Harness 运行模式预设与权限范围设置（0.4.1-alpha.1） - AGIDSH",
    "description": "对照 0.4.1-alpha.1 官方预设声明与设置页文档，说明智能体、聊天、传统三种内置会话模式的工具差异、高级设置开关规则、三档权限预设与审批语义、完全权限确认弹窗及逐会话回放保留规则。",
    "level": "A",
    "sectionTitleZh": "日常使用",
    "baselineKeys": [
      "desktop-0.3.0-rc.5",
      "latest-prerelease-0.4.1-alpha.1"
    ]
  },
  "facts": [
    {
      "id": "F1",
      "text": "0.3.0-rc.5 实机截图：当时桌面设置页「Agent 预设」弹窗含标准、聊天、PTC、极简、创造 5 张内置卡片与自定义分组。0.4.1-alpha.1 起设置页改为「会话模式」，内置卡片按智能体（ptc）、聊天（chat）、传统（standard）顺序单列，极简标为隐藏，仅已有会话仍可使用。",
      "surface": "desktop",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-agent-preset/README.zh.md",
      "sourcePath": "packages/client/ui-agent-preset/README.zh.md",
      "blobSha": "214f144b36b2b4495946a1bad2866e54de581e8c",
      "imageKey": "preset-cards-settings"
    },
    {
      "id": "F2",
      "text": "0.3.0-rc.5 实机截图：当时新会话输入框上方的模式下拉共 5 项（标准、聊天、PTC、极简、创造）。0.4.1-alpha.1 起选择器默认只列智能体与聊天，打开「启用传统模式」后才出现传统模式，新建会话不再列出极简。",
      "surface": "desktop",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-agent-preset/README.zh.md",
      "sourcePath": "packages/client/ui-agent-preset/README.zh.md",
      "blobSha": "214f144b36b2b4495946a1bad2866e54de581e8c",
      "imageKey": "composer-mode-menu"
    },
    {
      "id": "F3",
      "text": "0.4.1-alpha.1 的 web-app 内置预设减为四条声明：ptc（order 1，新任务默认）、chat（order 2）、standard（order 3，availability: legacy）、minimal（order 4，availability: hidden）；原 cordis 预设文件已删除，用户仍可自行声明名为 cordis 的预设且优先于内置别名。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/bundle/web-app/README.zh.md",
      "sourcePath": "packages/bundle/web-app/README.zh.md",
      "blobSha": "b421700d63f39980b082832b12167333772c957d"
    },
    {
      "id": "F4",
      "text": "传统模式（standard）的插件清单含编码主力工具：bash（非 Windows 为 bash-sandbox，Windows 为 pwsh-sandbox）、文件读写与搜索、后台任务、提醒（tool-schedule）、目标与计划、联网、技能、子代理（tool-subagent 与 tool-subagent-fork）、提问与待办、cordis 工具、演示文稿、文档与插件管理，并新增 progress-updates 与 tool-cua（exposedTool: cua_run_code）；原 workflow-ptc 与 tool-workflow 已随工作流子系统移除。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/bundle/web-app/presets/standard.patch.yml",
      "sourcePath": "packages/bundle/web-app/presets/standard.patch.yml",
      "blobSha": "1feead767dee7ef3cc2d14aaac7f8f69e96e23f7"
    },
    {
      "id": "F5",
      "text": "聊天模式（chat）的插件清单只挂 tool-web（fetch: true、searchTimeoutMs 60000）并由 tool-registry-native 的 allow 白名单只放行 web_search 与 web_fetch；没有 bash、文件工具、子代理与工作流、也没有 schedule 和 time-context；保留 compaction 与 /compact，persona 为「该助手为DeepSeek，由深度求索公司创造」。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/bundle/web-app/presets/chat.patch.yml",
      "sourcePath": "packages/bundle/web-app/presets/chat.patch.yml",
      "blobSha": "2532f224a7d45e8683cc2fcfeef67f8cd6982ef9"
    },
    {
      "id": "F6",
      "text": "智能体模式（ptc，order 1）是新任务默认模式：它声明 run_code 并通过 tool-registry-ptc 生成的 TypeScript SDK 列出可用工具，挂 progress-updates、tool-cua（exposedTool: cua）、tool-cordis 与插件管理工具；传统模式逐个声明工具，两者共用编程角色提示词。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/bundle/web-app/presets/ptc.patch.yml",
      "sourcePath": "packages/bundle/web-app/presets/ptc.patch.yml",
      "blobSha": "67d6c3589b5b478952345d9278721d2e1848acdc"
    },
    {
      "id": "F7",
      "text": "极简模式（minimal）的 tool-fs 只开 readImage: true，read、write、edit 全为 false；终端走持久终端组（pty 加 terminal-bash/persistent-bash，Windows 为 terminal-pwsh/persistent-pwsh，超时 300000），保留 compaction 与 /compact；没有 schedule 与 time-context；persona 为英文的 You are a helpful software engineer assistant。0.4.1-alpha.1 起该预设标 availability: hidden，已有会话仍可使用，新建会话不显示此预设。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/bundle/web-app/presets/minimal.patch.yml",
      "sourcePath": "packages/bundle/web-app/presets/minimal.patch.yml",
      "blobSha": "a9b73efc41f9b5cf5accbb8b44b03cbffbca137e"
    },
    {
      "id": "F8",
      "text": "传统模式（standard）在 0.4.1-alpha.1 标 availability: legacy，界面写作「传统模式（原标准模式）」，由「设置 → 会话模式 → 高级设置」里的「启用传统模式」开关控制显示且默认关闭。关闭开关后，显式选择和恢复会话仍可使用 standard 及其别名 cordis，用户自己声明的 cordis 优先；原创造模式的会话在列表里显示为传统模式。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/bundle/web-app/README.zh.md",
      "sourcePath": "packages/bundle/web-app/README.zh.md",
      "blobSha": "b421700d63f39980b082832b12167333772c957d"
    },
    {
      "id": "F9",
      "text": "0.3.0-rc.5 实机截图：通用设置「显示代码工作视图」当时处于开启状态，旧版官方 README 写明代码工作工具决定菜单是否提供 PTC 与极简。0.4.1-alpha.1 起该开关独立生效，不再决定会话模式列表，模式列表改由「设置 → 会话模式 → 高级设置」的两个开关控制。",
      "surface": "desktop",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-agent-preset/README.zh.md",
      "sourcePath": "packages/client/ui-agent-preset/README.zh.md",
      "blobSha": "214f144b36b2b4495946a1bad2866e54de581e8c",
      "imageKey": "code-work-view-toggle"
    },
    {
      "id": "F10",
      "text": "「设置 → 会话模式 → 高级设置」有两个显示开关：「启用聊天模式」未手动设置前，使用聊天模式或打开从 DeepSeek 导入且尚未选择模式的对话会自动启用，关闭后清除暂存的聊天选择并把空白聊天任务切到可用默认模式，已开始的对话保留原模式；「启用传统模式（原标准模式）」默认关闭，打开后选择器与设置页才出现传统模式，关闭时由 Host 确定默认模式，内置配置下原默认传统模式改用智能体模式，当前使用该模式的空白任务随之切换。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/client/ui-agent-preset/README.zh.md",
      "sourcePath": "packages/client/ui-agent-preset/README.zh.md",
      "blobSha": "2435d3d50db4c88e5cd4518a41dc12eca8ddb4c6"
    },
    {
      "id": "F11",
      "text": "没有 preset 记录的已开始会话（如导入的 DeepSeek 会话）会在输入框工具行访问模式旁显示同一个选择器；若唯一可用的模式已选中，新任务和输入框都隐藏选择器；选择立即生效并保留到有轮次在已记录 preset 下开始为止，之后改由会话标题栏显示 preset 标签。",
      "surface": "cross",
      "version": "0.4.1-alpha.1",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-31",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/c66d0951286d8351e85186dc50d660ae2703ba4c/packages/client/ui-agent-preset/README.zh.md",
      "sourcePath": "packages/client/ui-agent-preset/README.zh.md",
      "blobSha": "2435d3d50db4c88e5cd4518a41dc12eca8ddb4c6"
    },
    {
      "id": "F12",
      "text": "权限预设把两个相互独立的强制执行旋钮捆绑成具名预设：沙箱模式（sandbox/mode）与审批策略（approval/policy）；配置表自带 read-only（沙箱 read-only + 审批 ask）、workspace-write（沙箱 workspace-write + 审批 ask）与 danger-full-access（沙箱 danger-full-access + 审批 never）三项，本机桌面设置「会话默认权限」下拉实测为仅可查看、工作区内修改、完全权限三项，默认勾选「工作区内修改」。",
      "surface": "desktop",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/bundle/base/cordis.patch.yml",
      "sourcePath": "packages/bundle/base/cordis.patch.yml",
      "blobSha": "bf287145927f896b00e7e9963d9bb4ba9e8d2d89",
      "imageKey": "perm-default-dropdown"
    },
    {
      "id": "F13",
      "text": "沙箱模式只管控文件系统效果：read-only 拒绝写入（POSIX runner 只授予 /dev/null 接收器，Windows ACL runner 不授予显式可写根目录）；workspace-write 允许在工作区根目录、受支持的额外目录与后端临时区域写入；danger-full-access 绕过隔离直接启动原始命令；网络与进程可见性不在这个词汇的定义范围内；强制执行完整性分为 full 与 partial，旧内核 ABI 或 Windows ACL 硬链接等情况为 partial。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/sandbox.zh.md",
      "sourcePath": "docs/subsystems/sandbox.zh.md",
      "blobSha": "8863b11fc86af0b02baba6b5f3f83e62360916a0"
    },
    {
      "id": "F14",
      "text": "审批策略语义：ask 在交互式应答者运行前委托给应答者链并默认 fail-closed 为 unavailable；never 确定性地对每个等待审批的询问直接返回 rejected、不分发任何应答者；只有 allowed-once 能授权被询问的单个操作，其余结果一律拒绝。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/approval.zh.md",
      "sourcePath": "docs/subsystems/approval.zh.md",
      "blobSha": "74aa7fbfc12afa5e063ad3bc34c665850139e76e"
    },
    {
      "id": "F15",
      "text": "用户审批的机制语义：沙箱内被拒绝或需要提权的工具执行会向用户发审批询问，仅 allowed-once 授权那一次操作；审批询问分发的瀑布流在 never 策略下于服务内部被拦截，后注册的应答者无法绕过。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/approval.zh.md",
      "sourcePath": "docs/subsystems/approval.zh.md",
      "blobSha": "74aa7fbfc12afa5e063ad3bc34c665850139e76e"
    },
    {
      "id": "F16",
      "text": "基础补丁的默认值：sandbox-policy 的 mode 取 DSH_PERMISSION_MODE 环境变量，缺省为 workspace-write，workspaceRoot 为 process.cwd()；approval 的 policy 在 DSH_PERMISSION_MODE 等于 danger-full-access 时为 never，否则为 ask；因此产品语义是完全权限下发起的询问直接拒绝而非自动批准。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-source",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/bundle/base/cordis.patch.yml",
      "sourcePath": "packages/bundle/base/cordis.patch.yml",
      "blobSha": "bf287145927f896b00e7e9963d9bb4ba9e8d2d89"
    },
    {
      "id": "F17",
      "text": "权限预设的选项目录由进程级 catalog() 返回，先按配置表顺序列出配置预设，再在实验 Auto integration 存活时列出 auto；custom 与 auto 是保留名，custom 只是派生显示值绝不会成为可切换目标，配置条目取名 custom 或 auto 会在插件加载时直接拋异常。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/permission-presets.zh.md",
      "sourcePath": "docs/subsystems/permission-presets.zh.md",
      "blobSha": "6ed716a0ecc82a14850bd5f2d61ec346b09b58f0"
    },
    {
      "id": "F18",
      "text": "本机开启实验性插件「自动授权审查」后，输入框权限下拉实测出现第 4 项「自动审查 EXP」（带 EXP 标记）；权重模型 Auto 记录的身份固定为 danger-full-access 沙箱加 ask 审批策略，绝不会进入通用设置 permission.defaultPreset 的 schema，只在仅限当前会话的选择器中显示。",
      "surface": "desktop",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-permission-presets/README.zh.md",
      "sourcePath": "packages/client/ui-permission-presets/README.zh.md",
      "blobSha": "5fca033f3e10252bb50979b893c4d9c513f825c7",
      "imageKey": "composer-perm-menu"
    },
    {
      "id": "F19",
      "text": "完全权限的可见确认：本机在权限下拉点击「完全权限」弹出「确认启用完全权限?」确认框，页面文案提示启用后智能体将减少确认步骤、可直接执行更多操作（包括敏感操作、文件修改或外部命令），需勾选「我已了解风险，并愿意继续」后按钮才可用；本机已点「取消」关闭未启用。",
      "surface": "desktop",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "screenshot",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-permission-presets/README.zh.md",
      "sourcePath": "packages/client/ui-permission-presets/README.zh.md",
      "blobSha": "5fca033f3e10252bb50979b893c4d9c513f825c7",
      "imageKey": "full-access-confirm"
    },
    {
      "id": "F20",
      "text": "可见选择器选完全权限或自动审查会分别触发风险确认，而完整带参命令 /permission <preset>（如 /permission danger-full-access 或 /permission auto）直接执行不弹确认；选中的装饰只替换裸调用；通用设置「会话默认权限」只写入之后创建会话的默认值，绝不切换或改写当前会话。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/client/ui-permission-presets/README.zh.md",
      "sourcePath": "packages/client/ui-permission-presets/README.zh.md",
      "blobSha": "5fca033f3e10252bb50979b893c4d9c513f825c7"
    },
    {
      "id": "F21",
      "text": "权限状态跨重启保留并逐会话独立：每个会话的 sandbox/mode 与 approval/policy 以事件写入各自日志并折叠回放，两个会话绝不会看到彼此状态；运行时切换只写日志、不进模型文本记录；切换后的会话继续以其工作区根作为写入边界。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/sandbox/sandbox-policy/README.zh.md",
      "sourcePath": "packages/sandbox/sandbox-policy/README.zh.md",
      "blobSha": "c5a96082fd67b693edcbd0e4a6627b74f08fc32a"
    },
    {
      "id": "F22",
      "text": "工作区根取自会话当前工作目录，进入或离开 Git worktree 时边界随之移动；worktree 的 Git 目录位于根外，在 workspace-write 下的 Git 写入会被拒绝，直到部署用 additionalWritableRoots 或插件用 registerWritableRoot 显式授权该目录；Windows 子进程忽略额外目录授权，Harness 文件工具会执行。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/docs/subsystems/sandbox.zh.md",
      "sourcePath": "docs/subsystems/sandbox.zh.md",
      "blobSha": "8863b11fc86af0b02baba6b5f3f83e62360916a0"
    },
    {
      "id": "F23",
      "text": "极简与聊天模式的工具缺口：官方 schedule 文档写明提醒工具只对 standard 与 ptc 两个 preset 声明，minimal 与 chat 两者都不声明，被委派 subagent 每次调用都会被拒绝；在只读或受限权限下运行代码代理任务，若任务需要写文件，模型会请求提权审批。",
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
      "id": "F24",
      "text": "权限预设包只组合沙箱模式与审批策略两个机制级旋钮，agent 或 profile 的选择不属于 PresetSpec；权限预设表在插件生命周期内固定，只有固定的 Auto contribution 可在不重新加载服务时改变进程级目录，其 effect dispose 时 Auto 选项随通知消失。",
      "surface": "cross",
      "version": "0.3.0-rc.5",
      "os": [
        "win-x64",
        "macos-arm64"
      ],
      "verifiedAt": "2026-12-25",
      "evidenceType": "official-doc",
      "sourceUrl": "https://github.com/deepseek-ai/deepseek-harness/blob/42235f1263a2e7bd2e07617d27f498dcbb77a261/packages/interaction/permission-presets/README.zh.md",
      "sourcePath": "packages/interaction/permission-presets/README.zh.md",
      "blobSha": "d76df0271feba8fdd63b81df4ec9a5d589767930"
    }
  ],
  "quickFacts": [
    {
      "label": "内置会话模式",
      "value": "智能体（默认）、聊天、传统三张卡片加自定义；极简仅已有会话可用",
      "factRef": "F1"
    },
    {
      "label": "新任务默认",
      "value": "智能体模式 ptc；卡片排首位并带默认标记",
      "factRef": "F1"
    },
    {
      "label": "无文件工具的模式",
      "value": "聊天不写文件不跑命令；极简只保留图片读取与持久终端",
      "factRef": "F5"
    },
    {
      "label": "高级设置两个开关",
      "value": "启用聊天模式、启用传统模式（原标准模式），后者默认关闭",
      "factRef": "F9"
    },
    {
      "label": "默认权限 3 档",
      "value": "仅可查看、工作区内修改（默认）、完全权限；开启自动审查多第 4 档 EXP",
      "factRef": "F12"
    },
    {
      "label": "完全权限弹窗",
      "value": "需勾选「我已了解风险，并愿意继续」才可点启用；/permission 带参直切",
      "factRef": "F19"
    },
    {
      "label": "默认权限行范围",
      "value": "只影响之后创建的新会话，不改当前会话",
      "factRef": "F20"
    },
    {
      "label": "权限状态隔离",
      "value": "逐会话写日志并跨重启回放，两个会话互不可见",
      "factRef": "F21"
    }
  ],
  "doc": [
    {
      "id": "five-agent-presets",
      "heading": "三种内置会话模式的定位与高级设置开关",
      "conclusionZh": "0.4.1-alpha.1 把内置会话模式收敛为智能体、聊天、传统三张卡片，模式决定会话能调用哪些工具，权限决定工具执行时的文件与审批边界。",
      "appliesLine": "适用：桌面客户端与 Web UI 0.4.1-alpha.1 · 设置 → 会话模式",
      "steps": [
        "打开「设置 → 会话模式」，内置卡片按智能体、聊天、传统单列排列，智能体模式排首位并作为新任务默认；自定义预设另在下方分组。",
        "智能体模式（ptc）声明 run_code 并通过生成的 TypeScript SDK 列出可用工具，包含文件、终端、子代理、提醒、cordis 与插件管理工具；聊天模式（chat）只保留 web_search 与 web_fetch，不读写文件不运行命令。",
        "传统模式（standard，界面标「原标准模式」）逐个声明工具，与原标准模式清单一致并新增 progress-updates 与 tool-cua；极简模式（minimal）只对已有会话保留，新建会话不再显示。",
        "点击「内置」右侧的「高级设置」，用「启用聊天模式」和「启用传统模式」两个开关控制这两张卡片是否出现；未手动设置前，使用聊天模式或打开从 DeepSeek 导入且尚未选择模式的对话会自动启用聊天模式。"
      ],
      "boundaries": [
        "设置页只读查看每个模式的插件 YAML，创建或覆盖自定义预设走「让 Agent 创建会话模式」或插件页的创建入口。",
        "即使关闭传统模式开关，显式选择或恢复会话时仍可使用 standard 及其别名 cordis，用户自建的 cordis 预设优先。"
      ],
      "factRefs": [
        "F1",
        "F2",
        "F3",
        "F4",
        "F5",
        "F6",
        "F7",
        "F8",
        "F11"
      ],
      "images": [
        {
          "imageKey": "preset-cards-settings",
          "alt": "桌面设置页 0.3.0-rc.5 的 Agent 预设弹窗，含 5 张卡片与自定义分组（历史界面）"
        },
        {
          "imageKey": "composer-mode-menu",
          "alt": "新会话输入框上方 0.3.0-rc.5 的 5 项模式下拉菜单（历史界面）"
        }
      ]
    },
    {
      "id": "mode-preference-toggles",
      "heading": "高级设置里的聊天模式与传统模式开关",
      "conclusionZh": "会话模式的显示范围不再由「显示代码工作视图」控制，改由「设置 → 会话模式 → 高级设置」里的两个开关控制。",
      "appliesLine": "适用：设置 → 会话模式 · 0.4.1-alpha.1 官方 README",
      "steps": [
        "在「设置 → 会话模式」点「内置」右侧的「高级设置」，面板从上到下列出「启用聊天模式」与「启用传统模式（原标准模式）」两个开关。",
        "「启用聊天模式」在手动设置前，使用聊天模式或打开从 DeepSeek 导入且尚未选择模式的对话会自动打开；若聊天模式是默认模式，先选其他默认模式再关闭。",
        "「启用传统模式（原标准模式）」默认关闭，打开后选择器与设置页才增加传统模式；关闭时由 Host 确定新任务默认模式，内置配置下原默认传统模式改用智能体模式。",
        "自定义预设仍在独立分组选择；每张内置卡片提供含示例的只读指南，「查看配置」以只读 Loader YAML 展示声明的插件。"
      ],
      "boundaries": [
        "已开始的会话保留所选模式，即使菜单不再列出，原创造模式会话在列表里显示传统模式。",
        "「显示代码工作视图」开关独立生效，不再决定会话模式列表。"
      ],
      "factRefs": [
        "F1",
        "F8",
        "F9",
        "F10"
      ]
    },
    {
      "id": "permission-presets-and-knobs",
      "heading": "权限预设的本质：沙箱模式与审批策略两枚旋钮",
      "conclusionZh": "权限下拉里的每一项都是沙箱模式与审批策略的一组成对取值，两者各自保留权威状态，预设只是捆绑与展示。",
      "appliesLine": "适用：桌面与 Web UI 0.3.0-rc.5 · 权限预设子系统",
      "steps": [
        "记住三项默认预设在基础补丁中的精确组合：仅可查看对应沙箱 read-only 加审批 ask；工作区内修改对应沙箱 workspace-write 加审批 ask；完全权限对应沙箱 danger-full-access 加审批 never。",
        "理解沙箱只管文件系统效果：read-only 拒绝写入（Windows ACL 不授予显式可写根目录）、workspace-write 允许工作区根加受支持额外目录与临时区写入、danger-full-access 绕过隔离直接启动命令；网络与进程可见性不在此词汇定义范围内。",
        "理解审批策略：ask 委托给应答者链、默认 fail-closed 为 unavailable；never 对所有等待审批的询问直接返回 rejected 不分发；只有 allowed-once 授权被询问的那一次操作。",
        "理解组合含义：完全权限的 never 让需要提权的询问一律被拒，因为沙箱已完全放开不存在提权需求；所以它让模型减少确认步骤、直接执行敏感操作，而非自动同意每一次提权。"
      ],
      "boundaries": [
        "预设在插件生命周期内固定，配置表里取名 custom 或 auto 会在加载时抛异常。",
        "Windows 上额外目录授权只对 Harness 文件工具生效，受限子进程会忽略它。"
      ],
      "factRefs": [
        "F12",
        "F13",
        "F14",
        "F15",
        "F16",
        "F24"
      ],
      "images": [
        {
          "imageKey": "perm-default-dropdown",
          "alt": "通用设置会话默认权限下拉展开的三项默认预设"
        }
      ]
    },
    {
      "id": "auto-review-and-switch",
      "heading": "自动审查、可见确认与命令行直切",
      "conclusionZh": "通用设置里的默认权限行只写未来会话的默认值；当前会话切换走输入框权限下拉或 /permission 命令，两条路径确认行为不同。",
      "appliesLine": "适用：会话内输入框权限控件与 /permission 命令 · 桌面 0.3.0-rc.5",
      "steps": [
        "打开当前会话输入框的权限控件（本机默认三项：仅可查看、工作区内修改、完全权限）；若在实验性插件中开启「自动授权审查」，当前会话会多出第 4 项「自动审查 EXP」。",
        "选「完全权限」会弹出「确认启用完全权限?」对话框，需勾选「我已了解风险，并愿意继续」后启用按钮才可点；本机已取消关闭未启用。",
        "选「自动审查 EXP」同样会弹出实验风险确认；Auto 身份固定为 danger-full-access 沙箱加 ask 审批，只存在于当前会话，不会进入通用设置默认值下拉。",
        "不想逐步点弹窗时可直接键入带参命令 /permission danger-full-access 或 /permission auto 直接切换；不带参数的 /permission 打开 slash 选择器；也可在通用设置改「会话默认权限」只影响之后的新会话。"
      ],
      "boundaries": [
        "custom 只是派生显示值，可把它切出去但无法选中或持久化名为 custom 的预设。",
        "Auto 的选项在插件 effect 存活期间才出现，撤回时已打开的确认框会自动关闭。"
      ],
      "factRefs": [
        "F12",
        "F17",
        "F18",
        "F19",
        "F20"
      ],
      "images": [
        {
          "imageKey": "composer-perm-menu",
          "alt": "开启自动审查后输入框权限下拉显示第四项自动审查 EXP"
        },
        {
          "imageKey": "full-access-confirm",
          "alt": "点击完全权限弹出的确认启用完全权限风险确认对话框"
        }
      ]
    },
    {
      "id": "session-isolation-and-boundary",
      "heading": "逐会话独立、回放保留与工作区根边界",
      "conclusionZh": "每个会话的沙箱模式与审批策略都写在各自会话日志里并跨重启回放，两个会话互不可见，写入边界跟随会话工作目录。",
      "appliesLine": "适用：多会话并行 · 权限策略包 README 与沙箱子系统文档",
      "steps": [
        "在一个会话切到只读后，其他已开会话保持各自模式互不影响；两个会话不会看到彼此的状态。",
        "重启桌面端或 Host 后，已切换的权限通过回放保留，不需要重新设置。",
        "工作区根取自当前会话目录：进入或离开 Git worktree 时写入边界随之移动；worktree 的 Git 目录在根外，workspace-write 下写它会被拒绝，需要在部署配置写 additionalWritableRoots 或由插件登记目录授权。",
        "看模型收到的提示词：sandbox:policy 每次请求前提供当前文件策略与工作区说明，但不枚举已挂载工具；模式切换不使稳定系统提示词失效。"
      ],
      "boundaries": [
        "普通工具调用从会话当前工作目录派生 workspaceRoot；无 agent 调用使用部署回退根。",
        "显式批准的提权模式只在本次调用生效，持久改变要切换会话模式。"
      ],
      "factRefs": [
        "F21",
        "F22",
        "F23"
      ],
      "relatedUrl": "/dsharness-guide/use/schedule/"
    }
  ],
  "screens": [
    {
      "id": "mp-q1-preset-basics",
      "act": "起",
      "template": "Q1",
      "title": "先分清模式决定什么、权限决定什么",
      "summary": "两道题把 Agent 预设与权限预设两个概念拆开。",
      "bullets": [
        "模式选插件工具清单",
        "权限管文件与审批"
      ],
      "factRefs": [
        "F3",
        "F12",
        "F13"
      ],
      "docAnchor": "five-agent-presets",
      "body": {
        "questions": [
          {
            "id": "mp-q1-a",
            "prompt": "你在「聊天模式」会话里让模型读取工作区里的代码并修改文件，会发生什么？",
            "options": [
              "模型调用文件工具直接修改成功",
              "聊天模式清单里没有文件读写与命令工具，模型无法修改文件",
              "自动切换成智能体模式再改"
            ],
            "correctIndex": 1,
            "factId": "F5",
            "explanation": "聊天模式只放行 web_search 与 web_fetch，没有文件工具没有命令工具。"
          },
          {
            "id": "mp-q1-b",
            "prompt": "权限下拉里的「工作区内修改」，本质上是哪两枚旋钮的捆绑？",
            "options": [
              "模型温度与最大输出长度",
              "沙箱模式 workspace-write 与审批策略 ask",
              "联网搜索与深度思考"
            ],
            "correctIndex": 1,
            "factId": "F12",
            "explanation": "权限预设把沙箱模式与审批策略捆绑成具名预设，默认三项各对应一组取值。"
          }
        ]
      }
    },
    {
      "id": "mp-t5-preset-cards",
      "act": "起",
      "template": "T5",
      "title": "设置页会话模式卡片热点导览",
      "summary": "在 0.3.0-rc.5 实机截图上定位当时的 5 张卡片与只读查看入口，并对照 0.4.1-alpha.1 的新结构。",
      "bullets": [
        "旧截图 5 张卡片",
        "新版收敛为三种内置"
      ],
      "factRefs": [
        "F1",
        "F3",
        "F4"
      ],
      "docAnchor": "five-agent-presets",
      "body": {
        "imageKey": "preset-cards-settings",
        "alt": "桌面设置页 Agent 预设弹窗界面热点图",
        "points": [
          {
            "id": "mp-p1",
            "n": 1,
            "label": "标准模式卡片（旧）",
            "x": 25,
            "y": 30,
            "text": "0.3.0-rc.5 时标准模式排在首位并带「新任务默认」徽标；0.4.1-alpha.1 起该位置是智能体模式，标准改名传统模式。",
            "factRef": "F4"
          },
          {
            "id": "mp-p2",
            "n": 2,
            "label": "聊天模式卡片",
            "x": 74,
            "y": 30,
            "text": "0.4.1-alpha.1 起由「设置 → 会话模式 → 高级设置」的「启用聊天模式」开关控制显示。",
            "factRef": "F5"
          },
          {
            "id": "mp-p3",
            "n": 3,
            "label": "PTC 模式卡片（旧）",
            "x": 25,
            "y": 58,
            "text": "0.3.0-rc.5 时 PTC 列第三；0.4.1-alpha.1 起 ptc 成为排首位的智能体模式，用 run_code 调用工具。",
            "factRef": "F6"
          },
          {
            "id": "mp-p4",
            "n": 4,
            "label": "极简模式卡片（旧）",
            "x": 74,
            "y": 58,
            "text": "0.4.1-alpha.1 起极简标 availability: hidden，仅已有会话可用，新建会话菜单不再显示。",
            "factRef": "F7"
          },
          {
            "id": "mp-p5",
            "n": 5,
            "label": "创造模式卡片（旧）",
            "x": 25,
            "y": 84,
            "text": "cordis 预设文件已删除；创建入口改为「让 Agent 创建会话模式」，打开一个智能体模式任务。",
            "factRef": "F8"
          },
          {
            "id": "mp-p6",
            "n": 6,
            "label": "打开配置文件",
            "x": 85,
            "y": 4,
            "text": "只读查看模式声明的 Loader YAML；新版的创建入口启动智能体模式任务并保留草稿。",
            "factRef": "F3"
          }
        ]
      }
    },
    {
      "id": "mp-t3-preset-match",
      "act": "承",
      "template": "T3",
      "title": "每个请求该选哪种会话模式",
      "summary": "把日常诉求归到智能体、聊天或传统模式，并分辨极简与旧创造模式的边界。",
      "bullets": [
        "极简仅已有会话",
        "三种内置单列卡片"
      ],
      "factRefs": [
        "F4",
        "F5",
        "F6",
        "F7",
        "F8"
      ],
      "docAnchor": "five-agent-presets",
      "body": {
        "groups": [
          {
            "id": "standard",
            "label": "传统模式 standard（原标准模式）"
          },
          {
            "id": "chat",
            "label": "聊天模式 chat"
          },
          {
            "id": "ptc",
            "label": "智能体模式 ptc（默认）"
          },
          {
            "id": "minimal",
            "label": "极简模式 minimal（仅已有会话）"
          },
          {
            "id": "cordis",
            "label": "旧创造模式 cordis（已并入传统）"
          }
        ],
        "items": [
          {
            "id": "mp-i1",
            "label": "需要在工作区读写代码、跑终端并创建定时提醒的常规任务",
            "groupId": "ptc"
          },
          {
            "id": "mp-i2",
            "label": "只做问答、联网搜索与阅读链接，不碰本地文件",
            "groupId": "chat"
          },
          {
            "id": "mp-i3",
            "label": "批量调用工具并对大批结果筛选、整理、去重、统计",
            "groupId": "ptc"
          },
          {
            "id": "mp-i4",
            "label": "只想在终端里跑命令并读取图片，不开放文件写入",
            "groupId": "minimal"
          },
          {
            "id": "mp-i5",
            "label": "通过对话让 Agent 编写插件、创建自定义会话模式或添加界面功能",
            "groupId": "ptc"
          },
          {
            "id": "mp-i6",
            "label": "希望模式说明里明确提到只保留图片读取与上下文压缩",
            "groupId": "minimal"
          },
          {
            "id": "mp-i7",
            "label": "想沿用逐个声明工具的旧标准模式，并保留 cordis 工具与插件管理",
            "groupId": "standard"
          }
        ]
      }
    },
    {
      "id": "mp-t2-toggle-effect",
      "act": "承",
      "template": "T2",
      "title": "切换聊天模式与传统模式开关",
      "summary": "选择两个开关的状态与已保存默认模式，查看选择器、设置页与空白任务的实际变化。",
      "bullets": [
        "两个开关各自控制",
        "默认值随关闭回退"
      ],
      "factRefs": [
        "F1",
        "F7",
        "F8",
        "F10"
      ],
      "docAnchor": "mode-preference-toggles",
      "body": {
        "controls": [
          {
            "id": "chat",
            "label": "启用聊天模式",
            "options": [
              "on",
              "off"
            ]
          },
          {
            "id": "legacy",
            "label": "启用传统模式（原标准模式）",
            "options": [
              "on",
              "off"
            ]
          },
          {
            "id": "saved",
            "label": "已保存的新任务默认模式",
            "options": [
              "ptc",
              "chat",
              "standard",
              "cordis",
              "minimal",
              "custom"
            ]
          }
        ],
        "rules": [
          {
            "id": "mp-r-chat-off-default",
            "when": {
              "chat": "off",
              "saved": "chat"
            },
            "available": false,
            "resultZh": "聊天模式是默认模式时需先选其他默认模式再关闭；关闭后清除暂存的聊天选择，空白聊天任务切到可用默认模式。",
            "actionZh": "已开始的对话保留原模式，打开旧聊天或导入对话时开关仍保持关闭。",
            "factRef": "F10"
          },
          {
            "id": "mp-r-chat-on",
            "when": {
              "chat": "on"
            },
            "available": true,
            "resultZh": "选择器同时提供智能体与聊天模式并显示介绍两者能力的引导；未手动设置前，使用聊天或打开导入对话会自动开此开关。",
            "factRef": "F10"
          },
          {
            "id": "mp-r-legacy-off-default",
            "when": {
              "legacy": "off",
              "saved": "standard"
            },
            "available": true,
            "resultZh": "关闭后选择器与设置页不再列出传统模式；内置配置下原默认传统模式改用智能体模式，当前空白任务切换到该默认模式。",
            "actionZh": "已开始的会话保留原模式，显式选择或恢复会话仍可使用 standard 与其别名 cordis。",
            "factRef": "F8"
          },
          {
            "id": "mp-r-legacy-on",
            "when": {
              "legacy": "on"
            },
            "available": true,
            "resultZh": "打开后选择器与设置页增加传统模式，卡片按智能体、聊天、传统单列排列，启用时保留当前生效的默认模式。",
            "factRef": "F1"
          },
          {
            "id": "mp-r-cordis",
            "when": {
              "legacy": "off",
              "saved": "cordis"
            },
            "available": true,
            "resultZh": "用户自己声明的 cordis 预设优先，仍可使用；原创造模式的会话在列表里显示为传统模式。",
            "factRef": "F8"
          },
          {
            "id": "mp-r-minimal",
            "when": {
              "saved": "minimal"
            },
            "available": false,
            "resultZh": "极简模式标 availability: hidden，新建会话不显示此预设；已开始的极简会话仍保留原模式并显示标签。",
            "actionZh": "需要文件读写时改用智能体或传统模式。",
            "factRef": "F7"
          },
          {
            "id": "mp-r-custom",
            "when": {
              "saved": "custom"
            },
            "available": true,
            "resultZh": "自定义预设仍在独立分组中选择，不受两个开关影响。",
            "factRef": "F1"
          }
        ],
        "optionLabels": {
          "on": "开启",
          "off": "关闭",
          "ptc": "智能体模式 ptc（默认）",
          "chat": "聊天模式 chat",
          "standard": "传统模式 standard",
          "cordis": "旧创造模式或自建 cordis",
          "minimal": "极简模式 minimal（仅已有会话）",
          "custom": "具名自定义 preset"
        }
      }
    },
    {
      "id": "mp-t1-permission-state",
      "act": "转",
      "template": "T1",
      "title": "切换权限时弹窗与直接命令的差别",
      "summary": "在状态机里走一次从工作区内修改到完全权限或自动审查的过程。",
      "bullets": [
        "可见点选要勾选确认",
        "带参命令不弹确认"
      ],
      "factRefs": [
        "F12",
        "F19",
        "F20"
      ],
      "docAnchor": "auto-review-and-switch",
      "body": {
        "states": [
          {
            "id": "mp-0",
            "label": "当前会话使用工作区内修改",
            "desc": "权限下拉默认勾选「工作区内修改」。"
          },
          {
            "id": "mp-1",
            "label": "已弹出完全权限确认框",
            "desc": "需勾选「我已了解风险，并愿意继续」才能点启用。"
          },
          {
            "id": "mp-2",
            "label": "当前会话已启用完全权限",
            "desc": "沙箱为 danger-full-access、审批为 never；本机实测取消未启用。"
          },
          {
            "id": "mp-3",
            "label": "当前会话使用自动审查 EXP",
            "desc": "沙箱为 danger-full-access、审批为 ask，仅限当前会话。"
          },
          {
            "id": "mp-4",
            "label": "当前会话使用仅可查看",
            "desc": "沙箱为 read-only、审批为 ask，写入会被拒绝。"
          }
        ],
        "actions": [
          {
            "id": "mp-a1",
            "label": "在下拉点选「完全权限」",
            "from": "mp-0",
            "to": "mp-1",
            "noteZh": "可见入口一律先弹风险确认。",
            "factRef": "F19"
          },
          {
            "id": "mp-a2",
            "label": "勾选风险确认并点击「启用完全权限」",
            "from": "mp-1",
            "to": "mp-2",
            "noteZh": "取消则留在原权限。",
            "factRef": "F19"
          },
          {
            "id": "mp-a3",
            "label": "在输入框键入 /permission danger-full-access",
            "from": [
              "mp-0",
              "mp-1",
              "mp-4"
            ],
            "to": "mp-2",
            "noteZh": "带参命令直接执行不弹确认。",
            "factRef": "F20"
          },
          {
            "id": "mp-a4",
            "label": "开启自动授权审查后选择「自动审查 EXP」并确认",
            "from": [
              "mp-0",
              "mp-4"
            ],
            "to": "mp-3",
            "noteZh": "实验风险确认，仅当前会话可见。",
            "factRef": "F18"
          },
          {
            "id": "mp-a5",
            "label": "选择「仅可查看」",
            "from": [
              "mp-0",
              "mp-2",
              "mp-3"
            ],
            "to": "mp-4",
            "noteZh": "写入会被沙箱拒绝。",
            "factRef": "F13"
          },
          {
            "id": "mp-a6",
            "label": "从完全权限切回「工作区内修改」",
            "from": [
              "mp-2",
              "mp-3"
            ],
            "to": "mp-0",
            "noteZh": "选择当前已生效的预设不会追加事件。",
            "factRef": "F12"
          },
          {
            "id": "mp-a-reset",
            "label": "重置沙盘",
            "from": [
              "mp-1",
              "mp-2",
              "mp-3",
              "mp-4"
            ],
            "to": "mp-0",
            "noteZh": "沙盘状态不影响真实会话。"
          }
        ],
        "initialStateId": "mp-0",
        "goalStateIds": [
          "mp-0",
          "mp-2",
          "mp-3",
          "mp-4"
        ]
      }
    },
    {
      "id": "mp-t4-risk-cases",
      "act": "转",
      "template": "T4",
      "title": "权限与模式选错的典型现场",
      "summary": "四个看似小事的操作失误，判断真实后果与正确处理。",
      "bullets": [
        "模式选定后首轮前可变",
        "默认权限不碰当前会话"
      ],
      "factRefs": [
        "F10",
        "F11",
        "F19",
        "F20"
      ],
      "docAnchor": "session-isolation-and-boundary",
      "body": {
        "scenarios": [
          {
            "id": "mp-s1",
            "title": "情形一：在通用设置把默认权限改成完全权限，以为当前会话也生效了",
            "symptom": "改完设置后继续在当前会话让它改文件，仍被询问审批。",
            "factRef": "F20",
            "options": [
              {
                "label": "通用设置「会话默认权限」只影响之后创建的新会话，当前会话要在输入框或 /permission 切换",
                "correct": true,
                "explain": "官方 UI README 写默认值只在创建新会话时读取，不会改写当前会话。"
              },
              {
                "label": "改默认值就会立刻把当前会话切成完全权限",
                "correct": false,
                "explain": "当前会话权限由会话日志自己的 sandbox/mode 与 approval/policy 决定。"
              }
            ]
          },
          {
            "id": "mp-s2",
            "title": "情形二：把导入的聊天记录切到智能体模式后，首轮发送完就改不了了",
            "symptom": "在导入的 DeepSeek 会话上切到智能体模式发了第一条消息，之后模式选择器消失。",
            "factRef": "F11",
            "options": [
              {
                "label": "首轮开始前可切换，一旦有轮次在该 preset 下开始就固定，之后由标题栏显示标签",
                "correct": true,
                "explain": "ui-agent-preset 写明选择器保留到有轮次在已记录 preset 下开始为止。"
              },
              {
                "label": "导入会话永远不能切换模式，只能新建",
                "correct": false,
                "explain": "没有 preset 记录的已开始会话在首轮前同样显示选择器。"
              }
            ]
          },
          {
            "id": "mp-s3",
            "title": "情形三：想用 /permission danger-full-access 跳过风险确认框",
            "symptom": "在权限下拉看到了确认弹窗，想绕过它。",
            "factRef": "F19",
            "options": [
              {
                "label": "带参命令确实直接执行不弹确认，等于你明知并明确同意了这个风险",
                "correct": true,
                "explain": "官方 UI README 写明完整带参形式直接执行，显式提交不等于用户没同意。"
              },
              {
                "label": "命令也会弹同样的复选框必须勾选",
                "correct": false,
                "explain": "装饰只替换裸调用 /permission，带参命令本身不受装饰拦截。"
              }
            ]
          },
          {
            "id": "mp-s4",
            "title": "情形四：某会话标签是极简模式，但新建会话菜单里没有这一项",
            "symptom": "升级到 0.4.1-alpha.1 后打开旧会话看到极简标签，新任务菜单里却找不到。",
            "factRef": "F7",
            "options": [
              {
                "label": "已有会话保留所选模式，即使不在菜单里，其标签仍会显示",
                "correct": true,
                "explain": "极简预设标 availability: hidden，新建会话不显示，旧会话照常恢复。"
              },
              {
                "label": "旧会话也会被自动改成标准模式",
                "correct": false,
                "explain": "隐藏只作用于新建会话的菜单，不会改写已有会话记录的预设。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "mp-t3-knobs",
      "act": "转",
      "template": "T3",
      "title": "把权限现象归到旋钮机制",
      "summary": "分清哪些是沙箱模式在起效、哪些是审批策略在起效。",
      "bullets": [
        "沙箱管文件系统效果",
        "never 是直接拒绝询问"
      ],
      "factRefs": [
        "F12",
        "F13",
        "F14",
        "F16",
        "F21"
      ],
      "docAnchor": "permission-presets-and-knobs",
      "body": {
        "groups": [
          {
            "id": "sandbox",
            "label": "沙箱模式 sandbox/mode"
          },
          {
            "id": "approval",
            "label": "审批策略 approval/policy"
          },
          {
            "id": "both",
            "label": "两者捆绑的预设"
          }
        ],
        "items": [
          {
            "id": "mp-k1",
            "label": "当前会话的写入被拒绝，原因是只授予了 /dev/null 接收器",
            "groupId": "sandbox"
          },
          {
            "id": "mp-k2",
            "label": "等待审批的询问被直接返回 rejected 且不分发应答者",
            "groupId": "approval"
          },
          {
            "id": "mp-k3",
            "label": "下拉里「工作区内修改」这一项的成对取值",
            "groupId": "both"
          },
          {
            "id": "mp-k4",
            "label": "工作区内修改下写工作区外的目录被拒绝",
            "groupId": "sandbox"
          },
          {
            "id": "mp-k5",
            "label": "allowed-once 结果只授权被询问的那一次操作",
            "groupId": "approval"
          },
          {
            "id": "mp-k6",
            "label": "预先挂载的 DSH_PERMISSION_MODE 等于 danger-full-access 时自动配套为 never 的策略",
            "groupId": "both"
          },
          {
            "id": "mp-k7",
            "label": "启用后彻底绕过隔离、直接 spawn 原始命令",
            "groupId": "sandbox"
          },
          {
            "id": "mp-k8",
            "label": "会话日志中记录的 session/end-seed 之后保留的有效权限",
            "groupId": "both"
          }
        ]
      }
    },
    {
      "id": "mp-t2-picker-result",
      "act": "转",
      "template": "T2",
      "title": "给定组合会落在哪个权限选项",
      "summary": "选择当前旋钮组合与会话来源，查看实际显示值与行为。",
      "bullets": [
        "匹配最近选择优先",
        "custom 只是显示值"
      ],
      "factRefs": [
        "F14",
        "F16",
        "F17",
        "F21"
      ],
      "docAnchor": "permission-presets-and-knobs",
      "body": {
        "controls": [
          {
            "id": "sandbox",
            "label": "当前记录的沙箱模式",
            "options": [
              "read-only",
              "workspace-write",
              "danger-full-access"
            ]
          },
          {
            "id": "approval",
            "label": "当前记录的审批策略",
            "options": [
              "ask",
              "never"
            ]
          },
          {
            "id": "origin",
            "label": "会话来源",
            "options": [
              "new",
              "restored",
              "auto"
            ]
          }
        ],
        "rules": [
          {
            "id": "mp-r-rd-ask",
            "when": {
              "sandbox": "read-only",
              "approval": "ask"
            },
            "available": true,
            "resultZh": "匹配默认预设「仅可查看」：沙箱 read-only、审批 ask，写入被拒绝。",
            "actionZh": "切换后会记入该会话的权限事件。",
            "factRef": "F12"
          },
          {
            "id": "mp-r-ww-ask",
            "when": {
              "sandbox": "workspace-write",
              "approval": "ask"
            },
            "available": true,
            "resultZh": "匹配默认预设「工作区内修改」：沙箱 workspace-write、审批 ask，工作区根内可写。",
            "factRef": "F12"
          },
          {
            "id": "mp-r-full-never",
            "when": {
              "sandbox": "danger-full-access",
              "approval": "never"
            },
            "available": true,
            "resultZh": "匹配默认预设「完全权限」：沙箱绕过隔离，审批 never 对一切提权询问直接返回 rejected。",
            "actionZh": "产品表现为模型可以直接执行敏感操作、减少确认步骤。",
            "factRef": "F16"
          },
          {
            "id": "mp-r-mismatch",
            "when": {
              "sandbox": "read-only",
              "approval": "never"
            },
            "available": false,
            "resultZh": "不匹配任何配置预设：当前值显示为派生 custom，只能从它切出去，不能选中 custom。",
            "factRef": "F17"
          },
          {
            "id": "mp-r-full-ask",
            "when": {
              "sandbox": "danger-full-access",
              "approval": "ask"
            },
            "available": true,
            "resultZh": "仅与实验自动审查（Auto）身份匹配：需 live Auto 注册在场，且只在当前会话选择器中可见。",
            "factRef": "F18"
          },
          {
            "id": "mp-r-restored",
            "when": {
              "origin": "restored"
            },
            "available": true,
            "resultZh": "带 session/end-seed 的恢复会话保留其既有有效权限，不接收新用户默认值；两个会话互不可见。",
            "factRef": "F21"
          },
          {
            "id": "mp-r-new",
            "when": {
              "origin": "new"
            },
            "available": true,
            "resultZh": "新建会话读取配置默认预设并固定一次权限选择；之后再改设置不会改变已有会话。",
            "factRef": "F20"
          },
          {
            "id": "mp-r-auto",
            "when": {
              "origin": "auto"
            },
            "available": true,
            "resultZh": "已记录的 auto 身份在发布前要求 live 自动审查注册并通过准入，缺失时不改写也不静默回退。",
            "factRef": "F18"
          }
        ],
        "optionLabels": {
          "read-only": "read-only（只读）",
          "workspace-write": "workspace-write（工作区内修改）",
          "danger-full-access": "danger-full-access（完全权限）",
          "ask": "ask（询问应答者）",
          "never": "never（直接拒绝询问）",
          "new": "新建会话（读配置默认值）",
          "restored": "恢复的旧会话（带 session/end-seed）",
          "auto": "已记录的自动审查选择"
        }
      }
    },
    {
      "id": "mp-t4-session-boundary",
      "act": "转",
      "template": "T4",
      "title": "跨重启、worktree 与跨会话的边界",
      "summary": "三种「权限好像没按我理解的范围生效」的场景，选出正确解释。",
      "bullets": [
        "权限逐会话回放",
        "worktree 根随之移动"
      ],
      "factRefs": [
        "F21",
        "F22",
        "F23"
      ],
      "docAnchor": "session-isolation-and-boundary",
      "body": {
        "scenarios": [
          {
            "id": "mp-s5",
            "title": "情形一：你在 A 会话切了只读，B 会话还在写文件",
            "symptom": "以为权限切换是全应用统一生效。",
            "factRef": "F21",
            "options": [
              {
                "label": "每个会话独立记录 sandbox/mode 与 approval/policy，A 只读不影响 B",
                "correct": true,
                "explain": "状态跨重启通过回放保留，两个会话绝不会看到彼此状态。"
              },
              {
                "label": "必须重启 Host 才能让 A 的切换生效",
                "correct": false,
                "explain": "运行时切换写入会话日志，在该会话下一次受限调用时生效。"
              }
            ]
          },
          {
            "id": "mp-s6",
            "title": "情形二：worktree 会话在工作区内修改下执行 git 写操作被拒",
            "symptom": "认为沙箱坏了，但普通目录写作正常。",
            "factRef": "F22",
            "options": [
              {
                "label": "worktree 的 Git 目录在边界根外，需部署 additionalWritableRoots 或插件 registerWritableRoot 单独授权",
                "correct": true,
                "explain": "官方 sandbox-policy README 明确该目录需显式授权，不会读取 Git 文件自动放行。"
              },
              {
                "label": "沙箱把整个用户目录都禁写了",
                "correct": false,
                "explain": "工作区目录仍是可写边界，只有根外 Git 目录被拒。"
              }
            ]
          },
          {
            "id": "mp-s7",
            "title": "情形三：Windows 上加了额外可写目录，文件工具能写而受限子进程被拒",
            "symptom": "文件工具与受限子进程面对同一目录表现不同。",
            "factRef": "F22",
            "options": [
              {
                "label": "Windows 上额外目录授权只对 Harness 文件工具生效，受限子进程忽略这些授权",
                "correct": true,
                "explain": "官方 sandbox 文档写明 Windows 子进程忽略额外目录授权。"
              },
              {
                "label": "说明配置写错了，两者应完全一致",
                "correct": false,
                "explain": "这是 Windows 后端的已知边界。"
              }
            ]
          }
        ]
      }
    },
    {
      "id": "mp-t1-session-restore",
      "act": "合",
      "template": "T1",
      "title": "跨重启时的权限保留流转",
      "summary": "从新建会话到重启后回放，验证权限状态不丢也不串。",
      "bullets": [
        "会话日志折叠回放",
        "默认值只在新建时读取"
      ],
      "factRefs": [
        "F12",
        "F20",
        "F21"
      ],
      "docAnchor": "session-isolation-and-boundary",
      "body": {
        "states": [
          {
            "id": "mr-0",
            "label": "新建会话读取配置默认权限",
            "desc": "默认工作区内修改。"
          },
          {
            "id": "mr-1",
            "label": "会话内已切换并有事件入日志",
            "desc": "permission/preset、sandbox/mode、approval/policy 写入日志。"
          },
          {
            "id": "mr-2",
            "label": "宿主已重启",
            "desc": "已存日志带 session/end-seed，等待回放。"
          },
          {
            "id": "mr-3",
            "label": "重启后会话恢复原权限",
            "desc": "通过回放还原，未受设置默认值影响。"
          },
          {
            "id": "mr-4",
            "label": "两个并行会话各用各的权限",
            "desc": "A 只读、B 可写，互不可见。"
          }
        ],
        "actions": [
          {
            "id": "mr-a1",
            "label": "新建空白会话（读取配置默认值）",
            "from": "mr-0",
            "to": "mr-1",
            "noteZh": "此时默认工作区内修改。",
            "factRef": "F20"
          },
          {
            "id": "mr-a2",
            "label": "在会话内切换到仅可查看或完全权限",
            "from": "mr-1",
            "to": "mr-1",
            "noteZh": "写入会话日志事件。",
            "factRef": "F21"
          },
          {
            "id": "mr-a3",
            "label": "退出并重启桌面端",
            "from": "mr-1",
            "to": "mr-2",
            "noteZh": "宿主重启后重新载入会话。",
            "factRef": "F21"
          },
          {
            "id": "mr-a4",
            "label": "打开原会话，Host 从日志折叠回放权限",
            "from": "mr-2",
            "to": "mr-3",
            "noteZh": "保留各自权限。",
            "factRef": "F21"
          },
          {
            "id": "mr-a5",
            "label": "再开第二个会话用工作区内修改",
            "from": "mr-3",
            "to": "mr-4",
            "noteZh": "两个会话互不串权限。",
            "factRef": "F21"
          },
          {
            "id": "mr-a-reset",
            "label": "重置沙盘",
            "from": [
              "mr-1",
              "mr-2",
              "mr-3",
              "mr-4"
            ],
            "to": "mr-0",
            "noteZh": "沙盘状态不影响真实会话。"
          }
        ],
        "initialStateId": "mr-0",
        "goalStateIds": [
          "mr-3",
          "mr-4"
        ]
      }
    },
    {
      "id": "mp-q1-final",
      "act": "合",
      "template": "Q1",
      "title": "最后核对关键边界",
      "summary": "三道题确认完全权限的真实语义、开关回退与默认值作用范围。",
      "bullets": [
        "三题巩固",
        "never 不是自动批准"
      ],
      "factRefs": [
        "F9",
        "F10",
        "F14",
        "F16",
        "F20"
      ],
      "docAnchor": "self-test",
      "body": {
        "questions": [
          {
            "id": "mp-fq1",
            "prompt": "完全权限预设把审批策略设为 never，这在 DS H 权限语汇里的准确含义是？",
            "options": [
              "模型所有操作都自动批准",
              "审批询问直接返回 rejected、不分发应答者；沙箱已绕过隔离，所以产品表现为减少确认、直接执行敏感操作",
              "关闭了事务日志"
            ],
            "correctIndex": 1,
            "factId": "F14",
            "explanation": "never 对一切等待审批的询问直接返回 rejected，仅 allowed-once 能授权。"
          },
          {
            "id": "mp-fq2",
            "prompt": "在「设置 → 会话模式 → 高级设置」里把「启用传统模式」关掉后，会发生什么？",
            "options": [
              "传统模式只是被隐藏，显式选择或恢复旧会话时仍可使用 standard 及其别名 cordis",
              "所有使用传统模式的会话立即被删除",
              "默认模式自动改成聊天模式"
            ],
            "correctIndex": 0,
            "factId": "F8",
            "explanation": "官方 README 写明开关控制菜单显示，关闭后显式选择与恢复会话仍可使用 standard 与 cordis 别名。"
          },
          {
            "id": "mp-fq3",
            "prompt": "在通用设置把「会话默认权限」改成完全权限，会改写当前已开会话的权限吗？",
            "options": [
              "会立刻切换当前会话的权限",
              "不会，它只影响之后创建的新会话；当前会话要在输入框或 /permission 切换",
              "只影响已归档的会话"
            ],
            "correctIndex": 1,
            "factId": "F20",
            "explanation": "设置行写入的是新会话默认值，绝不切换或改写当前会话。"
          }
        ]
      }
    }
  ],
  "troubles": [
    {
      "symptom": "在新会话模式菜单里找不到聊天模式或传统模式",
      "cause": "「设置 → 会话模式 → 高级设置」里的「启用聊天模式」或「启用传统模式」处于关闭状态；极简模式从 0.4.1-alpha.1 起不再出现在新建会话的菜单里。",
      "firstStep": "到「设置 → 会话模式 → 高级设置」打开对应开关，再检查默认模式；已有极简会话仍可继续使用。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F1",
        "F8",
        "F10"
      ]
    },
    {
      "symptom": "改了「会话默认权限」但当前会话没变",
      "cause": "该设置行只写入之后创建会话的默认值，当前会话要从输入框权限控件或 /permission 切换。",
      "firstStep": "在当前会话输入框点击权限控件选目标预设并确认，或键入 /permission <preset>。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F20"
      ]
    },
    {
      "symptom": "极简模式下没有文件写入能力，目录却写不进去",
      "cause": "极简模式只开 readImage，read/write/edit 全为 false，只能靠持久终端里的命令操作。",
      "firstStep": "需要文件读写时改用智能体模式或传统模式，或在极简会话里通过终端命令完成。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F7"
      ]
    },
    {
      "symptom": "权限下拉里出现 custom 且切不回去",
      "cause": "当前旋钮组合不匹配任何配置预设，服务返回派生值 custom。",
      "firstStep": "从下拉里点选任一配置预设即可离开 custom；custom 本身不能被选中或持久化。",
      "troubleHref": "https://www.agidsh.com/troubleshooting/#desktop-official",
      "factRefs": [
        "F17"
      ]
    }
  ],
  "quiz": [
    {
      "question": "内置会话模式里，哪几个声明了 schedule 提醒工具与时钟上下文？",
      "answer": "只有传统模式（standard）和智能体模式（ptc）声明；聊天模式（chat）与极简模式（minimal）不声明，被委派 subagent 调用会被拒绝。",
      "factRefs": [
        "F5",
        "F7",
        "F23"
      ]
    },
    {
      "question": "权限预设把哪两个机制级旋钮捆绑在一起？默认三项各是什么组合？",
      "answer": "沙箱模式（sandbox/mode）与审批策略（approval/policy）。默认三项：仅可查看=read-only+ask，工作区内修改=workspace-write+ask，完全权限=danger-full-access+never。",
      "factRefs": [
        "F12",
        "F16"
      ]
    },
    {
      "question": "通过可见下拉选「完全权限」与直接键入 /permission danger-full-access 在确认流程上有什么区别？",
      "answer": "可见选择器选完全权限会弹出确认框并要求勾选风险复选框；完整带参命令直接执行不弹确认。auto 实验审查同样只在可见选择时显示实验确认。",
      "factRefs": [
        "F19",
        "F20"
      ]
    },
    {
      "question": "在「设置 → 会话模式 → 高级设置」里把「启用传统模式」关掉后，新任务和使用传统模式的空白任务会怎样？",
      "answer": "选择器和设置页不再列出传统模式，由 Host 确定默认模式；内置配置下若传统模式是默认模式就改用智能体模式，当前使用该模式的空白任务切到默认模式，已开始的会话保留原模式，显式选择与恢复会话仍可使用 standard 及其别名 cordis。",
      "factRefs": [
        "F8",
        "F10"
      ]
    },
    {
      "question": "worktree 的 Git 目录在工作区内修改模式下为什么写不进？",
      "answer": "工作区根取自会话当前目录，worktree 的 Git 目录位于根边界之外；需部署 additionalWritableRoots 或由插件 registerWritableRoot 显式授权，Windows 上额外目录授权只对文件工具生效。",
      "factRefs": [
        "F22"
      ]
    }
  ],
  "faq": [
    {
      "question": "本页有没有在桌面端真的启用完全权限或自动审查做测试？",
      "answer": "本机在真实桌面端 0.3.0-rc.5 上打开并截图了 Agent 预设弹窗、模式下拉、权限下拉（开启自动审查后出现第 4 项 EXP）、完全权限确认弹窗与会话默认权限下拉，最后在确认框点了「取消」关闭，未启用完全权限或自动审查，也未改动任何默认值。会话模式的界面变化（智能体、聊天、传统与高级设置开关）没有在 0.4.x 实机复跑，引述的是 0.4.1-alpha.1 官方 README；权限规则部分引述固定 commit 官方文档与预设补丁。",
      "factRefs": [
        "F1",
        "F18",
        "F19"
      ]
    },
    {
      "question": "为什么更新后设置里找不到创造模式，模式菜单也从 5 个变成了 2 个？",
      "answer": "0.4.1-alpha.1 把内置会话模式收敛为智能体（ptc）、聊天（chat）、传统（standard）三张卡片：原创造模式并入传统模式，原标准模式也改名传统模式。聊天模式与传统模式分别由「设置 → 会话模式 → 高级设置」里的开关控制显示，极简模式只对已有会话保留。",
      "factRefs": [
        "F1",
        "F3",
        "F8"
      ]
    },
    {
      "question": "完全权限下写「approval: never」，模型岂不是任何操作都不审批了？",
      "answer": "never 的准确语义是对所有等待审批的询问直接返回 rejected、不分发任何应答者，目的正是让每次询问都确定性失败。在完全权限预设里，沙箱模式本身已是不做隔离的 danger-full-access，通常不会再有需要询问的提权请求，所以用户体感就是确认步骤减少、敏感操作可直接执行。",
      "factRefs": [
        "F12",
        "F13",
        "F14",
        "F16"
      ]
    },
    {
      "question": "为什么导入的 DeepSeek 会话在发出第一条新消息前能切模式，发完就切换不了了？",
      "answer": "没有 preset 记录的已开始会话在首轮前显示输入框选择器，选择立即生效；一旦有轮次在该已记录的 preset 下开始，Host 会把预设固定，界面改由标题栏显示标签。",
      "factRefs": [
        "F11"
      ]
    }
  ]
};
