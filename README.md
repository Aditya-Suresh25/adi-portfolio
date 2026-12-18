# Aditya Suresh Dev Portfolio

A server-rendered Next.js portfolio. Public projects are discovered from the owner’s GitHub repositories; owner curation is stored separately in Neon Postgres.

## Requirements

- Node.js 20.9 or newer
- pnpm 11
- (For admin) a GitHub OAuth App and a Neon Postgres database

## Local setup

1. Install dependencies with `pnpm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `GITHUB_USERNAME` (defaults to `Aditya-Suresh25`). `GITHUB_TOKEN` is optional and server-only.
4. Set `NEXT_PUBLIC_SITE_URL` only after the production domain is known.
5. Start the site with `pnpm dev`.

The public portfolio works without a database or OAuth credentials. Admin routes stay unavailable until all admin variables are configured.

## GitHub projects

The public page reads `/users/{username}/repos`, paginates at 100 items, and caches data for one hour. Forks, archived and empty repositories, repositories without a useful description, and known practice/demo repositories are excluded by default. Eligible new repositories appear automatically. Project summaries use GitHub descriptions unless an owner override exists. Live demos are shown only when entered as verified HTTPS URLs in admin. A failed request shows a GitHub link; cached successful responses can continue serving stale data during refresh.

Optional `GITHUB_TOKEN` increases the public API rate limit. Keep it server-only; never use a `NEXT_PUBLIC_` prefix.

## Admin setup

1. Create a GitHub OAuth App. For local development, set the callback URL to `http://localhost:3000/api/auth/callback/github`.
2. Configure `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET`, and a strong `AUTH_SECRET` (generate one with `pnpm exec auth secret`).
3. Create a Neon Postgres database and set `DATABASE_URL`.
4. Set `ADMIN_GITHUB_ID` to the owner’s numeric GitHub ID. The scaffold default is the ID verified for `Aditya-Suresh25`.
5. Run `pnpm db:generate` after schema changes and `pnpm db:migrate` to apply migrations.

Auth.js uses GitHub OAuth and a short-lived JWT session. The server checks the allow-listed GitHub ID on protected pages and every mutation. Neon stores only curation overrides and rate-limit counters; GitHub remains the project source of truth. Admin pages are noindex and absent from public navigation.

## Tests and checks

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test` (Vitest and Testing Library)
- `pnpm test:e2e` (Playwright; run `pnpm exec playwright install chromium` once if the browser is missing)
- `pnpm build`

## Assets and deployment

The mascot uses optimized individual pose crops from the supplied chibi reference board in `public/images/mascot/`; the original references remain unchanged. Local project screenshots belong under `public/images/projects/` and should be added only when supplied or approved. The site is Vercel-compatible; configure environment variables there and set `NEXT_PUBLIC_SITE_URL` after a domain is selected. Production publishing requires an explicit release decision.
