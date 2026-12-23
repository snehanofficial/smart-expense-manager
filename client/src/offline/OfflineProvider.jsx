import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useSession } from '@/lib/auth-client';
import { subscribeOfflineEvents } from './events';
import { getOutboxSummary, retryFailedOperations } from './outbox';
import {
  getCachedAccount,
  getSyncMeta,
  saveCachedAccount,
} from './repositories/account-repository';
import { listOpenConflicts, resolveConflict } from './repositories/conflicts-repository';
import { getStorageDiagnostics, requestPersistentStorage } from './storage';
import { registerBackgroundSync, runSyncCycle } from './sync-engine';

const OfflineContext = createContext(null);

const EMPTY_OUTBOX = { pending: 0, syncing: 0, failed: 0, conflict: 0, total: 0, items: [] };

export function OfflineProvider({ children }) {
  const queryClient = useQueryClient();
  const { data: session, error: sessionError } = useSession();

  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [cachedAccount, setCachedAccount] = useState(null);
  const [cachedAccountLoaded, setCachedAccountLoaded] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [outbox, setOutbox] = useState(EMPTY_OUTBOX);
  const [conflicts, setConflicts] = useState([]);
  const [syncMeta, setSyncMeta] = useState(null);
  const [storage, setStorage] = useState(null);
  const [authExpiredDuringSync, setAuthExpiredDuringSync] = useState(false);
  const [hasUnsavedForm, setHasUnsavedForm] = useState(false);

  const syncTimerRef = useRef(null);
  const bootstrappedRef = useRef(null);

  const sessionUser = session?.user ?? null;
  const activeUser = sessionUser ?? (sessionError?.status !== 401 ? cachedAccount : null);
  const activeUserId = activeUser?.id ?? activeUser?.userId ?? null;
  const isOfflineMode = !isOnline || (!sessionUser && Boolean(cachedAccount));

  const refreshLocalStatus = useCallback(async (userId) => {
    if (!userId) {
      setOutbox(EMPTY_OUTBOX);
      setConflicts([]);
      setSyncMeta(null);
      return;
    }
    try {
      const [nextOutbox, nextConflicts, nextMeta, nextStorage] = await Promise.all([
        getOutboxSummary(userId).catch(() => EMPTY_OUTBOX),
        listOpenConflicts(userId).catch(() => []),
        getSyncMeta(userId).catch(() => null),
        getStorageDiagnostics().catch(() => null),
      ]);
      setOutbox(nextOutbox);
      setConflicts(nextConflicts);
      setSyncMeta(nextMeta);
      setStorage(nextStorage);
    } catch {
      // Gracefully degrade when IndexedDB is unavailable in restricted browser contexts.
    }
  }, []);

  // Load cached trusted-device account metadata once on startup.
  useEffect(() => {
    let active = true;
    getCachedAccount()
      .then((account) => {
        if (active) {
          setCachedAccount(account);
          setCachedAccountLoaded(true);
        }
      })
      .catch(() => {
        if (active) setCachedAccountLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Save non-secret identity metadata whenever online Better Auth returns a valid session.
  useEffect(() => {
    if (!sessionUser?.id) return;
    saveCachedAccount(sessionUser).then((saved) => {
      setAuthExpiredDuringSync(false);
      if (saved) setCachedAccount(saved);
    });
  }, [sessionUser]);

  // Listen to browser online/offline transitions.
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncNow = useCallback(
    async (options = {}) => {
      if (!activeUserId) return null;
      let result = null;
      try {
        result = await runSyncCycle(activeUserId, {
          currency: activeUser?.currency ?? 'INR',
          timezone: activeUser?.timezone ?? 'Asia/Kolkata',
          ...options,
        });
      } catch {
        return null;
      }
      await refreshLocalStatus(activeUserId);
      if (result && !result.skipped) {
        queryClient.invalidateQueries({ queryKey: ['expenses'] });
        queryClient.invalidateQueries({ queryKey: ['income'] });
        queryClient.invalidateQueries({ queryKey: ['categories'] });
        queryClient.invalidateQueries({ queryKey: ['budgets'] });
        queryClient.invalidateQueries({ queryKey: ['dashboard'] });
        queryClient.invalidateQueries({ queryKey: ['analytics'] });
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
        queryClient.invalidateQueries({ queryKey: ['savings-goals'] });
      }
      return result;
    },
    [activeUserId, activeUser, queryClient, refreshLocalStatus]
  );

  const scheduleSync = useCallback(
    (delayMs = 800) => {
      if (!activeUserId || !isOnline) return;
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(() => {
        syncNow();
      }, delayMs);
    },
    [activeUserId, isOnline, syncNow]
  );

  // Clean up debounce timer on unmount.
  useEffect(() => {
    return () => {
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, []);

  // Load local status when active user changes.
  useEffect(() => {
    const timer = setTimeout(() => {
      refreshLocalStatus(activeUserId);
    }, 0);
    return () => clearTimeout(timer);
  }, [activeUserId, refreshLocalStatus]);

  // Subscribe to local DB and cross-tab BroadcastChannel events.
  useEffect(() => {
    return subscribeOfflineEvents((event) => {
      if (event.userId && activeUserId && event.userId !== activeUserId) return;

      if (event.type === 'sync-started') {
        setIsSyncing(true);
      } else if (event.type === 'sync-completed' || event.type === 'sync-failed') {
        setIsSyncing(false);
        refreshLocalStatus(activeUserId);
      } else if (event.type === 'outbox-changed' || event.type === 'conflicts-changed' || event.type === 'sync-meta-updated' || event.type === 'storage-warning') {
        refreshLocalStatus(activeUserId);
        if (event.type === 'outbox-changed' && isOnline) {
          registerBackgroundSync();
          scheduleSync(600);
        }
      } else if (event.type === 'auth-expired') {
        setAuthExpiredDuringSync(true);
      }
    });
  }, [activeUserId, isOnline, refreshLocalStatus, scheduleSync]);

  // Initial bootstrap after successful online session.
  useEffect(() => {
    if (!sessionUser?.id || !isOnline) return;
    if (bootstrappedRef.current === sessionUser.id) return;
    bootstrappedRef.current = sessionUser.id;
    requestPersistentStorage().catch(() => {});
    syncNow();
  }, [sessionUser?.id, isOnline, syncNow]);

  // Re-sync when connectivity returns, tab becomes visible, or window focuses.
  useEffect(() => {
    if (!activeUserId) return undefined;

    const triggerIfOnline = () => {
      if (navigator.onLine) {
        syncNow();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        triggerIfOnline();
      }
    };

    window.addEventListener('online', triggerIfOnline);
    window.addEventListener('focus', triggerIfOnline);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('online', triggerIfOnline);
      window.removeEventListener('focus', triggerIfOnline);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [activeUserId, syncNow]);

  const handleRetryFailed = useCallback(async () => {
    if (!activeUserId) return;
    await retryFailedOperations(activeUserId);
    await syncNow();
  }, [activeUserId, syncNow]);

  const handleResolveConflict = useCallback(
    async (conflictId, choice) => {
      if (!activeUserId) return;
      await resolveConflict({ userId: activeUserId, conflictId, choice });
      await refreshLocalStatus(activeUserId);
      if (choice === 'keep_local' && isOnline) {
        await syncNow();
      } else {
        queryClient.invalidateQueries();
      }
    },
    [activeUserId, isOnline, queryClient, refreshLocalStatus, syncNow]
  );

  const downloadMoreHistory = useCallback(async () => {
    if (!activeUserId || !isOnline) return;
    const currentMonths = syncMeta?.windowMonths ?? 6;
    await syncNow({ windowMonths: Math.min(36, currentMonths + 6) });
  }, [activeUserId, isOnline, syncMeta?.windowMonths, syncNow]);

  const value = useMemo(
    () => ({
      isOnline,
      isOfflineMode,
      isSyncing,
      activeUser,
      activeUserId,
      cachedAccount,
      cachedAccountLoaded,
      outbox,
      conflicts,
      syncMeta,
      storage,
      authExpiredDuringSync,
      hasUnsavedForm,
      setHasUnsavedForm,
      syncNow,
      scheduleSync,
      retryFailed: handleRetryFailed,
      resolveConflict: handleResolveConflict,
      downloadMoreHistory,
      refreshLocalStatus: () => refreshLocalStatus(activeUserId),
    }),
    [
      isOnline,
      isOfflineMode,
      isSyncing,
      activeUser,
      activeUserId,
      cachedAccount,
      cachedAccountLoaded,
      outbox,
      conflicts,
      syncMeta,
      storage,
      authExpiredDuringSync,
      hasUnsavedForm,
      syncNow,
      scheduleSync,
      handleRetryFailed,
      handleResolveConflict,
      downloadMoreHistory,
      refreshLocalStatus,
    ]
  );

  return <OfflineContext.Provider value={value}>{children}</OfflineContext.Provider>;
}

export function useOffline() {
  const ctx = useContext(OfflineContext);
  if (!ctx) {
    return {
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      isOfflineMode: false,
      isSyncing: false,
      activeUser: null,
      activeUserId: null,
      cachedAccount: null,
      cachedAccountLoaded: true,
      outbox: EMPTY_OUTBOX,
      conflicts: [],
      syncMeta: null,
      storage: null,
      authExpiredDuringSync: false,
      hasUnsavedForm: false,
      setHasUnsavedForm: () => {},
      syncNow: async () => null,
      scheduleSync: () => {},
      retryFailed: async () => {},
      resolveConflict: async () => {},
      downloadMoreHistory: async () => {},
      refreshLocalStatus: async () => {},
    };
  }
  return ctx;
}
