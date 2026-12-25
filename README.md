# AGIDSH · 从这里玩转 DeepSeek Harness

AGIDSH（agidsh.com）是面向 DeepSeek Harness（DSH）的中文插件评测与导航站点：收录 DSH 插件/技能，按 TRACE-DSH 评测体系做真实 L1 实机评测，并提供「小深蓝」AI 导览助手、指南与文章、榜单及评测过程记实。

> 本仓库为站点源码备份（私有仓库）。运行数据库 `data.db`、凭据 `.secrets/`、上传文件 `uploads/` 等不入库。

## 技术栈

- Astro 7（SSR，`@astrojs/node`）+ EmDash CMS + SQLite（`node:sqlite`）
- Node.js 22；双皮肤设计，默认「俏皮野兽派」，可切换「Blueprint」（`src/styles/theme-playful.css`、`src/styles/theme-blueprint.css`）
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

| 路径 | 说明 |
|---|---|
| `src/pages/` | 首页、插件库、评测详情/独立页、`/start`、`/picks` 等路由 |
| `src/components/` | 页面组件（`EvalReport`、`EvalChronicle`、`HomePage` 等） |
| `src/lib/eval/` | TRACE-DSH 评分纯函数与数据访问 |
| `src/lib/xsl/` | 小深蓝检索/对话引擎与存储 |
| `src/data/` | 过程记实 `eval-chronicles.ts`、产物登记 `eval-artifacts.ts` 等 |
| `seed/eval/` | 已上线评测数据（JSON seed） |
| `public/artifacts/` | 评测产物与截图归档 |
| `public/assets/` | 小深蓝前端脚本、图片等静态资源 |
| `scripts/` | seed 校验、向量构建、指标报告脚本 |

## 评测体系

TRACE-DSH v1.0：五维 20 项（T/R/A/C/E），硬门槛封顶，单人未双评如实披露。评测流程与发布脚本见工作区 `.workbuddy/skills/agidsh-plugin-eval/`。

## 许可

见 `LICENSE`。
