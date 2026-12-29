# 贡献指南

感谢你愿意参与 AGIDSH。本仓库同时包含代码与原创内容，两者的协议不同，提交前请确认你的改动落在哪一层。

## 开工前

```bash
npm install
npm run build
```

本地需要 `.env`（`EMDASH_ENCRYPTION_KEY`）与 `.secrets/credentials.yaml`，两者均不入库。示例见 `.env.example`。

## 分层与协议

| 层 | 范围 | 协议 |
|---|---|---|
| L1 代码 | `src/**/*.astro|ts|tsx|js|mjs|css`、`scripts/`、配置文件 | MIT |
| L2 原创内容 | `seed/eval*/**`、`src/data/**`、`public/artifacts/**`、SEO 文案、机器可读政策文件 | CC BY-NC-ND 4.0 |
| L3 第三方内容 | 插件目录索引中的上游简介、评测引用的上游截图与文档片段 | 版权归原权利人 |

完整说明见 [`LICENSES.md`](LICENSES.md)。

**你的提交默认以 L1（MIT）授权**，除非改动落在 L2 内容层。若改动涉及评测报告、指南文案等 L2 内容，请在 PR 描述中注明，并确认你对该内容拥有相应权利。

## 不要做的事

- **不要引入未标注来源的第三方内容。** 引用上游文档、截图、简介时，保留原作者、版本与出处。
- **不要修改 `node_modules`**。EmDash 的扩展应通过 `page:metadata` hook 等官方机制实现；确需打补丁的，参见 `scripts/patch-em-analytics-hub.mjs` 的既有做法。
- **不要提交密钥、凭据、数据库与上传文件。** 已在 `.gitignore` 中排除，提交前请自查 `git status`。
- **不要改动内容层的机器可读权利声明**（`robots.txt`、`ai.txt`、`tdm-policy.json`）而不同步更新 `LICENSES.md`。

## 提交前自检

```bash
npm run typecheck
npm run validate:taxonomy
npm run validate:curation
npm run validate:copy
npm run validate:playful-ui
npm run check:site
```

部分校验脚本在缺少特定 seed 文件时会失败，这是已知基线（见 [`ACCEPTANCE.md`](ACCEPTANCE.md)），不是你的改动引入的问题。

文案有硬性约束：**不做选型式推荐**，不写「适合谁」「建议选择」「一句话总结」这类壳标签。详见 `.workbuddy/skills/agidsh-plugin-eval/` 与 `scripts/copy-rules.mjs`。

## 提交信息

沿用仓库现有风格：`V<版本号>: <一句话说明>`，例如：

```
V1.63.0: 修复插件页 canonical 重复输出
```

## PR 流程

1. 从 `master` 切出分支
2. 保持改动聚焦，一个 PR 一件事
3. 在描述中写明改了什么、为什么、怎么验证的
4. 附上验证截图（涉及 UI 时）

## 行为准则

参与即表示同意 [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)。
