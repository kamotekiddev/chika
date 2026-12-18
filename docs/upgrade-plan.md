# Chika upgrade plan

Audit date: 2026-12-18. Base: `origin/main` at `0e0367d` (every feature branch, including `fix/dev-console-warnings`, is already merged, so nothing has to land first).

## Status (2026-12-18)

All nine tickets are implemented on stacked local branches, each based on the one before. None is pushed yet.

| # | Branch | Verified |
|---|---|---|
| 1 | `chore/upgrade-01-ci` | Build, type check, lint, 16 signed-out checks in a clean checkout with CI's placeholder env. The workflow itself runs only once pushed. The signed-in checklist runs locally, because Preview shares Production's database |
| 2 | `chore/upgrade-02-security` | Checks pass; `tar` gone; no SVG or `tailwindui.com` images stored in Development |
| 3 | `chore/upgrade-03-headlessui` | Checks pass; dialogs and menus clicked through on a mock page |
| 4 | `chore/upgrade-04-next15` | Checks pass; **0 production vulnerabilities**; Pusher auth tested with a local test session |
| 5 | `chore/upgrade-05-next16` | Checks pass; dialogs and menus clicked through again |
| 6 | `chore/upgrade-06-tailwind4` | Checks pass; computed styles of 5 screens match the Tailwind 3 build |
| 7 | `chore/upgrade-07-prisma6` | Checks pass; Development matches the baseline; Prisma 6 reads both join tables; the Prisma 6 CLI's `deepmerge-ts` and `effect` are pinned to patched versions (npm `overrides`). **No migration has been run** |
| 8 | `chore/upgrade-08-libs` | Checks pass; time labels identical under date-fns 2 and 4 |
| 9 | `chore/upgrade-09-docs` | This file, README, PRODUCT.md |

Changes from the plan:

- **T4** also moved `pages/api/pusher/auth.ts` to `app/api/pusher/auth/route.ts` (planned as deferred). On Next 15 the `server-only` guard made the old route return 500.
- **T5** stays on ESLint 9 (end of life). Next's bundled React, import and jsx-a11y plugins don't support ESLint 10 yet. Three new react-hooks errors were fixed in code. One of the fixes also removes a duplicate presence binding that added people to the online list twice. It didn't show, because the UI only checks whether someone is on the list.
- **T6** removed `@tailwindcss/typography` and `tailwind-scrollbar-hide` (unused) instead of upgrading them.

`npm audit` on the last branch: **0 vulnerabilities**, including dev tools. On the last branch, `/chats`, `/people` and a real chat also render with a local test session against Development (read-only).

The signed-in checklist in [smoke-test.md](smoke-test.md) passed on 2026-12-18, run locally against Development (previews use the Production database); see its Results table. Still to do by hand: the one-time migration steps in [database-migrations.md](database-migrations.md) for each database.

## Where the project stood

**Runtime:** Node 26.x (`engines`, Vercel default). Deployed on Vercel.

**Baseline health:** `tsc --noEmit` passes and `next lint` is clean. There are **no tests and no CI**. `docs/redesign-log.md` notes that the signed-in flows (live Pusher updates, creating a group, deleting a chat) were never checked against a real session.

### Dependencies: current → target

| Package | Installed | Latest | Target | Notes |
|---|---|---|---|---|
| next | 13.5.11 | 16.5.3 | **16.5.x** (via 15.5.31) | 35 advisories, 3 critical (see below) |
| react / react-dom | 18.2.0 | 19.3.1 | **19.x** | Next 15+ App Router needs 19 |
| next-auth | 4.24.x | 4.24.15 | **4.24.15** | Already peers Next 16 + React 19. v5 is still `beta.32`, so stay on v4 |
| @next-auth/prisma-adapter | 1.0.7 | 1.0.7 | keep | `@auth/prisma-adapter` only peers Prisma ≤6 and pulls `@auth/core` 0.41 |
| @prisma/client / prisma | 5.3.1 | 7.10.1 | **6.19.x** now, 7 later | 6 changes implicit many-to-many tables; 7 needs driver adapters |
| typescript | 5.0.4 | 7.1.2 | **6.0.x** | `eslint-config-next@16` peers `typescript <6.1`; Next 16 needs ≥5.1 |
| eslint / eslint-config-next | 8.40 / 13.5 | 10.17 / 16.5 | **9.x / 16.5** | Flat config; `next lint` is removed in Next 16 |
| tailwindcss | 3.3.2 | 4.3.5 | **4.x** | CSS-first config; drops `autoprefixer` |
| tailwind-merge | 1.13 | 3.7 | 1.14 → **3.x with Tailwind 4** | v3 targets Tailwind 4 only |
| @headlessui/react | 1.7.15 | 2.2.10 | **2.x** | v1 peers React ≤18, so this **blocks React 19** |
| react-spinners | 0.13.8 | 0.17.1 | **0.17.x** | 0.13 peers React ≤18, so this **blocks React 19** |
| bcrypt | 5.1.1 | 6.0.0 | **6.x** | v5 pulls `@mapbox/node-pre-gyp` → `tar` (critical) |
| zustand | 4.3.9 | 5.1.0 | 5.x | Stores return stable values; low risk |
| date-fns | 2.30 | 4.4 | 4.x | 3 files, named imports only |
| react-icons | 4.8 | 5.7 | 5.x | 12 files (`fi`, `fa`); check for renamed icons |
| prettier / plugin | 2.8 / 0.3 | 3.10 / 0.8 | 3.x / 0.8 | Plugin 0.8 needs Prettier 3 |
| pusher / pusher-js | 5.1.3 / 8.1.0 | 5.3.4 / 8.6.0 | latest | Minor bumps |
| @types/node | 20.1.5 | 26.6.12 | 26.x | Match the Node 26 runtime |
| lodash, @types/lodash | | | **remove** | Not imported anywhere |

### Security (`npm audit --omit=dev`): 11 packages, 2 critical, 1 high

- **next 13.5.11 is critical.** Every advisory is fixed by **15.5.31** (the last one covers `<=15.5.28`). Two of the criticals are RCE in the Image Optimization API, one **when SVG is allowed**, and `next.config.js` sets `dangerouslyAllowSVG: true`. Avatars are initials or Google photos, so that flag (and the `tailwindui.com` remote pattern) look like create-next-app leftovers. Removing them reduces exposure today, before any upgrade.
- **tar is critical**, through `bcrypt@5` → `@mapbox/node-pre-gyp`. `bcrypt@6` depends only on `node-addon-api` + `node-gyp-build`, so the chain goes away.
- The rest (glob, rimraf, flat-cache, eslint stack) is dev tooling, and the ESLint 9 move clears it.

### Code that the upgrades touch

| Change | Where |
|---|---|
| Async `params` (Next 15) | `app/(pages)/chats/[chatId]/page.tsx`, `app/api/conversations/[conversationId]/route.ts`, `…/[conversationId]/seen/route.ts` |
| `ImageResponse` from `next/og` (Next 14) | `app/libs/shareImage.tsx` |
| `middleware.ts` → `proxy.ts` (Next 16) | `middleware.ts` (next-auth `withAuth`; proxy always runs on Node, so confirm the redirect still fires) |
| `next lint` removed (Next 16) | `package.json` `lint` script, `.eslintrc.json` → `eslint.config.mjs` |
| Turbopack default for `next build` | Watch the existing Pusher `encoding` warning |
| `next/image` defaults (Next 16: `minimumCacheTTL`, `qualities`, `imageSizes`) | `Avatar.tsx`, `MessageGroup.tsx` |
| TS 6 deprecations | `tsconfig.json`: `target: es5` → `ES2017`, `moduleResolution: node` → `bundler` |
| Headless UI 2 dot-notation (`Dialog.Panel`, `Transition.Child`, `Menu.Items`…) | 34 uses in 7 files |
| Prisma 6 implicit m-n change (unique index → primary key) | `Conversation.users` and the `"seen"` relation. There is no `prisma/migrations` folder, so today this would be a `db push` against production |
| Pages Router API route | `pages/api/pusher/auth.ts`, the only Pages Router file (works on 16; moving it is optional) |
| Tooling in `dependencies` | `@types/*`, `eslint*`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer` belong in `devDependencies` |
| Stale docs | `README.md` is create-next-app boilerplate; `PRODUCT.md` says "Next.js 13 … React 18 … Tailwind CSS 3" |

## Proposed tickets

Each ticket is its own branch and PR, verified by CI and the smoke checklist (signed-in part run locally against Development) before merge. They run in order because almost all of them edit `package.json` and the lockfile.

| # | Ticket | Blocked by | What it delivers |
|---|---|---|---|
| 1 | Safety net: CI + smoke checklist | — | GitHub Actions running `npm ci`, `tsc --noEmit`, lint, `next build` on every PR. `docs/smoke-test.md`: sign up, sign in (email + Google), chats list with unread counts, send a message, live update and seen-by in a second browser, presence dots, create a group, delete a chat, People page, share image, 404. One real run of it on today's `main` as the baseline |
| 2 | Security quick wins on Next 13 | 1 | Drop `dangerouslyAllowSVG` and the `tailwindui.com` pattern. `bcrypt@6` (clears `tar`). In-range minors: Prisma 5.22, pusher 5.3.4, pusher-js 8.6, zustand 4.5.7, react-icons 4.12, tailwind-merge 1.14, @tailwindcss/forms 0.5.11. Remove lodash. Move tooling to `devDependencies`. TypeScript 5.9 |
| 3 | React-19-ready UI libraries (still on React 18) | 2 | Headless UI 2 (named components, new Transition API, 7 files) and react-spinners 0.17. Dialogs, menus and loading states checked by eye on desktop and phone |
| 4 | Next 15.5.31 + React 19 | 3 | Closes **every** Next.js advisory. Async `params` codemod (3 sites), `next/og` import, `@types/react@19`, eslint-config-next 15 (still ESLint 8). Full smoke run |
| 5 | Next 16.5 + ESLint 9 + TypeScript 6 | 4 | `proxy.ts`, ESLint CLI with flat config (and fixes for the new react-hooks v7 rules), `tsconfig` modernised, Turbopack build, image defaults reviewed, `@types/node@26`, Prettier 3 |
| 6 | Tailwind CSS 4 | 5 | `@tailwindcss/upgrade`, Merienda palette and fonts moved into `@theme` in `globals.css`, `@tailwindcss/postcss`, `autoprefixer` dropped, tailwind-merge 3, tailwind-scrollbar-hide 4, prettier-plugin-tailwindcss 0.8. Screens compared against the approved design in `docs/screens.md` |
| 7 | Prisma 6 with a migrations baseline | 2 | Decide on adopting `prisma migrate` (baseline the current schema) instead of `db push`, then upgrade to 6.19 and apply the m-n primary-key migration to Development, then Production, with a backup first |
| 8 | Remaining library majors | 4 | date-fns 4, zustand 5, react-icons 5 (fix renamed icons) |
| 9 | Docs refresh | 5, 6, 7, 8 | Real README (setup, env vars, scripts, Pusher/Google config), `PRODUCT.md` stack line, a note in `docs/` on the new versions |

### Deferred (not in this upgrade)

- **Prisma 7:** driver adapter (`@prisma/adapter-pg`), `prisma.config.ts`, new `prisma-client` generator output. A separate ticket once 7 settles.
- **TypeScript 7:** wait until `eslint-config-next` peers it.
- **Auth.js v5 / Better Auth:** next-auth v4 is supported on Next 16; revisit only for a feature need.
- **Move `pages/api/pusher/auth.ts` to an App Router route handler** to drop the Pages Router entirely.
- Replacing axios (3 call sites) with `fetch`; adopting Cache Components / the React Compiler.

## Risks

- **No automated tests.** Ticket 1's checklist is the regression guard, and the signed-in flows have never been run end-to-end. Plan for test accounts in the Development database.
- **Prisma 6 touches production schema.** It must not run before the migration decision in ticket 7.
- **React 19 + Headless UI 2** is where visual regressions are most likely (transitions, focus handling in dialogs).
