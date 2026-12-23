# 添加工具

**用 `defineTool` 声明名字、参数、输出结构和执行函数，注册到 `ctx.tools`，模型就能调用它。**

工具是 DSHarness 里最实用的一类扩展——它直接扩大模型"能做的事"的范围。这一页把上两页的 `hello-plugin` 改造成一个真能用的工具。

## 完整代码

把 `scratch-plugin/src/my-plugin.ts` 整个替换成：

```ts
import type { Context } from '@deepseek-ai/cordis'
import { defineTool } from '@deepseek-ai/dsh-tools'

export const name = 'greet-tool'
export const inject = ['tools']

export function apply(ctx: Context) {
  ctx.tools.register(defineTool({
    name: 'greet',
    description: 'Greet someone by name.',
    parameters: {
      name: { type: 'string', required: true, description: 'The name to greet' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      return `Hello, ${args.name}!`
    },
  }))
}
```

## 逐块拆解

这个结构里有五块，每一块都有明确职责：

**`name: 'greet'`** —— 工具名。模型看到的就是这个名字，所以起名要直白。`greet` 比 `greetingToolV1` 好得多。

**`description`** —— 模型判断"该不该用它"的唯一依据。这一句写得越具体，误用越少。别写"打招呼工具"，写 `Greet someone by name.`——明确输入是什么、行为是什么。

**`parameters`** —— 参数声明。`defineTool` 会据此**推导并校验 `args` 的类型**，所以 `execute` 里的 `args.name` 是类型安全的，不用自己写校验。

```ts
parameters: {
  name: { type: 'string', required: true, description: 'The name to greet' },
}
```

`description` 在参数这一级同样重要——模型要靠它判断该传什么。

**`output`** —— 两件事：`schema` 声明返回值规范形状，`render` 把这个值转成模型能看的内容。

```ts
output: {
  schema: { type: 'string' },
  render: (_args, value) => [{ type: 'text', text: value }],
}
```

分开声明的好处是：`execute` 只管返回结构化结果，`render` 只管怎么呈现。同一个结果换个渲染方式，就能适配不同场景（文本、卡片、图片）。

**`execute`** —— 真正干活的地方。

```ts
async execute(args) {
  return `Hello, ${args.name}!`
}
```

返回值必须符合 `output.schema`。上例声明的是 `string`，返回的就是字符串。

## `inject` 为什么必须有

```ts
export const inject = ['tools']
```

这行让 Cordis **等到工具注册表就绪后**才加载你的插件。没有它，`apply` 执行时 `ctx.tools` 可能还不存在，`ctx.tools.register` 会直接报错。

这也是 Cordis 依赖驱动加载的体现：声明了依赖，框架就替你排好顺序，你不用管别的插件什么时候加载。

## 验证它真的能用

用这个插件层启动：

```sh
pnpm dsh web --patch ./scratch-plugin/cordis.yml
```

打开 `http://127.0.0.1:3080`，在输入框里发：

```
Use the greet tool to greet Ada.
```

模型应该调用 `greet`，并收到工具结果 `Hello, Ada!`。

如果模型没调用，检查两点：

| 现象 | 检查 |
|---|---|
| 换了插件文件但行为没变 | 重启 `dsh web`，插件改动不会热生效（除非装了 HMR） |
| 模型说没有这个工具 | `inject: ['tools']` 漏了，或 `ctx.tools.register` 没执行 |

## 工具设计的几个实用要点

**描述决定正确率。** 模型只能靠 `description` 和参数 `description` 判断用法。写清"做什么、要什么、返回什么"，比堆功能更重要。

**参数宁少勿多。** 每多一个可选参数，模型误填的概率就上升。能靠上下文推断的，就别做成参数。

**输出用规范值，不用自然语言。** `output.schema` 声明结构化形状，`render` 再转文本。这样同一个工具的结果能被别处复用（比如做汇总、筛选）。

**失败要有明确信号。** 与其返回 `"查询失败，可能是网络问题"`，不如抛出带原因的异常——模型能据此决定重试还是换路。

## 更复杂的场景

上面是最小可用版本。真实工具常需要这些能力：

| 需求 | 去哪看 |
|---|---|
| 嵌套参数结构、数组参数 | 扩展手册（`reference/cookbook/adding-a-tool`） |
| 后台长任务、进度汇报 | 同上 |
| 工具级策略钩子（权限、审计） | 同上 |
| 给工具结果配 UI 卡片 | 同上 |
| 让工具在 PTC 模式下也能被调用 | 同上（PTC 模式有独立执行器） |

## 下一步

- 让工具行为可配置 → **插件配置**
- 把插件打包分发 → **发布，以及文档没明说的四件事**
- 理解 `ctx` 上还能挂什么 → **服务、事件与 ctx**
