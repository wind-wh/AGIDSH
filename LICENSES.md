# 许可地图 · AGIDSH

本仓库包含法律属性不同的资产，**分三层授权**，不是一个协议管全部。请按下表判断某个文件能怎么用。

| 层 | 范围 | 协议 | 授权人 |
|---|---|---|---|
| **L1 代码** | `src/**/*.astro` `src/**/*.ts` `src/**/*.tsx` `src/**/*.js` `src/**/*.mjs` `src/**/*.css` `scripts/**` `astro.config.mjs` `package.json` `tsconfig.json` `pnpm-workspace.yaml` `emdash-env.d.ts` | **MIT**（见 [`LICENSE`](LICENSE)） | AGIDSH |
| **L2 原创内容** | `seed/eval*/**` `src/data/**` `public/artifacts/**` `public/dsh/**` `public/start/**` `public/badge/**` `public/og/**` `public/brand/**` `public/llms.txt` `public/ai.txt` `public/robots.txt` `public/tdm-policy.json` `public/.well-known/**` | **CC BY-NC-ND 4.0**（见 [`LICENSE-CC-BY-NC-ND-4.0.txt`](LICENSE-CC-BY-NC-ND-4.0.txt)） | AGIDSH |
| **L3 第三方内容** | `public/dsh/market/index.json` 中各插件的 `description` / `title` 等上游字段、插件封面图、第三方商标与官方文档引用 | **版权归原权利人所有**，仅作事实性索引与评论性引用 | 各上游作者 |

## L1 代码 · MIT

标准 MIT 全文。唯一的例外是根目录原 `LICENSE` 曾标注 `Copyright 2026 Cloudflare Inc.`——那是 EmDash 模板自带的，未反映本仓库实际版权，现已更正为 AGIDSH。第三方组件的归属见 [`NOTICE`](NOTICE)。

## L2 原创内容 · CC BY-NC-ND 4.0

评测报告、评测记实、指南单元、指南站文章、评测产物与截图归档、SEO 文案与元描述、以及站点的机器可读政策文件。

**你可以**：
- 复制、分享、下载、在个人或非商业项目中引用
- 注明出处「来源：AGIDSH（agidsh.com）」并附原文链接

**你不可以**：
- 用于商业目的（含付费榜单、收费报告、内容农场、AI 语料训练）
- 演绎/改编/二次创作（NoDerivatives）
- 去除署名或以暗示许可方背书的方式使用

法律上 CC 的标准署名要求（Section 3(a)）包括：保留版权声明、许可声明、免责声明、URI 指向许可文本、并在合理位置标注改动。

## L3 第三方内容 · 保留原权利

**这一层不由 AGIDSH 授权**，AGIDSH 无权代上游作者授予许可。

### L3.1 插件目录索引

`public/dsh/market/index.json` 是 **DSH 插件目录索引**，收录插件名称、仓库地址、版本号与上游简介。依据华哥 2026-12-29 的认定：

> 全站插件只做了目录索引，不构成分发。

此判断与下列事实一致：仓库**不含**任何被评插件的源代码；`description` 等字段用于说明插件用途；插件详情页明确标注原作者与仓库信息。

**但有一处需要单独标注**：`market/index.json` 中部分插件的 `description` 为上游 README 的**原文（含中英双语）**。这些文本的著作权属上游作者，不适用 CC BY-NC-ND。AGIDSH 在此**仅作目录索引与评论性引用**，并已在上游仓库与详情页保留原作者归属。

如需批量再分发含上游原文的索引文件，请自行核对该插件的许可条款（部分插件为 PolyForm-Noncommercial、MITNC-1.0、Source Available 等非 OSI 开源协议，各自带额外限制）。**评测报告正文中引用上游截图与界面片段作为证据，属于评论性使用**，且评测详情页已标明被评插件、版本与提交号。

### L3.2 评测引用的上游产物

评测过程中记录的终端输出、界面截图与上游文档片段，用于证明评测结论的真实性。此类引用附有来源、版本与提交号，属评论性使用与事实性引用。

### L3.3 第三方商标与官方文档

DeepSeek Harness、DeepSeek、JetBrains Mono 等名称与商标归各自权利人。官方文档引用保留出处。

## 重要提示

- **许可范围以本文件为准**，如与目录中个别文件的来源标注冲突，以本文件的分层说明为准。
- 本仓库代码依赖 EmDash（Cloudflare Inc.，MIT）等第三方组件，其许可与归属见 [`NOTICE`](NOTICE)。
- 商标、专利与外观权利**不在** CC BY-NC-ND 的授权范围内（见该许可 Section 2(b)(2)）。
- 内容层的 CC 授权不改变站点的机器可读权利声明：`robots.txt`、`ai.txt`、`tdm-policy.json` 与响应头 `tdm-reservation: 1` 继续对 AI 训练与语料抓取保留权利。
