-- CreateEnum
CREATE TYPE "ApplicationStatus" AS ENUM ('NEW', 'CLARIFYING', 'OPTIONS_PROPOSED', 'PARENT_RESPONDED', 'CLOSED');

-- CreateTable
CREATE TABLE "Application" (
    "id" TEXT NOT NULL,
    "childAge" INTEGER NOT NULL,
    "districtOrSchool" TEXT NOT NULL,
    "convenientTime" TEXT NOT NULL,
    "contactMethod" TEXT NOT NULL,
    "status" "ApplicationStatus" NOT NULL DEFAULT 'NEW',
    "comment" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Application_pkey" PRIMARY KEY ("id")
);
