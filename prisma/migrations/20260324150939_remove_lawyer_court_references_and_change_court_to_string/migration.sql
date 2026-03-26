/*
  Warnings:

  - You are about to drop the column `courtId` on the `Case` table. All the data in the column will be lost.
  - You are about to drop the `CaseAssistant` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_CaseToLawyer` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Case" DROP CONSTRAINT "Case_courtId_fkey";

-- DropForeignKey
ALTER TABLE "CaseAssistant" DROP CONSTRAINT "CaseAssistant_assistantId_fkey";

-- DropForeignKey
ALTER TABLE "CaseAssistant" DROP CONSTRAINT "CaseAssistant_caseId_fkey";

-- DropForeignKey
ALTER TABLE "_CaseToLawyer" DROP CONSTRAINT "_CaseToLawyer_A_fkey";

-- DropForeignKey
ALTER TABLE "_CaseToLawyer" DROP CONSTRAINT "_CaseToLawyer_B_fkey";

-- DropIndex
DROP INDEX "Case_courtId_idx";

-- AlterTable
ALTER TABLE "Case" DROP COLUMN "courtId",
ADD COLUMN     "court" TEXT;

-- DropTable
DROP TABLE "CaseAssistant";

-- DropTable
DROP TABLE "_CaseToLawyer";
