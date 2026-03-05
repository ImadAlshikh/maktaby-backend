/*
  Warnings:

  - You are about to drop the column `name` on the `Case` table. All the data in the column will be lost.
  - Added the required column `email` to the `Assistant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phoneNo` to the `Assistant` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Case` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Assistant" ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "phoneNo" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Case" DROP COLUMN "name",
ADD COLUMN     "title" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Lawyer" ADD COLUMN     "email" TEXT,
ADD COLUMN     "phoneNo" TEXT;
