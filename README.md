<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/agidsh-banner-dark.svg">
  <img src="public/brand/agidsh-banner.svg" alt="AGIDSH.COM — Everything is a Plugin" width="420">
</picture>

<br>

**中文 DeepSeek Harness 上手指南站** —— 教程、装得上、跑得通、踩坑有解、选型有据、评测有证、开发有路

[![AGIDSH](https://img.shields.io/badge/site-agidsh.com-ff6b6b?style=flat-square)](https://www.agidsh.com)
[![code](https://img.shields.io/badge/code-MIT-4ecdc4?style=flat-square)](LICENSE)
[![content](https://img.shields.io/badge/content-CC%20BY--NC--ND%204.0-ffe66d?style=flat-square)](LICENSE-CC-BY-NC-ND-4.0.txt)

[网站](https://www.agidsh.com) · [上手](https://www.agidsh.com/start/) · [排错](https://www.agidsh.com/troubleshooting/) · [插件库](https://www.agidsh.com/plugins/) · [评测](https://www.agidsh.com/evaluation/) · [指南](https://www.agidsh.com/dsharness-guide/) · [版本](https://www.agidsh.com/releases/)

</div>

---

## 这是什么

DeepSeek Harness 的中文生态不缺介绍，缺的是**从装上到写出插件全程有人带**的地方。[agidsh.com](https://www.agidsh.com) 把这条路做成了八个站点，而不是一份插件清单：

| 环节 | 入口 | 解决什么 |
|---|---|---|
| **装** | [/start/](https://www.agidsh.com/start/) | 先选安装方式（桌面端 / Web / 命令行），再跑通第一条消息 |
| **用** | [/dsharness-guide/use/](https://www.agidsh.com/dsharness-guide/use/) | 模式与权限、记忆与 MCP、定时任务、会话导入 |
| **查** | [/troubleshooting/](https://www.agidsh.com/troubleshooting/) | 报错与卡点速查台：26 条实战排错记录，外加终端卡住时的启动分支 |
| **选** | [/plugins/](https://www.agidsh.com/plugins/) | 按手上的活找插件：7 个场景专区，21 个二级类目 |
| **信** | [/evaluation/](https://www.agidsh.com/evaluation/) | TRACE-DSH 实机评测，逐项留证，不做纸上推演 |
| **体检** | [/l0/](https://www.agidsh.com/l0/) · [/l0plus/](https://www.agidsh.com/l0plus/) | 全库静态安全体检与增强体检，不靠人工抽查 |
| **学** | [/play/](https://www.agidsh.com/play/) · [/dsharness-guide/](https://www.agidsh.com/dsharness-guide/) | 玩法拆解、6 条导学路径、36 节互动主题课 |
| **写** | [/dsharness-guide/develop/](https://www.agidsh.com/dsharness-guide/develop/) | 插件开发、运行机制与架构、术语速查 |

外加三件事：

- **[官方版本时间线](https://www.agidsh.com/releases/)** —— 上游发布记录、复评漂移与索引工具
- **[DSH 资讯专题](https://www.agidsh.com/blog/)** —— 版本升级笔记、卸载残留清点、远程连接与 CUA 的边界
- **站内 AI 助手** —— 「小深蓝」悬浮问答与网站全能助手，回答带来源 chip，可追到原文

这个仓库是整站的完整源码。

<img src="docs/images/site-home.png" alt="AGIDSH 首页" width="100%">

---

## 特色一：TRACE-DSH 评测体系

评测不是打分，而是**逐项回答五个问题**。五维 20 项，每项都要有证据支撑：

| 维度 | 问题 |
|---|---|
| **T** · Trust 可信任度 | 能不能放心用？ |
| **R** · Reliability 可靠性 | 能不能稳定用？ |
| **A** · Adaptability 适用性 | 该不该在这个场景用？ |
| **C** · Convention 规范性 | 能不能被理解、维护、复用？ |
| **E** · Effectiveness 有效性 | 用了以后问题真的解决了吗？ |

三条硬规矩：

- **硬门槛封顶** —— 供应链安全或可卸载性不达标，总分直接封顶，不能靠其他维度刷分
- **环境限制记 partial 不记 fail** —— 沙箱跑不通不一定是插件的锅，如实区分
- **单人未双评如实披露** —— 只有一个评测人时，报告里明说

<img src="docs/images/site-plugins.png" alt="AGIDSH 全库插件目录" width="100%">

## 特色二：体检与漂移，而不是一次性结论

评测结论会过期，所以站内还跑着两条自动链路：

- **L0 静态安全体检** —— 全库插件逐个过一遍供应链与权限面，10,977 条结果；L0+ 是加强档
- **复评漂移跟踪** —— 上游版本一更新就标记哪些评测结论可能失效，32 条漂移记录对着 22 条上游版本记录

## 特色三：站内 AI 助手（小深蓝 · 全能助手）

不是套壳聊天窗，是**带检索与来源的站内问答**：

- 11,633 篇多源语料 + 向量索引（评测、指南、记实、上游文档）
- 36 节互动主题课已切进语料：547 篇（每节 1 篇概览 + 511 条可引用事实，带官方出处与核对日期）
- 三条免费模型对话池，前端按可用性路由
- 工具层可直接调站内接口（查版本、查索引、查排错）
- 每条回答带来源 chip 与 AI 徽标，能追回原文出处

---

## 站点规模

| | |
|---|---|
| 全库插件 | 10,977 个 |
| 收录作者 | 746 位 |
| 分类体系 | 21 个二级类目 + 7 个场景专区 |
| 已发布评测 | 32 篇 L1 实机评测，附过程记实与产物归档 |
| 中文指南 | 6 条导学路径 · 36 节互动主题课 |
| 排错条目 | 26 条实战排错记录 |
| 站内语料 | 11,633 篇（向量索引同步更新） |

## 技术栈

```
Astro 7 (SSR)  ·  EmDash CMS 1.8  ·  SQLite (node:sqlite)  ·  Node.js 22+
```

| 能力 | 实现 |
|---|---|
| 渲染 | Astro 7 SSR，Node adapter，整站服务端渲染 |
| 内容 | EmDash CMS（多集合、多语言、修订历史） |
| 存储 | SQLite，`node:sqlite` 直连，无 ORM |
| 样式 | 单皮肤「俏皮野兽派」，Neobrutalist 硬阴影体系 |
| 助手 | Shadow DOM 前端 + `src/lib/xsl/` 检索对话引擎（语料 / 向量 / 工具层） |
| 评测 | `src/lib/eval/score.js` 纯函数，seed 脚本与 node:test 三处共用 |

## 快速开始

```bash
npm install --legacy-peer-deps   # 见下方说明
npm run build                    # 约 3 分钟（2 核 2G 实测 2.5 分钟）
PORT=4321 node ./dist/server/entry.mjs
```

打开 <http://localhost:4321>。开发模式用 `npm run dev`。

> **为什么必须带 `--legacy-peer-deps`**
> `em-analytics-hub@0.3.0` 声明的 peer 是 `emdash@^0.1.0`，而本项目用 `emdash@1.8.0`，npm 的严格解析会直接报 ERESOLVE。
> 项目靠 `postinstall` 的 `scripts/patch-em-analytics-hub.mjs` 补齐 1.8.0 的契约差异（并汉化插件后台），
> 而 postinstall 在解析之后才跑，所以只能用宽松 peer 模式安装。

> **关于 pnpm**
> 仓库里留着一份 `pnpm-workspace.yaml`（含 `minimumReleaseAge`、`allowBuilds` 等供应链加固项），
> 但实际锁文件是 npm 的 `package-lock.json`，`pnpm-lock.yaml` 不入库，
> 那些字段在 npm 下不生效 —— 上面按 npm 走即可。

**需要的凭据**（均不入库）：

```bash
cp .env.example .env          # EMDASH_ENCRYPTION_KEY
# .secrets/credentials.yaml   # 小深蓝模型网关
```

**导入评测数据**：

```bash
npm run eval:init
npm run seed:eval -- --file seed/eval/AGIDSH-E-2026-0010.json --publish
```

## 目录结构

```
src/
├── pages/          路由：首页、插件库、评测页、/start、/play、/releases
├── components/     页面组件（EvalReport、EvalChronicle、HomePage…）
├── lib/eval/       TRACE-DSH 评分纯函数与数据访问
├── lib/xsl/        助手检索与对话引擎（语料、向量、工具层）
├── lib/inspect/    站点核对与自动体检
├── plugins/        站点插件（SEO schema 等）
├── data/           指南单元、评测记实、分类体系、SEO 文案
├── styles/         皮肤与主题
└── utils/          站点工具（taxonomy-data、guide-index、site-stats…）

scripts/            seed 校验、向量构建、语料构建、指标报告、门禁脚本
seed/eval/          评测数据（JSON seed）
public/             静态资源、评测产物归档、插件目录索引
docs/               站点实景图
```

## 常用命令

| 命令 | 作用 |
|---|---|
| `npm run build` | 构建站点 |
| `npm run typecheck` | Astro + TS 类型检查 |
| `npm run check:site` | 站点自检 |
| `npm run validate:taxonomy` | 分类体系校验 |
| `npm run validate:market-index` | 插件索引 format 1 校验（官方解析器） |
| `npm run validate:copy` | 文案硬性约束校验 |
| `npm run validate:publiccopy` | 公开文案约束校验 |
| `npm run validate:playful-ui` | UI 规范门禁 |
| `npm run validate:guide` | 指南一致性校验 |
| `npm run validate:facts` | 评测事实字段校验 |
| `npm run validate:evidence` | 评测证据校验 |

## 许可

本仓库**分三层授权**，使用前请读 [`LICENSES.md`](LICENSES.md)：

| 层 | 范围 | 协议 |
|---|---|---|
| **L1** | `src/`（代码）、`scripts/`、配置文件 | [MIT](LICENSE) |
| **L2** | 评测报告与记实、指南与文章、评测产物、SEO 文案、机器可读政策文件 | [CC BY-NC-ND 4.0](LICENSE-CC-BY-NC-ND-4.0.txt) |
| **L3** | 插件索引中的上游简介、评测引用的上游截图与文档片段 | 版权归原权利人，保留原作者归属 |

第三方组件（EmDash、Astro 等）归属见 [`NOTICE.md`](NOTICE.md)。

**内容层的 CC 授权不改变站点的 AI 权利声明** —— `robots.txt`、`ai.txt`、`tdm-policy.json` 与 `tdm-reservation: 1` 响应头继续对 AI 模型训练与语料抓取保留权利。

## 参与贡献

欢迎 issue 与 PR。改动落在哪一层，决定了它适用哪个协议 —— 详见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

- 提交前建议跑：`npm run typecheck && npm run check:site`
- 文案有硬性约束：**不做选型式推荐**，不写「适合谁」「建议选择」这类壳标签
- 行为准则见 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)
- 安全问题请勿公开披露，见 [`SECURITY.md`](SECURITY.md)（含评测申诉通道）

## 站点

| | |
|---|---|
| 官网 | <https://www.agidsh.com> |
| 备案 | 粤ICP备2026213584号-1 |
| 联系 | sand-li@foxmail.com |

---

<div align="center">
<sub>AGIDSH · Everything is a Plugin</sub>
</div>
