<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/agidsh-banner-dark.svg">
  <img src="public/brand/agidsh-banner.svg" alt="AGIDSH.COM — Everything is a Plugin" width="420">
</picture>

<br>

**A Chinese-language plugin review and directory site for DeepSeek Harness**

[![AGIDSH](https://img.shields.io/badge/site-agidsh.com-ff6b6b?style=flat-square)](https://www.agidsh.com)
[![code](https://img.shields.io/badge/code-MIT-4ecdc4?style=flat-square)](LICENSE)
[![content](https://img.shields.io/badge/content-CC%20BY--NC--ND%204.0-ffe66d?style=flat-square)](LICENSE-CC-BY-NC-ND-4.0.txt)

[Website](https://www.agidsh.com) · [Methodology](https://www.agidsh.com/evaluation/) · [Plugins](https://www.agidsh.com/plugins/) · [Getting started](https://www.agidsh.com/start/) · [Troubleshooting](https://www.agidsh.com/troubleshooting/)

</div>

---

## What is this

The DSH plugin ecosystem lacked a place where Chinese-speaking users could **look things up, trust the answers, and actually follow along**. This repository is the complete source of [agidsh.com](https://www.agidsh.com):

- **Plugin directory** — the full catalog, organized into 21 secondary categories plus 7 cross-cutting scenario zones
- **Hands-on reviews** — every plugin is really installed and really run; the process and its artifacts are recorded, nothing is guessed from a README
- **Chinese guides & troubleshooting** — usage and troubleshooting docs written for Chinese readers
- **The "小深蓝" assistant** — an on-site AI guide for the whole catalog

<img src="docs/images/site-home.png" alt="AGIDSH home page" width="100%">

## Highlight: the TRACE-DSH rubric

A review is not a score — it answers five questions, one item at a time. Five dimensions, 20 items, every item backed by evidence:

| Dimension | Question |
|---|---|
| **T** · Trust | Can I trust it? |
| **R** · Reliability | Does it work reliably? |
| **A** · Adaptability | Is it the right fit? |
| **C** · Convention | Can it be understood and maintained? |
| **E** · Effectiveness | Does it actually solve the problem? |

Three hard rules:

- **Gate capping** — if supply-chain safety or uninstallability fails, the total is capped; other dimensions cannot compensate
- **Environment limits are `partial`, not `fail`** — a sandbox that cannot run it is not automatically the plugin's fault
- **Single-reviewer disclosure** — when only one person evaluated it, the report says so

### Scale

| | |
|---|---|
| Plugins indexed | 10,977 |
| Taxonomy | 21 secondary categories + 7 scenario zones |
| Published reviews | 30+ hands-on L1 evaluations, with process chronicles and artifact archives |
| Chinese guides | 6 learning paths · 36 interactive lessons |
| Troubleshooting entries | 26 field-tested records |

<img src="docs/images/site-plugins.png" alt="AGIDSH full plugin directory" width="100%">

## Stack

```
Astro 7 (SSR)  ·  EmDash CMS 1.8  ·  SQLite (node:sqlite)  ·  Node.js 22+
```

| Capability | Implementation |
|---|---|
| Rendering | Astro 7 SSR, Node adapter |
| Content | EmDash CMS (5 collections, i18n, revision history) |
| Storage | SQLite via `node:sqlite`, no ORM |
| Styling | Single skin — "playful neobrutalist", hard-shadow system |
| Assistant | Shadow DOM frontend + `src/lib/xsl/` retrieval & chat engine |
| Evaluation | `src/lib/eval/score.js` pure functions, shared by seed scripts and node:test |

## Quick start

```bash
npm install
npm run build          # ~7 minutes
PORT=4321 node ./dist/server/entry.mjs
```

Open <http://localhost:4321>. Use `npm run dev` for development mode.

**Credentials** (never committed):

```bash
cp .env.example .env          # EMDASH_ENCRYPTION_KEY
# .secrets/credentials.yaml   # model gateway for 小深蓝
```

**Import evaluation data**:

```bash
npm run eval:init
npm run seed:eval -- --file seed/eval/AGIDSH-E-2026-0010.json --publish
```

## Layout

```
src/
├── pages/          routes: home, plugin library, reviews, /start, /picks
├── components/     page components (EvalReport, EvalChronicle, HomePage…)
├── lib/eval/       TRACE-DSH scoring functions and data access
├── lib/xsl/        小深蓝 retrieval and chat engine
├── data/           guide units, evaluation chronicles, SEO copy
├── styles/         skin and theme
└── utils/          site utilities (taxonomy-data, guide-index…)

scripts/            seed validation, vector build, metrics reports, gates
seed/eval/          evaluation data (JSON seed)
public/             static assets, artifact archive, plugin directory index
```

## Common commands

| Command | Purpose |
|---|---|
| `npm run build` | Build the site |
| `npm run typecheck` | Astro + TS type check |
| `npm run check:site` | Site self-check |
| `npm run validate:taxonomy` | Taxonomy validation |
| `npm run validate:market-index` | Plugin index format 1 validation (official parser) |
| `npm run validate:copy` | Editorial constraint validation |
| `npm run validate:playful-ui` | UI guideline gate |
| `npm run validate:guide` | Guide consistency validation |

## License

This repository is licensed **in three layers** — read [`LICENSES.md`](LICENSES.md) first:

| Layer | Scope | License |
|---|---|---|
| **L1** | `src/` (code), `scripts/`, config files | [MIT](LICENSE) |
| **L2** | Review reports and chronicles, guides and articles, evaluation artifacts, SEO copy, machine-readable policy files | [CC BY-NC-ND 4.0](LICENSE-CC-BY-NC-ND-4.0.txt) |
| **L3** | Upstream descriptions in the plugin index, upstream screenshots and doc excerpts cited in reviews | Copyright of their respective owners, attribution preserved |

Third-party components (EmDash, Astro, React, …): [`NOTICE.md`](NOTICE.md).

**The CC license on the content layer does not change the site's AI rights notices** — `robots.txt`, `ai.txt`, `tdm-policy.json` and the `tdm-reservation: 1` response header continue to reserve rights against AI model training and corpus mining.

## Contributing

Issues and PRs are welcome. Which layer your change lands in determines which license applies — see [`CONTRIBUTING.md`](CONTRIBUTING.md).

- Before submitting: `npm run typecheck && npm run check:site`
- Editorial constraints: **no prescriptive recommendations**, no shell phrases like "who should use this" or "recommended pick"
- [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)
- Do not disclose security issues publicly — see [`SECURITY.md`](SECURITY.md) (includes the review appeal channel)

## Site

| | |
|---|---|
| Live site | <https://www.agidsh.com> |
| Filing | 粤ICP备2026213584号-1 |
| Contact | sand-li@foxmail.com |

---

<div align="center">
<sub>AGIDSH · Everything is a Plugin</sub>
</div>
