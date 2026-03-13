# Bitcoin Token Screener

DexScreener-style MVP for Bitcoin tokens (BRC-20 and Runes) built with Next.js App Router, Tailwind CSS, `lightweight-charts`, and `recharts`.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Lightweight Charts
- Recharts

## Local Run

```bash
npm install
npm run dev
```

Default local URL:

```text
http://localhost:3000
```

If the port is busy, Next.js will pick the next free port automatically.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run typecheck
```

## Deployment on Netlify

This repository is prepared for Netlify deployment with [`netlify.toml`](./netlify.toml).

Settings:

- Build command: `npm run build`
- Publish directory: `.next`
- Node version: `22`

Deployment flow:

1. Push this repository to GitHub.
2. In Netlify, choose `Add new site` -> `Import an existing project`.
3. Connect the GitHub repository.
4. Netlify should read `netlify.toml` automatically.
5. Trigger the first deploy.

## Notes

- Current data layer uses structured mock aggregation so the app works without external API keys.
- The next integration step is replacing mock data in `src/lib/mock-data.ts` with real Hiro / GeniiData / Magic Eden responses.
