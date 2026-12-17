# 一轮是怎么转的

**一个轮次从"领取输入"开始，循环做"组装上下文 → 问模型 → 执行工具"，直到不再欠活才关闭。**

这一页是 DSH 的"心跳"。理解了它，你看轨迹视图时就知道每一层是什么，也能判断"我的插件该挂在哪个钩子上"。

## 先分清三个词

| 词 | 定义 |
|---|---|
| **步骤（step）** | 一次模型请求 + 它调用的工具 |
| **轮次（turn）** | 零个或多个步骤：在领取首条输入之前打开，在不再欠活时关闭 |
| **工具调用（tool call）** | 步骤里实际执行的那个动作 |

所以"1 轮 3 步"的意思是：**一次 turn 里发生了 3 次模型请求**。

## 完整的时序（简化版）

```
turn/start
  ├─ 领取下一条输入 + 一条排队消息
  ├─ 快照模型选择；捕获 ToolStep；组装系统提示词片段 + 工具 schema
  ├─ agent/pre-step        ← 监听器可以接纳 / 改写 / 拒绝
  │     ├─ 拒绝，或首次 enter 被改写成空 → 关闭轮次，0 个步骤
  │     └─ 接纳 → 继续
  ├─ step/start
  ├─ agent/request         ← waterfall 事件，可调控制参数
  │     └─ prepareCall() 绑定适配器
  ├─ 提交 system/message 更新
  ├─ 追加 enter 的消息为 user/message
  ├─ 从日志派生并冻结模型历史
  ├─ 流式调用模型 → llm/stream → agent/assistant-stream
  │     ├─ chunk* （瞬态分片）
  │     ├─ assistant/message（或仅日志 attempt）
  │     └─ end frame
  ├─ tool/call*
  │     ├─ tools/pre-execute
  │     ├─ tools/execute
  │     ├─ tools/post-execute
  │     └─ tool/result*
  ├─ step/end
  │
  └─ 若工具还欠一次请求，或新输入到了 → 领取 → 下一个步骤
       ↓
  agent/turn-stopping       ← serial 事件，没有 next()
turn/end
```

## 关键设计点

### `prepareCall()` 绑定适配器

模型调用不是"直接发 HTTP"，而是先 `prepareCall()` 把请求**绑定**到具体适配器。这一步决定了：

- 用哪个 provider
- 用哪个模型
- 用什么推理强度

所以你写 LLM 适配器时，`stream()` 收到的是**已经绑定好的**调用，不用自己解析配置。

### 取消在两个阶段都干净

官方明确：

> 在任一阶段取消，**都不会提交系统候选与已接纳用户消息**。

意思是：用户在模型开始输出前点了取消，系统提示词的更新和用户消息都不会被写进日志。这避免了"取消了一半留下脏状态"。

### 两条事件类型，用错会出错

这是本页最容易踩的坑：

| 类型 | 哪些事件 | 监听器要做什么 |
|---|---|---|
| **waterfall**（瀑布式） | `agent/pre-step`、`agent/request`、`llm/stream`、三个 `tools/*` | **必须调 `next()`** 才能把控制权交给下一个 |
| **serial**（串行） | `agent/turn-stopping` | **没有 `next()`** |

如果你在 waterfall 事件里忘了调 `next()`，后面的监听器（包括框架自己的）全都不会执行——表现就是"我的插件能加载，但工具不工作了"。这是最难查的一类 bug。

### 持久事件 vs 实时扩展点

时序里有一半是**持久会话事件**，另一半是**实时扩展点**：

**持久**（会写进日志，重载后还在）：
`turn/*`、`step/*`、`system/message`、`user/message`、`assistant/message`、`assistant/attempt`、`tool/*`

**实时**（进程内，不持久）：
其余全部，以及 `agent/assistant-stream` 的 start / chunk / end frame

选哪个域决定了"我的监听能不能在重载后继续有效"。

### 流式事件的唯一远程消费方

一个有意思的细节：

> Web Session-follow adapter 是 `agent/assistant-stream` 这个 live event **唯一的远程消费方**。

所以你在 UI 上看到的"打字机效果"，就是这条链路：模型分片 → `llm/stream` → `agent/assistant-stream` → Web adapter → 浏览器。

### 失败步骤会记录缺失的工具结果

> 失败步骤会**记录缺失的工具结果**。

这个设计保证日志里不会出现"工具调用了但没有结果"的悬空状态——恢复时不会因此卡住。

## 创建、恢复、fork 都走同一个门

三条路径都通过 `ctx.agents`，由它委托给循环注册的工厂：

| 操作 | 走哪 |
|---|---|
| 新建 | `ctx.agents` → 工厂 |
| 恢复 | `ctx.agents` → 工厂 |
| fork | `ctx.agents` → 工厂 |

它们使用从 `ctx.sessionData` 获取、由循环持有的 `SessionData`。

还有个顺序细节：**共享前缀的后端先持久化父前缀**。所以 fork 一个大会话时，不会出现"子会话先落盘、父会话还没写"的不一致。

## 你该把钩子挂在哪：一张对照表

| 你想做的事 | 挂哪个事件 |
|---|---|
| 在模型看到输入之前改写它 | `agent/pre-step` |
| 调整请求参数（不改 provider/模型） | `agent/request` |
| 拦截或修改流式输出 | `llm/stream` |
| 工具执行前加校验/审计 | `tools/pre-execute` |
| 替换工具的真正执行 | `tools/execute` |
| 工具结果出来后再处理 | `tools/post-execute` |
| 轮次要结束了做收尾 | `agent/turn-stopping`（serial） |
| 观察某个 agent 的活动 | `agent/*` |

## 接下来

- Cordis 怎么实现"可逆" → **Cordis：可逆效应**
- 工具执行流水线的细节 → **工具目录与执行流水线**
- 整体子系统归属 → **子系统地图**
