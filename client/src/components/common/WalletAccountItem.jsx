import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/common/StatusBadge';
import { cn } from '@/lib/utils';

const SYNC_STATUS_MAP = {
  connected: { variant: 'success', label: 'Connected' },
  syncing: { variant: 'info', label: 'Syncing' },
  delayed: { variant: 'warning', label: 'Sync delayed' },
  disconnected: { variant: 'danger', label: 'Disconnected' },
  auth_required: { variant: 'warning', label: 'Auth required' },
  readonly: { variant: 'info', label: 'Read-only' },
  hidden: { variant: 'info', label: 'Hidden' },
  error: { variant: 'danger', label: 'Error' },
};

export function WalletAccountItem({
  name,
  type,
  maskedId,
  balanceFormatted,
  syncStatus = 'connected',
  selected = false,
  className,
}) {
  const status = SYNC_STATUS_MAP[syncStatus] ?? SYNC_STATUS_MAP.connected;

  return (
    <Card
      state={selected ? 'selected' : 'default'}
      className={cn('flex items-center justify-between gap-4 p-4', className)}
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate type-headline-sm text-on-surface">{name}</h3>
          <StatusBadge variant={status.variant} label={status.label} />
        </div>
        <p className="type-body-sm text-on-surface-muted">
          <span>{type}</span>
          {maskedId ? (
            <>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{maskedId}</span>
            </>
          ) : null}
        </p>
      </div>
      <div className="shrink-0 text-right">
        <p className="type-metric-sm text-on-surface tabular-nums">{balanceFormatted}</p>
      </div>
    </Card>
  );
}
