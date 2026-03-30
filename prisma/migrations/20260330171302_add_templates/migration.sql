/*
  Warnings:

  - The primary key for the `TemplateOverride` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[tenantId,key]` on the table `TemplateOverride` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "TemplateOverride" DROP CONSTRAINT "TemplateOverride_pkey";

-- CreateIndex
CREATE UNIQUE INDEX "TemplateOverride_tenantId_key_key" ON "TemplateOverride"("tenantId", "key");
