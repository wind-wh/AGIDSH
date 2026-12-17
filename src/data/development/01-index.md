# 你的代码挂在哪里

**在 DSHarness 里写扩展，就是写一个导出 `apply` 函数的模块——没有框架特有的继承、没有注册宏、没有特殊目录约定。**

这一页先给一张地图，说清楚"文件放哪、代码从哪进、能力怎么挂"。读完你就能判断：你手上的需求该写成一个工具、一个服务，还是一个完整的组合包。

## 一条主脉：插件 → ctx → 能力

DSHarness 的一切都从这三个词开始：

| 概念 | 是什么 | 你写的代码 |
|---|---|---|
| **插件** | 一个导出 `apply(ctx)` 的 TypeScript 模块 | `export function apply(ctx: Context) { ... }` |
| **ctx** | 上下文对象，你唯一的"注册台" | `ctx.tools.register(...)`、`ctx.on(...)` |
| **能力** | 挂到 ctx 上、能被别处发现和调用的东西 | 工具、服务、事件、LLM 适配器…… |

没有特权内核。文件读写是插件，命令执行是插件，连"让模型想下一步"的主循环本身也是插件。所以你能做的扩展，和框架自己做的事，走的是同一条路。

## 三种扩展形态，按需要选

不是所有需求都要写成完整插件。先判断你属于哪一种：

| 你想干的事 | 该写什么 | 规模 |
|---|---|---|
| 让模型多一个能调的动作（查天气、读某类文件、调内部 API） | **一个工具** | 十几行 |
| 给别的插件提供可复用的能力（一个数据库连接、一个 LLM 适配器） | **一个服务** | 一个类 |
| 换掉 DSH 的某个行为（换工具执行器、换记忆后端、改界面） | **一个组合包（bundle）** | 一个 npm 包 |
| 只是想让某个现有流程在特定时点做点事 | **一个事件监听** | 几行 |

多数人第一次动手是第一种——写个工具。这也是最快能看见效果的路径。

## 工程结构：文件放哪里

官方教程用一个临时目录 `scratch-plugin` 起步，结构极简：

```
scratch-plugin/
├── cordis.yml          # 把你的插件挂进 DSH 的 patch 层
└── src/
    └── my-plugin.ts    # 插件本体
```

`cordis.yml` 是**覆盖层**（overlay），它只贡献配置，不改代码：

```yaml
- insert:
    - id: hello
      name: '/absolute/path/to/your/scratch-plugin/src/my-plugin.ts'
```

两个必须注意的点：

1. **插件路径必须是绝对路径。** patch 文件只贡献配置，不会改变 loader 解析模块路径时用的 profile 目录。写相对路径会加载失败。
2. **用 `--patch` 启动**才会带上这一层：

```sh
pnpm dsh web --patch ./scratch-plugin/cordis.yml
```

如果你用的是 npm 安装的 `dsh`（不是源码 checkout），把 `pnpm dsh` 换成 `dsh` 即可。

## 关键约定：注册即拥有

这是 Cordis 最省事的一条规则，也是新手最容易忽略的一条：

**你通过 `ctx` 注册的任何东西，在插件卸载时都会自动清理。**

```ts
export function apply(ctx: Context) {
  ctx.on('some-event', handler)        // 卸载时自动移除
  ctx.tools.register(myTool)           // 卸载时自动注销
  ctx.llm.registerAdapter(names, ad)   // 卸载时自动移除
}
```

不需要你写 `removeListener`，也不需要 `clearInterval`。只有一种情况要自己交代清理逻辑——**你持有的是框架看不见的资源**（网络连接、子进程、文件句柄）：

```ts
export function apply(ctx: Context) {
  ctx.effect(() => {
    const timer = setInterval(() => console.log('heartbeat'), 5000)
    return () => clearInterval(timer)  // 卸载时执行
  })
}
```

`ctx.effect()` 接收一个函数，返回值是清理函数。这是"注册即拥有"的兜底出口。

## 为什么这条规则重要

因为它决定了 DSH 能做**热插拔**和**热重载**。

插件被拔掉时，它注册的工具、监听、定时器全部干净退出，不残留、不泄漏、不影响其他插件。反过来，插件能安全地反复加载、卸载、替换——这正是一切皆插件能成立的技术前提。

写扩展时记住这一点，你就不会写出"拔不掉"的插件。

## 接下来

- 15 行写第一个能跑的插件 → **15 行写第一个插件**
- 让模型能调用你的能力 → **添加工具**
- 让你的插件可配置 → **插件配置**
- 理解底层框架 → **Cordis 七步教程**
- 打包分发 → **发布，以及文档没明说的四件事**
