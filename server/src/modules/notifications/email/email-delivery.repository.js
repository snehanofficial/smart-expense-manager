import { EMAIL_DELIVERY_STATUSES } from '@smart-expense-manager/contracts';

export function createPrismaEmailDeliveryRepository(prismaClient) {
  return {
    async getUserEmailPreference(userId) {
      return prismaClient.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          emailNotificationsEnabled: true,
          currency: true,
          timezone: true,
        },
      });
    },

    async enqueueManyIgnoreDuplicates(records) {
      if (records.length === 0) return 0;
      const result = await prismaClient.emailDelivery.createMany({
        data: records,
        skipDuplicates: true,
      });
      return result.count;
    },

    async findById(id) {
      return prismaClient.emailDelivery.findUnique({
        where: { id },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              emailNotificationsEnabled: true,
            },
          },
        },
      });
    },

    async findReadyToProcess({ now = new Date(), limit = 20 }) {
      return prismaClient.emailDelivery.findMany({
        where: {
          OR: [
            {
              status: EMAIL_DELIVERY_STATUSES.PENDING,
              OR: [{ nextRetryAt: null }, { nextRetryAt: { lte: now } }],
            },
            {
              status: EMAIL_DELIVERY_STATUSES.FAILED,
              nextRetryAt: { lte: now },
            },
          ],
        },
        orderBy: { createdAt: 'asc' },
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              emailNotificationsEnabled: true,
            },
          },
        },
      });
    },

    async markProcessing(id) {
      return prismaClient.emailDelivery.update({
        where: { id },
        data: { status: EMAIL_DELIVERY_STATUSES.PROCESSING },
      });
    },

    async markAccepted({ id, provider, providerMessageId, attemptCount, acceptedAt = new Date() }) {
      return prismaClient.emailDelivery.update({
        where: { id },
        data: {
          status: EMAIL_DELIVERY_STATUSES.ACCEPTED,
          provider,
          providerMessageId,
          attemptCount,
          acceptedAt,
          nextRetryAt: null,
          lastError: null,
        },
      });
    },

    async markSent({ id, provider, providerMessageId, attemptCount, sentAt = new Date() }) {
      return prismaClient.emailDelivery.update({
        where: { id },
        data: {
          status: EMAIL_DELIVERY_STATUSES.SENT,
          provider,
          providerMessageId,
          attemptCount,
          sentAt,
          nextRetryAt: null,
          lastError: null,
        },
      });
    },

    async markSkipped({ id, provider, reason }) {
      return prismaClient.emailDelivery.update({
        where: { id },
        data: {
          status: EMAIL_DELIVERY_STATUSES.SKIPPED,
          provider,
          lastError: reason ? String(reason).slice(0, 500) : null,
          nextRetryAt: null,
        },
      });
    },

    async markFailed({
      id,
      provider,
      error,
      attemptCount,
      nextRetryAt = null,
      failedAt = new Date(),
    }) {
      return prismaClient.emailDelivery.update({
        where: { id },
        data: {
          status: EMAIL_DELIVERY_STATUSES.FAILED,
          provider,
          attemptCount,
          lastError: error ? String(error).slice(0, 500) : 'Email delivery failed.',
          failedAt,
          nextRetryAt,
        },
      });
    },
  };
}
