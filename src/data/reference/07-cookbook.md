# 扩展手册

**DSH 有五种扩展形态——工具、钩子、UI、服务、会话格式。这一页给你"什么需求用哪种形态"的判断规则和最小代码。**

「上手开发」卷教了怎么写插件。这一页更高一层：**同样的需求，用哪种扩展形态最合适。**

## 五种形态与选择规则

| 形态 | 挂在哪 | 什么时候用 |
|---|---|---|
| **工具插件** | `ctx.tools.register` | 给模型增加一个可调用的动作 |
| **钩子插件** | `tools/*` 事件 | 加策略、拦截、改写 |
| **UI 插件** | `agent/assistant-stream` + `session/event` | 改界面呈现 |
| **服务插件** | `Service` 子类 | 给别人提供可复用能力 |
| **会话格式** | `ctx.sessionData` | 换持久化格式 |

多数情况是前两种。后三种是特定场景。

## 一、工具插件：最小形态

官方明确区分了两个 API：

> `ctx.tools.register()` **也直接接受原始 JSON Schema `ToolDefinition`**（MCP 来源的工具就是这样到达的）；`defineTool` 是**第一方工具使用的类型化辅助函数**。

这个区别很重要：

| 场景 | 用哪个 |
|---|---|
| 你自己写的 TypeScript 工具 | `defineTool`（有类型推导） |
| 从 MCP 转进来的工具 | 原始 JSON Schema `ToolDefinition` |
| 动态生成的工具 | 原始 JSON Schema |

`defineTool` 的价值是类型安全：`parameters` 声明后，`execute` 里的 `args` 自动有类型。

## 二、钩子插件：权限门禁的完整例子

这是官方给的范例，我原样保留：

```ts
import type { Context } from '@deepseek-ai/cordis'
import type { PreToolDecision, ToolExecution } from '@deepseek-ai/dsh-tools'

export const name = 'permission-gate'

export function apply(ctx: Context) {
  ctx.on('tools/pre-execute', async (exec, next): Promise<PreToolDecision> => {
    if (!(await isAllowed(exec))) {
      return { kind: 'deny', reason: 'Denied by policy.' }
    }
    return next()
  })
}
```

注意两个细节：

**一、返回类型是 `PreToolDecision`。** 不是 boolean，是一个带 `kind` 的决策对象。`kind: 'deny'` 带 `reason`。

**二、允许时要 `return next()`。** 这是 waterfall 的规则——不调 `next()` 就是短路。

官方对这个例子的说明值得记住：

> 这个 waterfall 是**可重排的策略层**。沙箱、权限和 plan-mode 插件都可以使用该扩展点。

也就是说：**同一个扩展点，多个插件可以叠加使用**。你的策略和框架的策略可以共存，按注册顺序执行。

## 关键：四个扩展点怎么选

这是本节最有价值的内容。官方给了明确的规则：

| 你要的 | 用哪个 | 理由 |
|---|---|---|
| 可重排的策略判断 | `tools/pre-execute` | 能 allow / deny / 要求审批 |
| **不变式需要单调的最终拒绝** | `ctx.tools.guard()` | 守卫只能 deny 或弃权，防绕过 |
| 包裹分发生命周期（超时/重试/指标） | `tools/execute` | 环绕分发；**仅 `exec.signal` 可替换** |
| 显式结果变换 | `tools/post-execute` | 接受 / 阻断 / 替换 / 加上下文 |
| **对不可变最终结果的受限观察** | `tools/result` | 只读，结果已冻结 |

判断口诀：

- **"我应该禁止这个"** → `pre-execute`（普通策略）
- **"这个无论如何都不能发生"** → `guard()`（不变式）
- **"我要包住整个执行"** → `execute`
- **"我要改结果"** → `post-execute`
- **"我只要看结果（不改）"** → `result`

## 三、UI 插件：两个来源的数据

UI 插件的核心认知：**界面数据来自两个不同的地方**。

| 来源 | 是什么 | 用途 |
|---|---|---|
| `session/event` record | **持久**事件（消息结算、轮次/步骤边界、工具活动） | 渲染历史 |
| `agent/assistant-stream` frame | **瞬态**帧（实时 token） | 打字机效果 |

```ts
import type { Context } from '@deepseek-ai/cordis'

export const name = 'my-ui'
export const inject = ['agents']

export function apply(ctx: Context) {
  ctx.on('agent/assistant-stream', ({ frame }) => {
    if (frame.type === 'chunk' && frame.chunk.type === 'text-delta') {
      render(frame.chunk.text)
    }
  })

  onUserInput(text => ctx.agents.get(/* session id */)?.followup(
    createUserMessage({
      content: [{ type: 'text', text }],
      source: { kind: 'user' },
    })
  ))
}
```

关键点：

- **`inject: ['agents']`** —— 要用 `ctx.agents` 必须声明
- **`agent.followup()` / `agent.steer()`** —— 把用户输入送回 agent 的两个方法
- **`frame.type === 'chunk'` && `chunk.type === 'text-delta'`** —— 只处理文本增量

如果要在内建 Web Client 里加业务行，还要注册 `ConversationNodeDefinition` + keyed Chat renderer。这个比独立 UI 插件复杂，需要看 `conversation` 子系统文档。

## 四、服务插件：什么时候需要

只在一种情况下需要写服务：**你的能力要给别的插件用**。

判断标准：

| 情况 | 做法 |
|---|---|
| 只是自己用 | 不用服务，直接写逻辑 |
| 别人要用你的能力 | 写 `Service` 子类 |
| 你要替换别人的能力 | 写 Provider，不是 Service |

服务的核心是 `super(ctx, '名字')` 里的名字——那是别人 `inject` 时写的词。**名字起错了，没人能找到你。**

## 五、会话格式：最不常用但知道存在

换持久化格式属于"改底层"，风险较高。需要看 `adding-a-session-format-version` 那份教程，本页不展开。

**提示**：除非你确实需要（比如接一个已有的事件存储），否则不要动它。默认的 JSONL 已经带 zstd 压缩和 torn-tail 恢复。

## 五个形态的代码量对比

给你一个直观的量级感受：

| 形态 | 代码量 | 上手难度 |
|---|---|---|
| 钩子（一个 deni 策略） | ~10 行 | 低 |
| 工具（一个函数） | ~15-40 行 | 低 |
| UI 插件 | ~40-80 行 | 中 |
| 服务 | ~30-60 行 | 中 |
| 会话格式 | 数百行 | 高 |

**建议路径**：钩子 → 工具 → 服务。UI 和会话格式按需。

## 一个容易忽略的点

官方开头有一句提醒：

> 代码片段省略了 import 和辅助实现，**无法直接复制运行**。

所以这份手册是"模式参考"，不是"能跑的代码"。真正能跑的完整例子在：

- **第一个工具教程**（`develop/basic/tool.md`）—— 完整可跑
- **工具参考**（`adding-a-tool.md`）—— 工具定义的真源
- **LLM 适配器指南** —— 适配器写法

## 接下来

- 想看完整子系统归属 → **子系统地图**
- 想按导览一步步看 → **16 步导览**
- 回到动手写 → **上手开发** 卷
