# Cordis 七步教程

**Cordis 是 DSHarness 底下的插件框架——七个小练习就能把它摸透，不需要 API 密钥，全部在你自己的临时目录里跑。**

官方这套教程设计得很聪明：每一步只加一个概念，每步都能立刻看到运行结果。这一页把它压缩成"每一步的核心 + 关键代码 + 为什么这样设计"，方便你快速过一遍再回去动手。

## 第 1 步：插件就是一个 apply

```ts
import type { Context } from '@deepseek-ai/cordis'

export const name = 'hello'

export function apply(ctx: Context) {
  console.log('hello from my first plugin')
}
```

配一个 `cordis.yml` 就能组装运行。这一步的唯一目的是让你接受：**Cordis 的插件没有基类、没有装饰器，就是一个函数。**

`name` 是可选的显示元数据，只用于诊断信息里标识插件——不影响行为。

## 第 2 步：effect —— 让清理变成声明

Cordis 插件会因为改配置、热重载、显式释放、依赖消失而被卸载。关键规则：

**通过 Cordis API 做的注册属于 effect，卸载时自动撤销；在 API 之外自己管的资源，必须包进 `ctx.effect()`。**

```ts
export const name = 'lifecycle-demo'

function heartbeat(ctx: Context) {
  console.log('heartbeat plugin loading')
  ctx.effect(() => {
    const timer = setInterval(() => console.log('tick'), 200)
    return () => {
      clearInterval(timer)
      console.log('heartbeat cleaned up')
    }
  })
}
```

`ctx.effect` 接收一个函数，函数返回值是清理函数。**这一步是整个框架的心跳**——没有它，热插拔就是一句空话，因为拔掉的插件会留下定时器、监听、连接。

跑这个例子时你会看到 `tick` 反复打印，卸载时看到 `heartbeat cleaned up`。亲眼看见清理发生，比读十遍规则都管用。

## 第 3 步：服务 —— 让能力可以被别人发现

服务是"一个插件提供、其他插件用 `ctx` 消费"的具名能力。DSH 里的 `ctx.tools`、`ctx.llm`、`ctx.agents` 全是服务。

```ts
import { Service, type Context } from '@deepseek-ai/cordis'

declare module '@deepseek-ai/cordis' {
  interface Context {
    greeter: GreeterService
  }
}

export class GreeterService extends Service {
  constructor(ctx: Context) {
    super(ctx, 'greeter')
  }

  greet(who: string) {
    return `Hello, ${who}!`
  }
}
```

注意 `declare module` 那段——它让 `ctx.greeter` 有类型。这是 TypeScript 的声明合并，不是运行时代码。

**服务的真正价值在于"消费方不知道提供方是谁"。** 消费方只写 `inject: ['tools']`，谁来提供 `tools` 由配置决定。所以换实现不用改调用方——这是可替换性的根。

## 第 4 步：事件 —— 让通知不需要知道谁在听

服务是直接调用；事件是广播。DSH 用事件处理工具结果、模型请求、审批决定这些交互点。

```ts
declare module '@deepseek-ai/cordis' {
  interface Context {
    stats: StatsService
  }
  interface Events {
    'stats/report'(name: string, count: number): void
  }
}
```

在 `Events` 接口里声明事件签名，就有了类型安全的事件契约。发的时候 `ctx.emit('stats/report', name, count)`，听的时候 `ctx.on('stats/report', handler)`。

**这一步的关键认知**：事件让插件之间不用互相引用。发通知的人不知道有谁在听，听的人不知道是谁发的。这才能在生态里安全地加第三方插件——它们不会和你的代码耦合。

## 第 5 步：配置 —— 加载前就校验

`cordis.yml` 里每个配置项都能带 `config` 块，插件用 schema 在 `apply` 之前验证它。

```ts
import Schema from '@deepseek-ai/schemastery'

export const Config = Schema.object({
  greeting: Schema.string().default('Hello'),
})
```

**错误配置会让插件加载失败并给出准确报错。** 注意这句话的分量：不是"带着错配置跑起来"，而是"根本不启动"。这条设计决定了 DSH 的插件不会在坏配置上产生莫名其妙的行为。

## 第 6 步：组合与热重载

这一步讲怎么把多个插件组合成一个应用，以及改动时怎么热重载。

核心机制还是第 2 步的 effect：因为每个插件都能干净卸载或重载，你改一个插件的代码，框架可以只重载它，不动其他部分。**热重载不是额外功能，是 effect 规则的必然结果。**

## 第 7 步：进到 Harness 里

最后一步把这些概念落回 DSH：你的插件怎样真正挂进 Harness、`ctx.tools` 和 `ctx.llm` 这些服务从哪来、为什么 `inject` 的顺序不用你操心。

到这一步，你已经能把前面学的东西和实际工程对应起来了。

## 七步的骨架，一句话总结

| 步 | 概念 | 一句话 |
|---|---|---|
| 1 | 插件 | 一个 `apply(ctx)` 函数 |
| 2 | effect | 注册即拥有，自管资源要显式清理 |
| 3 | 服务 | 能力挂到 ctx，消费方不认提供方 |
| 4 | 事件 | 广播/短路，插件间不互相引用 |
| 5 | 配置 | schema 校验，错配置不启动 |
| 6 | 组合 + HMR | 能干净卸载，所以能热重载 |
| 7 | 落到 Harness | 以上全部在 DSH 里真实发生 |

## 学习方式说明

**别只读，去跑。** 官方教程把每一步都做成可运行的独立文件，放在 `tmp/cordis-tutorial` 里，不需要 API 密钥、不碰你的项目。七步加起来大概一小时。

跑完第 2 步看到清理日志、跑完第 4 步看到事件真的被多个监听器收到——这两个瞬间之后，前面所有文档都会变得好读。

## 下一步

- 把这些能力做成真实扩展 → **实战：动态插件与 LLM 适配器**
- 回到 Harness 的具体入口 → **你的代码挂在哪里**
