# AGIDSH · DeepSeek Harness, from here

AGIDSH (agidsh.com) is a Chinese-language plugin directory and review site for DeepSeek Harness (DSH). It lists DSH plugins and Agent Skills, publishes hands-on L1 evaluations using the TRACE-DSH rubric, and includes the "小深蓝" (Xiao Shenlan) AI guide assistant, guides and articles, rankings, and evaluation process chronicles.

> This repository is a private source backup of the site. Runtime data (`data.db`), credentials (`.secrets/`), and uploads (`uploads/`) are not tracked.

## Stack

- Astro 7 (SSR, `@astrojs/node`) + EmDash CMS + SQLite (`node:sqlite`)
- Node.js 22; single Blueprint theme (`src/styles/theme-blueprint.css`)
- 小深蓝 assistant: `public/assets/xsl-assistant.js` (Shadow DOM) + `src/lib/xsl/*` + `/api/chat`
- TRACE-DSH: `src/lib/eval/score.js` (5 dimensions, 20 items, caps and grades), `seed/eval/*.json`, `scripts/seed-eval.mjs`

## Quick start

```bash
npm install
npm run build        # ~2m25s
PORT=4321 node ./dist/server/entry.mjs
# or: npm run dev
```

Local credentials (not tracked): `.secrets/credentials.yaml` and `.env`.

## Layout

| Path | Description |
|---|---|
| `src/pages/` | Home, plugin directory, evaluation pages, `/start`, `/picks`, etc. |
| `src/components/` | Page components (`EvalReport`, `EvalChronicle`, `HomePage`, ...) |
| `src/lib/eval/` | TRACE-DSH scoring and data access |
| `src/lib/xsl/` | Xiao Shenlan retrieval / chat engine |
| `src/data/` | Chronicles (`eval-chronicles.ts`), artifacts registry, etc. |
| `seed/eval/` | Published evaluation seed JSON files |
| `public/artifacts/` | Archived evaluation artifacts and screenshots |
| `scripts/` | Seed validation, embeddings, metrics reports |

## License

See `LICENSE`.
