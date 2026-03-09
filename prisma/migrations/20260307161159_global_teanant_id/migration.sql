/*
  Warnings:

  - You are about to drop the column `tenantId` on the `Assistant` table. All the data in the column will be lost.
  - You are about to drop the column `tenantId` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `tenantId` on the `Lawyer` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Assistant" DROP CONSTRAINT "Assistant_tenantId_fkey";

-- DropForeignKey
ALTER TABLE "Client" DROP CONSTRAINT "Client_tenantId_fkey";

-- DropForeignKey
ALTER TABLE "Lawyer" DROP CONSTRAINT "Lawyer_tenantId_fkey";

-- AlterTable
ALTER TABLE "Assistant" DROP COLUMN "tenantId";

-- AlterTable
ALTER TABLE "Client" DROP COLUMN "tenantId";

-- AlterTable
ALTER TABLE "Lawyer" DROP COLUMN "tenantId";
