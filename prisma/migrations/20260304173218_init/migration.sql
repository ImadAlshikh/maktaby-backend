-- CreateEnum
CREATE TYPE "LawyerRole" AS ENUM ('ADMIN', 'MEMBER');

-- AlterTable
ALTER TABLE "Lawyer" ADD COLUMN     "role" "LawyerRole" NOT NULL DEFAULT 'MEMBER';
