/*
  Warnings:

  - You are about to drop the column `court` on the `Case` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Case" DROP COLUMN "court",
ADD COLUMN     "courtId" TEXT;

-- CreateTable
CREATE TABLE "CaseAssistant" (
    "caseId" TEXT NOT NULL,
    "assistantId" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_CaseToLawyer" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CaseToLawyer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "CaseAssistant_caseId_assistantId_key" ON "CaseAssistant"("caseId", "assistantId");

-- CreateIndex
CREATE INDEX "_CaseToLawyer_B_index" ON "_CaseToLawyer"("B");

-- CreateIndex
CREATE INDEX "Case_courtId_idx" ON "Case"("courtId");

-- AddForeignKey
ALTER TABLE "Case" ADD CONSTRAINT "Case_courtId_fkey" FOREIGN KEY ("courtId") REFERENCES "Court"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CaseAssistant" ADD CONSTRAINT "CaseAssistant_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "Case"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CaseAssistant" ADD CONSTRAINT "CaseAssistant_assistantId_fkey" FOREIGN KEY ("assistantId") REFERENCES "Assistant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CaseToLawyer" ADD CONSTRAINT "_CaseToLawyer_A_fkey" FOREIGN KEY ("A") REFERENCES "Case"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CaseToLawyer" ADD CONSTRAINT "_CaseToLawyer_B_fkey" FOREIGN KEY ("B") REFERENCES "Lawyer"("id") ON DELETE CASCADE ON UPDATE CASCADE;
