import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CloudOff,
  Download,
  RefreshCw,
  WifiOff,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { useOffline } from './OfflineProvider';
import { formatBytes } from './storage';

function formatRelativeTime(isoString) {
  if (!isoString) return 'Not synced yet';
  const diffSec = Math.max(0, Math.round((Date.now() - Date.parse(isoString)) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(isoString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  });
}

export function OfflineStatusControl() {
  const {
    isOnline,
    isSyncing,
    outbox,
    conflicts,
    syncMeta,
    storage,
    authExpiredDuringSync,
    syncNow,
    retryFailed,
    resolveConflict,
    downloadMoreHistory,
  } = useOffline();

  const [open, setOpen] = useState(false);

  const pendingCount = outbox.pending + outbox.syncing;
  const hasConflicts = conflicts.length > 0;
  const hasFailed = outbox.failed > 0;

  let label = 'Synced';
  let Icon = CheckCircle2;
  let toneClass = 'border-border-subtle bg-surface text-on-surface-secondary';

  if (hasConflicts) {
    label = `${conflicts.length} conflict${conflicts.length === 1 ? '' : 's'}`;
    Icon = AlertTriangle;
    toneClass = 'border-danger/60 bg-danger-container text-danger';
  } else if (hasFailed) {
    label = `${outbox.failed} failed`;
    Icon = AlertTriangle;
    toneClass = 'border-danger/60 bg-danger-container text-danger';
  } else if (authExpiredDuringSync) {
    label = 'Sign in to sync';
    Icon = AlertTriangle;
    toneClass = 'border-warning/60 bg-warning-container text-warning';
  } else if (isSyncing) {
    label = 'Syncing…';
    Icon = RefreshCw;
    toneClass = 'border-info/50 bg-info-container text-info';
  } else if (!isOnline) {
    label = pendingCount > 0 ? `Offline · ${pendingCount} pending` : 'Offline';
    Icon = WifiOff;
    toneClass = 'border-warning/60 bg-warning-container text-warning';
  } else if (pendingCount > 0) {
    label = `${pendingCount} pending`;
    Icon = CloudOff;
    toneClass = 'border-info/50 bg-info-container text-info';
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Sync status: ${label}`}
        aria-live="polite"
        className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 type-label-md transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus ${toneClass}`}
      >
        <Icon
          className={`size-3.5 shrink-0 ${isSyncing ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span className="max-w-[140px] truncate">{label}</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Offline &amp; Sync Status</DialogTitle>
            <DialogDescription>
              Local changes are saved immediately on this device and synced safely when online.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 gap-3 rounded-md border border-border-subtle bg-surface-sunken p-3 text-sm">
              <div>
                <dt className="text-on-surface-muted">Connection</dt>
                <dd className="font-medium text-on-surface">{isOnline ? 'Online' : 'Offline'}</dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">Last synced</dt>
                <dd className="font-medium text-on-surface tabular-nums">
                  {formatRelativeTime(syncMeta?.lastSuccessfulSyncAt)}
                </dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">Pending changes</dt>
                <dd className="font-medium text-on-surface tabular-nums">{pendingCount}</dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">Failed / Conflicts</dt>
                <dd className="font-medium text-on-surface tabular-nums">
                  {outbox.failed} / {conflicts.length}
                </dd>
              </div>
            </dl>

            {syncMeta?.historyFrom && syncMeta?.historyTo ? (
              <p className="type-body-sm text-on-surface-secondary">
                Cached history window:{' '}
                <span className="font-medium text-on-surface tabular-nums">
                  {syncMeta.historyFrom} to {syncMeta.historyTo}
                </span>{' '}
                ({syncMeta.windowMonths ?? 6} months).
              </p>
            ) : null}

            {storage?.supported ? (
              <p className="type-body-sm text-on-surface-muted tabular-nums">
                Storage used: {formatBytes(storage.usageBytes)} / {formatBytes(storage.quotaBytes)}
                {storage.persisted ? ' · Persistent' : ''}
              </p>
            ) : null}

            {syncMeta?.storageWarning ? (
              <p className="rounded-sm border border-warning/50 bg-warning-container p-2.5 type-body-sm text-warning">
                {syncMeta.storageWarning}
              </p>
            ) : null}

            {conflicts.length > 0 ? (
              <>
                <Separator />
                <div className="flex flex-col gap-3">
                  <p className="type-label-lg text-danger">Conflicts requiring review</p>
                  {conflicts.map((conflict) => (
                    <div
                      key={conflict.conflictId}
                      className="flex flex-col gap-2 rounded-md border border-danger/40 bg-surface-raised p-3"
                    >
                      <p className="type-body-sm font-medium text-on-surface">
                        {conflict.entityType} · {conflict.reason}
                      </p>
                      <div className="grid grid-cols-2 gap-2 type-body-sm text-on-surface-secondary">
                        <div>
                          <span className="text-on-surface-muted">Local amount: </span>
                          <span className="tabular-nums text-on-surface">
                            {conflict.localSnapshot?.amount ?? '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-on-surface-muted">Server amount: </span>
                          <span className="tabular-nums text-on-surface">
                            {conflict.serverSnapshot?.amount ?? 'Deleted'}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        <Button
                          type="button"
                          size="sm"
                          variant="secondary"
                          onClick={() => resolveConflict(conflict.conflictId, 'keep_server')}
                        >
                          Keep server version
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => resolveConflict(conflict.conflictId, 'keep_local')}
                        >
                          Keep my local version
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}

            <Separator />

            <div className="flex flex-wrap items-center justify-end gap-2">
              {hasFailed ? (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={!isOnline || isSyncing}
                  onClick={retryFailed}
                >
                  Retry failed
                </Button>
              ) : null}
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!isOnline || isSyncing}
                onClick={downloadMoreHistory}
              >
                <Download className="size-4" aria-hidden="true" />
                Load +6 months
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={!isOnline || isSyncing}
                onClick={() => syncNow()}
              >
                <RefreshCw
                  className={`size-4 ${isSyncing ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                Sync now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
