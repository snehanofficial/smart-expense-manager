-- CreateEnum
CREATE TYPE "SavingOpportunityStatus" AS ENUM ('SUGGESTED', 'ACCEPTED', 'DISMISSED', 'ACHIEVED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "SavingOpportunityFeedback" AS ENUM ('HELPFUL', 'NOT_RELEVANT');

-- AlterEnum
ALTER TYPE "NotificationScope" ADD VALUE 'SAVING_OPPORTUNITY';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "NotificationType" ADD VALUE 'SAVING_OPPORTUNITY_HIGH_IMPACT';
ALTER TYPE "NotificationType" ADD VALUE 'SAVING_OPPORTUNITY_ACHIEVED';

-- CreateTable
CREATE TABLE "saving_opportunity" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "opportunityKey" VARCHAR(180) NOT NULL,
    "periodMonth" VARCHAR(7) NOT NULL,
    "type" VARCHAR(60) NOT NULL,
    "group" VARCHAR(40) NOT NULL,
    "categoryId" UUID,
    "savingsGoalId" UUID,
    "title" VARCHAR(160) NOT NULL,
    "status" "SavingOpportunityStatus" NOT NULL DEFAULT 'SUGGESTED',
    "feedback" "SavingOpportunityFeedback",
    "baselineAmount" DECIMAL(14,2) NOT NULL,
    "targetAmount" DECIMAL(14,2) NOT NULL,
    "estimatedMonthlySavings" DECIMAL(14,2) NOT NULL,
    "achievedSavings" DECIMAL(14,2),
    "acceptedAt" TIMESTAMP(3),
    "dismissedAt" TIMESTAMP(3),
    "achievedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "saving_opportunity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "saving_opportunity_userId_periodMonth_idx" ON "saving_opportunity"("userId", "periodMonth");

-- CreateIndex
CREATE INDEX "saving_opportunity_userId_status_idx" ON "saving_opportunity"("userId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "saving_opportunity_userId_opportunityKey_key" ON "saving_opportunity"("userId", "opportunityKey");

-- AddForeignKey
ALTER TABLE "saving_opportunity" ADD CONSTRAINT "saving_opportunity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
