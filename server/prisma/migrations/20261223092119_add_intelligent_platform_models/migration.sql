-- CreateEnum
CREATE TYPE "ObligationFrequency" AS ENUM ('ONCE', 'WEEKLY', 'FORTNIGHTLY', 'MONTHLY', 'QUARTERLY', 'ANNUALLY');

-- CreateEnum
CREATE TYPE "ObligationStatus" AS ENUM ('CONFIRMED', 'SUGGESTED', 'PAUSED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ObligationSource" AS ENUM ('USER_CONFIRMED', 'IMPORTED_CONFIRMED', 'DETECTED_SUGGESTION');

-- CreateEnum
CREATE TYPE "CaptureSource" AS ENUM ('CSV', 'OCR', 'NLP');

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "minimumReserve" DECIMAL(14,2),
ADD COLUMN     "openingBalance" DECIMAL(14,2),
ADD COLUMN     "openingBalanceDate" DATE;

-- CreateTable
CREATE TABLE "recurring_obligation" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "categoryId" UUID,
    "merchant" VARCHAR(120) NOT NULL,
    "type" "CategoryType" NOT NULL DEFAULT 'EXPENSE',
    "amount" DECIMAL(14,2) NOT NULL,
    "currency" VARCHAR(10) NOT NULL DEFAULT 'INR',
    "frequency" "ObligationFrequency" NOT NULL DEFAULT 'MONTHLY',
    "nextDueDate" DATE NOT NULL,
    "status" "ObligationStatus" NOT NULL DEFAULT 'CONFIRMED',
    "source" "ObligationSource" NOT NULL DEFAULT 'USER_CONFIRMED',
    "notes" VARCHAR(280) NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recurring_obligation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "merchant_preference" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "normalizedMerchant" VARCHAR(120) NOT NULL,
    "displayName" VARCHAR(120) NOT NULL,
    "categoryId" UUID NOT NULL,
    "categoryType" "CategoryType" NOT NULL DEFAULT 'EXPENSE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "merchant_preference_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "import_batch" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "source" "CaptureSource" NOT NULL,
    "filename" VARCHAR(200),
    "fingerprint" VARCHAR(128) NOT NULL,
    "rowCount" INTEGER NOT NULL,
    "importedExpenseIds" JSONB NOT NULL,
    "importedIncomeIds" JSONB NOT NULL,
    "reversedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "import_batch_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "risk_insight_state" (
    "id" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "insightKey" VARCHAR(180) NOT NULL,
    "status" VARCHAR(32) NOT NULL DEFAULT 'dismissed',
    "dismissedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "risk_insight_state_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "recurring_obligation_userId_status_nextDueDate_idx" ON "recurring_obligation"("userId", "status", "nextDueDate");

-- CreateIndex
CREATE INDEX "recurring_obligation_userId_type_idx" ON "recurring_obligation"("userId", "type");

-- CreateIndex
CREATE INDEX "merchant_preference_userId_idx" ON "merchant_preference"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "merchant_preference_userId_normalizedMerchant_key" ON "merchant_preference"("userId", "normalizedMerchant");

-- CreateIndex
CREATE INDEX "import_batch_userId_createdAt_idx" ON "import_batch"("userId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "import_batch_userId_fingerprint_key" ON "import_batch"("userId", "fingerprint");

-- CreateIndex
CREATE INDEX "risk_insight_state_userId_status_idx" ON "risk_insight_state"("userId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "risk_insight_state_userId_insightKey_key" ON "risk_insight_state"("userId", "insightKey");

-- AddForeignKey
ALTER TABLE "recurring_obligation" ADD CONSTRAINT "recurring_obligation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "merchant_preference" ADD CONSTRAINT "merchant_preference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "import_batch" ADD CONSTRAINT "import_batch_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "risk_insight_state" ADD CONSTRAINT "risk_insight_state_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
