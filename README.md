# AGIDSH · 从这里玩转 DeepSeek Harness

AGIDSH（[agidsh.com](https://www.agidsh.com)）是面向 DeepSeek Harness（DSH）的中文插件评测与导航站点：收录 DSH 插件/技能，按 TRACE-DSH 评测体系做真实 L1 实机评测，并提供「小深蓝」AI 导览助手、指南与文章、榜单及评测过程记实。

> 运行数据库 `data.db`、凭据 `.secrets/`、上传文件 `uploads/` 等不入库。

## 许可

本仓库**分三层授权**，使用前请先读 [`LICENSES.md`](LICENSES.md)：

| 层 | 范围 | 协议 |
|---|---|---|
| **代码** | `src/`（代码部分）、`scripts/`、配置文件 | **MIT**（[`LICENSE`](LICENSE)） |
| **原创内容** | 评测报告与记实、指南与文章、评测产物、SEO 文案、机器可读政策文件 | **CC BY-NC-ND 4.0**（[`LICENSE-CC-BY-NC-ND-4.0.txt`](LICENSE-CC-BY-NC-ND-4.0.txt)） |
| **第三方内容** | 插件目录索引中的上游简介、评测引用的上游截图与文档片段 | 版权归原权利人，保留原作者归属 |

第三方组件归属见 [`NOTICE`](NOTICE)。

## 技术栈

- Astro 7（SSR，`@astrojs/node`）+ EmDash CMS + SQLite（`node:sqlite`）
- Node.js 22+（开发使用 24.22.3）
- 小深蓝助手：`public/assets/xsl-assistant.js`（Shadow DOM）+ `src/lib/xsl/*` + `/api/chat` 等
- TRACE-DSH：`src/lib/eval/score.js`（五维 20 项 / 封顶 / 等级）、`seed/eval/*.json`、`scripts/seed-eval.mjs`

## 本地启动

```bash
npm install
npm run build        # 约 2m25s
PORT=4321 node ./dist/server/entry.mjs
# 开发模式：npm run dev
```

评测表与数据：

```bash
npm run eval:init
npm run seed:eval -- --file seed/eval/AGIDSH-E-2026-0010.json --publish
```

本地需要的凭据（不入库）：

- `.secrets/credentials.yaml`（小深蓝模型网关等）
- `.env`（`EMDASH_ENCRYPTION_KEY` 等）

## 目录

| 路径 | 说明 | 层 |
|---|---|---|
| `src/pages/` | 首页、插件库、评测详情/独立页、`/start`、`/picks` 等路由 | L1 |
| `src/components/` | 页面组件（`EvalReport`、`EvalChronicle`、`HomePage` 等） | L1 |
| `src/lib/eval/` | TRACE-DSH 评分纯函数与数据访问 | L1 |
| `src/lib/xsl/` | 小深蓝检索/对话引擎与存储 | L1 |
| `src/data/` | 过程记实 `eval-chronicles.ts`、产物登记 `eval-artifacts.ts`、指南单元、SEO 文案等 | L1 + L2 |
| `seed/eval/` | 已上线评测数据（JSON seed） | L2 |
| `public/artifacts/` | 评测产物与截图归档 | L2（含 L3 引用） |
| `public/dsh/` | DSH 插件目录索引（上游简介属 L3） | L2 / L3 |
| `public/assets/` | 小深蓝前端脚本、图片等静态资源 | L1 / L2 |
| `scripts/` | seed 校验、向量构建、指标报告脚本 | L1 |

## 评测体系

TRACE-DSH v1.0：五维 20 项（T/R/A/C/E），硬门槛封顶，单人未双评如实披露。评测流程与发布脚本见工作区 `.workbuddy/skills/agidsh-plugin-eval/`。

## 站点内容的使用

内容层采用 CC BY-NC-ND 4.0：可复制分享、非商业使用，注明「来源：AGIDSH（agidsh.com）」并附原文链接；不可商用、不可改编演绎、不可去除署名。

站点的机器可读权利声明（`public/robots.txt`、`public/ai.txt`、`public/tdm-policy.json`、响应头 `tdm-reservation: 1`）**继续有效**：即便内容层以 CC 授权对外，AI 模型训练与语料抓取仍保留权利，不在授权范围内。

## 参与贡献

欢迎提交 issue 与 PR。贡献前请读 [`CONTRIBUTING.md`](CONTRIBUTING.md) 与 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)。发现安全问题请勿公开披露，参见 [`SECURITY.md`](SECURITY.md)。

## 备案

粤ICP备2026213584号-1
