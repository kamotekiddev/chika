# Smoke test

Run this before merging any dependency upgrade. The signed-out part is automated. The signed-in part runs **on your machine against the Development database**: Vercel Preview deployments use the Production `DATABASE_URL`, so test accounts made on a preview would land in Production.

## Automated (signed out)

```bash
npm run build && npm start
```

```bash
npm run smoke
```

CI runs the same checks on every pull request. They cover the public pages, the share images, robots/sitemap/manifest, the 404 page, the sign-in redirect on `/chats` and `/people`, and the 401 from the API routes and the Pusher auth route.

## By hand (signed in)

Set up once:

```bash
vercel env pull .env.local
```

That gives you the Development database. Then build and start the branch locally (`npm run build && npm start`), and use two test accounts, A and B, in two browsers (or one normal and one private window).

### Sign-in

- [ ] Sign up a new account with email and password; you're sent to the sign-in page. Sign in there and you land on Chats.
- [ ] Sign out, then sign in again with email and password.
- [ ] A wrong password shows the friendly error, not a crash.
- [ ] Sign in with Google. This only works where the address is registered as a redirect URI in the Google OAuth client (`http://localhost:3000/api/auth/callback/google` locally). Per-deploy preview URLs aren't, so check Google sign-in locally or on production after the deploy.

### Chats

- [ ] The chats list loads, with the "You:" prefix on your own last message.
- [ ] Search filters the list.
- [ ] From People, start a chat with B; it opens and appears in both lists.
- [ ] A sends a message: it appears for B **without a reload**, and B's unread badge (list row and nav) goes up.
- [ ] B opens the chat: the badge clears, and A sees B's seen-by avatar.
- [ ] Messages group into bubbles with meal-time dividers.
- [ ] Green presence dots show who is online, and go away when B closes the tab.

### Dialogs and menus

- [ ] Create a group chat (needs 2+ members and a name); the dialog opens and closes with its transition, and the group appears for every member.
- [ ] Delete a chat from the header menu; the confirm dialog works and the chat leaves both lists.
- [ ] The user menu (desktop) and the phone tab bar menu open, close, and sign out.
- [ ] The loading modal shows while a request runs.

### Phone size

- [ ] Repeat a few of the above at 375 px wide: tab bar, opening a chat, back to the list.

## Results

| Date | Branch | Who | Result |
|---|---|---|---|
| 2026-12-18 | `main` (baseline) | Claude Code | Partly run: only the two issues below, both reproduced. Predates the upgrade. |
| 2026-12-18 | `chore/upgrade-09-docs` (all nine upgrade PRs) | Claude Code | **Passed**, locally against Development. Not run: Google sign-in (needs a real Google account) and the loading modal (never on screen long enough to check). Two issues, also on `main`: after signing in without a reload you don't join presence (offline to everyone, nobody shown online); the chat list can go stale after switching pages (missing new chats and messages, unread badge cleared) until a reload. Fixed in #19 (presence) and #20 (chat list), both retested end to end. |
