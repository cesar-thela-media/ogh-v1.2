# Ocean Glory Homes

Coastal home builder marketing site. Multi-page Next.js 15 (App Router) + React 19 + Tailwind v4.

## Slice status

- **Slice 1 (this):** Scaffold + brand tokens. Build is green. No content yet.
- Slice 2: API routes (`/api/health`, `/api/submit`).
- Slice 3: Navbar, Footer, primary nav across all routes.
- Slice 4+: Page content (home, homes, lots, neighborhoods, contact, etc.).

## Stack

- Bun 1.3.4 for install/build (`packageManager` + lockfile)
- Node 20 for run target (`node server.js`)
- Next.js 15 (App Router, React 19)
- Tailwind v4 via `@tailwindcss/postcss`
- TypeScript strict
- Deployed on Vercel (primary) or Railway via the in-repo multi-stage Dockerfile

## Brand

Two-font system (Manrope headings + Geist body/UI) wired through `next/font/google` and exposed as `--font-display` / `--font-body` CSS variables. Brand palette tokens live in `lib/design-tokens.ts` and `app/globals.css`:

- `--color-primary` deep navy
- `--color-secondary` warm off-white
- `--color-accent` brass / muted gold
- `--color-sand-50/100/200` sand neutrals
- `--color-ink` near-black text

## Develop

```sh
bun install
bun run dev
```

## Build

```sh
bun run build
bun run start
```

## Lint

```sh
bun run lint
```

## Deploy

- Vercel: connect the repo, set env from `.env.example`. (Slice 3 wires this up.)
- Railway: `railway up` reads `railway.json` and the `Dockerfile`. Healthcheck probes `/api/health` (added in Slice 2).

## Environment

Copy `.env.example` to `.env.local` and fill in values when ready:

```
WEBHOOK_URL_CONTACT=
WEBHOOK_HMAC_SECRET=
SENTRY_DSN=
NEXT_PUBLIC_SENTRY_DSN=
```
