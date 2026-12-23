# 教程与长文

**清单里最值钱的不是插件，是 6 份把 DSH 拆开讲的中文资料，和 4 篇带一手背景的长帖。想少走弯路，先从这页挑一篇。**

## 先看哪一篇

| 你的情况 | 看这个 | 为什么 |
|---|---|---|
| 从零开始跟着做一遍 | [DeepSeek Harness 从零到一](https://yanhua1010.github.io/dsh-harness-tutorial/) | 教程站：原理、源码拆解、8 个 Demo 和一个 mini-harness 教学项目 |
| 想知道默认配置长什么样 | [《从开机到拆开》电子书](https://github.com/alchaincyf/deepseek-harness-orange-book) | 中文实测电子书，有 PDF / EPUB / HTML，收录完整系统提示词、129 行默认启动清单和三份原始会话日志 |
| 只想知道核心机制 | [《解剖 DeepSeek Harness》](https://xueai.app/slides/learn.html#dsh-1.html) | 交互式源码专题：会话、上下文、工具、沙箱、Code Mode、Subagent |
| 写插件，想从作者视角理解框架 | [Cordis 在做什么](https://blog.antinomie.org) | 从插件作者视角讲 Cordis 心智模型，以及复杂度如何转移到系统内部 |
| 想要一本系统手册 | [《DeepSeek Harness 白皮书》](https://github.com/Electricitysheep/dsh-handbook) | 14 章：安装、插件开发、安全与成本；中英双语，可在线看或下载 PDF，附可运行示例 |
| 想读一个能跑的最小实现 | [NanoCordis](https://github.com/SheltonLiu-N/nano-cordis) | 约 1,600 行 TypeScript 重建 Cordis 插件框架与 DSH 形态的 Agent Runtime |

## 六份教程，各自对应的内容

**DeepSeek Harness 从零到一**（教程站）
中文，含原理、源码拆解、8 个 Demo 和 `mini-harness` 教学项目。想"先跑起来再理解"的人从这开始。不在本站索引里（不是插件包）。

**《DeepSeek Harness：从开机到拆开》**（橙色电子书）
中文实测电子书，提供 PDF、EPUB 和 HTML 三种格式。卖点是"原始材料"：完整系统提示词、129 行默认启动清单、三份原始会话日志。想研究 DSH 默认行为长什么样，直接翻它。不在本站索引里。

**《解剖 DeepSeek Harness》**（交互式源码专题）
在线幻灯片形式，按机制拆：会话、上下文、工具、沙箱、Code Mode、Subagent。用于通勤或碎片时间过一遍。不在本站索引里。

**Cordis 在做什么：从 DeepSeek Harness 看**（架构短文）
中文博客，从插件作者视角解释 Cordis 的心智模型，讨论"复杂度如何转移到系统内部"。读完再去写插件，会少很多"为什么要这样"的困惑。

**《DeepSeek Harness 白皮书》**（中英双语手册）
14 章覆盖安装、插件开发、安全与成本，提供在线阅读、PDF 和可运行示例；内容采用 CC BY-NC-SA 4.0，基于 `0.1.0-rc.6`。本站已收录：[站内页](/zh-CN/plugins/electricitysheep-dsh-handbook/)，L0 结论为**注意**——点进详情页看具体原因。

**NanoCordis**（可运行的教学实现）
用约 1,600 行 TypeScript 重建 Cordis 插件框架与 DSH 形态的 Agent Runtime；MIT、npm `0.1.0`、95 项测试。默认用 Fake Model，无需 Key；Bash 工具仍需人工批准；真实模型凭据只从环境变量读取。本站已收录：[站内页](/zh-CN/plugins/sheltonliu-n-nano-cordis/)，L0 **通过**。

## 四篇社区长帖：一线视角

以下四篇是清单挑出来的"有一手背景或完整论述"的公开长帖，可在读完教程后参考，补官方文档没写的上下文。

| 长帖 | 作者与背景 | 讲了什么 |
|---|---|---|
| [从早期参与者视角理解 DSH](https://x.com/jiayuan_jy/status/2087911060154314963) | Jiayuan (JY) Zhang；自述提前一个月获得仓库访问权限 | 把 DSH 同时看作可运行的 Coding Agent 和 Agent 开发框架；用"乐高汽车"解释一切皆插件，谈 Runtime 自扩展、自进化软件雏形与函数式特征 |
| [从 Agent Runtime / Agent OS 视角理解 DSH](https://x.com/anion_ex/status/2087910193783025853) | Anionex；内测参与者、插件作者 | 从模型、工具、策略、存储、上下文、界面、Loop 的可组合性讲 DSH，以及 Agent 对运行时的有限观察与自扩展 |
| [玩了一夜 DeepSeek Harness，我发现它在用《我的世界》的方式干掉 Claude Code](https://www.pingwest.com/a/316436) | 品玩；发布首夜的媒体观察 | 用《我的世界》的原版、Mod、CurseForge、整合包类比本体、插件、目录、发行版，并记录首夜的兼容性与安全争议 |
| [从源码对照 DSH 与 Codex：声明式插件 vs 可替换 Agent Loop](https://x.com/grapeot/status/2088019011561005382) | 鸭哥；读完源码后与 Codex 逐行对照，展开文见 [yage.ai](https://yage.ai/share/dsh-deep-analysis-20260813.html) | 把 Codex 的声明式插件与 DSH 的命令式进程内插件对比；认为日常写代码未必需要 Cordis 的复杂度，但 Agent Loop 本身可热替换是结构性优势 |

## 读完接着看本站哪一卷

| 你读的内容 | 接着看 |
|---|---|
| 从零到一、橙色电子书 | [快速入门](/zh-CN/dsharness-guide/quickstart/01-index/)：安装、配置模型、代理、Python SDK |
| Cordis 在做什么、NanoCordis | [上手开发](/zh-CN/dsharness-guide/development/01-index/) + [Cordis：可逆效应](/zh-CN/dsharness-guide/reference/03-cordis/) |
| 白皮书 | [实战深入](/zh-CN/dsharness-guide/reference/01-index/)：生命周期、能力 seam、工具流水线 |
| "一切皆插件"的讨论 | [印象](/zh-CN/dsharness-guide/impression/01-index/)：为什么 DSH 长成这样 |

## 注意时效

第三方教程的基线各不相同：白皮书明确基于 `0.1.0-rc.6`，其余几份也大多出自预览版时期。**DSH 预览版迭代很快，教程里的命令、路径和截图可能已过时**——以官方文档和本站快速入门为准。
