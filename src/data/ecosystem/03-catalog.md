# 插件索引是怎么运作的

**插件发现靠一个公开的静态 JSON 文件。agidsh.com 就是这样一个索引源——你可以直接加进 DSH，也可以自己搭一个。**

这一页讲机制。理解它，你就知道"为什么我的插件能被搜到（或搜不到）"，以及"为什么我们这样做索引"。

## 索引源是什么

DSH 从 0.2.1 起支持自定义索引源：

**插件 → 发现（Discover）→ 索引源（Index sources）**

添加一个 URL，DSH 去拉那个 JSON，解析成可浏览、可安装的插件列表。

> 开关名字变过一次：0.2.2-alpha.2 起叫「Custom plugin indexes」，之前叫「Custom plugin markets」——同一个位置，不用找第二遍。

## 我们的两份索引

| 索引 | 地址 | 里面是什么 | 适合 |
|---|---|---|---|
| 全量 | `https://www.agidsh.com/index.json` | 全部可安装插件包（写作时 7,707 条，21 分类） | 想搜整个生态 |
| 精选 | `https://www.agidsh.com/top-rank.json` | 星标前 200，各分类都有覆盖 | 只想装最热门的那批 |

两份可以只加一份，也可以同时加。**索引每天重建一次。**

### 三步接进去

1. **打开「Plugins」页 → Experimental plugins 旁的 More → 打开开关。** 打开后 Plugins 页多出一个 Discover 标签；没加索引源之前它是空的，显示「No plugin indexes」。
2. **Discover → Add index source → 粘贴 URL → 确认。** 之后随时可以用 Manage index sources… 增删或切换。
3. **搜、筛、装。** 可搜包名/标题/简介/作者/关键字/分类/标签（模糊匹配，中文不用分词）；按分类和标签筛；按星标或发布时间排序；一键安装等价于 `dsh plugin add`。

> ⚠ **必须填最终地址。** DSH 取索引时不跟随跳转，带跳转的链接或尾斜杠会直接失败。

### 也可以写进 profile

不想每次点 UI，就把索引源写进 profile 的 `cordis.patch.yml`：

```yaml
- id: plugin-market
  name: '@deepseek-ai/dsh-plugin-market'
  config:
    indexes:
      - https://www.agidsh.com/index.json
```

改完重启 dsh，或让它 HMR 热加载生效。

## 我们的索引收录什么

四条原则，你可以拿来校验我们：

| 原则 | 具体做法 |
|---|---|
| **只收装得上的** | 只收仓库 `package.json` 里声明了 `dsh.bundle.patch` 的条目——装了不生效的东西不收 |
| **每条钉一个 commit** | 不是"指向仓库最新"，是"指向确定的版本"；版本号与发布时间取自该 commit 的 `package.json`，不猜 |
| **只做索引，不做分发** | 不托管插件代码、不参与安装。DSH 装的是插件作者自己的仓库 |
| **每天重建 + 自检** | 生成后用官方校验器（`@deepseek-ai/dsh-plugin-market-index`）验一遍，不通过就不覆盖线上文件 |

最后一条值得多说一句：**它保证你不会在某个时刻看到一个坏掉的索引**——宁可今天不更新，也不上线一份解析不了的 JSON。

## 为什么自己搭索引而不是蹭别人的

这不是"重复造轮子"，是三个具体的差别。

### 一、装得上才算收录

很多列表只统计"打了 `dsh-plugin` 标签的仓库"。仓库打标签是零成本的，但**装了能不能生效是另一回事**。

我们把标准提前到了收录这一步：**没有 `dsh.bundle.patch` 声明的，不进索引。** 所以这个数字比"GitHub 上打了标签的仓库数"小得多，但每个都真的能装。

DSH 官方对不带 `dsh.bundle` 的包有明确说法：

> 没有 `dsh.bundle` 声明的包仍然可以安装，但**只作为普通依赖**：`dsh plugin` 会打印警告，且**不激活任何层**。

也就是说：一个库如果只是供别的插件 `import`，它本来就不该有 `dsh.bundle`——它是依赖，不是插件。两者在索引里应该分开。

### 二、访问速度

DSH 给索引源的时间只有 **15 秒**。这是硬约束。

我们的索引放在自己的服务器上、每天重建，国内访问的实际拉取时间远在这个线内。有些索引放在 GitHub Pages 或 npm CDN 上，在部分网络下会超过这个时间——**超时了就是完全用不了，不是慢一点**。

### 三、中文能搜

DSH 的搜索是模糊匹配，不做分词。这对中文是好事：搜"记忆"能命中"长期记忆""记忆压缩""记忆清理"。

但前提是**索引里的描述是中文的**。我们的条目描述取了作者原文，中文插件就是中文——所以中文搜索是真的能用，不是"理论上支持"。

## 一条索引记录长什么样

真实的一条（字段名来自 `index.json`）：

```json
{
  "name": "dsh-our-free-model",
  "author": "Ebony-Vinyl",
  "homepage": "https://www.agidsh.com/plugins/ebony-vinyl/dsh-our-free-model/",
  "repository": {
    "url": "https://github.com/Ebony-Vinyl/dsh-our-free-model"
  },
  "versions": [
    {
      "version": "3.0.5",
      "publishTimestamp": 1796995544,
      "source": {
        "type": "git",
        "commit": "8de25e78c614a2cee758dea7628189c540e2cf60"
      }
    }
  ],
  "metadata": {
    "category": "model-routing",
    "keywords": ["dsh", "deepseek-harness"],
    "sortKeys": { "stars": 97293 }
  }
}
```

三个值得注意的字段：

- **`versions[].source.commit`** —— 钉住的 commit。索引里的东西是可复现的。
- **`metadata.category`** —— 22 个分类之一，这是筛选项的来源。
- **`metadata.sortKeys`** —— 排序依据。我们的索引声明了三个键：`stars`（星标）、`downloads`（npm 近 30 天下载）、`rising`（本周飙升）。

`sortKeys` 这个设计挺实用：**排序规则写在数据里，不写死在代码里**。所以 DSH 的工具栏能直接切"按星标"或"按发布时间"，不用改代码。

## 装插件的两种方式

在 Discover 里一键装是最省事的，但你要知道底下发生了什么：

```sh
# 按包名（发过 npm 的）
dsh plugin --profile web add <包名>

# 按仓库地址（只有 GitHub 的）
dsh plugin --profile web add <github-url>
```

`dsh plugin` 的本质是**把参数转发给 pnpm**：

```sh
dsh plugin --profile <name> <pnpm-args...>
```

所以这些都能用：

| 你想 | 命令 |
|---|---|
| 安装 | `dsh plugin --profile web add <pkg>` |
| 卸载 | `dsh plugin --profile web remove <pkg>` |
| 查看已装 | `dsh plugin --profile web list` |
| 更新 | `dsh plugin --profile web update` |

理解这点有个实际好处：**遇到安装问题，可以用 pnpm 的知识排查**（锁文件、peer 依赖、缓存、registry）。

## 智能体也能搜插件

一个容易被忽略的细节：**DSH 的 `plugin_market` 智能体工具搜的就是同一份索引。**

意思是你可以直接让 agent 帮你找：

```
帮我找一个能给会话加记忆的插件
```

agent 会调 `plugin_market` 去搜，然后把结果给你。**这比自己在界面翻更快**——尤其当你不确定该用什么关键词时。

## 索引是缓存的，别急着验证

一个容易忽略的现实：索引**每天重建一次**，还有 CDN 缓存。

所以：**你发了插件，当天在界面里搜不到是正常的。**

发布后想验证，用包名直接装更可靠：

```sh
dsh plugin --profile web add my-plugin-name
```

能装上，说明包本身没问题；能不能被搜到，是索引的事。

## 下一步

- 想发布自己的插件 → **发布你的插件**
- 想看生态里有什么 → **按你要干的活找**
- 数字看不懂 → **怎么看这些数字**
