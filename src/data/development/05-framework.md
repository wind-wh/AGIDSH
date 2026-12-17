# 服务、事件与 ctx

**`ctx` 上挂着所有能力——你要么用它（`inject`），要么往上挂（`Service`），要么在它上面收发消息（`emit` / `on`）。**

前面几页都在"往 ctx 上注册东西"。这一页讲清 ctx 到底是什么、上面有什么、怎么把自己的能力留给他人的。

## ctx 上已经有什么

Cordis 的 `ctx` 不是空对象。框架和所有已加载的插件，都把能力挂在这上面。三个最常用的：

```ts
ctx.tools    // 工具运行时：注册和调用工具
ctx.llm      // LLM 服务：模型调用、适配器
ctx.agents   // 智能体服务：会话、轮次
```

只要声明 `inject`，你就能在 `apply` 里直接用它们：

```ts
export const inject = ['tools']

export function apply(ctx: Context) {
  // 走到这里时，ctx.tools 一定就绪
  ctx.tools.register(/* ... */)
}
```

**这是 Cordis 的核心承诺**：`inject` 声明的服务，在 `apply` 执行时必然已就绪。框架替你排好了加载顺序——依赖没到，你的插件就停在 `PENDING` 等着，不会带着半成品状态执行。

## 依赖消失会怎样

这是热插拔能成立的关键细节：

**如果依赖的服务消失了（比如提供方被替换），依赖它的插件会自动卸载；服务恢复后，自动重新加载。**

```
PENDING → LOADING → ACTIVE
                 ↘ FAILED        （apply 抛异常）
ACTIVE → UNLOADING → DISPOSED     （依赖消失 / 主动卸载）
```

所以替换一个底层服务时，上层插件不需要知道发生了什么——它们会被干净地摘下，等服务回来再接上。你不需要写重连逻辑。

## 提供服务：写一个 Service

当你想让**别的插件用你的能力**时，用类形式：

```ts
import { Service, type Context } from '@deepseek-ai/cordis'

export default class MetricsService extends Service {
  static inject = ['llm']   // 服务自己也可以依赖别的服务

  constructor(ctx: Context) {
    super(ctx, 'metrics')   // 'metrics' 就是这个服务的名字
  }

  record(event: string, value: number) {
    // 公开方法
  }
}
```

加载后，别的插件这么用它：

```ts
export const inject = ['metrics']

export function apply(ctx: Context) {
  ctx.metrics.record('tool_call', 1)
}
```

注意 `super(ctx, 'metrics')` 里的 `'metrics'` —— 它是**服务名**，也就是别人 `inject` 时写的那个词。名字起错了，别人就找不到你。

## 让类型也对：声明合并

`ctx.metrics` 在 TypeScript 里默认是不存在的。用声明合并补上类型：

```ts
import { Service, type Context } from '@deepseek-ai/cordis'

declare module '@deepseek-ai/cordis' {
  interface Context {
    metrics: MetricsService
  }
}
```

加上这段，`ctx.metrics` 就有完整类型提示和检查了。功能不加它也能跑，但你会失去类型安全。

## 事件：插件之间松耦合地说话

服务是"调用"，事件是"通知"。Cordis 提供四种分发模式，适合不同的交互契约：

**emit —— 广播。** 所有监听器都执行，返回值被忽略。适合"事情发生了，谁关心谁处理"：

```ts
ctx.emit('my-plugin/ready', { id: 'worker-1' })

ctx.on('my-plugin/ready', ({ id }) => {
  console.log(`${id} is ready`)
})
```

**bail —— 短路。** 监听器按顺序跑，第一个返回非 `null`/`false`/`undefined` 的值就成为最终结果：

```ts
const result = ctx.bail('some-check', input)

ctx.on('some-check', (input) => {
  if (shouldBlock(input)) return 'blocked'
  // 返回 null / false / undefined 就继续问下一个监听器
})
```

这才是真正的扩展点机制——多个插件可以依次对同一个问题表态，第一个给出答案的说了算。

**serial —— 顺序执行**，**parallel —— 并行执行**。前者保证顺序，后者等所有结果。

## 怎么选：服务还是事件

| 你的需求 | 用哪个 |
|---|---|
| 我要**调用**别人的能力，拿到返回值 | 服务（`inject` + 方法调用） |
| 我要**告诉**别人发生了什么 | 事件（`emit`） |
| 我要**让多个插件依次决定**一件事 | 事件（`bail`） |
| 我要**在某个时点插入**自己的逻辑 | 事件（`on`） |

一句话记法：**服务是问，事件是告。**

## 一个容易忽略的收益

因为注册即拥有（前面讲过），你通过 `ctx.on` 挂的监听器在插件卸载时**自动移除**。所以你可以放心地给任何事件挂监听，不用担心卸载后"幽灵监听"继续被调用。

这让"临时加一个观察者"这件事变得没有成本——这也是 DSH 生态里插件能随便试、随便拔的原因之一。

## 下一步

- 底层框架的完整教程 → **Cordis 七步教程**
- 把这些能力组合成真实扩展 → **实战：动态插件与 LLM 适配器**
