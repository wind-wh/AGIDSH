# 项目 Agent 入口

## 开工必读
- AGENTS.md
- ACCEPTANCE.md
- .agent/state.md
- .agent/decisions.md

## 命令
- 全量检查: `node scripts/verify.mjs check`
- 运行时冒烟: `node scripts/verify.mjs smoke`（先起带 --remote-debugging-port=9222 的浏览器，由 agent 负责）
- 随机探索: `node scripts/verify.mjs explore`
- 单项: `npm run validate:copy` · `validate:publiccopy` · `validate:guide` · `validate:facts` · `test:guide` · `validate:start` · `validate:trouble` · `validate:curation` · `validate:evidence` · `test:eval`
- 构建: `npm run build`（约 2 分半；改过 `src/` 必跑）
- 本机站点自检: `BASE=http://127.0.0.1:4321 npm run check:site`（需本机 4321 在跑）

## 禁区
- 双皮肤分工不能合并：`data-theme` 定布局骨架、`data-skin` 定视觉；视觉改动只进 `theme-playful.css` 或 `theme-blueprint.css` 并带选择器前缀，不动骨架。
- 公开文案不写选型/人群/评价词（`validate:copy` 拦），不写编辑施工词（批次、Wave、来源清单、核对方法、重排版；`validate:publiccopy` 拦）；遇红改文案，不放宽词表。
- 评测只写事实六字段（价格/网络/隐私/残留/版本区间/3 条失败），不写结论与「适合谁」（`validate:facts` 拦）。
- 指南是固定集合：36 个课件 + 6 个 hub + 1 个总览 = 43 个地址；增删一条要同步 `src/data/guide/registry.ts`、`legacy-redirects.ts` 与 `scripts/validate-guide.mjs`。旧地址只保留 301/410，不许改回 200。
- 不手改 `dist/`、`data.db`、`uploads/`、`.env`、`.secrets/`、`.mcp.json`；不把 `.bak*`、日志、`evidence/` 提交进仓库。
- 站点是 `output: "server"` 整站服务端渲染，不给页面加 `getStaticPaths()`。

## 收尾自查
- 同一事实会同时写在代码、文案、文档、测试、配置、对外说明里，还有并列的同类（其他入口、变体、手机、两套皮肤）：先列全，一起改。
- 「把 A 换成 X」以 A 为参照搜全仓库，X 要与 A 处处一致，名字和入口也跟着走。
- 改完按改动前的说法再搜一遍：数量、列举、「暂无 / 只有 / 做不到」都可能已经变假。
- 本机 4321 若是旧进程，先重启或重构建后再对着它复核，别把旧页面当本轮结果。
