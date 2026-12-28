0.4.0-rc.1 把 0.4.0 系列的接口迁移集中到了明面上：发布说明共 70 条，其中「其他变更」32 条，数量超过新增功能、体验优化与问题修复里任意一项的两倍。对桌面端用户来说，最直观的变化是长连接导致的更新重启超时已修复；对插件开发者来说，真正需要逐条核对的是 Cordis 与 Agent/Session 接口的一批破坏性调整。以下数字与条目均来自官方 GitHub Release 与[本站版本动态页](/releases/)已同步的 20 个 Release 记录，核对日期为 2026-12-28。

## 四个预发布版本的时间线与条目结构

截至核对日，本站版本页共收录 20 个官方 Release，全部带有 `prerelease` 标记。0.4.x 线包含四个预发布版本，按 UTC 发布时间排列如下：

- **0.4.0-alpha.1**（2026-12-23 13:50 UTC）：共 52 条，新增功能 2、体验优化 9、问题修复 16、其他变更 25。[GitHub Release 原文](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.1)
- **0.4.0-alpha.2**（2026-12-26 07:14 UTC）：共 19 条，新增功能 1、体验优化 4、问题修复 6、其他变更 8。[GitHub Release 原文](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.2)
- **0.4.0-alpha.3**（2026-12-26 16:13:57 UTC）：共 3 条，体验优化 1、问题修复 1、其他变更 1。[GitHub Release 原文](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-alpha.3)
- **0.4.0-rc.1**（2026-12-26 16:14:27 UTC）：共 70 条，新增功能 3、体验优化 13、问题修复 22、其他变更 32。[GitHub Release 原文](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)

`alpha.3` 与 `rc.1` 的 GitHub 发布时间只差 30 秒。`rc.1` 英文原注写明它是 0.4.0 的首个候选发布版，汇总自 `v0.3.0-rc.5` 以来的主要用户与开发者变更；而 `0.3.0-rc.5` 自身发布于 2026-12-23 08:32 UTC，说明里只有 1 条体验优化。

条目归属上，`rc.1` 里的长连接重启修复、Cordis 分隔符调整、`ctx.on()` 参数形式调整、`AgentFactory.start` 启动接口等条目，在 `alpha.1` 中已经出现；`agents.create` 代替 `AgentLoop.create` 与 `Fiber` 任务能力则首见于 `alpha.2`。`rc.1` 新增会话全文搜索条目的正文与 `alpha.2` 的对应条目一致。只看 `rc.1` 一份说明能覆盖主线，但对照 `alpha.1` 和 `alpha.2` 能看清每个改动最早落在哪个版本。

## 桌面客户端：更新重启、渠道与系统包格式

与桌面端直接相关的条目在 `rc.1` 与 `alpha.1` 中高度重合，原话可核对的几条如下：

- **长连接更新重启超时**：官方修复条目原文为「修复桌面端在插件保持长连接时更新重启超时的问题，确认弹窗会提示将被中断的会话和后台任务。」同一版本的修复项里还有「修复桌面端可能丢失更新渠道订阅的问题」。
- **更新渠道与包格式**：`0.3.0-rc.1` 已加入「桌面版支持更新渠道，支持正式版、开发版、每日构建版切换」以及「支持 Linux 桌面版 x64 AppImage 打包与应用内更新」。`0.4.0-alpha.1` 与 `rc.1` 进一步带来「Windows 桌面端支持 ARM64 原生打包、签名与更新」，以及「Linux 桌面端支持从应用菜单安装、修复和移除 dsh 终端命令」。
- **凭据文件异常处理**：「桌面端凭据文件无效时支持查看原因并重置，迁移方式见升级指南」。凭据与 profile 目录的实际位置与清理边界，可对照课件的[桌面客户端卸载说明](/dsharness-guide/install/desktop-uninstall/)核对，直接删整个配置目录容易连带清掉无关的会话与设置。

桌面端的系统要求、安装包来源与安装步骤以[官方桌面客户端安装说明](/dsharness-guide/install/desktop-app/)为准。本文只整理官方桌面端与 `@deepseek-ai/dsh` 本体变更，第三方客户端不混入官方条目。

## 插件开发接口：一批需要对照升级的写法

`rc.1` 的 32 条「其他变更」里，多条明确标注「请按升级指南迁移」。下面按子系统归类列出官方原话中的接口变化：

- **Cordis 服务与事件**：「调整 Cordis 关联服务键名分隔符由 `.` 改为 `:`，历史写法仍兼容，请按升级指南迁移」；「调整 Cordis 事件监听选项，`ctx.on()` 和 `ctx.once()` 仅接受 EventOptions 对象」。历史写法兼容只针对分隔符这一条，事件监听参数形式没有写兼容承诺。
- **Agent 创建与启动**：「使用 `agents.create` 代替 `AgentLoop.create` 创建 Agent」；「Agent 重构启动接口至 `AgentFactory.start`」。这两条取代了旧的创建与启动路径，官方面向插件作者的表述是直接要求适配。
- **Agent/SubAgent 导出清理**：「移除 `agentCarrier`、`parentAgentOptionsForDelegation` 导出，相关插件按升级指南迁移」。只要插件代码 `import` 了这两个名字，升级后模块解析阶段就会暴露问题。
- **Agent Loop 事件**：「模型请求结束由 `agent/request-finish` 取代 `agent/request-error` 事件」。事件名本身发生变化，监听旧名字的代码收不到新事件。
- **Session 与 Workspace**：「重构 Session fork 接口，统一分支会话创建流程，并修复崩溃后的 Session 创建分支包含崩溃轮次的问题」；`SessionPersistence` 新增 `capabilities` 和 `reserveDeletion` 接口；「支持删除指定 Workspace 所有会话接口，`workspace/session-stop` 参数调整」。
- **Fiber 异步任务**：「同步 Cordis 上游 Fiber 任务能力：`Fiber` 新增 `signal` 与 `task()`，用于在卸载时中止并等待异步任务完成」。这条与插件卸载时的资源回收直接相关。
- **Forge 服务拆分**：Forge 拆分为 `status`、`actions`、`code`、`review`、`discussion`、`viewer` 六个子服务，工作树相关逻辑从 Forge 代码评审中独立出来。

需要说明的是，以上列的是官方条目给出的接口名与变更方向，具体参数签名应以仓库随版本发布的升级指南和类型声明为准，不能只靠发布说明拼代码。

## 升级前的核对顺序与课件入口

从条目本身能推导出的核对顺序是「先核对声明区间与凭据备份，再核对代码里的被改名接口，最后处理卸载回退」：

1. 先在[版本升级课件](/dsharness-guide/install/version-upgrade/)确认当前 profile 的 DSH 版本、Node 版本与升级命令路径。生产评测机同步 Node 版本到 `24.22.3` 的事实也见于本站多份 L1 报告（`0.2.3-alpha.2` 起官方条目写明「调整 Node.js 版本要求为 24.22.3」）。
2. 若维护插件，先在代码库里全局检索 `AgentLoop.create`、`AgentFactory`、`ctx.on(`、`ctx.once(`、`agentCarrier`、`parentAgentOptionsForDelegation`、`agent/request-error` 这几个字符串，命中的位置逐一与官方升级指南对照。服务与监听机制可配读[Cordis 基础课件](/dsharness-guide/develop/cordis-basics/)和[服务与事件课件](/dsharness-guide/develop/services-events/)。
3. 改动 `cordis.patch.yml` 或 profile 配置前留一份原始副本。本站评测报告在验证插件时统一备份 `~/.dsh/.credentials.yaml` 并在验后还原，原因正是凭据与默认模型配置容易被写穿。
4. 升级后若出现启动报错、配置热重载异常或桌面端窗口问题，可回到[排错手册](/troubleshooting/)按报错指纹比对已知现象，而不是直接反复重装插件目录。

## 哪些结论不在本文范围内

本文整理的是 0.4.0 四个预发布版本的发布说明与站内课件交叉信息，没有在 0.4.0 环境上重跑本站 L1 插件任务集。已发布的 32 份 TRACE-DSH 报告大多测在 DSH `0.3.0-rc.2` 至 `0.3.0-rc.4` 上（详见[评测方法页](/evaluation/)），它们的实测结论不能直接外推成「在 0.4.0-rc.1 上同样通过」。插件在 `0.4.0` 上的兼容性声明，也要看各插件仓库 `package.json` 的 `engines.dsh` 区间，而不是只看 README 里写的某次验证记录。
