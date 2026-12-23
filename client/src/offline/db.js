import { openDB } from 'idb';

export const OFFLINE_DB_NAME = 'ledgerline-offline-db';
export const OFFLINE_DB_VERSION = 3;

export const STORES = {
  ACCOUNTS: 'accounts',
  CATEGORIES: 'categories',
  EXPENSES: 'expenses',
  INCOME: 'income',
  MONTHLY_BUDGETS: 'monthlyBudgets',
  CATEGORY_BUDGETS: 'categoryBudgets',
  NOTIFICATIONS: 'notifications',
  SAVINGS_GOALS: 'savingsGoals',
  SAVINGS_CONTRIBUTIONS: 'savingsContributions',
  OBLIGATIONS: 'obligations',
  FORESIGHT_SETTINGS: 'foresightSettings',
  MERCHANT_PREFERENCES: 'merchantPreferences',
  SYNC_META: 'syncMeta',
  OUTBOX: 'outbox',
  CONFLICTS: 'conflicts',
  LOCKS: 'locks',
};

let dbPromise = null;

function createSchema(db) {
  if (!db.objectStoreNames.contains(STORES.ACCOUNTS)) {
    db.createObjectStore(STORES.ACCOUNTS, { keyPath: 'userId' });
  }

  if (!db.objectStoreNames.contains(STORES.CATEGORIES)) {
    const store = db.createObjectStore(STORES.CATEGORIES, { keyPath: ['userId', 'id'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserType', ['userId', 'type']);
  }

  if (!db.objectStoreNames.contains(STORES.EXPENSES)) {
    const store = db.createObjectStore(STORES.EXPENSES, { keyPath: ['userId', 'id'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserDate', ['userId', 'date']);
    store.createIndex('byUserCategory', ['userId', 'categoryId']);
    store.createIndex('byUserSyncStatus', ['userId', 'syncStatus']);
  }

  if (!db.objectStoreNames.contains(STORES.INCOME)) {
    const store = db.createObjectStore(STORES.INCOME, { keyPath: ['userId', 'id'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserDate', ['userId', 'date']);
    store.createIndex('byUserCategory', ['userId', 'categoryId']);
    store.createIndex('byUserSyncStatus', ['userId', 'syncStatus']);
  }

  if (!db.objectStoreNames.contains(STORES.MONTHLY_BUDGETS)) {
    const store = db.createObjectStore(STORES.MONTHLY_BUDGETS, { keyPath: ['userId', 'month'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserSyncStatus', ['userId', 'syncStatus']);
  }

  if (!db.objectStoreNames.contains(STORES.CATEGORY_BUDGETS)) {
    const store = db.createObjectStore(STORES.CATEGORY_BUDGETS, {
      keyPath: ['userId', 'month', 'categoryId'],
    });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserMonth', ['userId', 'month']);
    store.createIndex('byUserSyncStatus', ['userId', 'syncStatus']);
  }

  if (!db.objectStoreNames.contains(STORES.NOTIFICATIONS)) {
    const store = db.createObjectStore(STORES.NOTIFICATIONS, { keyPath: ['userId', 'id'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserRead', ['userId', 'isRead']);
    store.createIndex('byUserDedupeKey', ['userId', 'dedupeKey']);
  }

  if (!db.objectStoreNames.contains(STORES.SAVINGS_GOALS)) {
    const store = db.createObjectStore(STORES.SAVINGS_GOALS, { keyPath: ['userId', 'id'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserStatus', ['userId', 'status']);
  }

  if (!db.objectStoreNames.contains(STORES.SAVINGS_CONTRIBUTIONS)) {
    const store = db.createObjectStore(STORES.SAVINGS_CONTRIBUTIONS, {
      keyPath: ['userId', 'id'],
    });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserGoal', ['userId', 'savingsGoalId']);
  }

  if (!db.objectStoreNames.contains(STORES.OBLIGATIONS)) {
    const store = db.createObjectStore(STORES.OBLIGATIONS, { keyPath: ['userId', 'id'] });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserStatus', ['userId', 'status']);
  }

  if (!db.objectStoreNames.contains(STORES.FORESIGHT_SETTINGS)) {
    db.createObjectStore(STORES.FORESIGHT_SETTINGS, { keyPath: 'userId' });
  }

  if (!db.objectStoreNames.contains(STORES.MERCHANT_PREFERENCES)) {
    const store = db.createObjectStore(STORES.MERCHANT_PREFERENCES, {
      keyPath: ['userId', 'normalizedMerchant'],
    });
    store.createIndex('byUser', 'userId');
  }

  if (!db.objectStoreNames.contains(STORES.SYNC_META)) {
    db.createObjectStore(STORES.SYNC_META, { keyPath: 'userId' });
  }

  if (!db.objectStoreNames.contains(STORES.OUTBOX)) {
    const store = db.createObjectStore(STORES.OUTBOX, { keyPath: 'operationId' });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserStatus', ['userId', 'status']);
    store.createIndex('byUserCreatedAt', ['userId', 'createdAt']);
    store.createIndex('byEntity', ['userId', 'entityType', 'entityId']);
  }

  if (!db.objectStoreNames.contains(STORES.CONFLICTS)) {
    const store = db.createObjectStore(STORES.CONFLICTS, { keyPath: 'conflictId' });
    store.createIndex('byUser', 'userId');
    store.createIndex('byUserStatus', ['userId', 'status']);
    store.createIndex('byEntity', ['userId', 'entityType', 'entityId']);
  }

  if (!db.objectStoreNames.contains(STORES.LOCKS)) {
    db.createObjectStore(STORES.LOCKS, { keyPath: 'lockKey' });
  }
}

export function isIndexedDBSupported() {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

export function getOfflineDb() {
  if (!isIndexedDBSupported()) {
    return Promise.reject(new Error('IndexedDB is not available in this browser context.'));
  }

  if (!dbPromise) {
    dbPromise = openDB(OFFLINE_DB_NAME, OFFLINE_DB_VERSION, {
      upgrade(db) {
        createSchema(db);
      },
      blocked() {
        // Another tab holds an older version open.
      },
      blocking() {
        // Close our handle cleanly so an upgraded tab can proceed.
        dbPromise?.then((db) => db.close()).catch(() => {});
        dbPromise = null;
      },
      terminated() {
        dbPromise = null;
      },
    });
  }

  return dbPromise;
}

export async function resetOfflineDbHandleForTests() {
  if (dbPromise) {
    try {
      const db = await dbPromise;
      db.close();
    } catch {
      // Ignore close errors in tests.
    }
    dbPromise = null;
  }
}

export function generateClientId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback RFC4122 v4 generator for older environments.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0;
    const value = char === 'x' ? rand : (rand & 0x3) | 0x8;
    return value.toString(16);
  });
}

export function isQuotaExceededError(error) {
  if (!error) return false;
  return (
    error.name === 'QuotaExceededError' ||
    error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    error.code === 22 ||
    error.code === 1014
  );
}
