# 实战：动态插件与 LLM 适配器

**这一页讲两个"高级但常见"的场景——把一项能力拆成三种角色的可替换包，以及给 DSH 接一个新模型提供方。**

前六页都在讲单个插件。真实工程里，扩展往往需要"可替换"和"可接入"，这两个词对应两条实战路径。

## 场景一：让能力可替换——三种角色

当一项能力足够通用、需要支持多个提供方时（比如"执行命令"这件事——本地执行、容器执行、远程执行），DSH 的做法是把一个能力拆成三个角色。

### 三个角色是什么

| 角色 | 职责 | 以 Bash 为例 |
|---|---|---|
| **Service Definition** | 定义服务的接口和类型 | `dsh-shell`：定义 shell 服务和请求/结果类型 |
| **Service Provider** | 真正实现这个能力 | `dsh-bash-local`：在本机执行命令 |
| **Consumer** | 把这个能力呈现给模型 | `dsh-tool-bash`：包装成模型可调用的工具 |

关系是这样的：

```
┌─────────────┐     ┌──────────────────┐     ┌──────────────┐
│  dsh-shell  │────▶│  dsh-bash-local  │     │ dsh-tool-bash│
│(definition) │     │    (provider)     │     │(consumer/tool)│
└─────────────┘     └──────────────────┘     └──────────────┘
       ▲                                            │
       └────────────────────────────────────────────┘
                    inject: ['shell']
```

### 为什么拆开看

**提供方可替换。** 同一个 Definition 可以有多个 Provider，用 `cordis.yml` 选：

```yaml
- name: '@deepseek-ai/dsh-bash-local'
# 换成另一个提供同一服务的包，Definition 和工具都不用动
```

**三个角色能各自演进。** Definition 一旦被消费方依赖，就很少改；Provider 可以独立优化性能和安全性；Consumer 可以独立调整"怎么把能力呈现给模型"。

**依赖解耦。** Provider 依赖 Definition，Consumer 也依赖 Definition，但 **Provider 和 Consumer 互不依赖**。这意味着你可以只换执行后端，不影响工具描述；或者只改工具呈现，不影响执行实现。

### 什么时候该拆

不是所有能力都要拆三包。判断标准：

| 情况 | 处理方式 |
|---|---|
| 这项能力只有一个实现，且短期不会换 | 一个包搞定，别拆 |
| 需要多实现（本地/容器/远程） | 拆 |
| 别的团队要独立替换其中一环 | 拆 |
| 能力要被多个 Consumer 复用 | 至少把 Definition 拆出来 |

官方原话很明确：**角色需要独立演进或替换时，才放进不同包；否则一个包可以承担多个角色。**

### 第一步：写 Definition

```ts
import { Service, type Context } from '@deepseek-ai/cordis'

declare module '@deepseek-ai/cordis' {
  interface Context {
    myCap: MyCapService
  }
}

export abstract class MyCapService extends Service {
  constructor(ctx: Context) {
    super(ctx, 'myCap')
  }

  abstract execute(request: MyCapRequest): Promise<MyCapResult>
}

export interface MyCapRequest { input: string }
export interface MyCapResult { output: string }
```

注意 `abstract` ——Definition 只定契约，不实现。同时把请求/结果类型一并定义好，这是消费方和提供方之间的共同语言。

## 场景二：接一个新模型提供方

想让 DSH 用上官方支持之外的模型（中转站、自建网关、别的厂商），写一个 LLM 适配器。

### 适配器是什么

一个继承 `LlmAdapter` 并实现 `stream()` 的类。它做两件事：

1. 把 Harness 的**提供方无关请求**转成具体提供方的 API 调用
2. 把响应转回 Harness 的**分片**（`StreamChunk`）

### 最小实现

```ts
import type { Context } from '@deepseek-ai/cordis'
import Schema from '@deepseek-ai/schemastery'
import { LlmAdapter, type GenerateOptions, type StreamChunk } from '@deepseek-ai/dsh-llm'

class MyAdapter extends LlmAdapter {
  private apiKey: string

  constructor(apiKey: string) {
    super()
    this.apiKey = apiKey
  }

  async *stream(options: GenerateOptions): AsyncIterable<StreamChunk> {
    // 1. 把 options.messages 转成提供方格式
    // 2. 调流式 API
    // 3. 把响应转成 StreamChunk
  }
}

export interface Config {
  apiKey: string
  providers: string[]
}

export const Config: Schema<Config> = Schema.object({
  apiKey: Schema.string().required(),
  providers: Schema.array(Schema.string()).required(),
})

export const name = 'my-llm-adapter'
export const inject = ['llm']

export function apply(ctx: Context, config: Config) {
  const adapter = new MyAdapter(config.apiKey)
  ctx.llm.registerAdapter(config.providers, adapter)
}
```

几个要点：

- **`stream()` 是异步生成器**（`async *` + `yield`）。流式响应靠它一片片吐出来，不要攒全了再返回。
- **`registerAdapter(providers, adapter)`** 的第一个参数是提供方 ID 列表——这些 ID 就是用户在配置里选模型时看到的那个名字。
- **`inject: ['llm']`** 是必需的，否则 `ctx.llm` 还没就绪。
- **`apiKey` 走配置 + schema required**，不要硬编码。

### StreamChunk 协议是重点

适配器最容易出错的地方不是调 API，而是**分片协议对齐**。Harness 期望的分片有明确语义（文本增量、工具调用、结束原因等），你转错了会出现"模型输出乱码"或"工具调用丢失"。

操作顺序：先做一个只返回纯文本的最小适配器跑通，再逐步加工具调用支持。反过来的话，出问题时你分不清是协议错还是 API 错。

## 两条路径的共同点

看起来一个是"拆包"，一个是"写类"，但它们遵循同一套规矩：

1. **能力挂在 ctx 上，靠 inject 拿。**
2. **可调参数必须是配置字段，不能硬编码。**
3. **注册即拥有，卸载自动清理。**
4. **不要绕过 Cordis API 自己管资源**——真要管就用 `ctx.effect()`。

记住这四条，剩下的都是具体 API 的差异。

## 下一步

- 打包分发你的扩展 → **发布，以及文档没明说的四件事**
- 查具体 API → **实战深入** 卷
