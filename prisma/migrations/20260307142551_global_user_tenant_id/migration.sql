/*
  Warnings:

  - You are about to drop the column `email` on the `Assistant` table. All the data in the column will be lost.
  - You are about to drop the column `identityNo` on the `Assistant` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Assistant` table. All the data in the column will be lost.
  - You are about to drop the column `phoneNo` on the `Assistant` table. All the data in the column will be lost.
  - You are about to drop the column `surname` on the `Assistant` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `identityNo` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `surname` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Lawyer` table. All the data in the column will be lost.
  - You are about to drop the column `identityNo` on the `Lawyer` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Lawyer` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Lawyer` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `Lawyer` table. All the data in the column will be lost.
  - You are about to drop the column `surname` on the `Lawyer` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Assistant` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `Client` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[key]` on the table `File` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `Lawyer` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `Assistant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Client` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Lawyer` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'LAWYER', 'ASSISTANT', 'CLIENT');

-- DropForeignKey
ALTER TABLE "Assistant" DROP CONSTRAINT "Assistant_tenantId_fkey";

-- DropForeignKey
ALTER TABLE "Client" DROP CONSTRAINT "Client_tenantId_fkey";

-- DropForeignKey
ALTER TABLE "Lawyer" DROP CONSTRAINT "Lawyer_tenantId_fkey";

-- AlterTable
ALTER TABLE "Assistant" DROP COLUMN "email",
DROP COLUMN "identityNo",
DROP COLUMN "name",
DROP COLUMN "phoneNo",
DROP COLUMN "surname",
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "tenantId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Client" DROP COLUMN "email",
DROP COLUMN "identityNo",
DROP COLUMN "name",
DROP COLUMN "phone",
DROP COLUMN "surname",
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "tenantId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Lawyer" DROP COLUMN "email",
DROP COLUMN "identityNo",
DROP COLUMN "name",
DROP COLUMN "phone",
DROP COLUMN "role",
DROP COLUMN "surname",
ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "tenantId" DROP NOT NULL;

-- DropEnum
DROP TYPE "LawyerRole";

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "surname" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "identityNo" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "tenantId" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Assistant_userId_key" ON "Assistant"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Client_userId_key" ON "Client"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "File_key_key" ON "File"("key");

-- CreateIndex
CREATE UNIQUE INDEX "Lawyer_userId_key" ON "Lawyer"("userId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lawyer" ADD CONSTRAINT "Lawyer_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Lawyer" ADD CONSTRAINT "Lawyer_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Assistant" ADD CONSTRAINT "Assistant_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Assistant" ADD CONSTRAINT "Assistant_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Client" ADD CONSTRAINT "Client_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Client" ADD CONSTRAINT "Client_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE SET NULL ON UPDATE CASCADE;
