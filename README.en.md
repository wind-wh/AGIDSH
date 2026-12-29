<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/agidsh-banner-dark.svg">
  <img src="public/brand/agidsh-banner.svg" alt="AGIDSH.COM — Everything is a Plugin" width="420">
</picture>

<br>

**The Chinese-language home for DeepSeek Harness** — install it, run it, debug it, pick plugins with evidence, and ship your own

[![AGIDSH](https://img.shields.io/badge/site-agidsh.com-ff6b6b?style=flat-square)](https://www.agidsh.com)
[![code](https://img.shields.io/badge/code-MIT-4ecdc4?style=flat-square)](LICENSE)
[![content](https://img.shields.io/badge/content-CC%20BY--NC--ND%204.0-ffe66d?style=flat-square)](LICENSE-CC-BY-NC-ND-4.0.txt)

[Website](https://www.agidsh.com) · [Getting started](https://www.agidsh.com/start/) · [Troubleshooting](https://www.agidsh.com/troubleshooting/) · [Plugins](https://www.agidsh.com/plugins/) · [Reviews](https://www.agidsh.com/evaluation/) · [Guide](https://www.agidsh.com/dsharness-guide/) · [Releases](https://www.agidsh.com/releases/)

</div>

---

## What is this

The Chinese DeepSeek Harness ecosystem is not short of introductions — what is missing is somewhere that **walks you all the way from installing it to writing your own plugin**. [agidsh.com](https://www.agidsh.com) builds that path as eight sites rather than a plugin list:

| Stage | Entry | What it solves |
|---|---|---|
| **Install** | [/start/](https://www.agidsh.com/start/) | Pick how to install (desktop / web / CLI), then get the first message through |
| **Use** | [/dsharness-guide/use/](https://www.agidsh.com/dsharness-guide/use/) | Modes and permissions, memory and MCP, scheduled tasks, session import |
| **Debug** | [/troubleshooting/](https://www.agidsh.com/troubleshooting/) | An error-and-stuck lookup desk: 26 field-tested records, plus startup branches when the terminal hangs |
| **Pick** | [/plugins/](https://www.agidsh.com/plugins/) | Find plugins by the job at hand: 7 scenario zones, 21 secondary categories |
| **Trust** | [/evaluation/](https://www.agidsh.com/evaluation/) | TRACE-DSH hands-on reviews, evidence per item, nothing deduced from a README |
| **Audit** | [/l0/](https://www.agidsh.com/l0/) · [/l0plus/](https://www.agidsh.com/l0plus/) | Static supply-chain and permission audits across the whole catalog, not a manual sample |
| **Learn** | [/play/](https://www.agidsh.com/play/) · [/dsharness-guide/](https://www.agidsh.com/dsharness-guide/) | Workflow breakdowns, 6 learning paths, 36 interactive lessons |
| **Build** | [/dsharness-guide/develop/](https://www.agidsh.com/dsharness-guide/develop/) | Plugin development, runtime mechanics and architecture, glossary |

Plus three more things:

- **[Upstream release timeline](https://www.agidsh.com/releases/)** — upstream releases, review drift, and index tooling
- **[DSH news & notes](https://www.agidsh.com/blog/)** — upgrade notes, uninstall residue inventories, remote-access and CUA boundaries
- **On-site AI assistant** — the “小深蓝” floating Q&A and the site-wide assistant: answers carry source chips and can be traced back to the original text

This repository is the complete source of the site.

<img src="docs/images/site-home.png" alt="AGIDSH home page" width="100%">

---

## Highlight 1: the TRACE-DSH rubric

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

<img src="docs/images/site-plugins.png" alt="AGIDSH plugin catalog" width="100%">

## Highlight 2: audits and drift, not one-off verdicts

Review conclusions expire, so two automated tracks keep them honest:

- **L0 static security audit** — every plugin in the catalog is checked for supply-chain and permission surface, 10,977 results; L0+ is the stricter tier
- **Review drift tracking** — when an upstream version ships, conclusions that may have gone stale are flagged: 32 drift records against 22 upstream release records

## Highlight 3: the on-site AI assistant (小深蓝 · 全能助手)

Not a chat window wrapped around a model — **in-site Q&A with retrieval and sources**:

- 11,633 multi-source corpus documents + vector index (reviews, guides, field notes, upstream docs)
- All 36 interactive lessons are indexed: 547 documents (1 overview per lesson + 511 citable facts with official sources and verification dates)
- Three free-model conversation pools, routed by availability on the front end
- A tool layer that calls site interfaces directly (look up a release, an index entry, a fix)
- Every answer carries source chips and an AI badge, traceable back to the source text

---

## Scale

| | |
|---|---|
| Plugins indexed | 10,977 |
| Authors | 746 |
| Taxonomy | 21 secondary categories + 7 scenario zones |
| Published reviews | 32 hands-on L1 evaluations, with process chronicles and artifact archives |
| Chinese guides | 6 learning paths · 36 interactive lessons |
| Troubleshooting entries | 26 field-tested records |
| On-site corpus | 11,633 documents (vector index kept in sync) |

## Tech stack

```
Astro 7 (SSR)  ·  EmDash CMS 1.8  ·  SQLite (node:sqlite)  ·  Node.js 22+
```

| Capability | Implementation |
|---|---|
| Rendering | Astro 7 SSR, Node adapter, server-rendered throughout |
| Content | EmDash CMS (multi-collection, multilingual, revision history) |
| Storage | SQLite via `node:sqlite`, no ORM |
| Styling | Single skin, “playful beast” Neobrutalist hard-shadow system |
| Assistant | Shadow DOM front end + `src/lib/xsl/` retrieval & dialogue engine (corpus / vectors / tools) |
| Reviews | `src/lib/eval/score.js` pure functions, shared by seed scripts and node:test |

## Quick start

```bash
npm install --legacy-peer-deps   # see the note below
npm run build                    # ~3 minutes (2.5 min measured on 2 vCPU / 2 GB)
PORT=4321 node ./dist/server/entry.mjs
```

Open <http://localhost:4321>. Development mode: `npm run dev`.

> **Why `--legacy-peer-deps` is required**
> `em-analytics-hub@0.3.0` declares `emdash@^0.1.0` as a peer, while this project uses `emdash@1.8.0`, so npm's strict resolver fails with ERESOLVE.
> The project patches the contract differences against 1.8.0 in `postinstall` (`scripts/patch-em-analytics-hub.mjs`) and localizes the plugin admin UI there — but postinstall runs *after* resolution, so the install has to use lenient peer resolution.

> **About pnpm**
> The repo keeps a `pnpm-workspace.yaml` (supply-chain hardening such as `minimumReleaseAge` and `allowBuilds`),
> but the real lockfile is npm's `package-lock.json`; `pnpm-lock.yaml` is not committed,
> so those fields have no effect under npm — the npm commands above are the supported path.

**Credentials** (none are committed):

```bash
cp .env.example .env          # EMDASH_ENCRYPTION_KEY
# .secrets/credentials.yaml   # 小深蓝 model gateway
```

**Import review data**:

```bash
npm run eval:init
npm run seed:eval -- --file seed/eval/AGIDSH-E-2026-0010.json --publish
```

## Project layout

```
src/
├── pages/          Routes: home, plugin catalog, reviews, /start, /play, /releases
├── components/     Page components (EvalReport, EvalChronicle, HomePage…)
├── lib/eval/       TRACE-DSH scoring pure functions and data access
├── lib/xsl/        Assistant retrieval & dialogue engine (corpus, vectors, tools)
├── lib/inspect/    Site auditing and automated checks
├── plugins/        Site plugins (SEO schema, etc.)
├── data/           Guide units, review chronicles, taxonomy, SEO copy
├── styles/         Skin and theme
└── utils/          Site utilities (taxonomy-data, guide-index, site-stats…)

scripts/            Seed validation, vector build, corpus build, metrics, gate scripts
seed/eval/          Review data (JSON seeds)
public/             Static assets, review artifact archives, plugin catalog index
docs/               Site screenshots
```

## Common commands

| Command | What it does |
|---|---|
| `npm run build` | Build the site |
| `npm run typecheck` | Astro + TS type check |
| `npm run check:site` | Site self-check |
| `npm run validate:taxonomy` | Taxonomy validation |
| `npm run validate:market-index` | Plugin index format-1 validation (official parser) |
| `npm run validate:copy` | Hard copy constraints |
| `npm run validate:publiccopy` | Public copy constraints |
| `npm run validate:playful-ui` | UI convention gate |
| `npm run validate:guide` | Guide consistency validation |
| `npm run validate:facts` | Review fact-field validation |
| `npm run validate:evidence` | Review evidence validation |

## License

This repository is licensed in **three layers** — read [`LICENSES.md`](LICENSES.md) before use:

| Layer | Scope | License |
|---|---|---|
| **L1** | `src/` (code), `scripts/`, configuration | [MIT](LICENSE) |
| **L2** | Review reports and chronicles, guides and articles, review artifacts, SEO copy, machine-readable policy files | [CC BY-NC-ND 4.0](LICENSE-CC-BY-NC-ND-4.0.txt) |
| **L3** | Upstream descriptions inside the plugin index, upstream screenshots and doc excerpts quoted in reviews | © the respective rights holders, attribution retained |

Third-party components (EmDash, Astro, …) are attributed in [`NOTICE.md`](NOTICE.md).

**The CC license on the content layer does not change the site's AI rights statement** — `robots.txt`, `ai.txt`, `tdm-policy.json` and the `tdm-reservation: 1` response header reserve rights against AI model training and corpus crawling.

## Contributing

Issues and PRs are welcome. Which layer a change lands in determines the license that applies — see [`CONTRIBUTING.md`](CONTRIBUTING.md).

- Before submitting: `npm run typecheck && npm run check:site`
- Copy has hard constraints: **no recommendation-by-persona**, no “who it suits” / “we suggest you pick” style labels
- Code of conduct: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md)
- Do not disclose security issues publicly — see [`SECURITY.md`](SECURITY.md) (includes the review appeal channel)

## Site

| | |
|---|---|
| Website | <https://www.agidsh.com> |
| ICP filing | 粤ICP备2026213584号-1 |
| Contact | sand-li@foxmail.com |

---

<div align="center">
<sub>AGIDSH · Everything is a Plugin</sub>
</div>