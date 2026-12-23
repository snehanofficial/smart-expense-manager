export function createPrismaNotificationRepository(prismaClient) {
  return {
    async listByUser({ userId, page, limit, unreadOnly }) {
      const where = {
        userId,
        ...(unreadOnly ? { isRead: false } : {}),
      };

      const [items, total, unreadCount] = await Promise.all([
        prismaClient.notification.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          skip: (page - 1) * limit,
          take: limit,
          include: {
            category: {
              select: { name: true },
            },
            savingsGoal: {
              select: { name: true },
            },
          },
        }),
        prismaClient.notification.count({ where }),
        prismaClient.notification.count({
          where: { userId, isRead: false },
        }),
      ]);

      return { items, total, unreadCount };
    },

    async findById(id) {
      return prismaClient.notification.findUnique({
        where: { id },
        include: {
          category: {
            select: { name: true },
          },
          savingsGoal: {
            select: { name: true },
          },
        },
      });
    },

    async markReadById(id) {
      return prismaClient.notification.update({
        where: { id },
        data: { isRead: true },
        include: {
          category: {
            select: { name: true },
          },
          savingsGoal: {
            select: { name: true },
          },
        },
      });
    },

    async markAllReadByUser(userId) {
      const result = await prismaClient.notification.updateMany({
        where: { userId, isRead: false },
        data: { isRead: true },
      });
      return result.count;
    },

    async createManyIgnoreDuplicates(records) {
      const result = await prismaClient.notification.createMany({
        data: records,
        skipDuplicates: true,
      });
      return result.count;
    },

    async findByDedupeKeys(dedupeKeys) {
      if (!dedupeKeys || dedupeKeys.length === 0) {
        return [];
      }
      return prismaClient.notification.findMany({
        where: { dedupeKey: { in: dedupeKeys } },
        select: {
          id: true,
          userId: true,
          type: true,
          dedupeKey: true,
        },
      });
    },

    async deleteStaleForMonth({ userId, budgetPeriod, keepDedupeKeys }) {
      const result = await prismaClient.notification.deleteMany({
        where: {
          userId,
          budgetPeriod,
          savingsGoalId: null,
          scope: { in: ['OVERALL', 'CATEGORY'] },
          ...(keepDedupeKeys.length > 0 ? { dedupeKey: { notIn: keepDedupeKeys } } : {}),
        },
      });
      return result.count;
    },
  };
}
