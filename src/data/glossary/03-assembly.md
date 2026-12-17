# 组装词

**写插件时会反复遇到这六个词：plugin、ctx、inject、service、effect、seam。它们描述"能力怎么挂上去、怎么被找到、怎么撤下来"。**

## plugin（插件）—— 一个导出 apply 的模块

**plugin** —— 一个 TypeScript/JavaScript 模块，导出 `apply(ctx)` 函数；框架加载时调用它。

**不是什么**：不是"功能模块"这种泛称。在 DSH 里它有严格含义：**最小的可加载单位**，也是卸载的单位。

**在哪见**：`cordis.yml` 里每个插件行；`src/plugins/` 之类目录（如果有）。

## ctx（上下文）—— 唯一的注册台

**ctx** —— 传给 `apply` 的那个对象。所有能力都挂在这上面：`ctx.tools`、`ctx.llm`、`ctx.agents`……

**不是什么**：不是"请求上下文"（像 Web 框架里那种）。它是**能力注册与发现的中心**，生命周期跟着插件走。

**在哪见**：每个 `apply(ctx)` 的第一个参数。

## inject —— 声明"我需要什么"

**inject** —— 插件导出的字符串数组，声明它依赖哪些服务。框架保证这些服务就绪后才执行 `apply`。

**不是什么**：不是 import。你不是导入别人的代码，而是**声明对某个 ctx 键的依赖**，具体由谁提供你不关心。

**在哪见**：`export const inject = ['tools']`。这是写工具插件时的必需行。

## service（服务）—— 挂在 ctx 上的具名能力

**service** —— 一个插件提供、其他插件通过 `ctx.<name>` 消费的能力。`tools`、`llm`、`agents` 都是服务。

**不是什么**：不是"后台进程"或"微服务"。它就是**一个挂在 ctx 上的对象**，有明确的名字和方法。

**在哪见**：`ctx.tools`、`ctx.llm`；自己提供时用 `Service` 基类 + `super(ctx, '名字')`。

## effect —— 需要手动清理的资源钩子

**effect** —— `ctx.effect(fn)`，`fn` 的返回值是清理函数，插件卸载时执行。

**不是什么**：不是"副作用"这个泛称。它专指**框架看不见的资源**（定时器、连接、进程）——通过 Cordis API 做的注册本来就会自动清理，不需要 effect。

**在哪见**：`ctx.effect(() => { ...; return () => cleanup() })`。

## seam —— 一项可替换能力的完整三层

**seam** —— 一项能力拆成三个角色后的整体：**Service Definition**（定义契约）、**Service Provider**（实现）、**Consumer**（呈现给模型）。

**不是什么**：**不是其中任何一个角色。** 官方对此有明确限定：seam 是完整能力，该术语仅保留此义。

**在哪见**：`packages/shell` 是范例——`dsh-shell`（Definition）、`dsh-bash-local` / `dsh-bash-sandbox`（Provider）、`dsh-tool-bash`（Consumer）。

## 六个词的关系图

```
     plugin  ──导出──▶  apply(ctx)
                              │
              ┌───────────────┼────────────────┐
              ▼               ▼                ▼
        inject [...]    ctx.<service>    ctx.effect(...)
        （我需要什么）    （用/提供服务）    （自管资源清理）
                              │
                              ▼
                         seam（三层的整体）
```

读法：一个插件通过 `apply` 拿到 ctx；用 `inject` 声明依赖；从 ctx 上取服务或往上挂服务；自管资源用 `effect`；当这项能力需要可替换时，它构成一个 seam。

## 一个易错点

**"注册即拥有"**：通过 ctx 做的注册（`ctx.on`、`ctx.tools.register`、`ctx.llm.registerAdapter`）卸载时**自动撤销**，不用你管。只有框架看不见的资源才需要 `ctx.effect`。

新手常犯的错是：给一个已经在自动管的东西又套了一层 effect，或者反过来，自己 new 了一个连接却忘了 effect。

## 下一步

- 想知道任务怎么走 → **干活词**
- 卡在 service 和 seam 上 → **三个最容易混的**
