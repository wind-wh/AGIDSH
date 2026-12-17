# 和 Claude Code、Codex 有什么不同

**三者都跑同一个循环，差别不在循环里，而在"循环周围怎么组织"——所以不是谁更强，是三者在优化不同的问题。**

## 先看共同点，别急着比功能

Claude Code、Codex、DeepSeek Harness 的底层结构几乎一样：

```
用户 → Agent Loop → 模型决定下一步动作 → 调用工具 → 拿到结果 → 继续决策
```

三家的官方文档都承认这一点：

- Claude 官方把运行机制描述为「Claude Code 所用的自主 Agent Loop」
- OpenAI 把 Agent Loop 定义为 Codex Harness 的核心，是 CLI、Cloud、IDE 背后的执行逻辑
- DSH 的核心同样包含 Agent、Agent Loop、Session、系统提示词、Tool 和 LLM——只是把它们进一步拆成了 Cordis 插件

所以**只做功能对比，你会得到一张"大家都有"的表格**：都有工具、都有沙箱、都有权限、都有子代理。这张表没什么用。

真正有意思的问题只有一个：**这套循环的周围，应该怎样组织。**

## 一个能立刻分出差异的问题

问：**整个系统里，最稳定、最重要的那个"中心"是什么？**

答案就是设计哲学。

| | 中心是什么 | 一句话概括 |
|---|---|---|
| **Claude Code** | 一只能力极强的 Agent | 怎样把一个 Agent 做得更强、更好用 |
| **Codex** | Agent + 执行边界 | 怎样让 Agent 在真实计算环境里安全、自主地工作 |
| **DSHarness** | 可组合的 Runtime | 怎样构建一个能自由组合各种 Agent 能力的运行时 |

DSH 的特殊之处用一句话说就是：**它的中心不再是一只 Agent——连 Agent Loop 本身都只是一个可替换的实现。**

## 三家各自的做法

### Claude Code：把一个 Agent 做到极致

它的思路很像"增强一个聪明人"。想象你有一个非常强的工程师，希望他干得更好，你会给他什么：

| 聪明的工程师需要 | Claude Code 给什么 |
|---|---|
| 更完整的项目资料 | `CLAUDE.md` |
| 成熟的工作经验 | Skills |
| 外部工具 | MCP |
| 可以请教的专家 | Subagents |
| 确定性自动化 | Hooks |
| 明确的权限制度 | Permissions |

这些能力全部围绕当前这条工作循环服务。所以它自然形成 **Agent-centric（以 Agent 为中心）** 的架构。

一个值得留意的判断：**Skill 正在把"能力"从代码模块变成经验包。** 过去要做"自动 Code Review"得写程序；现在只需要给一套稳定方法——先看 diff、查 API 兼容性、查安全问题、查测试覆盖、按固定格式输出。这类东西本质是知识 + 流程 + 指令。

### Codex：让 Agent 安全进入真实计算环境

Agent 变危险，是从"能说"变成"能做"开始的：能改文件、能跑 shell、能装软件、能连网、能读凭据。

Codex 的答案是两个词，而且这两个词的区别非常关键：

- **Sandbox** 定义技术上做得到什么（能写哪些路径、能不能联网、哪些区域受保护）
- **Approval** 定义当前被允许做什么（什么时候必须停下来问人）

它的安全思路是"能力最小化"：**不是给满权限再叮嘱模型小心，而是默认处在受限环境，低风险动作直接放行，越界动作交给人或策略判断。**

所以 Codex 是 **Execution-centric（以执行为中心）**。

### DeepSeek Harness：把问题提到"Runtime 怎么组成"

DSH 一开始就把自己命名为 Harness，并且直接提出 **Everything is a Plugin**。

这不是普通的插件系统。传统插件架构是"稳定核心 + 扩展插件"，而 DSH 里**核心本身也被拆了**。官方文档的原话很直接：

> There is no privileged core to patch.

系统通过插件向共享 Context 提供 Service、Typed Event 和可逆 Effect，Agent Loop 本身也只是默认驱动实现。

它优化的是**组合自由度**：假设未来 Agent 运行时不会只有一种形态——

| 未来可能的形态 | 需要的循环 |
|---|---|
| Coding Agent | React Loop |
| 企业工作流 Agent | Workflow + Agent |
| 长跑型 Agent | Goal + Schedule + 后台任务 |

DSH 不希望 Agent Loop 成为永远不可变的核心。这是很典型的"平台架构师"思路。

## 一张表看清三种哲学

| 维度 | Claude Code | Codex | DSHarness |
|---|---|---|---|
| 中心 | Claude Agent | Agent + 执行运行时 | 组合运行时 |
| 主要优化目标 | Agent 能力与体验 | 安全自主执行 | 能力可组合性 |
| Agent Loop | 明确的核心 | 明确的核心 | 可替换的插件 |
| Context | 强调体验与自动管理 | 强调有界上下文 | Context 服务 + 插件 |
| Tool | 内置 + MCP | Tool + MCP + Apps | 工具注册表 + seam |
| Skill | 核心扩展方式之一 | 正在成为重要方式 | 独立的能力 |
| 子代理 | 独立 Context 执行 | 向多 Agent 扩展 | Provider 化的能力 |
| Hook | 非常丰富 | 运行时扩展机制 | 事件 / waterfall |
| 会话 | 持续会话 | Agent 运行状态 | 事件溯源的会话日志 |
| 沙箱 | 编码环境 | 非常核心 | 可替换的能力 |
| 权限 | 丰富规则 | 沙箱 + 审批 + 策略 | 交互 / 策略插件 |
| **架构倾向** | **Agent-centric** | **Execution-centric** | **Runtime-centric** |

这张表最重要的不是功能列，是最后一行。

## 自由度的代价，也得说

DSH 不是没有缺点，而且缺点和它的优点同源：

**要理解的东西更多。** Claude Code 大致需要理解 Agent + Skill + Hook；DSH 要理解 Cordis、Context、Service、Provider、Consumer、Effect、Event、Waterfall、Bundle、Profile、Patch、Scope……

这就是常见的现象：**运行时很优雅，使用者的理解成本很高。** 它在解决平台级的组合问题，而这种复杂度不一定适合所有 Agent 产品。

另一个要警惕的规律：软件行业反复发生"大家试图做万能平台，最后变成平台能力很丰富、但产品体验很弱"。**一个支持 100 种配置的灵活平台，未必比"只把一件事做好"更有价值。**

## 所以该怎么选

问"哪个设计最好"是问错了题。看你的目标：

| 你要做的事 | 更值得参考的 |
|---|---|
| 做体验极好的专业 Agent（一个主 Agent 完成复杂工作） | Claude Code 的思路：强模型 + 高质量上下文 + 少而强的工具 + Skills + 子代理 + Hooks |
| Agent 要大量操作真实系统（改代码、动数据库、碰生产接口） | Codex 的思路：沙箱、审批、网络策略、凭据边界、执行轨迹、遥测 |
| 做 Agent 平台（不同模型、工具、沙箱、循环要共存） | DSH 的组合运行时思路——那些看起来很重的抽象开始变得合理 |

还有一个更根本的分叉：**Product First 还是 Platform First。** 先解决一个真实问题、在不断解决中抽象；还是先建通用运行时、在组合之上做产品。Claude Code 是前者，DSH 是后者，Codex 居中——它产品起家，长出了平台。

三条路线正在互相吸收，所以这个划分会越来越模糊。**别把它当结论，当坐标。**

## 下一步

- 想看 DSH 能干什么、实际上有什么短板 → **能做什么，以及真实的短板**
- 想理解它的核心机制 → **为什么一切皆插件**
- 想直接上手 → **三分钟跑起来**
