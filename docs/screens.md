# Chika screens (approved design)

Approved 2026-12-14. Design canvas: https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p. It opens on the **Chika · Merienda** page; the **Directions** page keeps the rejected Banig and Jeepney directions for reference.

Product facts and scope live in [PRODUCT.md](../PRODUCT.md). This file records the approved look and the screen-by-screen behaviour.

## Direction: Merienda

A chat by mealtime. The world lends palette, type and one signature move; layout, navigation and controls stay standard chat patterns.

### Palette

| Role | Hex | Used for |
|---|---|---|
| Ube | `#4A1F73` | Nav rail, phone header, primary buttons (send), headings and divider labels, focus borders |
| Ube light | `#6A3699` | Active nav item, phone search field |
| Kamote | `#B8501C` | Your own message bubbles, main call-to-action buttons (Sign in, Create account, Create group); white text on it |
| Kamote light | `#E07A35` | Unread badges, new-group button, logo mark; dark ink text on it |
| Pandan | `#2E8B57` | Online dots and the "Online now" text (`#22714A` for text) |
| Ground | `#FBF8FD` | Thread and page background |
| List | `#F4EEF8` | Conversation list column, button hovers |
| Bubble | `#F0E8F6` | Other people's message bubbles, selected rows |
| Line | `#E6DCEE` / `#E2D6EC` | Dividers, input borders |
| Ink | `#2A1238` | Body text |
| Muted | `#5E5468` / `#6F6478` | Secondary text, timestamps, placeholders |
| Danger | `#B3261E` | Errors and "Delete for everyone" |
| Backdrop | `#3B1A5C` | Behind dialogs, at about 80% opacity |

The pastel avatar tints come from the same family: `#D35F8D`, `#2E8B57`, `#4A1F73`, `#B8501C` and `#E07A35`. Each user gets one, picked from their user id, and it colours their avatar initials and their name above their messages. A profile photo (GitHub, Google), when there is one, replaces the initials.

### Type

- **Gabarito** (600–800) for the wordmark, page and dialog headings, chat titles and meal-time divider names.
- **Onest** (400–700) for everything else. Body text is 15px, line height 1.4–1.45.
- Load both through `next/font/google` in place of Inter.

### Shape

- Inputs, search fields and buttons are fully rounded (pill).
- Cards, list rows and dialogs use a 16–28px radius.
- Bubbles have a 20px radius, with the corner by the sender's avatar at 6px. In a run of messages from one sender the corners flatten in sequence (see the threads).

### Signature move: meal-time day dividers

A divider goes in before the first message after a change of day or meal period. Each one shows the Filipino meal name with a plain English label next to it:

| Divider | Time | Label example |
|---|---|---|
| Almusal | 5:00–10:29 AM | Today, breakfast |
| Tanghalian | 10:30 AM–1:59 PM | Yesterday, lunch |
| Merienda | 2:00–5:29 PM | Yesterday, afternoon |
| Hapunan | 5:30–9:29 PM | Yesterday, dinner |
| Hatinggabi | 9:30 PM–4:59 AM | Late last night |

Hatinggabi belongs to the night it started, so a message at 1:12 AM is "Late last night", not "Today". Older days use the weekday or date in place of "Today" or "Yesterday" (for example "Tue, afternoon" or "Dec 3, dinner").

## Screens

Each item links to its artboard on the canvas.

### Phone

- [Chats list](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaPhoneList)
  - Ube header with the "Messages" title, a round new-group button and pill search.
  - Rows show a 48px avatar; group chats show two stacked member avatars.
  - Unread rows use bold text and an orange count badge.
  - Bottom tab bar: Messages (with the total unread count), People, and You (an avatar that opens the sign-out menu).
- [Group chat](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaPhoneThread)
  - Header: back button, stacked avatars, chat name, "4 members · 2 online", and an options button.
  - Meal-time dividers.
  - Grouped bubbles, with the sender's name above the first one and their avatar beside the last one.
  - One time stamp per group.
  - Seen-by avatars under your last message.
- [New chat, no messages yet](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaPhoneEmpty)
  - Copy: "Walang chika pa" / "No chika yet. Say hi to Jen: your first message starts the conversation."
  - Send is disabled while the message box is empty.
- [Create account](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaSignUp)
  - GitHub and Google first, then email.
  - Errors appear under the field they belong to; for example "That email already has an account. Sign in instead".
- [Sign in](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaSignIn)
  - Ube top with the wordmark and "Merienda's ready. Ano'ng chika?".
  - The form sits in a sheet; there is no "Forgot password?" link.

### Desktop (three columns: 220px rail, list of about 320px, thread)

- [Chat](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-Merienda)
  - Ube rail with the wordmark, Messages (and its unread count), People, and the user button.
  - List column with a search field.
  - Thread as on the phone, with a pill composer and a Send button.
- [People, nothing open](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaPeople)
  - People list split into "Online now" and "Everyone else", with a search field.
  - Empty right pane: "Sino'ng kachika mo?" plus a plain-English line.
  - The /chats empty pane uses the same illustration.

### Dialogs

- [New group chat](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaNewGroup)
  - Group name field, removable member chips, an "Add people" search and a checkbox list.
  - Copy: "Name it and add at least 2 people", matching the API rule.
  - Buttons: Cancel and "Create group".
- [Delete conversation](https://claude.ai/artifact/5DN2xKobVkRvUw9K73hv8p#artboard-MeriendaDelete)
  - Title: "Delete <chat name>?".
  - Body: "The chat and all its messages are removed for all N members. This can't be undone."
  - Buttons: "Keep chat" and "Delete for everyone" (danger colour).

## Behaviour and copy changes (front end only)

- Rename the app from "Chatio" to **Chika** in the metadata and the UI.
- Add search over the conversation list and over People. Both filter on the client.
- Send is disabled when the message box is empty or only spaces.
- "Started a Conversation" becomes "New chat, say hi".
- API error strings get friendlier wording on the client:

| API error | Shown as |
|---|---|
| "Invalid Credentials" | That email and password don't match. |
| "Email Address already been taken" | That email already has an account. Sign in instead? |
| "Missing Information" | A message on the specific empty field |
| "Internal Server Error" | Something went wrong on our side. Try again. |

- Remove the dead "Forgot password?" links and the "Contact support" link on the 404 page.
- Theme the browser's own surfaces: text selection (`#E07A35` on ink), the caret, focus rings (2px ube) and scrollbars.

## Out of scope

Sending images, a typing indicator and profile editing. These are future tickets, as listed in PRODUCT.md.
