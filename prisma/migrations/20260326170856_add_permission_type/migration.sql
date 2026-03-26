-- CreateEnum
CREATE TYPE "PermissionType" AS ENUM ('TENANT', 'SYSTEM');

-- AlterTable
ALTER TABLE "Permission" ADD COLUMN     "type" "PermissionType" NOT NULL DEFAULT 'TENANT';
