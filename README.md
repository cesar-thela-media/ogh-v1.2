# Ocean Glory Homes

Coastal custom home builder site — Next.js 15 App Router, real OGH content & photography.

## Stack (purpose)

| Piece | Purpose |
|-------|---------|
| **Bun 1.3.4** | Install + production **build** (`bun run build`) |
| **Node 20** | Production **runtime** (`node server.js` in Docker) |
| **Docker multi-stage** | Bun builder → slim Node runner |
| **Railway** | Deploy from Dockerfile; healthcheck **`GET /api/health`** |
| **Next.js 15 / React 19 / TypeScript** | App + UI |
| **Tailwind CSS v4** | Brand tokens + utilities |
| **GSAP + @gsap/react** | Homepage section fade reveals |
| **Sentry** | Optional error monitoring when DSN env is set (no-op otherwise) |
| **`/api/submit`** | Contact/ES forms → webhooks by `formType` |

## Brand

- **Primary** `#0E2A47` · **Secondary** `#FAF7F2` · **Accent** `#B08D57`
- **Display:** Source Serif 4 Medium · **Body:** Manrope Regular
- **Logo:** `public/ogh-logo.png`

## Develop

```sh
bun install
bun run dev
```

## Build & test

```sh
bun run media:manifest   # rebuild public/homes/manifest.json from disk
bun test                 # unit tests (media paths, health, submit mock)
bun run build            # prebuild regenerates media manifest
bun run start
```

## Cache listing photos (Playwright)

Remote OGH CDN is often captcha-gated. After a browser can load the site:

```sh
bun run media:cache-homes
```

Saves `public/homes/{slug}.jpg` and refreshes the manifest.

## Forms / webhooks

`POST /api/submit` body: `name`, `email`, `message` (required), optional `phone`, `source`, `formType`.

| formType | Env |
|----------|-----|
| contact | `WEBHOOK_URL_CONTACT` |
| schedule | `WEBHOOK_URL_SCHEDULE` |
| newsletter | `WEBHOOK_URL_NEWSLETTER` |
| tour | `WEBHOOK_URL_TOUR` |

If no URL is set, the API returns `{ ok: true, mock: true }` and logs `[WEBHOOK_MOCK]`.

## Sentry

Leave `SENTRY_DSN` / `NEXT_PUBLIC_SENTRY_DSN` empty until production. SDK initializes only when DSN is present.

## Docker / Railway

```sh
docker build -t ogh .
docker run --rm -p 3000:3000 ogh
curl -s http://localhost:3000/api/health
```

`railway.json` healthcheck path: `/api/health`.

## Environment

Copy `.env.example` → `.env` and fill when ready. Never commit secrets.
