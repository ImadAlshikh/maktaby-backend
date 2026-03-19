-- DropForeignKey
ALTER TABLE "Case" DROP CONSTRAINT "Case_courtId_fkey";

-- AlterTable
ALTER TABLE "Case" ALTER COLUMN "courtId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Case" ADD CONSTRAINT "Case_courtId_fkey" FOREIGN KEY ("courtId") REFERENCES "Court"("id") ON DELETE SET NULL ON UPDATE CASCADE;
