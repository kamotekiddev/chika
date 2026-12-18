-- Prisma 6 gives implicit many-to-many join tables a primary key on
-- (A, B) in place of the unique index. Generated with
-- `prisma migrate diff` against the Development database.

-- AlterTable
ALTER TABLE "_ConversationToUser" ADD CONSTRAINT "_ConversationToUser_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_ConversationToUser_AB_unique";

-- AlterTable
ALTER TABLE "_seen" ADD CONSTRAINT "_seen_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_seen_AB_unique";

