import { getOfflineDb, isQuotaExceededError, STORES } from './db';
import { emitOfflineEvent } from './events';

export async function getStorageDiagnostics() {
  const result = {
    supported: false,
    usageBytes: null,
    quotaBytes: null,
    usagePercent: null,
    persisted: null,
    warning: null,
  };

  if (typeof navigator === 'undefined' || !navigator.storage) {
    return result;
  }

  result.supported = true;

  try {
    if (typeof navigator.storage.estimate === 'function') {
      const estimate = await navigator.storage.estimate();
      result.usageBytes = estimate.usage ?? null;
      result.quotaBytes = estimate.quota ?? null;
      if (result.usageBytes !== null && result.quotaBytes && result.quotaBytes > 0) {
        result.usagePercent = Math.round((result.usageBytes / result.quotaBytes) * 100);
        if (result.usagePercent >= 85) {
          result.warning =
            'Local storage is nearly full. Sync pending changes before downloading more history.';
        }
      }
    }
    if (typeof navigator.storage.persisted === 'function') {
      result.persisted = await navigator.storage.persisted();
    }
  } catch {
    // Storage API may be restricted in private browsing contexts.
  }

  return result;
}

export async function requestPersistentStorage() {
  if (typeof navigator === 'undefined' || !navigator.storage?.persist) {
    return false;
  }
  try {
    const already = await navigator.storage.persisted?.();
    if (already) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export async function recordStorageWarning(userId, error) {
  if (!isQuotaExceededError(error)) return false;
  const message =
    'Device storage quota reached. Pending changes were preserved; free browser space to continue caching.';
  if (userId) {
    try {
      const db = await getOfflineDb();
      const existing = (await db.get(STORES.SYNC_META, userId)) ?? { userId };
      await db.put(STORES.SYNC_META, {
        ...existing,
        storageWarning: message,
      });
    } catch {
      // Do not throw if storage itself is full.
    }
  }
  emitOfflineEvent('storage-warning', { userId, message });
  return true;
}

export function formatBytes(bytes) {
  if (bytes === null || bytes === undefined || Number.isNaN(bytes)) return 'Unavailable';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
