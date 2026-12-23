-- CreateEnum
CREATE TYPE "SavingsGoalCategory" AS ENUM ('EDUCATION', 'ELECTRONICS', 'TRAVEL', 'EMERGENCY', 'PERSONAL', 'OTHER');

-- CreateEnum
CREATE TYPE "SavingsGoalStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'OVERDUE', 'PAUSED', 'CANCELLED');

-- AlterEnum
ALTER TYPE "NotificationScope" ADD VALUE 'SAVINGS_GOAL';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "NotificationType" ADD VALUE 'GOAL_CREATED';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_CONTRIBUTION_RECORDED';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_PROGRESS_25';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_PROGRESS_50';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_PROGRESS_75';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_PROGRESS_100';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_UPCOMING_TARGET';
ALTER TYPE "NotificationType" ADD VALUE 'GOAL_OVERDUE';

-- AlterTable
ALTER TABLE "notification" ADD COLUMN     "savingsGoalId" UUID,
ALTER COLUMN "budgetPeriod" DROP NOT NULL;

-- CreateTable
CREATE TABLE "savings_goal" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "description" VARCHAR(500) NOT NULL DEFAULT '',
    "category" "SavingsGoalCategory" NOT NULL,
    "targetAmount" DECIMAL(14,2) NOT NULL,
    "startDate" DATE NOT NULL,
    "targetDate" DATE NOT NULL,
    "status" "SavingsGoalStatus" NOT NULL DEFAULT 'NOT_STARTED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "savings_goal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "savings_contribution" (
    "id" UUID NOT NULL,
    "savingsGoalId" UUID NOT NULL,
    "amount" DECIMAL(14,2) NOT NULL,
    "contributionDate" DATE NOT NULL,
    "note" VARCHAR(280) NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "savings_contribution_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "savings_goal_userId_status_idx" ON "savings_goal"("userId", "status");

-- CreateIndex
CREATE INDEX "savings_goal_userId_category_idx" ON "savings_goal"("userId", "category");

-- CreateIndex
CREATE INDEX "savings_goal_userId_targetDate_idx" ON "savings_goal"("userId", "targetDate");

-- CreateIndex
CREATE INDEX "savings_contribution_savingsGoalId_contributionDate_idx" ON "savings_contribution"("savingsGoalId", "contributionDate");

-- CreateIndex
CREATE INDEX "notification_userId_savingsGoalId_idx" ON "notification"("userId", "savingsGoalId");

-- AddForeignKey
ALTER TABLE "notification" ADD CONSTRAINT "notification_savingsGoalId_fkey" FOREIGN KEY ("savingsGoalId") REFERENCES "savings_goal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "savings_goal" ADD CONSTRAINT "savings_goal_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "savings_contribution" ADD CONSTRAINT "savings_contribution_savingsGoalId_fkey" FOREIGN KEY ("savingsGoalId") REFERENCES "savings_goal"("id") ON DELETE CASCADE ON UPDATE CASCADE;
