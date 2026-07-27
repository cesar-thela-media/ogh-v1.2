# Ocean Glory Homes — Slice 1 (Scaffold + Tokens)

- Bun version: 1.3.4
- Node version (target): 20
- Next.js version: 15.5.22
- React version: 19.2.8
- Tailwind version: 4.3.3
- Build status: green — `bun run build` compiles successfully, generates `/` (static) and `/_not-found` (static). Lint passes (`✔ No ESLint warnings or errors`).
- Files created: 14 source/config files plus `globals.d.ts`. See project tree below.

## Brand tokens

| Token | Value | Notes |
| --- | --- | --- |
| `--color-primary` | `#0E2A47` | Deep navy |
| `--color-secondary` | `#FAF7F2` | Warm off-white |
| `--color-accent` | `#B08D57` | Brass / muted gold |
| `--color-sand-50` | `#F5EFE6` | Sand neutral |
| `--color-sand-100` | `#E8DFD0` | Sand neutral |
| `--color-sand-200` | `#D4C5A9` | Sand neutral |
| `--color-ink` | `#0E1116` | Near-black text |
| `--font-display` | Playfair Display | Weights 400, 700 via `next/font/google` |
| `--font-body` | Inter | Weights 400, 500, 600 via `next/font/google` |

Source of truth:
- `lib/design-tokens.ts` — typed object (`brand`) for TS consumers
- `app/globals.css` — `:root` CSS variables + Tailwind v4 `@theme inline` mirror so utility classes like `bg-primary`, `text-ink`, `font-display` resolve

## Slice scope reminders (NOT in this slice)

- Vercel deploy: **NOT in this slice** (slice 3)
- API routes: **NOT in this slice** (slice 2 — `/api/health`, `/api/submit`)
- Navbar/Footer: **NOT in this slice** (slice 3)
- Page content (home, about, contact, for-sale, homes, lots, neighborhoods, recently-sold, /es): **NOT in this slice** (slice 4+)
- CMS / database / auth: **NOT scaffolded** (no mock, no Clerk stubs — sitemap has no `/login`)

## Project tree

```
ocean-glory-homes/
├── .dockerignore
├── .env.example
├── .eslintrc.json
├── .gitignore
├── Dockerfile
├── README.md
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── bun.lock
├── globals.d.ts
├── lib/
│   └── design-tokens.ts
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── railway.json
└── tsconfig.json
```

## Failures encountered + how they were fixed

1. **`bun: command not found`** — Bun was not present in the runtime. Resolved by `npm install -g bun@1.3.4` so the pinned version matched the engine spec.
2. **First `bun init -y` produced an `index.ts` Bun runtime scaffold** (not a Next.js layout). Removed `index.ts` and installed `next@15 react@19 react-dom@19` plus Tailwind v4 + PostCSS + ESLint stack.
3. **`@types/bun` was auto-added by `bun init`** — removed (this is a Next.js project, not a Bun runtime target).
4. **`eslint-config-next@latest` resolved to 16.x** despite pinning `next@15`. Reinstalled with `eslint-config-next@15` to keep the major versions aligned.
5. **Build failed: `TypeScript 7.0.2 is not supported by this version of Next.js`** — the registry proxy installed TS 7 even when asking for `typescript@5`. Pinned to `typescript@^6` (resolved 6.0.3) since Next.js 15 supports TS 6.
6. **Build failed: ESLint 10 dropped `useEslintrc` / `extensions` options** that `next lint` passes through. Pinned `eslint@^9` (resolved 9.39.5) which is the last version compatible with `next lint` on Next 15.
7. **Build failed: `Cannot find module or type declarations for side-effect import of './globals.css'`** — added `globals.d.ts` with `declare module "*.css";` so TypeScript accepts the CSS side-effect import.

After fixes 5–7, `bun run build` succeeds and `bun run lint` reports no warnings or errors.

## Verification commands run

- `bun --version` → `1.3.4`
- `bunx next --version` → `Next.js v15.5.22`
- `bun run build` → green (compiled successfully, 4 static pages generated, `/` and `/_not-found`)
- `bun run lint` → green (✔ No ESLint warnings or errors)
- `vercel deploy` → **NOT run** (per slice scope)
