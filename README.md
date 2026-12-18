# Chika

> Ano'ng chika? Catch up with your people, live.

Chika is a real-time chat app: one-to-one and group chats, live delivery and seen-by, who's online, and unread counts. It lives at [chika.kamote.dev](https://chika.kamote.dev). See [PRODUCT.md](PRODUCT.md) for who it's for and [docs/screens.md](docs/screens.md) for the design.

## Stack

- **Next.js 16** (App Router, Turbopack) and **React 19**
- **Tailwind CSS 4**, with the palette in `@theme` in [app/globals.css](app/globals.css), and **Headless UI 2** for dialogs and menus
- **Prisma 6** with **Postgres** (Neon)
- **NextAuth 4** for email/password and Google sign-in (JWT sessions)
- **Pusher Channels** for live updates, on private and presence channels authorised by [app/api/pusher/auth/route.ts](app/api/pusher/auth/route.ts)
- Deployed on **Vercel**, Node.js 26

## Getting started

You need Node.js 26 and access to the `chika` Vercel project.

```bash
npm install
```

```bash
vercel env pull .env.local
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm install` runs `prisma generate`. The environment variables are:

| Variable | What it is |
|---|---|
| `DATABASE_URL` | Postgres connection string (the Development database locally) |
| `SHADOW_DATABASE_URL` | Scratch database `prisma migrate dev` uses to check migrations |
| `NEXTAUTH_URL` | The app's own address, e.g. `http://localhost:3000` |
| `NEXTAUTH_SECRET` | Signs session tokens |
| `GOOGLE_ID`, `GOOGLE_SECRET` | Google OAuth client. Its redirect URI is `<NEXTAUTH_URL>/api/auth/callback/google` |
| `PUSHER_APP_ID`, `PUSHER_SECRET`, `NEXT_PUBLIC_PUSHER_KEY` | Pusher Channels app |
| `NEXT_PUBLIC_PUSHER_CLUSTER` | Pusher cluster, `ap1` if unset |

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint (flat config in [eslint.config.mjs](eslint.config.mjs)) |
| `npx tsc --noEmit` | Type check |
| `npm run smoke` | Signed-out checks against a running server (see [docs/smoke-test.md](docs/smoke-test.md)) |

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs the type check, lint, build and smoke checks on every pull request.

## Database

The schema is in [prisma/schema.prisma](prisma/schema.prisma) and changes go through migrations in `prisma/migrations/`. [docs/database-migrations.md](docs/database-migrations.md) explains the one-time move from `db push` and the routine from then on.

## Before merging

Run the checklist in [docs/smoke-test.md](docs/smoke-test.md). CI runs its signed-out part. Run the signed-in part on your machine against the Development database, with two test accounts. Don't use the Vercel preview for it: previews use the Production database, so test accounts made there would land in Production.
