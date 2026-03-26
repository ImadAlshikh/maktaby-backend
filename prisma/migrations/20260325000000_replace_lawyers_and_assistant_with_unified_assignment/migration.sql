/*
  Warnings:

  - You are about to drop the `_CaseToLawyer` table. If the table has data, all the data in the table will be lost.
  - You are about to drop the `CaseAssistant` table. If the table has data, all the data in the table will be lost.

*/
-- DropForeignKey
ALTER TABLE "CaseAssistant" DROP CONSTRAINT "CaseAssistant_assistantId_fkey";

-- DropForeignKey
ALTER TABLE "CaseAssistant" DROP CONSTRAINT "CaseAssistant_caseId_fkey";

-- DropForeignKey
ALTER TABLE "_CaseToLawyer" DROP CONSTRAINT "_CaseToLawyer_A_fkey";

-- DropForeignKey
ALTER TABLE "_CaseToLawyer" DROP CONSTRAINT "_CaseToLawyer_B_fkey";

-- DropTable
DROP TABLE "_CaseToLawyer";

-- DropTable
DROP TABLE "CaseAssistant";

-- CreateTable
CREATE TABLE "CaseAssignment" (
    "caseId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL,

    CONSTRAINT "CaseAssignment_pkey" PRIMARY KEY ("caseId","userId")
);

-- AddForeignKey
ALTER TABLE "CaseAssignment" ADD CONSTRAINT "CaseAssignment_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "Case"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CaseAssignment" ADD CONSTRAINT "CaseAssignment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
