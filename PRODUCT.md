# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: people evaluating the developer's work, such as recruiters, hiring managers and prospective clients. They open a live link, sign in (usually with Google), and spend a minute or two clicking through a couple of conversations. Their job is to judge craft and judgement quickly, not to run their social life here.

The app still has to behave like a real chat between friends: the demo shows two or more people messaging in real time, often on a phone.

## Product Purpose

Chika is a real-time web chat for one-to-one and small-group conversations. It exists as a portfolio piece: success means a visitor leaves with a clear memory of it and a sense that the developer cares about product detail, and nothing in a short demo reads as unfinished.

## Positioning

A chat app with a Filipino home. "Chika" is Filipino slang for chit-chat or catching up ("ano'ng chika?" means "what's the news?"). The name and its culture are the one thing a generic chat clone cannot claim.

## Operating Context

- Visitors arrive from a portfolio, CV or message link, usually cold, and often on mobile.
- The demo is typically two accounts or a seeded group chatting live while the visitor watches.
- Sign-in: email and password, or Google OAuth (NextAuth).

## Capabilities and Constraints

Existing features (keep all of them working):
- Email and password sign-up and sign-in; Google sign-in.
- A conversation list with a last-message preview, time, and read or unread state.
- One-to-one and group conversations; create a group (name plus members); delete a conversation.
- Real-time messages, conversation updates and online presence through Pusher; a seen-by list on the last own message.
- A People list: tap a person to open or create a one-to-one chat.
- Responsive layout: three columns on desktop (navigation, list, thread) and a bottom tab bar on mobile.

Redesign scope (confirmed 2026-12-14): a new visual identity plus front-end-only demo polish:
- day dividers in threads;
- grouped consecutive bubbles with timestamps;
- an unread count badge;
- seen-by avatars;
- search over the conversation list;
- real empty states;
- removing the dead "Forgot password?" link.

No schema or API changes in this scope.

Out of scope for now (future tickets): sending images (the schema has `Message.image`, but there is no upload), a typing indicator, and profile editing.

Stack: Next.js 16 (app router), React 19, Tailwind CSS 4, Headless UI 2, Prisma 6 with Postgres, NextAuth 4, Pusher; deployed on Vercel. Versions as of the December 2026 upgrade (see docs/upgrade-plan.md).

## Brand Commitments

- The product name is **Chika** (replacing "Chatio"). The repo `kamote-chat` will be renamed when the redesign is implemented.
- There are no existing logo, palette or brand assets to preserve.

## Evidence on Hand

- No real users, testimonials or usage numbers. Never invent any.
- Demo conversations shown in mockups are synthetic and must read as plausible chats between friends.

## Product Principles

1. **Thirty-second impression.** The first screen and the first conversation must be memorable on their own.
2. **Finished, not feature-rich.** Every visible state (empty, unread, seen, loading, error) looks designed. Dead links and placeholder copy are bugs.
3. **A real chat first.** Familiar chat affordances stay where people expect them, and personality lives in the details.
4. **Phone-ready.** Every screen works one-handed on a phone, because that's where many links get opened.
