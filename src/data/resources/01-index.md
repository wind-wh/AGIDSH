# 资源地图

**这一卷把一份社区维护的 DSH 资源清单拆开重编，并逐条拿回本站索引核对：115 个 GitHub 仓库里，80 个站内能查到详情页（60 个 L0 通过、20 个要注意），另外 35 个要么根本不是插件，要么还没进我们的索引。**

底稿来自 GitHub 上的 awesome-deepseek-harness（社区维护，持续更新）。原清单是一份"仓库收藏夹"：覆盖面很广，但每条往往拖着一长串版本号、限制和风险说明。我们做了三件事：

1. **抽条**：把清单里的 GitHub 仓库链接全部抽出来，连同官网、文档、教程站与长帖，共整理出 124 条资料入口。
2. **对索引**：按 `owner/repo` 跟本站收录的 9,727 个插件包精确比对。
3. **重写**：不搬原文，每条改写成"是什么 / 谁该看 / 要注意什么"；站内查得到的一律给出站内页和 L0 体检结论。

## 核对结果

| 结果 | 数量 | 说明 |
|---|---:|---|
| 清单里的 GitHub 项目 | 115 | 12 个分节，从官方资源到开发工具 |
| 本站索引对得上 | **80** | 能直接点进详情页，看分类与 L0 体检 |
| └ L0 通过 | 60 | 扫描范围内未见注意项 |
| └ L0 注意 | 20 | 有动态执行、安装脚本、许可证等需留意项 |
| 已有 TRACE-DSH 评测 | 2 | 第三方桌面端 dsh-desktop 3.6 分、插件市场 dsh-market 3.5 分，均为 3★（非官方安装包） |
| 对不上的 | 35 | 20 条不是可安装插件，3 条站内有同名项目，12 条未收录 |

对上号的 80 条里，L0 注意占 25.0%；全站 9,727 个插件里 L0 注意占 24.2%。**精选榜单并没有让"需要留意"的比例更低**——清单挑的是关注度与实用性，不是安全审计。所以装之前，还是看站内结论。

## 对不上的 35 条，都去哪了

| 类别 | 数量 | 例子 |
|---|---:|---|
| 官方仓库、论文、主题页 | 4 | deepseek-harness、cordis、paper |
| 桌面客户端 / 发行版 / 启动器 | 5 | TinyWhale、oh-dsh、dsh-launcher |
| 终端 / Web UI 形态 | 2 | openguardrails/dsh-tui、dsh-web-ui |
| 教程与独立产品、工具 | 9 | 橙皮书、Ollama 启动方式、Open Design、HarnessRouter、Token Monitor |
| 站内有同名项目（仓库名不同） | 3 | dsh-at-file、dsh-browser、oh-story-dsh |
| 形态是插件、但本站暂未收录 | 12 | mstar-harness、dsh-context-guard、shikitor、dshpack |

前四类加起来 20 条，**本来就不是能用 `dsh plugin add` 装的插件包**——客户端、发行版和独立工具不走插件机制。剩下 15 条是插件形态：3 条在站内有同名项目（分别在 FSMargoo、omdsh-dev、zenstory-ai 名下），12 条没进索引，可能是刚发布、没声明 `dsh.bundle`，或还没被我们扫到。

## 六条动线

| 你想解决什么 | 去哪一页 | 收录 |
|---|---|---:|
| 系统学 DSH，或看别人怎么拆它 | [教程与长文](/zh-CN/dsharness-guide/resources/02-learn/) | 6 篇教程 + 4 篇长帖 |
| 不想一直开终端 / 想换个形态用 | [第三方客户端](/zh-CN/dsharness-guide/resources/03-clients/) | 8 桌面端 + 7 终端/移动/Web |
| 挑能直接装的插件（工作流、上下文） | [精选插件：工作流与上下文](/zh-CN/dsharness-guide/resources/04-plugins-core/) | 33 条 |
| 补视觉、浏览器、界面、沙箱能力 | [精选插件：界面与执行](/zh-CN/dsharness-guide/resources/05-plugins-ui/) | 23 条 |
| 把 DSH 接进现有系统 | [外部集成](/zh-CN/dsharness-guide/resources/06-integrations/) | 21 条 |
| 开发、审查、修复插件 | [开发与质检工具](/zh-CN/dsharness-guide/resources/07-devtools/) | 18 条 |

## 官方入口先收藏

| 入口 | 地址 |
|---|---|
| 中文官网 | [deepseek.com/harness](https://www.deepseek.com/harness/) |
| 官方桌面客户端下载页 | [deepseek.com/download](https://www.deepseek.com/download/)（Windows x64 与 macOS Apple 芯片） |
| 官方桌面客户端指南（本站整理） | [安装、数据共享、卸载与排错](/dsharness-guide/quickstart/11-desktop-app/) |
| 帮助文档（快速开始、插件开发、架构参考） | [deepseek-harness.github.io](https://deepseek-harness.github.io/deepseek-harness/guide/quickstart) |
| 源码仓库 | [github.com/deepseek-ai/deepseek-harness](https://github.com/deepseek-ai/deepseek-harness) |
| npm 启动包 | [@deepseek-ai/dsh](https://www.npmjs.com/package/@deepseek-ai/dsh) |
| Python SDK | [deepseek-harness-sdk](https://pypi.org/project/deepseek-harness-sdk/) |
| 社区讨论 | [GitHub Discussions](https://github.com/deepseek-ai/deepseek-harness/discussions) / [Discord](https://discord.gg/Ycq5dCaS4) / [X 搜索](https://x.com/search?q=%22DeepSeek%20Harness%22%20OR%20dsh-plugin&src=typed_query&f=live) |

装和配的步骤不用在这里重讲：本站「快速入门」卷已经按官方文档重写过一遍，从 [使用 Web UI](/zh-CN/dsharness-guide/quickstart/01-index/) 到 [配置模型](/zh-CN/dsharness-guide/quickstart/02-providers/) 都有。

## 使用前先说清三件事

- **来源与时效**：底稿抓取自上游 README（另有英文、日文版）。条目的版本号、许可证和风险说明都是上游整理时的快照，动手前以仓库当前状态为准。
- **我们怎么核对的**：只按仓库名精确匹配。对上的条目，L0 是这个仓库的静态体检结论，不等于安全认证；本站没有做沙箱安装和动态监控。
- **链接策略**：站内有的给站内页（可以接着看分类、L0 和评测），站外只链原作者仓库或原文，不放搬运和聚合页。

 > 一句话：这份清单用于"按图找路"，不用于"闭眼安装"。想先判断一个插件是否可靠，回到 [评测方法](/zh-CN/evaluation/) 和 [L0 体检](/zh-CN/l0/) 看口径。
