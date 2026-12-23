# 精选插件：工作流与上下文

**清单的「精选插件」共 56 条，分五组。上篇是前两组：工作流与 Agent（16 条）、上下文 / 会话 / 输入（17 条）。56 条里 44 条能在本站查到详情页（32 条 L0 通过、12 条 L0 注意），3 条有同名项目，9 条未收录——下面每条都标了出来。**

表里的插件名如果带站内链接，点进去能看到分类、许可证和 L0 的具体原因；星标是本站索引构建时的快照。**L0 通过只表示静态扫描范围里没发现注意项，不等于安全背书。**

## 工作流与 Agent（16 条）

| 插件 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-toolkit](/zh-CN/plugins/omdsh-dev-dsh-toolkit/) | 时间、编码、JSON、计算器、CSV、正则、Markdown、Diff 等确定性工具合集 | 33 | L0 通过 |
| [dsh-deep-research](/zh-CN/plugins/omdsh-dev-dsh-deep-research/) | 面向 DSH 的自适应深度研究编排器 | 34 | L0 通过 |
| [dsh-101](/zh-CN/plugins/bill9109-dsh-101/) | 在 DSH 里阅读和理解官方文档的学习模式 | 6 | L0 注意 |
| [dsh-auto-approval](/zh-CN/plugins/andy8647-dsh-auto-approval/) | 用规则和模型分类工具调用，输出 `allow / deny` 自动审批决策 | 3 | L0 通过 |
| [mstar-harness](https://github.com/btspoony/mstar-harness) | 以 Skill 驱动的 Harness / Loop Engineering 工作流插件 | — | 未收录 |
| [dsh-agent-teams](/zh-CN/plugins/nanmicoder-dsh-agent-teams/) | 为 DSH 提供 Agent Teams 能力 | 3,252 | L0 注意 |
| [dsh-automation](/zh-CN/plugins/titanwings-dsh-automation/) | 按计划在全新根 Agent 和 Session 中执行独立任务，保留定义修订、运行历史与工作区/权限边界 | 104 | L0 通过 |
| [dsh-plannotator](/zh-CN/plugins/titanwings-dsh-plannotator/) | 对 Agent 计划逐段批注并提交结构化反馈（草稿隔离、版本绑定、过期计划拒绝） | 15 | L0 通过 |
| [dsh-spec-collab](/zh-CN/plugins/zx490336534-dsh-spec-collab/) | 把需求整理成产品、研发与双方 AI 共审的 Git 版本化 Ready Spec；AI 只能提交 Review Item 与候选 Patch，确认与保存由人完成；Apache-2.0、npm `0.2.1`，早期 | 3 | L0 通过 |
| [dsh-context-guard](https://github.com/GreenLv/dsh-context-guard) | 把需求、禁令、验收条件与后续修正固化成任务契约，证据匹配才允许 Goal / Turn 完成；Apache-2.0、`0.1.0`，声明 104 项测试，早期 | — | 未收录 |
| [dsh-record-replay](/zh-CN/plugins/humblebanana-dsh-record-replay/) | 录制 macOS 桌面工作流并生成 Skill；依赖 Xcode 命令行工具与独立的 `open-record-replay` 本地源码副本 | 13 | L0 通过 |
| [dsh-science-workbench](/zh-CN/plugins/poplarity-dsh-science-workbench/) | 可复现实验工作台：Cell、图表、反馈与重跑链路记到 Manifest，存环境快照与输入输出哈希；MIT、`v0.1.1`，早期 | 11 | L0 通过 |
| [dsh-omicos](https://github.com/omicverse/dsh-omicos) | 把 OmicOS 生物信息学能力接入 DSH：持久 Python / R 内核、能力目录、后台任务与执行视图；GPL-3.0-only、npm `0.2.1` | — | 未收录 |
| [dsh-crew](/zh-CN/plugins/zseven-w-dsh-crew/) | 从 Claude Code 或 Codex 调度真实 DSH Worker，提供进度、状态分片与分层策略；MIT、npm `next` `0.1.0-rc.4`，早期 | 226 | L0 通过 |
| [dsh-trading](/zh-CN/plugins/maddogfinance-dsh-trading/) | 面向交易研究的 DSH 工作台：确定性指标、CSV 数据源、交互式图表；MIT、`0.1.0`，不提供下单接口，早期 | 45 | L0 通过 |
| [oh-story-dsh](/zh-CN/plugins/zenstory-ai-oh-story-dsh/) | 13 个小说 Skills、7 个专业 Roles 与短剧生产流程，接入原生 Session、审批与三栏创作工作台；MIT、`0.1.3`，早期 | 881 | 站内同名（zenstory-ai 仓库）· L0 通过 |

这组的看点：

- **确定性工具打底**：dsh-toolkit（33★）把时间、编码、JSON、计算器、CSV、正则、Markdown、Diff 收进一个工具合集，只想"少装几个小工具"可以先看它。
- **编排与计划是重头**：dsh-agent-teams（3,252★，L0 注意）是这组关注度最高的条目；titanwings 的 dsh-automation（104★）与 dsh-plannotator（15★）都把"计划"当一等公民——一个按计划在全新根 Agent / Session 里跑任务，一个给 Agent 计划逐段批注并提交结构化反馈。
- **垂直工作台开始出现**：dsh-science-workbench（11★）、dsh-trading（45★）、oh-story-dsh（881★）。它们属于垂直方向的工作台，不是通用增强。dsh-trading 明确不提供订单执行接口，靠启发式规则拦资金移动类工具，但不是完备边界；dsh-omicos 的分析工具以 `permission_mode: full` 运行且需要 OmicOS 账号。
- **标了"早期"的不少**：dsh-spec-collab、dsh-record-replay、dsh-crew、dsh-science-workbench 等。早期不等于不能用，但要接受接口与兼容性会变。dsh-spec-collab 会在 `~/.dsh/spec-collab` 写协作账本与独立 Git 仓库，并启动额外的 AI 审核会话。

## 上下文、会话与输入（17 条）

| 插件 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-context](/zh-CN/plugins/bowenliang123-dsh-context/) | Context 面板与 `/context` 命令：按请求展示 System Prompt、工具 Schema、消息、注入、回复与工具结果的 Token 组成，标出压缩、剪枝与缓存命中；Apache-2.0、`0.35.0` | 5,713 | L0 通过 |
| [dsh-profile-settings](https://github.com/XMoon/dsh-profile-settings) | 在全局 `settings.yaml` 上加按 Profile 隔离的 `settings.patch.yml` 覆盖层（递归合并、`!unset`、热重载）；MIT、`0.1.0`，早期 | — | 未收录 |
| [dsh-context-doctor](/zh-CN/plugins/zhenyu98-dsh-context-doctor/) | 审计 AGENTS.md、Skill 目录与工具 Schema 的上下文 Token 成本与冲突 | 78 | L0 通过 |
| [dsh-memory-evolve](/zh-CN/plugins/csyangwen-dsh-memory-evolve/) | 跨会话记忆、后台演进与分支感知能力 | 969 | L0 注意 |
| [dsh-noema](/zh-CN/plugins/zseven-w-dsh-noema/) | 本地优先的 Noema 长期记忆：工作前召回、设置页管理，可从 Codex / Claude Code / Cursor / Hermes 导入记忆；MIT、`0.1.0-rc.3`，早期 | 151 | L0 通过 |
| [EverOS Memory for DSH](/zh-CN/plugins/evermind-ai-everos/) | 把用户、助手、工具调用与结果轨迹写入本地 EverOS，并在后续会话开始前召回；Apache-2.0，插件 `0.1.0` 支持 DSH `>=0.1.0-rc.6 <0.2.0-0`，尚未发布 npm，早期 | 14,074 | L0 通过 |
| [dsh-at-file](/zh-CN/plugins/fsmargoo-dsh-at-file/) | 输入框里用 `@file` 搜索工作区文件并附加内容 | 580 | 站内同名（FSMargoo 仓库）· L0 通过 |
| [dsh-shikitor](https://github.com/oneworks-ai/shikitor/tree/master/packages/dsh-shikitor) | 输入区统一发现 `#` 会话、`@` 工作区文件、`$` Skill 和 `/` 命令，带可扩展的工作区文件编辑器；MIT、npm `1.0.2` | — | 未收录 |
| [dsh-message-edit](/zh-CN/plugins/moeblack-dsh-message-edit/) | 分支式消息编辑、重试、重新生成与版本时间线 | 57 | L0 注意 |
| [dsh-client-auto-retry](/zh-CN/plugins/frog755-dsh-client-auto-retry/) | 检测 `error`、`interrupted` 或 `max-tokens` 后自动向原会话发"继续"，用宽限期、冷却与连续次数上限约束重试；MIT、`0.3.1`，早期 | 4 | L0 通过 |
| [dsh-prompt-studio](/zh-CN/plugins/moeblack-dsh-prompt-studio/) | 编辑系统提示词片段并实时预览 | 3 | L0 注意 |
| [dsh-turn-rewind](/zh-CN/plugins/anionex-dsh-turn-rewind/) | 基于持久 Change Ledger 回退对话与工作区状态 | 161 | L0 通过 |
| [dsh-filesnap](/zh-CN/plugins/extracurricular-ai-dsh-filesnap/) | 对话与工作区文件一起回退到指定轮次，总在新 Fork 恢复，可 `/redo` 反向撤销；不改 Git 分支、提交、Stash 或 Worktree；Apache-2.0、`0.2.1`，早期 | 48 | L0 通过 |
| [dsh-compaction-instant](https://github.com/KitDoesIt/dsh-compaction-instant) | 用确定性编译取代 LLM 摘要，通过 `recall` / `search` 恢复被压缩内容；替换内置压缩器需 npm alias，属较深的运行时改造 | — | 未收录 |
| [toolshrink](/zh-CN/plugins/unclecode-toolshrink/) | 对测试、Diff、JSON、目录树、日志与安装输出做结构感知压缩，需要时保留原始输出引用；MIT、`0.1.0`，需源码构建并改全局 `~/.dsh/cordis.patch.yml`，早期 | 10 | L0 通过 |
| [dsh-tool-squeeze](https://github.com/w2829562572-dev/dsh-tool-squeeze) | 确定性、本地优先的工具结果压缩（测试 / Diff / JSON / 目录树 / 日志 / HTML）；MIT、`0.1.0`，可直接装 GitHub Bundle，完整原文交给官方 Spill Store；早期 | — | 未收录 |
| [dsh-whale-report](/zh-CN/plugins/senmuuuuw-dsh-whale-report/) | 从会话事件日志生成日 / 周 / 月 / 年与自定义区间报告；MIT、`0.6.1`；`0.6.0` 起带严格白名单的 Apply & Verify（只在重复超时证据与用户批准后把 Bash 超时 60 秒调到 120 秒并验证回滚），早期 | 31 | L0 通过 |

这组的看点：

- **头部集中**：EverOS（14,074★，L0 通过）和 dsh-context（5,713★，L0 通过）远高于同组其他条目。EverOS 要留意：插件部分尚未发布 npm，延迟提取还依赖没进标签版的 EverOS 能力；轨迹可能包含源码、命令与工具输出。
- **记忆是热赛道**：EverOS、dsh-memory-evolve（969★，L0 注意）、dsh-noema（151★，L0 通过）都在做跨会话记忆，区别在本地/云端、导入方式与是否要额外服务。装之前先想清楚"记忆存在哪、给谁看"。
- **可逆与调试**：dsh-turn-rewind（161★）与 dsh-filesnap（48★）做会话和工作区回退；dsh-message-edit（57★）、dsh-prompt-studio（3★）改消息和提示词；dsh-context-doctor（78★）审计上下文成本。dsh-filesnap 通过随包 Rust `filesnap` 二进制捕获文件，快照以当前用户权限明文存在平台数据目录，恢复时可能覆盖或按 Tombstone 删除文件。
- **省 Token 的两条路线**：toolshrink（10★）与未收录的 dsh-tool-squeeze 都压缩工具输出——前者要源码构建、暂存原文 24 小时后清理；后者可直接装 GitHub Bundle、不调用额外模型或网络。dsh-client-auto-retry（4★）是另一头：自动"继续"会带来额外模型调用和 Token 消耗，默认启动时扫描最近 15 分钟的中断会话。
- **会话修复与报表**：dsh-whale-report（31★）有 393 项测试；注意 `0.6.1` 修正历史计价生效日期与统计口径，会实质改变历史 Token / 成本总额。
