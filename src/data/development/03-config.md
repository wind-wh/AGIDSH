# 插件配置

**导出一个 `Config` 类型 + 同名 schema，用户就能在 `cordis.yml` 里给你传参，框架负责校验和补默认值。**

写插件时最容易犯的错，是把可调参数写死在代码里。这一页讲怎么让插件可配置，以及为什么 DSHarness 对此有硬要求。

## 最小配置：一个类型 + 一个 schema

```ts
import type { Context } from '@deepseek-ai/cordis'
import Schema from '@deepseek-ai/schemastery'

export const name = 'my-plugin'

export interface Config {
  greeting: string
  maxRetries: number
  verbose?: boolean
}

export const Config: Schema<Config> = Schema.object({
  greeting: Schema.string().default('Hello'),
  maxRetries: Schema.number().default(3),
  verbose: Schema.boolean().default(false),
})

export function apply(ctx: Context, config: Config) {
  console.log(config.greeting)  // 用户传的值，或 schema 默认值
}
```

三个要点：

- **`Config` 类型和 `Config` schema 同名导出**，框架靠这个名字找到它。
- **默认值直接写在 schema 里**（`.default(...)`），不在代码里再兜一层。
- **`apply` 第二个参数就是配置**，已经过校验、类型安全、默认值已填充。

## 用户怎么传值

在 `cordis.yml` 的插件行里加 `config`：

```yaml
- insert:
    - id: hello
      name: './src/my-plugin.ts'
      config:
        greeting: 'Hi there'
        maxRetries: 5
```

用户没传的字段自动取 schema 默认值。所以 `verbose` 不写也是 `false`。

## 一个必须避开的坑

**不要导出普通对象当 `Config`。**

```ts
// 错的：普通对象不满足 Cordis 要求的 Standard Schema 接口
export const Config = { greeting: 'Hello' }
```

这样导出不会报错，但框架读不到 schema，校验和默认值填充都不会发生——你的配置会静默失效。必须用 `Schema.object(...)` 这类真正的 schema。

## 严格校验：失败就拒绝加载

配置写错时，最理想的行为是**插件直接加载失败并说清哪错了**，而不是带着错配置跑起来。用 Schemastery 就能做到：

```ts
import Schema from '@deepseek-ai/schemastery'

export interface Config {
  apiKey: string
  timeout: number
  mode: 'fast' | 'accurate'
}

export const Config = Schema.object({
  apiKey: Schema.string().required(),
  timeout: Schema.number().default(30000),
  mode: Schema.union(['fast', 'accurate']).default('fast'),
})

export function apply(ctx: Context, config: Config) {
  // config 已校验、类型安全
}
```

这里：

- `required()` —— 缺了就加载失败
- `union([...])` —— 枚举限定，写错值直接拒绝
- `default(...)` —— 可选字段的兜底

schema 在**插件加载时**执行校验。配置不合法 → 插件加载失败 → 错误信息指出哪个字段不对。这比运行时才发现问题好得多。

## 设计原则：不留硬编码可调参数

DSHarness 有一条明确约定：

> **凡是不同部署可能取不同值的参数，都必须定义为配置字段。**

```ts
// 错：超时写死
const TIMEOUT = 30000

// 对：可配置
export interface Config {
  timeoutMs: number  // 默认 30000
}
```

检验标准只有一条：**能不能在 `cordis.yml` 里改这个值，而不用改代码？**

如果不能，那它就该进配置。这条规则看着琐碎，但它决定了这套东西能不能在别人的环境里跑起来——你的超时值、你的 API 地址、你的重试次数，换台机器可能就是另一个数。

## 什么时候不必做成配置

不是所有常量都要进配置。判断标准是"部署差异"：

| 情况 | 处理 |
|---|---|
| 不同环境要取不同值（地址、超时、开关） | **必须配置** |
| 协议固定值（如 HTTP 方法名、JSON 字段名） | 写死在代码里 |
| 纯粹的内部实现细节（私有缓存大小上限） | 可以先写死，需要时再提上来 |

## 下一步

- 把这个插件变成模型能调用的工具 → **添加工具**
- 打包成可安装的组合包 → **发布，以及文档没明说的四件事**
