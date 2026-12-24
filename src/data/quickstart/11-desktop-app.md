# 官方桌面客户端

**DeepSeek Harness 有官方桌面客户端（DeepSeek Harness Desktop）：不用自己装 Node.js，下载安装包双击安装，在原生窗口里直接跑工作区。**

这一页整理官网下载入口、安装包版本与大小、系统支持范围、数据目录与共享规则、更新渠道、卸载清理、崩溃恢复与诊断报告位置，并把它和社区第三方桌面壳、`npx` 命令行 Web UI 分开说明。

> **核验范围与时效（2026-12-24）**：本文依据 DeepSeek 官网下载页、官方 CDN 安装包 HTTP 响应头（版本、大小、修改时间）、官方文档与 GitHub Releases 整理。**Windows 桌面端已于 2026-12-24 由用户在 Windows 实机安装、启动并完成一次对话**（22:59 实装截图核验；当日官网直链为 `0.3.0-rc.5`，截图未展开「关于」面板，应用内精确版本号未从截图读取）。安装器签名/SmartScreen 提示、托盘找回、覆盖更新与卸载清理细节尚未逐项实机复跑，列入文末「待验证清单」。

## 一、官方下载入口与安装包事实

官方下载页地址：

- DeepSeek Harness 官网（含「下载桌面端」按钮）：[https://www.deepseek.com/harness/](https://www.deepseek.com/harness/)
- DeepSeek 统一下载页（含 Harness 桌面端与 DeepSeek 手机 App）：[https://www.deepseek.com/download/](https://www.deepseek.com/download/)

2026-12-24 对官网两个下载直链发 HTTP HEAD 请求，返回结果如下：

| 平台 | 官方直链（固定 latest 地址） | 响应头中的真实文件名 | 体积 | Last-Modified | 系统要求（官网文案） |
|---|---|---|---|---|---|
| Windows 64 位 | [dsh-latest-windows-x64.exe](https://download.deepseek.com/desktop/dsh-latest-windows-x64.exe) | `deepseek-harness-0.3.0-rc.5-win-x64.exe` | 312.8 MB（约 298.2 MiB，312,752,944 字节） | 2026-12-23 09:10 UTC | Windows 10 或更高版本 |
| macOS（Apple 芯片） | [dsh-latest-macos-arm64.dmg](https://download.deepseek.com/desktop/dsh-latest-macos-arm64.dmg) | `deepseek-harness-0.3.0-rc.5-mac-arm64.dmg` | 287.7 MB（约 274.4 MiB，287,671,719 字节） | 2026-12-23 09:34 UTC | Apple 芯片、macOS 13 或更高版本 |

下载域名是 `https://download.deepseek.com`，也是官方桌面端打包发布文档里写明的生产下载源。固定 `dsh-latest-*` 链接会随官网更新指向新安装包，响应头里的 `filename` 和 `Last-Modified` 可用于核对当时实际版本。

### 平台覆盖与版本差（重点）

- **Intel 芯片 Mac**：官网下载页在语言与平台字段里明确写着「Intel 芯片暂不支持」。虽然官方 CDN 上存在一个 `dsh-latest-macos-x64.dmg` 对象，但其 `Last-Modified` 停留在 2026-10-17，且官网没有提供下载按钮——不要把旧对象当成当前公开版本使用。
- **Windows ARM64 / Linux**：GitHub 预发布标签 `0.4.0-alpha.1` 的 Release Notes 已写明「Windows 桌面端支持 ARM64 原生打包、签名与更新」和「Linux 桌面端支持从应用菜单安装、修复和移除 dsh 终端命令」；但截至 2026-12-24，官网下载页没有这两个平台的下载按钮，实测 `dsh-latest-windows-arm64.exe` 和 `dsh-latest-linux-x64.AppImage` 固定地址均返回 **404**。源码/预发布日志里有支持代码，不等于官网已开放公开安装包下载。
- **安装包版本 ≠ GitHub 最新 Release 标签**：截至 2026-12-24，官网直链安装包版本是 **`0.3.0-rc.5`**；GitHub 在同日稍晚发布了预发布标签 `0.4.0-alpha.1`。此外，桌面壳本身还有独立的客户端版本字段（更新请求里分别上报 `x-client-version` 与 `x-client-bundled-dsh-version`），安装后可在应用菜单「关于 DeepSeek Harness」弹窗里查看当前版本。

## 二、先分清四种「DeepSeek / DSH」形态

| 形态 | 发布者 / 来源 | 运行依赖 | 运行位置与界面 | 数据与配置 |
|---|---|---|---|---|
| **官方桌面客户端（DeepSeek Harness Desktop）** | DeepSeek 官方，`download.deepseek.com` | 随包内置 Electron、Node 运行模式与 pnpm，**不要求系统预装 Node.js** | 原生应用窗口（内部加载 `dsh-app://app/`），Host 绑 `127.0.0.1` 随机端口 | 共享 `~/.dsh`（或 `DSH_HOME`）主数据；壳配置在 Electron userData |
| **命令行 Web UI（`npx @deepseek-ai/dsh web`）** | DeepSeek 官方 npm 包 | 需本机装 Node（官方 engine 要求 `^24.22.3` 或 `≥26.13.1`） | 浏览器打开 `http://127.0.0.1:3080/?token=…`（默认固定 3080） | 同样用 `~/.dsh` 与 profile 目录 |
| **第三方桌面壳 / 桌面客户端插件** | 社区个人或团队仓库（如插件库里的 `dsh-desktop` 等条目） | 各仓库自行声明（有的内置运行时，有的依赖外部 Node） | 各自打包的窗口、托盘或管理界面，更新源与官网不同 | 版本线、数据目录、profile 隔离策略以各仓库 README 为准 |
| **DeepSeek 网页版 / 手机 App** | DeepSeek 官方在线聊天产品 | 浏览器或手机安装包 | 云端在线对话产品，不是本机 Harness 工作台 | 云端会话记录，与本地 `~/.dsh` 不是同一套数据 |

在插件门户里看到的「桌面客户端 / client」条目，多数是第三方项目或社区发行版，**不要因为名字里带 `desktop` 就把它们当成官网下载的官方桌面端**。核对身份看三点：安装包下载域名是否为 `download.deepseek.com`、应用菜单「关于 DeepSeek Harness」显示的包名与版本、发布者是否为官方仓库 `@deepseek-ai/dsh-desktop`。

## 三、功能与架构事实（来自官方 README 与 Release Notes）

### 1. 它是完整 dsh Web 应用外的一层 Electron 壳

官方 `apps/desktop/README.zh.md` 说明：Electron 以 RunAsNode 子进程启动共享 profile runner，界面从打包内的 `dsh-app://app/` 加载，Host 绑定 `127.0.0.1` 并由 Electron 自动附加每次启动新生成的随机凭据。因此：

- 你在桌面端看到的会话、插件市场、模式切换（标准 / PTC / 极简 / 创造）与 Web UI 同源，模型配置同样在「设置 → 模型」里完成。
- 桌面端默认监听**系统分配的端口**，不会和 `npx @deepseek-ai/dsh web` 的默认 `3080` 抢端口；手动改 `webserver.config.port` 另说。
- 官网对它的概括是：支持后台运行和本地文件读写；并明确提示当前版本仍在持续迭代，部分功能和体验持续完善。

### 2. 免装 Node、pnpm 运行时，与 Git 环境

- 包内携带 `pnpm` 分发包，包管理操作通过 Electron Node 模式执行 `bin/pnpm.mjs`，不要求系统 PATH 里有 `pnpm`。
- Agent 的工作区依赖运行时会从包内 primary-runtime 复制 Node 到 Harness 主目录，安装后插件依赖走这套内置运行时。
- 需要 Git 工作树等 Git 功能时，系统侧是否仍需 Git 命令取决于具体功能与运行时环境（第三方/社区文档普遍提醒本机 Git 与凭据仍需自行配置，本站尚未在官方安装包上实测 Git 工作树全链路）。

### 3. 桌面端原生能力（Release Notes 记录）

- **原生 Office 文档预览**（`0.3.0-rc.1`）：侧栏或浮动窗口内预览 Office 文档，支持缩放、内容选择与幻灯片全屏；`rc.1` 到 `0.4.0-alpha.1` 持续修复了缩放后退回简化视图、损坏文档纹理同步等问题。
- **自动电脑操作（CUA）预览与授权**：`rc.1` 起 CUA 在桌面端最近操作的系统窗口上有浮动预览窗，并细化键鼠权限授权与后台输入。
- **后台运行与托盘找回**：关闭主窗口不会中断正在跑的 Agent；Windows 有常驻托盘图标，macOS 可从 Dock 找回。
- **内置终端 `dsh` 命令管理**：应用菜单「管理 dsh 命令…」可安装、修复或移除终端命令，复用桌面端已安装的运行时和普通 `dsh` CLI，**桌面应用关闭后也能在终端使用**。命令安装是可选的：macOS 创建 `/usr/local/bin/dsh`（需要时请求管理员认证），Windows 写入当前用户 PATH，Linux（在支持平台提供应用时）写 `~/.local/bin/dsh` 而不改 shell 启动文件。

### 4. 实机运行界面核验（2026-12-24，用户 Windows 实装截图）

用户在 Windows 上安装官方桌面端后提供了完整主窗口运行截图（会话时间 22:59），以下界面与交互事实经截图直接确认：

- **窗口与品牌**：Windows 原生标题栏含「应用」「编辑」菜单，左上角为 `deepseek HARNESS` 标识；左下角显示用户头像与昵称（截图中为 `Wind`）。
- **左侧导航与工作区**：主导航依次是「新会话」「插件」「自动化任务」「更多」；「工作区」分组提供搜索、筛选与新建入口，可并列多个本地工作区（截图同时列出「插件测评工作区」「AGIDSH」「DSH」「默认工作区」），各工作区下按会话列出历史对话与相对时间（如「1分钟」「1个月」）。
- **会话顶栏与模式**：顶部显示当前会话标题与模式选择器（截图显示「标准模式」），以及「对话」「轨迹」两个标签页和更多菜单。
- **对话呈现**：用户消息为右侧浅色气泡；助手回复先显示「已完成，用时 …」状态条（该次回复为「已完成，用时 2 秒」），正文按 Markdown 加粗与列表渲染，下方有复制、赞、踩、分享按钮与本次 token 用量（该次显示 `用量 15.6K tok`）及时间。
- **输入区控件**：输入框占位文案提示可用 `/` 调用指令、`@` 引用文件或对话；左下有 `+` 按钮与权限范围下拉（截图显示「工作区内修改」），右下有模型选择器（截图显示 **`DeepSeek V4.1 Flash 1214 Default`**）、麦克风按钮和发送按钮。
- **底部状态栏**：实时显示当前会话轮次与步数、生成速度（截图瞬时值为 `142 tok/s`）、累计 token 数与缓存命中率（`15.6K tok · 缓存命中 27%`）及上下文占用比例（`1%`）。**这些数字是单次会话瞬时值，不能当作固定性能指标。**
- **模型口径说明**：截图模型选择器显示 `DeepSeek V4.1 Flash 1214 Default`，助手自我介绍中亦称当前使用 `DeepSeek-V4.1-Flash`。模型下拉项会随账号、版本与官方调度变化，以你本机模型选择器实际列表为准；该模型名不是桌面客户端安装包版本号。
- **工作区列表观察**：截图左侧工作区里已有多条历史会话（其中一条显示「1个月」前更新），说明客户端能列出本机已有的工作区会话记录；具体某条历史会话原先由 CLI 还是桌面端创建，仅凭截图无法逐条判定。

## 四、安装与首次运行步骤（按官方文档整理）

### Windows 10 / 11（x64）

1. 从官网或上方 `dsh-latest-windows-x64.exe` 直链下载安装包。核对文件来源域名是 `download.deepseek.com`，当前文件名应为 `deepseek-harness-<版本>-win-x64.exe`。
2. 双击运行安装程序。官方 README 记录 Windows 使用原生 NSIS 安装界面：**安装仅面向当前用户**，可编辑安装目录（必须是固定本地驱动器上的绝对路径，不能是磁盘根目录），完成页默认勾选立即启动。
3. 首次打开后按引导填入模型凭据（或到「设置 → 模型」添加 DeepSeek 官方 API Key / 自定义模型提供商）。密钥默认保存在 `$DSH_HOME/.credentials.yaml`，「设置 → 模型」页面只收到脱敏引用，不读明文。
4. 选择本机项目目录作为工作区（桌面端使用系统文件夹对话框），选中模型后发送第一条任务。需要审批的工具操作会在界面弹出确认。

### macOS（Apple 芯片，macOS 13+）

1. 下载 `dsh-latest-macos-arm64.dmg`，打开后将应用放入「应用程序」。
2. 首次启动若被系统 Gatekeeper 拦截，先确认安装包来自 `download.deepseek.com`，再到「系统设置 → 隐私与安全性」中允许打开。
3. 到「设置 → 模型」配置 API Key 并选择模型；若界面提示麦克风权限，官方 README 记录桌面麦克风只放行主应用页面发起的音频请求，且使用 macOS 系统麦克风授权弹窗。

### 首次运行后要做的两件环境检查

- **看真实数据目录**：默认 Harness 主目录是 `~/.dsh`（若你设了环境变量 `DSH_HOME`，则用该路径）。如果你之前在命令行 `npx` 里配过模型和会话，它们就在这里。
- **看共享与隔离边界**：官方 README 明确：桌面壳与 CLI **共享** `$DSH_HOME` 下的会话、设置、凭据、工作区和存储；但**可执行包、插件激活状态与锁文件彼此隔离**。换句话说，登录同一个主目录能看到同一会话历史，但桌面端禁用某插件不等于命令行 profile 里也禁用了它。

## 五、关闭窗口 ≠ 退出应用

这是桌面端最容易被误解的一点：

- **点主窗口 ×、Alt+F4 或按 ⌘W**：只隐藏窗口。页面和 Host 继续运行，正在执行的任务、草稿和滚动位置都保留。Windows 第一次隐藏前会弹一次确认，说明任务不会中断、可在系统托盘中重新打开；取消确认则窗口保持可见。
- **找回窗口**：Windows 单击任务栏右下角托盘图标（右键有「打开 DeepSeek Harness」和「退出 DeepSeek Harness」）；macOS 点 Dock 图标、再次启动应用或打开 `dsh://open` 链接（macOS 没有菜单栏常驻图标）。
- **真正退出**：用 ⌘Q、应用菜单「退出」、Windows 托盘右键「退出」等普通退出入口。退出前 Host 会汇总会被打断的事项——运行中的 Agent/子代理、等待审批的回合、排队消息、后台任务，以及已加载会话里的定时提醒——有其中任意一项就弹「退出 DeepSeek Harness？」确认框。按 Esc 或点「取消」不退出。
- **定时提醒边界**：官方 README 注明桌面端默认未开启定时任务，且提醒只在应用运行时触发；应用退出期间定时任务不会运行。

## 六、更新机制与更新渠道

| 项目 | 官方行为（`apps/desktop/README.zh.md`） |
|---|---|
| 自动检查 | 启动后异步检查当前更新渠道；常规轮询基础间隔约 10 分钟（±20% 随机抖动），失败按指数退避（上限 1 小时） |
| 自动下载？ | **自动检查从不弹窗，也不自动下载安装包**；选择可用版本或手动确认后才开始下载 |
| 手动检查 | 应用菜单「检查更新…」立即查询一次当前渠道；「关于」或左下角账户行可看到下载百分比、校验与就绪状态 |
| 更新渠道 | 「设置 → 通用设置 → 更新渠道」可选 `stable`（正式版）与 `develop`（开发版）；正式版渠道也可能下发 alpha 或 RC 构建（由发布方决定） |
| 每日构建（nightly） | 默认锁定；在设置里连续点击五次「当前版本」打开风险弹窗，确认后才解锁（风险说明包含崩溃、功能异常、会话或本地数据不兼容） |
| 切换渠道规则 | 切换渠道**不降级**当前已装版本，也不自动安装；改渠道后会立即重新检查强更策略并重新评估下载目标 |
| 安装重启中断 | 安装重启会中断未完成操作和确认期间新启动的任务；有运行中 Agent 或排队输入时确认框会提示会话将中断，确认后不再二次询问 |
| 强更策略 | 打包版本可从官方策略源接收强制更新策略；触发后界面出现不可取消的覆盖层，按提示完成更新后恢复使用 |

**版本对齐提醒（2026-12-24）**：官网当前下载的 `0.3.0-rc.5` 安装包早于 GitHub 预发布 `0.4.0-alpha.1`。而 `0.4.0-alpha.1` 的更新日志里正好修了「插件保持长连接时桌面端更新重启超时」和「桌面端可能丢失更新渠道订阅」两个问题——如果你在 `0.3.0-rc.5` 上遇到这两类现象，属于上游已在预发布版本修复的已知项。

## 七、与 npx 命令行 / 网页版的关系

- 想在本机后台跑任务、关窗口继续跑、少配环境：官方桌面端提供的就是这种使用形态。
- 想远程 SSH 到服务器跑、在 Docker/容器里跑、绑定公网域名给别人访问：用 **Web / 服务器模式**（见 [使用 Web UI](/dsharness-guide/quickstart/01-index/) 与 [公开部署](/dsharness-guide/quickstart/04-public-deployments/)）。桌面端只监听 `127.0.0.1` 本机回环地址，不是公网服务器部署方案。
- 两者共用 `~/.dsh` 时，不要同时让两边对同一 profile 做相互冲突的写配置操作；桌面端与 CLI 的可执行包和插件锁文件本来就是分开的。若要通过终端调用桌面端内置 CLI，先通过「管理 dsh 命令…」安装 `dsh` 命令，并注意卸载/更新桌面端前官方文档要求先结束正在跑的 CLI 命令。

## 八、卸载与可选数据清理（含不可逆风险）

### 1. 正常卸载步骤（官方《卸载 DSH 桌面端》指南）

1. 先结束使用桌面端内置 CLI 的终端命令；如果装过桌面端的 `dsh` 命令，在应用菜单里选 **「管理 dsh 命令… → 移除」**（这一步只移除桌面端命令注册，不卸载你另外独立安装的 CLI）。
2. 完全退出 DeepSeek Harness（只关窗口不够；Windows 要去系统托盘退出）。
3. 卸载应用本体：
   - **Windows**：在「设置 → 应用 → 已安装的应用」（Windows 11）或「控制面板 → 程序和功能」中卸载。
   - **macOS**：在 Finder 的「应用程序」里删除 DeepSeek Harness。

### 2. 卸载时哪些数据会被删、哪些会保留？

| 数据类别 | 默认路径 | 正常卸载后的去向（据官方卸载指南与 README） |
|---|---|---|
| Harness 主目录（会话、设置、凭据、插件、存储） | `~/.dsh`（或 `DSH_HOME`） | **Windows 卸载器保留**；macOS 删 App 也不会清它 |
| 桌面端 Electron userData 与产品目录 | Windows `%APPDATA%\@deepseek-ai\dsh-desktop`；macOS `~/Library/Application Support/@deepseek-ai/dsh-desktop` | Windows 卸载器通常删除；macOS 卸载后需按需手动清理 |
| 更新下载缓存 | Windows `%LOCALAPPDATA%\@deepseek-aidsh-desktop-updater` | Windows 卸载器通常删除 |
| 命令 PATH 注册 | Windows 当前用户 PATH；macOS `/usr/local/bin/dsh` | 卸载器移除属于该桌面安装的注册项；独立 CLI 不动 |

> 因为 Windows 卸载默认保留 `~/.dsh`，**卸载后重装能看到原来的会话和凭据是正常的**，不是卸载失败。另外卸载程序在应用还在运行时可能提示先退出，或者清理报告写进 `%TEMP%/DeepSeek-Harness-uninstall-<pid>.txt`；遇到残留可以先看报告里列出的原始路径。

### 3. 可选彻底清理（会永久删除，无回收站）

官方卸载指南提供了 macOS 终端 / Windows PowerShell 清理脚本，地址：[官方指南《卸载 DSH 桌面端》](https://deepseek-harness.github.io/deepseek-harness/guide/desktop-uninstall-cleanup)。

运行前必须看清三件事：

- 脚本会**永久删除**当前用户默认 `~/.dsh` 目录，包括**所有会话记录、API Key / 凭据、设置、插件和与 CLI 共用的状态**——也会波及使用同一主目录的 `npx` CLI！
- 若你配置了环境变量 `DSH_HOME`，脚本**仍会删默认 `~/.dsh`**，但不会替你判断自定义 `DSH_HOME` 目录该不该删；自定义目录必须自己先检查、先备份。
- 脚本没有撤销功能，「验证清理结果」一步要求重新安装前确认列出的目录已经不存在；Windows 脚本遇到第一个报错就停止，后面的目录可能还没清。

清理脚本涉及的主要桌面端目录（供手动核对，不要在未备份时直接批量删除）：

- macOS：`~/Library/Application Support/@deepseek-ai/dsh-desktop`、`~/Library/Logs/DeepSeek Harness`、`~/Library/Preferences/com.deepseek.dsh.plist`、`~/Library/Caches/com.deepseek.dsh*` 及更新缓存目录。
- Windows：`%USERPROFILE%\.dsh`、`%APPDATA%\@deepseek-ai\dsh-desktop`、`%LOCALAPPDATA%\@deepseek-aidsh-desktop-updater`。

## 九、常见故障与官方恢复入口

官方为桌面端准备了独立于普通请求错误的原生恢复机制（参考 [`apps/desktop/docs/diagnostics/README.zh.md`](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/docs/diagnostics/README.zh.md)）：

### 1. 致命错误恢复对话框

主窗口创建、主文档加载、渲染器或后端 Host 发生致命失败时，每个应用进程弹一次恢复框。常规按钮组合是：

- 「退出」「重启」
- 「禁用第三方插件、备份 profile patch 并重启」：等 Host 关闭后，在 profile 事务锁内禁用第三方 bundle，并把 profile 的 `cordis.patch.yml` 改名为 `cordis.patch.yml.bak-<时间戳>`，下次启动新建空 patch。**已安装包和备份都保留，home 级 patch 不动**；但原来的 profile patch 配置需要你自己从备份文件里比对恢复。
- 「获取诊断报告」：在系统文件管理器里定位已保存的 `crash-*.log`。

特殊分支：

- **日志里含 `listen EADDRINUSE`**：弹框改为提示退出其他正在运行的 DSH 实例（默认随机端口一般不撞，改过固定端口时可能遇到），并给出退出 / 重启按钮。
- **凭据文件无效（默认 `$DSH_HOME/.credentials.yaml`）**：对话框直接显示凭据文档路径与失败原因（不显示已存密钥的值），按钮变成「重置并重启」「显示凭据文件」「获取诊断报告」「退出」。
  - 「重置并重启」需要二次确认（默认按钮是取消）：确认后把凭据文件改名为 `<name>.bak-<时间戳>`，下次以空凭据启动并进入欢迎页；会话、任务、设置和插件状态不变。
  - 注意：`.bak` 备份文件里**仍然保留全部旧凭据**，确认用不到后应自行删除，不要把它当无害日志分享出去。权限问题可参照对话框提示执行 `chmod 600` 后再打开应用。

### 2. 崩溃报告在哪里

| 平台 | 崩溃报告目录 |
|---|---|
| macOS | `~/Library/Logs/DeepSeek Harness` |
| Windows / Linux | 应用 `userData` 目录下的 `logs`（Windows 默认 `%APPDATA%\@deepseek-ai\dsh-desktop\logs`） |

- 文件名形如 `crash-<UTC 时间>-<source>.log`，`source` 为 `host`（后端退出）、`web-boot`（前端初始化失败）、`renderer`（渲染/页面失败）或 `main`（桌面壳自身错误）。
- 目录里只保留最新 **10 份**报告；内容包含错误 cause 链（上限 256 KiB）、Host stderr 最后 64 KiB 等，**stderr 里可能有插件打印的敏感输出**，作为工单附件发出前请先打开检查。
- 更新重启超时、插件变更记录等更多桌面端场景，也可查看本站 [排错手册 · 官方桌面端专题](/troubleshooting/#desktop-official)。

## 十、安全边界（官方 SAFETY 声明同样适用）

官方根目录 `SAFETY` 文件说明：DeepSeek Harness 属于实验性开发者预览软件，**尚未经过安全审计，不应被视为生产就绪或绝对安全**；它可以执行模型生成的代码与命令、加载第三方插件并访问网络、进程、凭据与文件。沙箱、审批与权限控制能降低风险，但不能保证完全隔离。桌面端拥有图形窗口和托盘常驻能力，不代表它的权限边界比命令行更窄——工作区文件写入、终端命令和插件安装仍按你授予的权限执行。

## 待验证清单（本站尚未实测的部分）

Windows 实机已核验的部分见上文「三、4. 实机运行界面核验」。以下事项在本次截图中未覆盖，结论仍以官方页面、HTTP 响应头和官方文档为准，待后续实机复跑补充：

1. **Windows 安装器与卸载细节**：NSIS 安装界面默认路径、代码签名证书主体与 SmartScreen 提示文本、「关于 DeepSeek Harness」面板里的精确客户端/内核版本号（本次截图未展开该面板）、Windows 卸载后 `~/.dsh` 目录保留的实测核对。
2. **托盘后台行为**：关闭主窗口后系统托盘图标显示、托盘菜单「打开/退出」、后台任务与定时提醒的实际触发表现。
3. **干净 macOS（Apple 芯片）安装流程**：DMG 签名与公证提示、macOS 13 首启拦截提示文本、`~/.dsh` 与桌面端 userData 目录实测生成时机。
4. **桌面端内置 `dsh` CLI 命令**：安装后 `dsh --version` 输出版本、与系统已有 npm `dsh` 的 PATH 优先级、跨应用关闭后的运行表现。
5. **应用内更新到后续版本**：内嵌更新通道清单下发的实际目标版本、差分/全量下载体积、重启恢复会话行为，以及从 `0.3.0-rc.5` 升级时的长连接超时表现。
6. **Git 工作树全链路**：官方安装包运行需要本机 Git 的功能（工作树、分支操作）时系统 Git 与凭据的实际依赖表现。
7. **Intel Mac / Windows ARM64 / Linux 后续公开计划**：官网何时开放入口（当前只记录页面与 HTTP 实测状态，不推测发布日期）。

## 官方出处汇总

- [DeepSeek Harness 官网（下载桌面端入口）](https://www.deepseek.com/harness/)
- [DeepSeek 下载页](https://www.deepseek.com/download/)
- [官方仓库 `apps/desktop/README.zh.md`](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.zh.md)
- [官方指南《卸载 DSH 桌面端》](https://deepseek-harness.github.io/deepseek-harness/guide/desktop-uninstall-cleanup)
- [官方诊断文档 `apps/desktop/docs/diagnostics/README.zh.md`](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/docs/diagnostics/README.zh.md)
- [官方安全说明 `SAFETY.zh.md`](https://github.com/deepseek-ai/deepseek-harness/blob/master/SAFETY.zh.md)
- [Release dsh-v0.3.0-rc.5](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.5) / [Release dsh-v0.4.0-alpha.1](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1)
