import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { Button } from '@/components/ui/button';
import { useOffline } from './OfflineProvider';

export function PwaUpdatePrompt() {
  const { isSyncing, hasUnsavedForm } = useOffline();
  const [dismissed, setDismissed] = useState(false);

  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError() {
      // Failed SW registration must never break the app.
    },
  });

  if (!needRefresh || dismissed) return null;

  const busy = isSyncing || hasUnsavedForm;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-20 z-50 flex max-w-sm items-center gap-3 rounded-md border border-border-default bg-surface-raised p-3.5 text-on-surface shadow-lg md:bottom-4"
    >
      <RefreshCw className="size-4 shrink-0 text-primary" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="type-label-md text-on-surface">Update available</p>
        <p className="type-body-sm text-on-surface-muted">
          {busy
            ? 'Finish saving or syncing before reloading.'
            : 'Reload to apply the latest version. Local data is preserved.'}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          disabled={busy}
          onClick={() => updateServiceWorker(true)}
        >
          Reload
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setDismissed(true)}
        >
          Later
        </Button>
      </div>
    </div>
  );
}
