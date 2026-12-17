# 发布，以及文档没明说的四件事

**把插件打包成组合包（bundle）再用 `dsh plugin add` 装进 profile；另外有四条只有读源码才能发现的事实，官方文档没写清，但会让你踩坑。**

这一页分两半：前半是发布的正常流程，后半是从源码核查中得到的四条修正——它们和图谱站对齐报告里的记录一致，都是"按文档做会出错"的地方。

## 发布：两个概念先分清

打包前必须分清两个东西，它们都用 `package.json` 描述，但 `dsh` 键下的 manifest 不同，回答的问题也不同：

| 概念 | 是什么 | 声明 | 回答的问题 |
|---|---|---|---|
| **组合包（bundle）** | 附带一个配置层的 npm 包 | `dsh.bundle` | "这个包贡献什么？" |
| **profile** | `$DSH_HOME/profiles/<name>` 下的可启动组合目录 | `dsh.profile` | "这套配置由哪些包按什么顺序组成？" |

**你编写并分发的是组合包；用户用 `dsh --profile <name>` 启动的是 profile。** 没有东西同时是两者。

## 打包一个组合包

目录结构：

```
hello-plugin/
├── package.json       # 声明 dsh.bundle
├── cordis.patch.yml   # 这个包被 profile 列出时应用的层
└── index.js           # patch 行引用的插件模块
```

`package.json`：

```json
{
  "name": "dsh-hello-plugin",
  "version": "0.1.0",
  "type": "module",
  "main": "index.js",
  "files": ["index.js", "cordis.patch.yml"],
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } }
}
```

`index.js`：

```js
export const name = 'hello-plugin'

export function apply() {
  console.log('[hello-plugin] plugin loaded!')
}
```

`cordis.patch.yml`：

```yaml
- insert:
    - id: hello
      name: dsh-hello-plugin
```

注意 `name` 这里是**包名**，不是源码相对路径——因为安装后 Node 要靠模块解析找到它。这和你前面用 `--patch` 时写绝对路径不同，别搞混。

`patch` 也接受有序文件列表，例如 `["./base.patch.yml", "./web.patch.yml"]`，按顺序作为同一层应用。

## 声明支持的 DSH 版本

给组合包加版本范围，避免装到不兼容的 DSH 上：

```json
{
  "engines": { "dsh": ">=0.2.0 <0.3.0" }
}
```

安装和 profile 启动时，`dsh` 会拒绝当前运行版本不满足该范围的组合包。**没有 `engines.dsh` 时，它会退而检查你的 `@deepseek-ai/dsh*` peer 依赖范围。** 所以两者至少给一个。

## 装进 profile

```sh
dsh plugin --profile demo add ./hello-plugin
```

`dsh plugin --profile <name> <args...>` 在 profile 目录内转发给 pnpm，所以所有 pnpm 子命令都能用。

一个新的 profile 可以这样创建：

```sh
dsh --profile demo --from-default-profile web
```

## 文档没明说的四件事

下面四条，都是官方文档表述含糊或缺失、但读源码能确认的事实。每一条都对应一个真实的坑。

### 一、SQLite 不是持久化载体

容易形成的印象是"会话存在 SQLite 里"。实际不是：

- **持久化只有 JSONL** —— `session-persistence-jsonl` 负责。
- **SQLite 是 `session-query` 的查询索引 Provider** —— 它挂在 `ctx.sessionQuery` 上，作用是**查询**，不是存数据。

对你的影响：备份、迁移、清理会话，要操作的是 **JSONL 文件**，不是 SQLite 库。删掉 SQLite 不会丢会话，但会丢查询索引（下次访问可能重建）。

### 二、组合包是 6 个，不是 4 个

常见说法列 `web-app` / `headless` / `sdk` / `acp` 四个。实际是 **6 个**：

| 组合包 | 说明 |
|---|---|
| `dsh-base` | web / headless / sdk / acp 共享的第一层 |
| `dsh-web-app` | Web UI |
| `dsh-headless` | 单次任务，跑完退出 |
| `dsh-sdk-app` | SDK 宿主 |
| `dsh-acp-app` | ACP 协议宿主 |
| `dsh-sdk-minimal` | **刻意不应用 base** 的最小包 |

对你的影响：`dsh-sdk-minimal` 是个特例——它不走 base 层。如果你基于"所有 bundle 都含 base"的假设写 patch，在 minimal 上会失效。

### 三、`core/scope` 不提供 ctx 键

`core/scope` 容易被当成"和其他核心包同级的服务"，但它其实是一个**零依赖的注册原语库**，官方核心包表里**它不提供 ctx 键**。

真正挂到 ctx 上的 5 个核心键是：

```ts
ctx.sessions       // 会话
ctx.systemPrompt   // 系统提示词
ctx.tools          // 工具
ctx.agents         // 智能体
ctx.agentLoop      // 主循环
```

对你的影响：不要写 `inject: ['scope']` —— 没有这个服务。想用 scope 的能力，是通过 Cordis API 本身（`ctx.effect`、`ctx.on` 这些），不是去 inject 一个叫 scope 的服务。

### 四、patch 是"整条替换"，不是深合并

层叠顺序（这点官方也没写全）：

```
profile 中有序组合包 → 各包的 cordis.patch.yml → home patch → --patch overlay
```

关键规则：**一条 patch 按 `id` 定位条目，替换的是整个 `config`。**

不是深合并、不是按键覆盖。你写：

```yaml
- id: agent-default-model
  config:
    provider: deepseek-official
    model: deepseek-flash
```

那这个条目的整个 config 就被这两行取代了。原来 config 里若有别的字段（比如 `fallback`），**也一起没了**。

对你的影响：覆盖一个已有条目时，要把你需要的字段**全部重写一遍**，别指望"只改一项、其余保留"。这是最容易在实际配置里出错的地方——尤其当你覆盖框架自带条目时。

## 一条自测清单

发布前过一遍：

- [ ] `dsh.bundle` 声明存在，`patch` 指向正确的 yml
- [ ] patch 里插件行用的是**包名**，不是源码相对路径
- [ ] `engines.dsh` 或 peer 依赖至少给了一个范围
- [ ] 所有可调参数都在 `Config` schema 里，没硬编码
- [ ] 自管资源（连接、定时器、进程）都包在 `ctx.effect()` 里
- [ ] 覆盖已有条目时，config 字段写全了（记住：整条替换）

## 下一步

- 想深看架构与 seam 归属 → **实战深入** 卷
- 想看别人怎么发布与踩坑 → **案例** 卷
