# 开发与质检工具

**这一组是给"造插件的人"和"装插件前想多看一眼的人"的：18 条工具里，有一半能在安装之前帮你少踩一个坑。**

## 装之前：体检、扫描与市场（8 条）

| 工具 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-plugin-check](/zh-CN/plugins/omdsh-dev-dsh-plugin-check/) | 检查 Manifest、Patch、构建陷阱与目录收录状态 | 25 | L0 通过 |
| [DShScan](/zh-CN/plugins/shaoshi20-dshscan/) | 为 DSH 插件生成规则证据、风险分与安装建议；可离线扫本地内容，也可显式联网抓 GitHub / npm 源码、跑 `npm audit` 或外部 LLM；MIT、`0.5.0`，早期 | 12 | L0 通过 |
| [DSH Harbor](/zh-CN/plugins/zseven-w-dsh-harbor/) | 为已安装插件生成 13 类能力账本与 `file:line` 证据、运行时工具 / Provider / 路由归属、同 Profile 冲突、跨 Profile 版本漂移与变更快照；MIT、`0.1.0-rc.2`，早期 | 31 | L0 注意 |
| [HOL Guard for DSH](https://github.com/hashgraph-online/hol-guard-plugin) | 在 `tools/pre-execute` 与最终单调 Guard 两层做 fail-closed 本地策略检查，模糊决策交一次性原生审批并留回执；Apache-2.0、`v0.3.0`、Node 20+，另需 `hol-guard >=2.0.1024`，早期 | — | 未收录 |
| [dsh-market](/zh-CN/plugins/dsh-market-dsh-market/) | DSH 内置插件市场：浏览、搜索、安装、更新、卸载登记在 `awesome-dsh-plugin` 的项目；MIT、`v1.31.1` | 14,368 | L0 注意 · [TRACE-DSH 3.5 分（3★）](/zh-CN/eval/AGIDSH-E-2026-0005/) |
| [Awesome DSH Plugins Radar](https://github.com/AdamPlatin123/awesome-dsh-plugins) | 自动扫描并分别展示发现、静态、编译与运行级信号的兼容性雷达；MIT，数据高速变化、无 Release，早期 | — | 未收录 |
| [dsh-suite](https://whyihaveyou.github.io/dsh-suite/zh.html) | 中英双语 DSH 生态索引：插件搜索、`create-dsh-plugin` 脚手架与基础兼容性元数据；目录每小时刷新，每天把收录包装进临时 Profile 做兼容性检查 | — | 未收录 |
| [deepseek-harness-plugin-mcp](/zh-CN/plugins/bobleer-deepseek-harness-plugin-mcp/) | 让其他 Agent 通过 MCP 发现、检查、安装和调用 DSH 插件；安装与运行默认关闭，显式 `--allow-install` / `--allow-runtime` 才生效 | 2 | L0 通过 |

- **别把任何一项当安全认证**：DShScan 自己写了"低风险不等于安全审计"；DSH Harbor 明确不是沙箱、安装门禁或策略引擎；dsh-market 明说目录收录不代表安全背书。本站的 L0 体检也是同一口径——静态扫描，不装沙箱、不做动态监控。
- **dsh-market 的边界值得看一眼**：基于网络分区、中国大陆路由、官方源回退与可恢复安装；构建脚本默认阻止、安装端点仅同源 POST、Agent 运行时禁止更新；但代理传输不证明字节等价，ESM Bundle 仍不做语法检查。站内评测 3.5 分（3★）。
- **HOL Guard 只管管线内**：它只约束经过 DSH `ToolRuntime` 的调用，插件在管线之外自行执行的代码管不到；且尚未证明兼容当前官方 `0.1.1-rc.2`。
- **dsh-suite 与 Radar 是"目录的目录"**：它们帮你发现和比对兼容性，但"安装成功""运行可用"都不等于安全审计或内容质量。

## 开发、迁移与修会话（10 条）

| 工具 | 做什么 | 星标 | 我们的核对 |
|---|---|---:|---|
| [dsh-custom-tool](/zh-CN/plugins/omdsh-dev-dsh-custom-tool/) | 通过 Monaco 编辑器创建和管理沙箱化 JavaScript 工具 | 23 | L0 注意 |
| [dsh-open-in-vscode](/zh-CN/plugins/omdsh-dev-dsh-open-in-vscode/) | 从 Web UI 直接在 VS Code 中打开当前工作区 | 53 | L0 通过 |
| [dsh-movein](/zh-CN/plugins/sjh9714-dsh-movein/) | 一条命令把 Claude Code 的 Skills、MCP、hooks 和全局指令迁入 DSH；默认预演，`CLAUDE.md` 由 DSH 原生读取，会话历史不在范围内；MIT，早期 | 18 | L0 通过 |
| [hooks-adapter](/zh-CN/plugins/johnxu22786-hooks-adapter/) | 让 DSH 直接复用 Claude Code、Codex、OpenCode 的 hooks 配置，提供 Shell、Webhook、LLM 与子 Agent Handler；MIT，声明 111 项测试，无 Release，早期 | 2 | L0 通过 |
| [dsh-fail-logger](/zh-CN/plugins/areium-dsh-fail-logger/) | 脱敏、去重、分类记录工具失败，把机器维护的实录沉淀进 Skill；只记录、不自动改行为 | 11 | L0 通过 |
| [dsh-session-surgeon](/zh-CN/plugins/xiaoshenming-dsh-session-surgeon/) | 扫描、检查、导出并修复无法加载、序列断裂或残留临时文件的会话；MIT、`0.1.0`，从 GitHub 源码安装，早期 | 16 | L0 通过 |
| [dsh-payload-capture](https://github.com/Moeblack/dsh-payload-capture) | 捕获并落盘上行模型 API Payload，便于调试请求组装 | — | 未收录 |
| [deepseek-harness-action](https://github.com/Lixiaoyiao/deepseek-harness-action) | 在 GitHub Actions 中用 DSH 做 PR Review、CI 诊断、自动修复和 Issue → PR；写权限默认关闭，验证放在无凭据容器里跑 | — | 未收录 |
| [dshpack](https://github.com/hili986/dshpack) | 把 Skills、MCP、Profile Patch 与权限默认值打包成可安装、可分享、可审计的 DSH Profile；MIT、`0.3.0`，18 个命令 | — | 未收录 |
| [DSH Plugin Upgrade Skill](https://github.com/oh-my-dsh/dsh-plugin-upgrade-skill) | 为 DSH 插件的升级、迁移、编写、测试、发布、审计与运行时调试提供 8 个 Skills，收录截至 `0.1.2-alpha.4` 的 45 张迁移卡与 12 组通用策略；MIT，`npx skills add oh-my-dsh/dsh-plugin-upgrade-skill` | — | 未收录 |

- **dsh-session-surgeon 的默认值比较稳**：修复默认 dry-run，`--apply` 会先写 `.bak.<utc>`；导出默认脱敏，`--no-redact` 才关闭保护。
- **dsh-movein 只迁配置、不迁会话历史**：`CLAUDE.md` 由 DSH 原生读取；想先看要改什么，默认预演。
- **hooks-adapter 与 dshpack 会碰"能执行命令的配置"**：hooks 可能执行命令和外发数据；dshpack 的构建脚本默认拒绝、来源固定到 Commit、导出前后三次扫描凭据、失败带 Journal 回滚，但 Pack 格式与 CLI 还不是稳定 API。
- **未收录的 7 条**：dsh-suite 与 Awesome DSH Plugins Radar 是索引 / 雷达，DSH Plugin Upgrade Skill 是技能合集，deepseek-harness-action 是 GitHub Action，都不属于可安装插件；dsh-payload-capture、dshpack、HOL Guard 则还没进我们的索引。
