/*
  Warnings:

  - You are about to drop the column `key` on the `Template` table. All the data in the column will be lost.
  - You are about to drop the `TemplateOverride` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "TemplateOverride" DROP CONSTRAINT "TemplateOverride_templateId_fkey";

-- DropForeignKey
ALTER TABLE "TemplateOverride" DROP CONSTRAINT "TemplateOverride_tenantId_fkey";

-- DropIndex
DROP INDEX "Template_key_key";

-- AlterTable
ALTER TABLE "Template" DROP COLUMN "key",
ADD COLUMN     "name" TEXT NOT NULL DEFAULT 'tmp',
ADD COLUMN     "tenantId" TEXT;

-- DropTable
DROP TABLE "TemplateOverride";

-- AddForeignKey
ALTER TABLE "Template" ADD CONSTRAINT "Template_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;
