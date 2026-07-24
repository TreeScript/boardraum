/*
  Warnings:

  - Made the column `memberId` on table `join_applications` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "join_applications" DROP CONSTRAINT "join_applications_memberId_fkey";

-- AlterTable
ALTER TABLE "join_applications" ALTER COLUMN "memberId" SET NOT NULL;

-- AlterTable
ALTER TABLE "members" ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AddForeignKey
ALTER TABLE "join_applications" ADD CONSTRAINT "join_applications_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "members"("id") ON DELETE CASCADE ON UPDATE CASCADE;
