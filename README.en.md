# AGIDSH · DeepSeek Harness, from here

AGIDSH ([agidsh.com](https://www.agidsh.com)) is a Chinese-language plugin directory and review site for DeepSeek Harness (DSH). It lists DSH plugins and Agent Skills, publishes hands-on L1 evaluations using the TRACE-DSH rubric, and includes the "小深蓝" (Xiao Shenlan) AI guide assistant, guides and articles, rankings, and evaluation process chronicles.

> Runtime data (`data.db`), credentials (`.secrets/`), and uploads (`uploads/`) are not tracked.

## License

This repository is licensed **in three layers** — read [`LICENSES.md`](LICENSES.md) first:

| Layer | Scope | License |
|---|---|---|
| **Code** | `src/` (code), `scripts/`, config files | **MIT** ([`LICENSE`](LICENSE)) |
| **Original content** | Evaluation reports and chronicles, guides and articles, evaluation artifacts, SEO copy, machine-readable policy files | **CC BY-NC-ND 4.0** ([`LICENSE-CC-BY-NC-ND-4.0.txt`](LICENSE-CC-BY-NC-ND-4.0.txt)) |
| **Third-party content** | Upstream descriptions in the plugin index, upstream screenshots and doc excerpts cited in evaluations | Copyright of their respective owners, attribution preserved |

Third-party attribution: [`NOTICE`](NOTICE).

## Stack

- Astro 7 (SSR, `@astrojs/node`) + EmDash CMS + SQLite (`node:sqlite`)
- Node.js 22+ (development uses 24.22.3)
- 小深蓝 assistant: `public/assets/xsl-assistant.js` (Shadow DOM) + `src/lib/xsl/*` + `/api/chat`
- TRACE-DSH: `src/lib/eval/score.js` (5 dimensions / 20 items, gate capping, levels), `seed/eval/*.json`, `scripts/seed-eval.mjs`

## Local setup

```bash
npm install
npm run build        # ~2m25s
PORT=4321 node ./dist/server/entry.mjs
# dev mode: npm run dev
```

Evaluation tables and data:

```bash
npm run eval:init
npm run seed:eval -- --file seed/eval/AGIDSH-E-2026-0010.json --publish
```

Local credentials (not tracked):

- `.secrets/credentials.yaml` (model gateway for 小深蓝, etc.)
- `.env` (`EMDASH_ENCRYPTION_KEY`, etc.) — see `.env.example`

## Layout

| Path | Description | Layer |
|---|---|---|
| `src/pages/` | Home, plugin library, evaluation pages, `/start`, `/picks`, etc. | L1 |
| `src/components/` | Page components (`EvalReport`, `EvalChronicle`, `HomePage`, etc.) | L1 |
| `src/lib/eval/` | TRACE-DSH scoring functions and data access | L1 |
| `src/lib/xsl/` | 小深蓝 retrieval / chat engine and storage | L1 |
| `src/data/` | Chronicles, artifact registry, guide units, SEO copy, etc. | L1 + L2 |
| `seed/eval/` | Published evaluation data (JSON seed) | L2 |
| `public/artifacts/` | Evaluation artifacts and screenshot archive | L2 (+ L3 excerpts) |
| `public/dsh/` | DSH plugin directory index (upstream descriptions are L3) | L2 / L3 |
| `public/assets/` | 小深蓝 frontend scripts, images | L1 / L2 |
| `scripts/` | Seed validation, vector build, metrics report scripts | L1 |

## Evaluation methodology

TRACE-DSH v1.0: 5 dimensions, 20 items (T/R/A/C/E), hard-gate capping, single-reviewer disclosure when not double-reviewed.

## Using the content

The content layer is CC BY-NC-ND 4.0: copy and share, non-commercial use, with attribution — "Source: AGIDSH (agidsh.com)" plus a link to the original. No commercial use, no derivatives, no removing attribution.

The site's machine-readable rights notices (`public/robots.txt`, `public/ai.txt`, `public/tdm-policy.json`, and the `tdm-reservation: 1` response header) **remain in effect**: even though the content layer is licensed under CC, AI model training and corpus mining are reserved and not covered by the license.

## Contributing

Issues and PRs are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md). For security issues, do not disclose publicly — see [`SECURITY.md`](SECURITY.md).

## Filing

粤ICP备2026213584号-1
