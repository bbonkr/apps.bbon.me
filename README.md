# apps.bbon.me

[![Netlify Status](https://api.netlify.com/api/v1/badges/b82f99dc-87c0-47f0-9412-0c148a3739a5/deploy-status)](https://app.netlify.com/sites/suspicious-jang-6138bf/deploys)

Web app provides feature below.

* Text normalizer
* Guid generator
* Json Formatter
* QR Code image generator
* URI Tool

## Development

Built with Next.js (App Router, static export). Node version is in `.nvmrc`.

```bash
pnpm install --frozen-lockfile
pnpm dev        # development server
pnpm lint       # eslint
pnpm build      # static export to out/ + service worker (out/service-worker.js)
pnpm start      # serve out/ locally
```

Set `GAID` (Google Analytics measurement id) in `.env` or the Netlify environment to enable analytics.
