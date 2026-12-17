# 地基词

**这五个词撑起整个 DSH 的结构。理解了它们，"profile 里装了哪些 bundle、bundle 里有哪些 patch"这种句子就自动通了。**

## agent —— 不是模型，是"模型 + 干活的那套装置"

**agent** —— 一个真的在干活的东西：能读文件、跑命令、调工具、遇到需要你拍板时停下来问你。

**不是什么**：不是模型本身。模型只负责"想"，agent 是"想 + 手 + 记忆 + 边界"。

**在哪见**：所有任务都是 agent 在执行；`ctx.agents` 是它的服务入口。

论文里有个好记的等式：**Agent = Model + Harness**。

## harness —— 套在模型外面的那层工作装置

**harness** —— 直译"马具"。所有让模型能真正干活的周边设施的总称：工具、权限、日志、循环、恢复。

**不是什么**：不是模型、不是框架库、不是单一模块。它是一个**装配起来的运行时**。

**在哪见**：DSHarness 这个名字本身；`dsh web` 启动的就是一个 harness。

## profile —— 一套可以启动的配置组合

**profile** —— 位于 `$DSH_HOME/profiles/<name>` 的一个目录，描述"这次启动要加载哪些组合包、按什么顺序"。

**不是什么**：不是模型配置（那只是 profile 里的一行）。profile 管的是**整个应用的组装**，包括界面、工具集、权限策略。

**在哪见**：`dsh --profile web`、`~/.dsh/profiles/web/`。随发行版交付 5 个：`web`、`headless`、`sdk`、`sdk-minimal`、`acp`。

## bundle（组合包）—— 带配置层的 npm 包

**bundle** —— 一个 npm 包，它除了代码，还附带一份配置层（`cordis.patch.yml`），用来往应用里插入或覆盖插件行。

**不是什么**：不是 profile。**你编写并分发 bundle；用户启动 profile。** 没有东西同时是两者。

**在哪见**：`package.json` 的 `dsh.bundle` 声明。共 6 个：`dsh-base`、`dsh-web-app`、`dsh-headless`、`dsh-sdk-app`、`dsh-acp-app`、`dsh-sdk-minimal`。

## patch —— 一层配置覆盖

**patch** —— 一个 YAML 数组，每项按 `id` 定位一个插件条目，改它的配置、禁用它，或插入新条目。

**不是什么**：不是"深合并"。**一条 patch 替换的是整个 `config` 块**——你没写的字段就没了。

**在哪见**：各 bundle 的 `cordis.patch.yml`、`~/.dsh/profiles/<name>/cordis.patch.yml`、`--patch` 命令行参数。

## 五个词怎么串起来

```
profile  (启动哪套组合)
   └── 按序加载 bundle  (每个 bundle 带一层 patch)
          └── 每层 patch 改插件条目
                 └── 插件注册到 ctx  →  agent 用它干活  →  harness 提供这一切
```

从上往下读：你选一个 profile，它按顺序装几个 bundle，每个 bundle 贡献一层 patch，patch 决定最终有哪些插件，插件往 ctx 上注册能力，agent 用这些能力干活。

## 层叠顺序（一个容易记错的细节）

patch 不是随便叠的，顺序固定：

```
profile 中的有序组合包 → 各包的 cordis.patch.yml → home patch → --patch overlay
```

越靠后越优先。所以 `--patch` 能覆盖一切——这也是为什么调试时常用它。

## 下一步

- 要写插件了 → **组装词**
- 想知道一次任务怎么走 → **干活词**
- 总觉得某两个词一样 → **三个最容易混的**
