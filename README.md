<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/agidsh-banner-dark.svg">
  <img src="public/brand/agidsh-banner.svg" alt="AGIDSH.COM — Everything is a Plugin" width="420">
</picture>

<br>

**面向 DeepSeek Harness 的中文插件评测与导航站点**

[![AGIDSH](https://img.shields.io/badge/site-agidsh.com-ff6b6b?style=flat-square)](https://www.agidsh.com)
[![code](https://img.shields.io/badge/code-MIT-4ecdc4?style=flat-square)](LICENSE)
[![content](https://img.shields.io/badge/content-CC%20BY--NC--ND%204.0-ffe66d?style=flat-square)](LICENSE-CC-BY-NC-ND-4.0.txt)

[网站](https://www.agidsh.com) · [评测方法](https://www.agidsh.com/evaluation/) · [插件库](https://www.agidsh.com/plugins/) · [上手指南](https://www.agidsh.com/start/) · [排错手册](https://www.agidsh.com/troubleshooting/)

</div>

---

## 这是什么

DeepSeek Harness（DSH）的插件生态在中文世界缺一个**能查、能信、能照着做**的地方。这个仓库是 [agidsh.com](https://www.agidsh.com) 的完整源码，包含：

- **插件目录** —— 全库插件索引，按 21 个二级类目归类，另有 7 个跨类目场景专区
- **实机评测** —— 每个插件真装真跑，记录过程与产物，不做纸上推演
- **中文指南与排错手册** —— 面向中文用户的使用与排障文档
- **「小深蓝」助手** —— 站内 AI 导览问答

<img src="docs/images/site-home.png" alt="AGIDSH 首页" width="100%">


## 特色：TRACE-DSH 评测体系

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

### 站点规模

| | |
|---|---|
| 全库插件 | 10,977 个 |
| 分类体系 | 21 个二级类目 + 7 个场景专区 |
| 已发布评测 | 30+ 篇 L1 实机评测，附过程记实与产物归档 |
| 中文指南 | 6 条导学路径 · 36 节互动主题课 |
| 排错条目 | 26 条实战排错记录 |

<img src="docs/images/site-plugins.png" alt="AGIDSH 全库插件目录" width="100%">


## 技术栈

```
Astro 7 (SSR)  ·  EmDash CMS 1.8  ·  SQLite (node:sqlite)  ·  Node.js 22+
```

| 能力 | 实现 |
|---|---|
| 渲染 | Astro 7 SSR，Node adapter |
| 内容 | EmDash CMS（5 个集合、多语言、修订历史） |
| 存储 | SQLite，`node:sqlite` 直连，无 ORM |
| 样式 | 单皮肤「俏皮野兽派」，Neobrutalist 硬阴影体系 |
| 助手 |  Shadow DOM 前端 + `src/lib/xsl/` 检索对话引擎 |
| 评测 | `src/lib/eval/score.js` 纯函数，seed 脚本与 node:test 三处共用 |

## 快速开始

```bash
npm install
npm run build          # 约 7 分钟
PORT=4321 node ./dist/server/entry.mjs
```

打开 <http://localhost:4321>。开发模式用 `npm run dev`。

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
├── pages/          路由：首页、插件库、评测页、/start、/picks
├── components/     页面组件（EvalReport、EvalChronicle、HomePage…）
├── lib/eval/       TRACE-DSH 评分纯函数与数据访问
├── lib/xsl/        小深蓝检索与对话引擎
├── data/           指南单元、评测记实、SEO 文案
├── styles/         皮肤与主题
└── utils/          站点工具（taxonomy-data、guide-index…）

scripts/            seed 校验、向量构建、指标报告、门禁脚本
seed/eval/          评测数据（JSON seed）
public/             静态资源、评测产物归档、插件目录索引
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
| `npm run validate:playful-ui` | UI 规范门禁 |
| `npm run validate:guide` | 指南一致性校验 |

## 许可

本仓库**分三层授权**，使用前请读 [`LICENSES.md`](LICENSES.md)：

| 层 | 范围 | 协议 |
|---|---|---|
| **L1** | `src/`（代码）、`scripts/`、配置文件 | [MIT](LICENSE) |
| **L2** | 评测报告与记实、指南与文章、评测产物、SEO 文案、机器可读政策文件 | [CC BY-NC-ND 4.0](LICENSE-CC-BY-NC-ND-4.0.txt) |
| **L3** | 插件索引中的上游简介、评测引用的上游截图与文档片段 | 版权归原权利人，保留原作者归属 |

第三方组件（EmDash、Astro、React 等）归属见 [`NOTICE.md`](NOTICE.md)。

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
