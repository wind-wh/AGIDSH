# 能力 seam：能力怎么换

**一项能力如果拆成"定义 / 提供方 / 消费方"三个角色，就能在不改调用方的前提下替换实现。这个完整的三层就叫 seam。**

这一页要解决一个具体问题：**当你想换掉 DSH 的某个行为时，该替换哪个包？**

## 先明确：seam 不是"一个角色"

官方有一条严格的限定，我原样保留：

> seam 是**完整能力**，绝不是其中一个角色；该术语仅保留此义。

也就是说，`ctx.llm` 是一个 seam，但 `dsh-llm-deepseek`（提供方）不是 seam。理解这点才能在源码里找对位置。

## 服务的四种角色

能力表里每个服务都有一个角色标签，共四种：

| 角色 | 含义 | 能替换吗 |
|---|---|---|
| `core` | 核心主干服务 | 通常不替换 |
| `seam` | 可替换能力的完整三层 | **换提供方** |
| `service` | 独立服务 | 看情况 |
| — | 组合包 / 组合点 | — |

## 三个角色怎么分工

以 `ctx.llm` 为例，这是最清晰的一个：

| 角色 | 包 | 职责 |
|---|---|---|
| **Definition** | `llm` | 消息与流式词汇表、适配器契约 |
| **Provider** | `llm-deepseek`、`llm-pi-ai`、`llm-replay` | 真正实现某家 API |
| **Consumer** | `agent-loop`、`compaction-basic` | 用这套能力干活 |

关系：

```
Definition (llm)  ←─ Provider (llm-deepseek / llm-pi-ai)
      ▲                       
      │                      
Consumer (agent-loop, compaction-basic)
```

**Provider 和 Consumer 互不依赖**，都只依赖 Definition。这是能独立替换的根本原因。

## 一张实用对照表：想换什么，替换哪个

这张表是本页最有用的东西。当你想改 DSH 的某个行为，先在这里找。

### 模型与流式

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.llm` | seam | `llm` | `llm-deepseek`、`llm-pi-ai`、`llm-replay`（测试用） |
| `ctx.deepseekLlmApiExtensions` | seam | `deepseek-llm-api-extensions` | `session-log-deepseek`、`plugin-package-inventory-deepseek` |

`llm-replay` 值得注意——它是**测试支持包**，用来重放录制的响应。这也说明 seam 设计得足够干净：连"假模型"都能当提供方插进来。

### 文件、终端、目录

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.workingDirectory` | seam | `working-directory` | `working-directory`（自身） |
| `ctx.attachments` | seam | `attachment` | `attachment-local` |
| `ctx.mcpResources` | seam | `mcp-resources` | `mcp-client` |

`ctx.workingDirectory` 有意思——它自己既是 Definition 又是 Provider。这印证了官方那条规则："角色需要独立演进时才放进不同包；否则一个包可以承担多个角色。"

### 执行主机（跨机器执行）

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.execHosts` | seam | `exec-host` | `exec-host-ssh`、`exec-host-ssh-config`、`exec-host-local` |

这一组最能说明 seam 的价值：**同一个能力，可以本地执行、可以 SSH 到远程执行**。消费方（工具）完全不知道命令跑在哪。

### 浏览器与桌面自动化

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.browserUse` | seam | `browser-use` | `browser-use-playwright-mcp`、`browser-use-chrome-devtools-mcp`、`browser-use-stagehand-native` |
| `ctx.computerUse` | seam | `computer-use` | `computer-use-cua-driver-mcp`、`computer-use-cua-driver-native` |

注意 browser-use 的**三个提供方**：Playwright MCP、Chrome DevTools MCP、Stagehand 原生。三种完全不同的实现路径，对消费方来说是同一件事。

### 代码托管平台

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.forge` | seam | `experimental-forge` | `experimental-forge-github`、`forge-gitlab` |

GitHub 和 GitLab 走同一个 seam，所以"看 PR 状态"这件事不用关心是哪个平台。

### 认证

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.connection.authentication` | seam | `client-connection` | `host-authentication-token`、`host-authentication-desktop` |

### 工作树

| ctx 键 | 角色 | Definition 包 | 已知 Provider |
|---|---|---|---|
| `ctx.worktrees` | seam | `experimental-worktree` | `experimental-worktree`（自身） |
| `ctx.execHosts`（见上） | — | — | — |

## 怎么替换一个提供方

方式很直接——在 `cordis.yml` 里禁用旧的、插入新的：

```yaml
# 禁用默认提供方
- id: llm-deepseek
  disabled: true

# 换成你自己的
- insert:
    - id: my-llm
      name: 'my-llm-adapter-package'
```

因为 patch 按 `id` 定位条目，禁用一个提供方是精确操作，不会误伤别的。

## 五个核心 ctx 键（不是 seam，但要知道）

架构的主干是这五个，它们的角色是 `core`，一般不替换：

| ctx 键 | 职责 |
|---|---|
| `ctx.sessions` | 仅追加的 Session 实例、持久会话事件流 |
| `ctx.systemPrompt` | 提示词片段与工具 schema 组装 |
| `ctx.tools` | 作用域化工具注册表 + 带把关的执行流水线 |
| `ctx.agents` | `Agent` 接口、活跃 agent 注册表、`agent/*` 事件 |
| `ctx.agentLoop` | 实现该接口的默认驱动器 |

加上 `ctx.llm`（seam）和 `ctx.sessionData`，就是运行时的骨架。

## 为什么这个设计值得学

把 seam 的价值说清楚，只需要看一个例子：**`ctx.execHosts`**。

同一个"执行命令"能力，三个提供方：

- `exec-host-local` —— 在本机跑
- `exec-host-ssh` —— 通过 SSH 在远程跑
- `exec-host-ssh-config` —— 从 SSH 配置读目标

而 `tool-bash`（消费方）完全不知道区别。它调 `ctx.execHosts`，拿到结果，就这样。

**换一台机器执行命令，不需要改工具代码一行。** 这就是 seam 存在的意义。

## 一个容易踩的坑

如果你想"扩展"某个能力，先确认它是 seam 还是 core：

| 如果是 | 该怎么扩展 |
|---|---|
| **seam** | 写一个 Provider，替换掉（或并存） |
| **core** | 用事件拦截（`tools/*`、`agent/*`），或用 patch 改 config |

对 core 服务写 Provider 是不行的——它没有为替换设计的契约。

## 接下来

- 工具执行的具体流水线 → **工具目录与执行流水线**
- 完整子系统列表 → **子系统地图**
- 一轮里这些服务怎么协作 → **一轮是怎么转的**
