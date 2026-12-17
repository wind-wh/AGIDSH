# 15 行写第一个插件

**一个插件就是一个导出 `apply` 的模块，`apply` 里拿到 `ctx`，用它注册能力。就这么简单。**

这一页从头走一遍最小可运行路径：建目录、写插件、挂进配置、启动、看到日志。

## 前提：得有可运行的源码

本页的路径按**源码 checkout** 写（用 `pnpm dsh`）。如果你只有 npm 安装的 `dsh`，把命令里的 `pnpm dsh` 换成 `dsh`，并把插件路径换成你自己的绝对路径——逻辑完全一样。

## 第一步：建一个临时项目

在仓库根目录下：

```sh
mkdir -p scratch-plugin/src
```

`scratch-plugin` 这个名字随便取，它只是我们这次的实验容器。

## 第二步：写插件本体

新建 `scratch-plugin/src/my-plugin.ts`：

```ts
import type { Context } from '@deepseek-ai/cordis'

export const name = 'hello-plugin'

export function apply(ctx: Context) {
  // 必需依赖在 apply 执行前就已就绪。
  console.log('[hello-plugin] plugin loaded!')
}
```

**这就是一个完整插件。** 逐行看：

| 这行 | 作用 |
|---|---|
| `import type { Context }` | 只导入类型，运行时不留痕迹 |
| `export const name` | 插件名，日志和报错里会用到 |
| `export function apply(ctx)` | 框架加载时调用它 |
| `console.log(...)` | 你的逻辑；现在只是证明它被加载了 |

没有任何必须继承的基类，没有必须实现的接口。

## 第三步：挂进配置

先拿到绝对路径：

```sh
pwd
```

新建 `scratch-plugin/cordis.yml`，把下面的 `/absolute/path/to/deepseek-harness` 替换成刚才打印的路径：

```yaml
- insert:
    - id: hello
      name: '/absolute/path/to/deepseek-harness/scratch-plugin/src/my-plugin.ts'
```

`id` 是这个插件行的标识，后面要覆盖它的配置就靠这个 id 定位。`name` 是模块路径——**绝对路径是硬要求**。

## 第四步：用这一层启动

```sh
pnpm dsh web --patch ./scratch-plugin/cordis.yml
```

打开 `http://127.0.0.1:3080`。启动过程中，终端会打印：

```
[hello-plugin] plugin loaded!
```

看到这行，说明你的插件真的被加载、`apply` 真的被执行了。

如果没看到，按这个顺序查：

| 现象 | 原因 |
|---|---|
| 报错找不到模块 | `name` 写成了相对路径，或路径拼错 |
| 启动正常但没有日志 | 忘了加 `--patch`，这一层没被应用 |
| 报 `apply` 出错 | `apply` 里有异常；先只留 `console.log` 排除 |

## 三种写法，任选其一

上面的函数形式最常见。Cordis 还支持另外两种，能力等价：

**对象形式**——把元信息也放进默认导出：

```ts
import type { Context } from '@deepseek-ai/cordis'

export default {
  name: 'my-plugin',
  inject: ['tools'],
  apply(ctx: Context) {
    // ...
  },
}
```

**类形式**——当你的插件要**向别人提供服务**时用：

```ts
import { Service, type Context } from '@deepseek-ai/cordis'

export default class MyService extends Service {
  static inject = ['tools']

  constructor(ctx: Context) {
    super(ctx, 'myService')
    // 构造函数里做同步初始化
  }
}
```

类形式会把 `myService` 挂到 ctx 上，别的插件通过 `ctx.myService` 就能用。函数形式做不到这件事——那是「服务、事件与 ctx」一节的内容。

> **选哪个**：给模型加能力 → 函数形式；要给别人提供能力 → 类形式。绝大多数情况是前者。

## 下一步

- 让模型能调用你的插件 → **添加工具**
- 让它接受配置 → **插件配置**
- 想先理解底层框架 → **Cordis 七步教程**
