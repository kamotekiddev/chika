# Chika redesign log

Progress on building the approved Merienda design ([screens.md](screens.md)) into the app, on the `design/chika-redesign` branch. Each step is its own commit.

| # | Step | Status |
|---|---|---|
| 1 | Design docs (PRODUCT.md, screens.md, this log) | Done |
| 2 | Theme foundation: fonts, colours, browser surfaces, rename to Chika | Done |
| 3 | Sign-in and sign-up screens, friendlier errors | Done |
| 4 | App shell: desktop rail and phone tab bar | Done |
| 5 | Chats list: search, unread counts, group avatars | Done |
| 6 | Thread: meal-time dividers, grouped bubbles, seen-by, composer | Done |
| 7 | People page and empty states | Done |
| 8 | Dialogs (new group, delete) and 404 page | Done |
| 9 | Browser check on desktop and phone sizes | Done |

## Notes

- The GitHub repo was renamed to `kamotekiddev/chika` on 2026-12-15. The Vercel project was renamed to `chika` on 2026-12-17 and `chika.kamote.dev` was added to it (DNS and sign-in redirect addresses still to do). The `name` in package.json follows on `chore/rename-package-chika`. The local folder is still `kamote-chat`.
- Signed-in screens were checked with made-up data on a temporary local page (not committed), because checking them for real needs test accounts in the Development database. Sign-in, sign-up and the 404 page were checked directly.
- That page had no signed-in session, so the unread badges were checked in two halves: the counting logic with a script (7 cases, all pass), and the badges, the "You:" prefix and the nav rail by rendering the rows with known counts.
- Still to check once signed in: the full chats list fed by a real session (counts, "You:" and the header leaving you out of the avatars), live updates through Pusher (unread counts rising and clearing, seen-by avatars appearing), creating a group, and deleting a chat.
- `npm run build` passes. Its only warnings ("can't resolve 'encoding'", from the Pusher library) were there before the redesign.
