import { describe, expect, it, vi } from 'vitest';
import { createCaptureService } from './capture.service.js';

describe('captureService', () => {
  it('checks duplicates, prevents duplicate batch imports, and reverses only batch records', async () => {
    const batches = new Map();
    const deletedLog = [];
    const repo = {
      listMerchantPreferences: vi.fn(async () => []),
      upsertMerchantPreference: vi.fn(async (_uid, data) => ({
        id: 'mp-1',
        ...data,
        updatedAt: new Date('2026-12-23T00:00:00.000Z'),
      })),
      findImportBatchByFingerprint: vi.fn(async (userId, fp) => {
        for (const b of batches.values()) {
          if (b.userId === userId && b.fingerprint === fp && !b.reversedAt) return b;
        }
        return null;
      }),
      listImportBatches: vi.fn(async (userId) =>
        [...batches.values()].filter((b) => b.userId === userId)
      ),
      findImportBatchByIdForUser: vi.fn(async (userId, id) => {
        const b = batches.get(id);
        return b && b.userId === userId ? b : null;
      }),
      commitImportBatchTransaction: vi.fn(async ({ userId, source, filename, fingerprint, rows }) => {
        const batch = {
          id: 'batch-1',
          userId,
          source,
          filename,
          fingerprint,
          rowCount: rows.length,
          importedExpenseIds: rows.filter((r) => r.type === 'EXPENSE').map((_, i) => `exp-${i}`),
          importedIncomeIds: rows.filter((r) => r.type === 'INCOME').map((_, i) => `inc-${i}`),
          reversedAt: null,
          createdAt: new Date('2026-12-23T00:00:00.000Z'),
        };
        batches.set(batch.id, batch);
        return batch;
      }),
      reverseImportBatchTransaction: vi.fn(async ({ batchId, expenseIds, incomeIds }) => {
        const b = batches.get(batchId);
        b.reversedAt = new Date('2026-12-23T01:00:00.000Z');
        deletedLog.push({ expenseIds, incomeIds });
        return {
          updatedBatch: b,
          deletedExpenses: expenseIds.length,
          deletedIncome: incomeIds.length,
        };
      }),
    };

    const transactionsReadService = {
      getTransactionsForAnalytics: vi.fn(async () => ({
        items: [
          {
            id: 'existing-1',
            type: 'EXPENSE',
            amount: '250.00',
            date: '2026-12-20',
            description: 'Swiggy Order',
          },
        ],
      })),
      getCategoryMetadata: vi.fn(async () => [
        { id: '11111111-1111-4111-8111-111111111111', name: 'Food', type: 'EXPENSE' },
      ]),
    };

    const service = createCaptureService({ repository: repo, transactionsReadService });

    const dupCheck = await service.checkDuplicates({
      userId: 'user-a',
      candidates: [
        { clientRowId: 'r1', type: 'EXPENSE', amount: '250.00', date: '2026-12-20', description: 'swiggy order' },
        { clientRowId: 'r2', type: 'EXPENSE', amount: '99.00', date: '2026-12-21', description: 'Coffee' },
      ],
    });
    expect(dupCheck.results[0].isPossibleDuplicate).toBe(true);
    expect(dupCheck.results[1].isPossibleDuplicate).toBe(false);

    const committed = await service.commitImportBatch({
      userId: 'user-a',
      data: {
        source: 'CSV',
        filename: 'dec.csv',
        fingerprint: 'sha256-unique-batch-fp',
        rows: [
          {
            type: 'EXPENSE',
            categoryId: '11111111-1111-4111-8111-111111111111',
            amount: '99.00',
            date: '2026-12-21',
            description: 'Coffee',
          },
        ],
      },
    });
    expect(committed.importedExpenseCount).toBe(1);

    // Duplicate re-import rejected with 409
    await expect(
      service.commitImportBatch({
        userId: 'user-a',
        data: {
          source: 'CSV',
          filename: 'dec.csv',
          fingerprint: 'sha256-unique-batch-fp',
          rows: [
            {
              type: 'EXPENSE',
              categoryId: '11111111-1111-4111-8111-111111111111',
              amount: '99.00',
              date: '2026-12-21',
              description: 'Coffee',
            },
          ],
        },
      })
    ).rejects.toMatchObject({ statusCode: 409 });

    // Other user cannot reverse
    await expect(
      service.reverseImportBatch({ userId: 'user-b', batchId: committed.id })
    ).rejects.toMatchObject({ statusCode: 404 });

    // Owner can reverse cleanly
    const reversed = await service.reverseImportBatch({ userId: 'user-a', batchId: committed.id });
    expect(reversed.deletedExpenses).toBe(1);
    expect(deletedLog[0].expenseIds).toEqual(['exp-0']);
  });
});
