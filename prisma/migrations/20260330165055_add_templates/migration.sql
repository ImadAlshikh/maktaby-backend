/*
  Warnings:

  - The primary key for the `TemplateOverride` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `TemplateOverride` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "TemplateOverride_tenantId_key_key";

-- AlterTable
ALTER TABLE "TemplateOverride" DROP CONSTRAINT "TemplateOverride_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "TemplateOverride_pkey" PRIMARY KEY ("tenantId", "key");
