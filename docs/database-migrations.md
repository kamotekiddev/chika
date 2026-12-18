# Database migrations

Until December 2026 the schema was applied with `prisma db push`, so the databases have no migration history. `prisma/migrations/` now holds:

| Migration | What it is |
|---|---|
| `0_init` | The schema as `db push` created it (Prisma 5). Already in every database: mark it as applied, never run it. |
| `1_implicit_m2m_primary_keys` | Prisma 6's change to the two join tables (`_ConversationToUser`, `_seen`): a primary key on `(A, B)` in place of the unique index. |

The Prisma 6 client works with or without migration 1, so the app can be deployed before or after it runs.

## Moving a database onto migrations (once per database)

Do Development first, then Production. Run these from your machine with that database's `DATABASE_URL`.

1. **Back up.** In Neon, create a branch of the database (it's instant) so you can go back.
2. **Check it matches the baseline.** This only reads:

   ```bash
   npx prisma migrate diff --from-url "$DATABASE_URL" --to-schema-datamodel prisma/schema.prisma --script
   ```

   It should print exactly migration 1's statements (two `ADD CONSTRAINT … PRIMARY KEY`, two `DROP INDEX`). Development printed exactly that on 2026-12-18. Anything else means that database has drifted from the schema; stop and look before going on.
3. **Mark the baseline as applied** (writes only to Prisma's `_prisma_migrations` table):

   ```bash
   npx prisma migrate resolve --applied 0_init
   ```

4. **Apply migration 1:**

   ```bash
   npx prisma migrate deploy
   ```

5. **Confirm** there is nothing left to apply:

   ```bash
   npx prisma migrate status
   ```

If the pooled connection string (`-pooler` in the host) refuses the migration lock, run steps 3–5 with the direct (non-pooler) connection string from Neon.

## From now on

- Change `prisma/schema.prisma`, then `npx prisma migrate dev --name <what-changed>` against Development. This needs `SHADOW_DATABASE_URL`.
- Commit the new folder under `prisma/migrations/`.
- Before or right after deploying, run `npx prisma migrate deploy` against Production.
- Stop using `prisma db push` against shared databases.
