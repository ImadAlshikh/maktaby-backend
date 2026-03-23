/*
  Warnings:

  - You are about to drop the column `surname` on the `Client` table. All the data in the column will be lost.
  - Made the column `defendant` on table `Case` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Case" ALTER COLUMN "defendant" SET NOT NULL;

-- AlterTable
ALTER TABLE "Client" DROP COLUMN "surname";

-- AlterTable
ALTER TABLE "TenantUser" ADD COLUMN     "isOwner" BOOLEAN NOT NULL DEFAULT false;
