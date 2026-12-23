-- CreateEnum
CREATE TYPE "EmailDeliveryStatus" AS ENUM ('PENDING', 'PROCESSING', 'ACCEPTED', 'SENT', 'DELIVERED', 'FAILED', 'SKIPPED');

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "emailNotificationsEnabled" BOOLEAN NOT NULL DEFAULT true;

-- CreateTable
CREATE TABLE "email_delivery" (
    "id" UUID NOT NULL,
    "notificationId" UUID NOT NULL,
    "userId" TEXT NOT NULL,
    "recipientEmail" VARCHAR(320) NOT NULL,
    "dedupeKey" VARCHAR(200) NOT NULL,
    "notificationType" "NotificationType" NOT NULL,
    "status" "EmailDeliveryStatus" NOT NULL DEFAULT 'PENDING',
    "provider" VARCHAR(50) NOT NULL,
    "providerMessageId" VARCHAR(200),
    "attemptCount" INTEGER NOT NULL DEFAULT 0,
    "maxAttempts" INTEGER NOT NULL DEFAULT 3,
    "nextRetryAt" TIMESTAMP(3),
    "lastError" VARCHAR(500),
    "failedAt" TIMESTAMP(3),
    "sentAt" TIMESTAMP(3),
    "acceptedAt" TIMESTAMP(3),
    "deliveredAt" TIMESTAMP(3),
    "payload" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "email_delivery_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "email_delivery_notificationId_key" ON "email_delivery"("notificationId");

-- CreateIndex
CREATE UNIQUE INDEX "email_delivery_dedupeKey_key" ON "email_delivery"("dedupeKey");

-- CreateIndex
CREATE INDEX "email_delivery_status_nextRetryAt_idx" ON "email_delivery"("status", "nextRetryAt");

-- CreateIndex
CREATE INDEX "email_delivery_userId_createdAt_idx" ON "email_delivery"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "email_delivery" ADD CONSTRAINT "email_delivery_notificationId_fkey" FOREIGN KEY ("notificationId") REFERENCES "notification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "email_delivery" ADD CONSTRAINT "email_delivery_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
