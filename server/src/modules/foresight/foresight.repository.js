import { prisma as defaultPrisma } from '../../lib/prisma.js';
import { parseDateOnlyUtc } from '../../utils/dates.js';

export function createForesightRepository(prismaClient = defaultPrisma) {
  return {
    async getUserForesightSettings(userId) {
      return prismaClient.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          currency: true,
          timezone: true,
          openingBalance: true,
          openingBalanceDate: true,
          minimumReserve: true,
        },
      });
    },

    async updateUserForesightSettings(userId, data) {
      const updateData = {};
      if (data.openingBalance !== undefined) {
        updateData.openingBalance = data.openingBalance;
      }
      if (data.openingBalanceDate !== undefined) {
        updateData.openingBalanceDate = data.openingBalanceDate
          ? parseDateOnlyUtc(data.openingBalanceDate)
          : null;
      }
      if (data.minimumReserve !== undefined) {
        updateData.minimumReserve = data.minimumReserve;
      }

      return prismaClient.user.update({
        where: { id: userId },
        data: updateData,
        select: {
          id: true,
          currency: true,
          timezone: true,
          openingBalance: true,
          openingBalanceDate: true,
          minimumReserve: true,
        },
      });
    },

    async listObligations(userId) {
      return prismaClient.recurringObligation.findMany({
        where: { userId },
        orderBy: [{ nextDueDate: 'asc' }, { merchant: 'asc' }],
      });
    },

    async findObligationByIdForUser(userId, id) {
      return prismaClient.recurringObligation.findFirst({
        where: { id, userId },
      });
    },

    async createObligation(userId, data) {
      return prismaClient.recurringObligation.create({
        data: {
          userId,
          merchant: data.merchant,
          type: data.type ?? 'EXPENSE',
          amount: data.amount,
          currency: data.currency ?? 'INR',
          categoryId: data.categoryId ?? null,
          frequency: data.frequency ?? 'MONTHLY',
          nextDueDate: parseDateOnlyUtc(data.nextDueDate),
          status: data.status ?? 'CONFIRMED',
          source: data.source ?? 'USER_CONFIRMED',
          notes: data.notes ?? '',
        },
      });
    },

    async updateObligation(userId, id, data) {
      const updateData = {};
      if (data.merchant !== undefined) updateData.merchant = data.merchant;
      if (data.type !== undefined) updateData.type = data.type;
      if (data.amount !== undefined) updateData.amount = data.amount;
      if (data.categoryId !== undefined) updateData.categoryId = data.categoryId;
      if (data.frequency !== undefined) updateData.frequency = data.frequency;
      if (data.nextDueDate !== undefined) updateData.nextDueDate = parseDateOnlyUtc(data.nextDueDate);
      if (data.status !== undefined) updateData.status = data.status;
      if (data.source !== undefined) updateData.source = data.source;
      if (data.notes !== undefined) updateData.notes = data.notes;

      return prismaClient.recurringObligation.update({
        where: { id, userId },
        data: updateData,
      });
    },

    async deleteObligation(userId, id) {
      return prismaClient.recurringObligation.delete({
        where: { id, userId },
      });
    },

    async listActiveRiskInsightStates(userId, now = new Date()) {
      return prismaClient.riskInsightState.findMany({
        where: {
          userId,
          OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
        },
      });
    },

    async upsertRiskInsightState(userId, { insightKey, status, suppressDays = 30 }) {
      const now = new Date();
      const expiresAt =
        status === 'dismissed'
          ? new Date(now.getTime() + suppressDays * 24 * 60 * 60 * 1000)
          : null;

      return prismaClient.riskInsightState.upsert({
        where: {
          userId_insightKey: { userId, insightKey },
        },
        update: {
          status,
          dismissedAt: status === 'dismissed' ? now : null,
          expiresAt,
        },
        create: {
          userId,
          insightKey,
          status,
          dismissedAt: status === 'dismissed' ? now : null,
          expiresAt,
        },
      });
    },
  };
}

export const foresightRepository = createForesightRepository();
