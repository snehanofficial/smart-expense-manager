import { prisma as defaultPrisma } from '../../lib/prisma.js';
import { dateOnlyToUtcDate } from './transactions.dates.js';

const CATEGORY_SELECT = {
  id: true,
  userId: true,
  name: true,
  type: true,
  isDefault: true,
  createdAt: true,
};

const TRANSACTION_SELECT = {
  id: true,
  userId: true,
  categoryId: true,
  amount: true,
  date: true,
  description: true,
  createdAt: true,
  updatedAt: true,
  category: {
    select: {
      id: true,
      name: true,
      type: true,
      isDefault: true,
    },
  },
};

function buildDateFilter(from, to) {
  if (!from && !to) return undefined;
  const filter = {};
  if (from) filter.gte = dateOnlyToUtcDate(from);
  if (to) filter.lte = dateOnlyToUtcDate(to);
  return filter;
}

function buildTransactionWhere({ userId, from, to, categoryId, search }) {
  const where = { userId };

  const dateFilter = buildDateFilter(from, to);
  if (dateFilter) {
    where.date = dateFilter;
  }

  if (categoryId) {
    where.categoryId = categoryId;
  }

  if (search && search.trim().length > 0) {
    where.description = {
      contains: search.trim(),
      mode: 'insensitive',
    };
  }

  return where;
}

function buildOrderBy(sortBy = 'date', sortOrder = 'desc') {
  const allowedSortFields = new Set(['date', 'amount', 'createdAt']);
  const field = allowedSortFields.has(sortBy) ? sortBy : 'date';
  const direction = sortOrder === 'asc' ? 'asc' : 'desc';

  if (field === 'createdAt') {
    return [{ createdAt: direction }, { id: direction }];
  }

  return [{ [field]: direction }, { createdAt: direction }, { id: direction }];
}

export function createTransactionsRepository(prismaClient = defaultPrisma) {
  return {
    async listAvailableCategories({ userId, type }) {
      const where = {
        OR: [{ isDefault: true, userId: null }, { userId }],
      };

      if (type) {
        where.type = type;
      }

      return prismaClient.category.findMany({
        where,
        select: CATEGORY_SELECT,
        orderBy: [{ isDefault: 'desc' }, { name: 'asc' }],
      });
    },

    async findAccessibleCategoryById({ userId, categoryId }) {
      return prismaClient.category.findFirst({
        where: {
          id: categoryId,
          OR: [{ isDefault: true, userId: null }, { userId }],
        },
        select: CATEGORY_SELECT,
      });
    },

    async createExpense({ userId, categoryId, amount, date, description }) {
      return prismaClient.expense.create({
        data: {
          userId,
          categoryId,
          amount,
          date: dateOnlyToUtcDate(date),
          description: description ?? '',
        },
        select: TRANSACTION_SELECT,
      });
    },

    async listExpenses({ userId, from, to, categoryId, search, sortBy, sortOrder, page, limit }) {
      const where = buildTransactionWhere({ userId, from, to, categoryId, search });
      const skip = (page - 1) * limit;

      const [items, total] = await Promise.all([
        prismaClient.expense.findMany({
          where,
          select: TRANSACTION_SELECT,
          orderBy: buildOrderBy(sortBy, sortOrder),
          skip,
          take: limit,
        }),
        prismaClient.expense.count({ where }),
      ]);

      return { items, total };
    },

    async findExpenseByIdForUser({ userId, id }) {
      return prismaClient.expense.findFirst({
        where: { id, userId },
        select: TRANSACTION_SELECT,
      });
    },

    async updateExpenseByIdForUser({ userId, id, data }) {
      const updateData = { ...data };
      if (updateData.date) {
        updateData.date = dateOnlyToUtcDate(updateData.date);
      }

      return prismaClient.expense.update({
        where: { id, userId },
        data: updateData,
        select: TRANSACTION_SELECT,
      });
    },

    async deleteExpenseByIdForUser({ userId, id }) {
      return prismaClient.expense.delete({
        where: { id, userId },
        select: TRANSACTION_SELECT,
      });
    },

    async findExpensesInRange({ userId, from, to }) {
      const where = buildTransactionWhere({ userId, from, to });
      return prismaClient.expense.findMany({
        where,
        select: TRANSACTION_SELECT,
        orderBy: [{ date: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
      });
    },

    async findRecentExpenses({ userId, limit }) {
      return prismaClient.expense.findMany({
        where: { userId },
        select: TRANSACTION_SELECT,
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
        take: limit,
      });
    },

    async createIncome({ userId, categoryId, amount, date, description }) {
      return prismaClient.income.create({
        data: {
          userId,
          categoryId,
          amount,
          date: dateOnlyToUtcDate(date),
          description: description ?? '',
        },
        select: TRANSACTION_SELECT,
      });
    },

    async listIncome({ userId, from, to, categoryId, search, sortBy, sortOrder, page, limit }) {
      const where = buildTransactionWhere({ userId, from, to, categoryId, search });
      const skip = (page - 1) * limit;

      const [items, total] = await Promise.all([
        prismaClient.income.findMany({
          where,
          select: TRANSACTION_SELECT,
          orderBy: buildOrderBy(sortBy, sortOrder),
          skip,
          take: limit,
        }),
        prismaClient.income.count({ where }),
      ]);

      return { items, total };
    },

    async findIncomeByIdForUser({ userId, id }) {
      return prismaClient.income.findFirst({
        where: { id, userId },
        select: TRANSACTION_SELECT,
      });
    },

    async updateIncomeByIdForUser({ userId, id, data }) {
      const updateData = { ...data };
      if (updateData.date) {
        updateData.date = dateOnlyToUtcDate(updateData.date);
      }

      return prismaClient.income.update({
        where: { id, userId },
        data: updateData,
        select: TRANSACTION_SELECT,
      });
    },

    async deleteIncomeByIdForUser({ userId, id }) {
      return prismaClient.income.delete({
        where: { id, userId },
        select: TRANSACTION_SELECT,
      });
    },

    async findIncomeInRange({ userId, from, to }) {
      const where = buildTransactionWhere({ userId, from, to });
      return prismaClient.income.findMany({
        where,
        select: TRANSACTION_SELECT,
        orderBy: [{ date: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
      });
    },

    async findRecentIncome({ userId, limit }) {
      return prismaClient.income.findMany({
        where: { userId },
        select: TRANSACTION_SELECT,
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }, { id: 'desc' }],
        take: limit,
      });
    },
  };
}

export const transactionsRepository = createTransactionsRepository();
