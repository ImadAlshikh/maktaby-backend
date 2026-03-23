/*
  Warnings:

  - You are about to drop the column `defendantId` on the `Case` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Case" DROP CONSTRAINT "Case_defendantId_fkey";

-- AlterTable
ALTER TABLE "Case" DROP COLUMN "defendantId",
ADD COLUMN     "defendant" TEXT;
