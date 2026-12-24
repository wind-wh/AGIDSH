# 第三方客户端

**不想一直开着终端？社区做了 15 个项目让你换种方式用 DSH：8 个桌面端/发行版，7 个终端、移动与 Web 客户端。先记住一点：它们几乎都不是插件，不能用 `dsh plugin add` 装。**

> **官方也有自己的桌面客户端了**：DeepSeek 官网现已提供官方桌面端安装包（Windows 64 位与 macOS Apple 芯片，托管在 `download.deepseek.com`）。它不在本页第三方清单内。安装包版本、与 CLI 的数据共享规则、更新渠道、卸载与崩溃恢复见 [官方桌面客户端](/dsharness-guide/quickstart/11-desktop-app/)。本页下列项目均为社区第三方客户端或发行版。

## 先分清三种东西

| 形态 | 是什么 | 能 `dsh plugin add` 装吗 |
|---|---|---|
| 插件包 | 在现有 DSH 里加能力，仓库声明 `dsh.bundle.patch` | 能 |
| 发行版 / Fork / 客户端 | 复用、修改或重新打包整套 DSH Runtime，或自己另做界面通过 Web / RPC / ACP 连 DSH | 不能 |
| 桌面壳 / 启动器 | 给官方 Web UI 套一个窗口、托盘或启动器 | 不是插件 |

清单把客户端单独列出来是对的。本站索引里能对上的 8 个，多是它们同时带了可安装的客户端或界面 bundle。

## 桌面与发行版（8）

| 项目 | 平台 / 形态 | 是什么 | 我们这边 |
|---|---|---|---|
| [DeepSeek Harness Desktop (anywhere-labs)](https://github.com/anywhere-labs/dsh-desktop) | macOS (Apple Silicon) / Windows · Electron | `v2.0.2` 固定并原样运行 DSH `0.1.1-rc.2`，带本地服务、系统托盘、恢复/回滚与内置插件市场 | [站内页](/zh-CN/plugins/anywhere-labs-dsh-desktop/) · L0 注意 · [TRACE-DSH 3.6 分（3★）](/zh-CN/eval/AGIDSH-E-2026-0010/) |
| [dsh-desktop (bruc3van)](https://github.com/bruc3van/dsh-desktop) | macOS / Windows · Electron · 早期 | 原样复用官方 Web UI，让长任务常驻托盘；关掉渲染层 Node 集成、限制导航、更新包校验 SHA-256 | 未收录 |
| [dsh-desktop (steven-kid)](https://github.com/steven-kid/deepseek-harness-desktop) | macOS / Windows / Linux · Electron · 早期 | 最小桌面壳：随机回环端口、Electron 沙箱与 `contextIsolation`，发行包过了跨平台启动冒烟 | 未收录 |
| [DeepSeek Harness Desktop App (vibeinging)](https://github.com/vibeinging/dsh-desktop) | macOS / Windows · Electron · 社区工作台 | `v0.1.9` 在官方 Web / Profile 链上补项目、Git Worktree、浏览器、Canvas、Site、Office 产物、附件与 14 个固定 Bundle | [站内页](/zh-CN/plugins/vibeinging-dsh-desktop/) · L0 注意 |
| [TinyWhale](https://github.com/aimierbear/TinyWhale) | macOS · Electron · 发行版 Fork | 直接 Fork 官方仓库并加独立桌面壳；可连已有 Web UI，也可启动完整 `dsh web` Runtime | 未收录 |
| [Oh-DSH](https://github.com/hust-open-atom-club/oh-dsh) | macOS / Linux / Windows · 社区发行版 | 把 DSH、Node.js 与本地能力打包成 Desktop、Web、TUI 三种形态，分层安装包 + `ohdsh` 启动器 | 未收录 |
| [DSH Desktop (dataelement)](https://github.com/dataelement/dsh-desktop) | macOS / Windows · Electron | 管理本地 Harness、工作区、随机端口、Profile、插件和会话的跨平台桌面端 | [站内页](/zh-CN/plugins/dataelement-dsh-desktop/) · L0 注意 |
| [dsh-launcher](https://github.com/Ruler4396/dsh-launcher) | Windows · WebView2 | 静默启动、独立窗口、便携包和 MSI 的轻量启动器 | 未收录 |

几条要留意的：

- anywhere-labs 的桌面端固定运行 DSH `0.1.1-rc.2`，且明说上游含破坏性更新——升级前先新建安全 Profile、保留插件清单。它的站内评测 3.6 分（3★），用于直接获取成品工作台。
- vibeinging 的 `v0.1.9` 补了项目、Git Worktree、浏览器、Canvas、Site、Office 产物与 14 个固定 Bundle；macOS 包已签名公证，Windows x64 包未签名但过了 Windows Runner 的安装/启动/断网/恢复/卸载验收。中断的插件安装会在下次启动安全重试，用户主动卸载的插件不会被自动补回。
- bruc3van 与 steven-kid 都是"最小桌面壳"路线：前者关掉渲染层 Node 集成、限制导航、更新包校验 SHA-256；后者用随机回环端口、Electron 沙箱与 `contextIsolation`。两者的发行包都还没走完正式签名/公证。
- TinyWhale 直接 Fork 官方仓库；oh-dsh 把 DSH + Node.js 打成 Desktop/Web/TUI 三种形态；dsh-launcher 只做 Windows 上的静默启动与便携包。三者都是"另起一套分发"，和官方更新节奏不一定同步。

## 终端、移动与 Web（7）

| 项目 | 形态 | 是什么 | 我们这边 |
|---|---|---|---|
| [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI) | TUI Bundle | Claude Code 风格全屏终端、流式状态、上下文仪表与会话回退 | [站内页](/zh-CN/plugins/ccch1mneyyy-dsh-tui/) · L0 通过（8,825 星） |
| [dsh-tianshu-tui](https://github.com/huiliyi37/dsh-tianshu-tui) | TUI Bundle | 基于天枢演进的完整终端交互层，状态来自 DSH 会话事件流 | [站内页](/zh-CN/plugins/huiliyi37-dsh-tianshu-tui/) · L0 通过 |
| [dsh-tui (openguardrails)](https://github.com/openguardrails/dsh-tui) | TUI Bundle · 早期 | 支持本地 DeepSeek 与离线运行；仍处活跃开发期，移植前的测试套件尚未恢复运行 | 未收录 |
| [dsh-mini-tui](https://github.com/boxeryao/dsh-mini-tui) | TUI 插件 · 早期 | 直连 DSH Runtime 的轻量终端界面；MIT、`v0.2.0`，npm 可装，以 DSH `0.1.0-rc.6` 开发测试 | [站内页](/zh-CN/plugins/boxeryao-dsh-mini-tui/) · L0 通过 |
| [Orbis](https://github.com/icodesign/orbis) | 移动远控 · Beta | 通过 DSH 插件完成设备配对、端到端加密传输与多设备实时更新 | [站内页](/zh-CN/plugins/icodesign-orbis/) · L0 通过 |
| [dsh-web-ui](https://github.com/zhu1090093659/dsh-web-ui) | Web UI 集合 | 汇总任务看板、Git Graph、移动界面、皮肤、宠物与运行统计等组件 | 未收录 |
| [dsh-web (Tom6814)](https://github.com/Tom6814/dsh-web) | Docker Web · 早期 | Docker 部署完整 Web 界面、工作区与插件市场；需挂载数据卷持久化配置与会话 | [站内页](/zh-CN/plugins/tom6814-dsh-web/) · L0 通过 |

## 选客户端前先问四个问题

1. **它钉在哪个 DSH 版本？** 桌面端常常固定一个旧版 Runtime；上游出破坏性更新时，旧 Profile 和没适配的插件可能直接失效。
2. **安装包签名了吗？** macOS 是否公证、Windows 是否商业签名，去 Releases 里核对，不要只看 README。
3. **它跑在什么权限下？** 桌面壳不等于沙箱。Agent 进程通常仍拥有你当前用户的文件权限。
4. **想退回官方怎么做？** 先备份或新建一个干净 Profile，再试第三方客户端。

> 清单自己的提醒也适用：被收录不代表已签名、公证、自包含或可用于生产；以各项目 README 与 Releases 的当前说明为准。
