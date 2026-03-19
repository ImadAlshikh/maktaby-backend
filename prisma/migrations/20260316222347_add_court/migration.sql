/*
  Warnings:

  - You are about to drop the column `canUpdate` on the `CaseAssistant` table. All the data in the column will be lost.
  - You are about to drop the column `canView` on the `CaseAssistant` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[caseNumber]` on the table `Case` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `caseNumber` to the `Case` table without a default value. This is not possible if the table is not empty.
  - Added the required column `courtId` to the `Case` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AssignmentRole" AS ENUM ('VIEWER', 'EDITOR', 'LEAD');

-- CreateEnum
CREATE TYPE "CaseStatus" AS ENUM ('OPEN', 'IN_PROGRESS', 'CLOSED', 'CANCELLED', 'PAUSED');

-- CreateEnum
CREATE TYPE "CaseCategory" AS ENUM ('CIVIL', 'CRIMINAL', 'FAMILY', 'LABOR', 'ADMINISTRATIVE', 'COMMERCIAL', 'OTHER');

-- AlterTable
ALTER TABLE "Case" ADD COLUMN     "caseNumber" TEXT NOT NULL,
ADD COLUMN     "category" "CaseCategory" NOT NULL DEFAULT 'OTHER',
ADD COLUMN     "courtId" TEXT NOT NULL,
ADD COLUMN     "defendant" TEXT,
ADD COLUMN     "status" "CaseStatus" NOT NULL DEFAULT 'OPEN';

-- AlterTable
ALTER TABLE "CaseAssistant" DROP COLUMN "canUpdate",
DROP COLUMN "canView",
ADD COLUMN     "role" "AssignmentRole" NOT NULL DEFAULT 'VIEWER';

-- CreateTable
CREATE TABLE "Court" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "city" TEXT,
    "type" TEXT,

    CONSTRAINT "Court_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Case_caseNumber_key" ON "Case"("caseNumber");

-- AddForeignKey
ALTER TABLE "Case" ADD CONSTRAINT "Case_courtId_fkey" FOREIGN KEY ("courtId") REFERENCES "Court"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
