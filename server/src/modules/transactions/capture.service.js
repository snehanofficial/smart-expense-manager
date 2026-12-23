import {
  ERROR_CODES,
  buildRowFingerprint,
  normalizeMerchantName,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { captureRepository as defaultRepository } from './capture.repository.js';
import { transactionsReadService as defaultReadService } from './transactions.read-service.js';

function serializeBatch(batch) {
  return {
    id: batch.id,
    source: batch.source,
    filename: batch.filename ?? null,
    fingerprint: batch.fingerprint,
    rowCount: batch.rowCount,
    importedExpenseCount: Array.isArray(batch.importedExpenseIds) ? batch.importedExpenseIds.length : 0,
    importedIncomeCount: Array.isArray(batch.importedIncomeIds) ? batch.importedIncomeIds.length : 0,
    reversedAt: batch.reversedAt ? batch.reversedAt.toISOString() : null,
    createdAt: batch.createdAt.toISOString(),
  };
}

export function createCaptureService({
  repository = defaultRepository,
  transactionsReadService = defaultReadService,
  onExpenseChange = null,
} = {}) {
  return {
    async listMerchantPreferences({ userId }) {
      const items = await repository.listMerchantPreferences(userId);
      return items.map((item) => ({
        id: item.id,
        merchant: item.displayName,
        normalizedMerchant: item.normalizedMerchant,
        categoryId: item.categoryId,
        categoryType: item.categoryType,
        updatedAt: item.updatedAt.toISOString(),
      }));
    },

    async upsertMerchantPreference({ userId, data }) {
      const normalizedMerchant = normalizeMerchantName(data.merchant);
      if (!normalizedMerchant) {
        throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Invalid merchant name.');
      }
      const saved = await repository.upsertMerchantPreference(userId, {
        normalizedMerchant,
        displayName: data.merchant.trim(),
        categoryId: data.categoryId,
        categoryType: data.categoryType ?? 'EXPENSE',
      });
      return {
        id: saved.id,
        merchant: saved.displayName,
        normalizedMerchant: saved.normalizedMerchant,
        categoryId: saved.categoryId,
        categoryType: saved.categoryType,
        updatedAt: saved.updatedAt.toISOString(),
      };
    },

    async checkDuplicates({ userId, candidates }) {
      const dates = candidates.map((c) => c.date).toSorted();
      const from = dates[0];
      const to = dates[dates.length - 1];

      const existingResult = await transactionsReadService.getTransactionsForAnalytics({
        userId,
        from,
        to,
      });

      const existingFingerprints = new Set(
        (existingResult.items ?? []).map((tx) =>
          buildRowFingerprint({
            type: tx.type,
            date: tx.date,
            amount: tx.amount,
            description: tx.description,
          })
        )
      );

      const seenInBatch = new Set();
      const results = candidates.map((candidate) => {
        const fp = buildRowFingerprint(candidate);
        const matchesExisting = existingFingerprints.has(fp);
        const matchesInBatch = seenInBatch.has(fp);
        seenInBatch.add(fp);
        return {
          clientRowId: candidate.clientRowId,
          fingerprint: fp,
          isPossibleDuplicate: matchesExisting || matchesInBatch,
          duplicateReason: matchesExisting
            ? 'matches_existing_record'
            : matchesInBatch
              ? 'duplicate_in_batch'
              : null,
        };
      });

      return { results };
    },

    async listImportBatches({ userId }) {
      const batches = await repository.listImportBatches(userId);
      return batches.map(serializeBatch);
    },

    async commitImportBatch({ userId, data }) {
      const existingBatch = await repository.findImportBatchByFingerprint(userId, data.fingerprint);
      if (existingBatch) {
        throw new AppError(
          409,
          ERROR_CODES.CONFLICT,
          'This statement or import batch has already been imported. Reverse the previous batch first if you intend to re-import it.'
        );
      }

      // Verify all referenced categories are accessible to this user.
      const availableCategories = await transactionsReadService.getCategoryMetadata({ userId });
      const categoryMap = new Map(availableCategories.map((c) => [c.id, c]));
      for (const row of data.rows) {
        const cat = categoryMap.get(row.categoryId);
        if (!cat || cat.type !== row.type) {
          throw new AppError(
            400,
            ERROR_CODES.VALIDATION_ERROR,
            `Invalid ${row.type.toLowerCase()} category referenced in import batch.`
          );
        }
      }

      const normalizedPrefs = (data.merchantPreferences ?? [])
        .map((p) => ({
          normalizedMerchant: normalizeMerchantName(p.merchant),
          displayName: p.merchant.trim(),
          categoryId: p.categoryId,
          categoryType: p.categoryType ?? 'EXPENSE',
        }))
        .filter((p) => p.normalizedMerchant.length > 0);

      const batch = await repository.commitImportBatchTransaction({
        userId,
        source: data.source,
        filename: data.filename,
        fingerprint: data.fingerprint,
        rows: data.rows,
        merchantPreferences: normalizedPrefs,
      });

      if (typeof onExpenseChange === 'function') {
        const expenseMonths = [
          ...new Set(data.rows.filter((r) => r.type === 'EXPENSE').map((r) => r.date.slice(0, 7))),
        ];
        if (expenseMonths.length > 0) {
          try {
            await onExpenseChange({
              userId,
              affectedMonths: expenseMonths,
              affectedCategoryIds: [
                ...new Set(data.rows.filter((r) => r.type === 'EXPENSE').map((r) => r.categoryId)),
              ],
              reason: 'IMPORT_BATCH_COMMITTED',
            });
          } catch {
            // Do not fail a committed import if budget alert recalculation fails.
          }
        }
      }

      return serializeBatch(batch);
    },

    async reverseImportBatch({ userId, batchId }) {
      const batch = await repository.findImportBatchByIdForUser(userId, batchId);
      if (!batch) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Import batch not found.');
      }
      if (batch.reversedAt) {
        throw new AppError(409, ERROR_CODES.CONFLICT, 'This import batch has already been reversed.');
      }

      const expenseIds = Array.isArray(batch.importedExpenseIds) ? batch.importedExpenseIds : [];
      const incomeIds = Array.isArray(batch.importedIncomeIds) ? batch.importedIncomeIds : [];

      const { updatedBatch, deletedExpenses, deletedIncome } =
        await repository.reverseImportBatchTransaction({
          userId,
          batchId,
          expenseIds,
          incomeIds,
        });

      return {
        batch: serializeBatch(updatedBatch),
        deletedExpenses,
        deletedIncome,
      };
    },
  };
}
