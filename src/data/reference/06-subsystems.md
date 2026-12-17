# 子系统地图

**DSH 有 47 个子系统、11 个功能层。这一页给你一张地图——不问"有哪些"，只答"我要改的东西在哪一层"。**

官方文档把每个子系统都写了一页，但没人会从头读完。更实际的用法是：你有个具体需求，来这张表里定位。

## 11 个功能层

从底往上：

| # | 层 | 管什么 |
|---|---|---|
| 1 | **核心运行时与通用基元** | agent、agent-loop、tools、session 的骨架 |
| 2 | **LLM 抽象与模型适配层** | 消息词汇、流式、适配器 seam |
| 3 | **会话、上下文与压缩层** | 持久化、投影、压缩、token 计量、系统提示词 |
| 4 | **能力 seam 与外部集成层** | 文件、终端、浏览器、桌面、MCP、凭据、沙箱 |
| 5 | **多智能体与任务编排层** | 子代理、工作流、目标、计划、定时 |
| 6 | **宿主装载与插件生态层** | profile、bundle、patch、插件管理、HMR |
| 7 | **RPC 网关与传输协议层** | API 网关、连接、认证 |
| 8 | **产品入口与配置档层** | web / headless / sdk / acp 各入口 |
| 9 | **Python SDK 层** | Python 绑定 |
| 10 | **仓库工程与文档层** | 构建、验证脚本、文档生成 |
| 11 | **官方参考文档层** | `reference/*` |

**怎么用这张表**：先判断你的需求属于哪一层，再往下看该层有哪些子系统。

## 按需求定位：最实用的一张表

| 你想干的事 | 去这层 | 关键子系统 |
|---|---|---|
| 改模型调用行为 | 2 | `llm-streaming` |
| 加压缩策略 | 3 | `compaction`、`token-meter` |
| 改系统提示词 | 3 | `system-prompt`、`agent-instructions` |
| 改文件访问规则 | 4 | `filesystem`、`sandbox`、`approval` |
| 加权限策略 | 4 | `permission-presets`、`approval` |
| 接新模型供应商 | 2 + 4 | `llm-streaming`、`credentials` |
| 加 MCP 服务 | 4 | `mcp-resources`（在 seam 表里） |
| 写插件 | 6 | `index`（插件生态） |
| 改 Web UI | 8 | `web`、`web-client`、`web-server` |
| 改工具执行 | 1 | `tools` |
| 加子代理/工作流 | 5 | `subagent`、`workflow` |
| 加定时任务 | 5 | `schedule`、`jobs` |

## 核心运行时的六个子系统（最容易需要改的）

| 子系统 | 职责 |
|---|---|
| `core` | `Agent` 接口、活跃 agent 注册表、`agent/*` 事件、agent-loop 实现 |
| `tools` | 作用域化工具注册表 + 执行流水线 |
| `session` | 仅追加的会话实例、持久事件流 |
| `session-projection` | 从事件流派生视图（供 UI 用） |
| `scope` | 按 agent 划分作用域的注册原语（**无 ctx 键**） |
| `system-prompt` | 提示词片段与工具 schema 组装 |

## 会话与上下文层（改动最需要谨慎）

这一层影响"模型看到什么"，改错了表现很隐蔽。

| 子系统 | 职责 |
|---|---|
| `conversation` | 消息历史的组织 |
| `session-persistence` / `persistence` | JSONL 持久化 |
| `session-query` | 查询（含 SQLite 索引） |
| `compaction` | 压缩：摘要 + 工具结果裁剪 |
| `token-meter` | token 计量、回放折叠区 |
| `spill` | 超大内容外溢 |
| `session-title` | 会话标题自动生成 |
| `session-reference` | 会话引用 |
| `session-telemetry` | 会话遥测 |

**注意**：`session-query` 的 SQLite 是**索引**，不是存储。这条在术语卷里强调过。

## 能力 seam 层（替换最常发生的地方）

| 子系统 | 对应 ctx 键 |
|---|---|
| `filesystem` | 文件读写与守卫 |
| `shell` / `subprocess` / `terminal` | 命令执行（多个层次） |
| `sandbox` | 沙箱策略 |
| `approval` | 审批机制 |
| `permission-presets` | 权限预设（read-only / workspace-write / danger-full-access） |
| `credentials` | 凭据存储 |
| `workspace` | 工作目录 |
| `storage` | 存储抽象 |
| `lsp` | Language Server 集成 |
| `skills` | Skills 机制 |

`permission-presets` 里那三个预设名字值得记住，因为它们是 `DSH_PERMISSION_MODE` 的取值。

## 多智能体与编排层

| 子系统 | 职责 |
|---|---|
| `subagent` | 子代理：spawn / fork 两种提供方 |
| `workflow` | 工作流引擎 |
| `ptc-runtime` | PTC 的代码执行运行时 |
| `goal` | 目标（持久完成目标） |
| `plan` | 计划模式 |
| `schedule` | 会话内定时 |
| `jobs` | 后台任务 |
| `commands` | 人类命令（`/` 开头） |
| `user-questions` | 向用户提问的机制 |

**这几个子系统在四种模式下启停不同**——这是理解"模式差异"的关键：

| 模式 | 哪些子系统被裁掉 |
|---|---|
| 极简 | 除 `shell`（持久 bash）+ 文件编辑外全部裁掉 |
| PTC | 加 `ptc-runtime`，裁掉 `workflow`（ptc 版默认 disabled） |
| 标准 | 全开 |
| 创造 | 标准全部 + 运行时检查、插件实验 |

## 宿主装载层（profile / bundle / patch）

| 子系统 | 职责 |
|---|---|
| `settings` | 设置系统 |
| `web` | Web 宿主 |
| `web-client` / `web-server` | 客户端 / 服务端 |
| `client-modules` | 客户端插件加载 |
| `client-resources` | 客户端资源 |
| `slots` | UI 插槽 |
| `sidebar-right` | 右侧边栏 |
| `typert` | 类型化 RPC 注册表 |

## 一张"这些别乱动"的清单

有些子系统改动风险很高，不是不能改，而是要清楚代价：

| 子系统 | 为什么谨慎 |
|---|---|
| `session-persistence` | 改格式会让历史会话失效 |
| `compaction` | 改策略会改变模型看到的上下文，可能导致行为突变 |
| `token-meter` | 影响成本计算和压缩触发 |
| `sandbox` | 安全边界 |
| `approval` | 安全边界 |
| `system-prompt` | 影响所有任务的表现，改动难回滚 |

## 怎么查某个子系统的细节

```sh
# 看某个子系统的完整文档（源码 checkout 里）
cat packages/core/tools/README.zh.md

# 或者看生成的配置目录
dsh --profile web --dump-config-schema
```

## 接下来

- 想扩展而不是替换 → **扩展手册**
- 想按导览一步步看 → **16 步导览**
- 想知道替换哪个包 → **能力 seam：能力怎么换**
