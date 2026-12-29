# NOTICE · 第三方组件与归属

本仓库以 MIT 协议发布其代码部分（见 [`LICENSE`](LICENSE)）。本文件列出随仓库分发的第三方组件、素材与权利归属。

## 运行时依赖

| 组件 | 版本 | 许可 | 权利人 |
|---|---|---|---|
| [EmDash](https://github.com/emdash-cms/emdash) | 1.8.0 | MIT | Cloudflare Inc. |
| [em-analytics-hub](https://www.npmjs.com/package/em-analytics-hub) | 0.3.0 | MIT | EmDash 贡献者 |
| [Astro](https://astro.build) | 7.x | MIT | The Astro Contributors |
| [@astrojs/node](https://github.com/withastro/astro/tree/main/packages/integrations/node) | 11.x | MIT | The Astro Contributors |
| [@astrojs/react](https://github.com/withastro/astro/tree/main/packages/integrations/react) | 7.x | MIT | The Astro Contributors |
| [React](https://react.dev) | 19.2.4 | MIT | Meta Platforms, Inc. & affiliates |
| [TypeScript](https://www.typescriptlang.org) | 5.x | Apache-2.0 | Microsoft Corp. |

各依赖的完整许可文本随其 npm 包分发，位于 `node_modules/<pkg>/LICENSE`。

## EmDash 模板遗留

本仓库根目录的 `LICENSE` 曾为 `Copyright 2026 Cloudflare Inc.` 的 MIT 全文，系 EmDash 项目模板自带，未反映本仓库的实际版权归属。现已更正为 AGIDSH，EmDash 自身的许可与归属以本文件为准。

## 字体

`public/fonts/` 下的字体文件依其自身授权条款分发。JetBrains Mono 为 SIL Open Font License 1.1（Copyright 2020 The JetBrains Mono Project Authors）。

## 评测引用的第三方内容

`seed/eval*/**` 与 `public/artifacts/**` 中的评测报告引用了被评插件的界面截图、终端输出与上游文档片段。此类引用：

- 附有被评插件名称、版本号与提交号
- 用于证明评测结论的真实性，属评论性与事实性引用
- 相应著作权归各自上游作者所有

部分被评插件采用非 OSI 开源协议（含 PolyForm-Noncommercial、MITNC-1.0、Source Available 等），各带额外限制条款；评测记录中保留了当时的许可判定快照。**本仓库不因此授予任何超出上游条款的权利**，详见 [`LICENSES.md`](LICENSES.md) 的 L3 层说明。

## 插件目录索引

`public/dsh/market/index.json` 为 DSH 插件目录索引。其中插件名称、仓库地址、版本号与上游简介的著作权归各自作者；AGIDSH 仅作目录索引与评论性引用，并保留原作者归属。

## 商标

DeepSeek Harness、DeepSeek、JetBrains Mono 及文中提及的其他产品名称与商标归各自权利人所有。本项目与相应商标持有人无隶属或背书关系。

## 内容层协议

内容部分（评测报告、记实、指南、文章、评测产物、机器可读政策文件）采用 [CC BY-NC-ND 4.0](LICENSE-CC-BY-NC-ND-4.0.txt)。完整分层说明见 [`LICENSES.md`](LICENSES.md)。
