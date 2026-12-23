import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ALERT_STYLES = {
  info: {
    container: 'border-info bg-info-container text-info',
    icon: Info,
    role: 'status',
  },
  success: {
    container: 'border-success bg-success-container text-success',
    icon: CheckCircle2,
    role: 'status',
  },
  warning: {
    container: 'border-warning bg-warning-container text-warning',
    icon: AlertTriangle,
    role: 'status',
  },
  error: {
    container: 'border-danger bg-danger-container text-danger',
    icon: XCircle,
    role: 'alert',
  },
};

export function InlineAlert({
  variant = 'info',
  title,
  message,
  children,
  action,
  onDismiss,
  className,
  ...props
}) {
  const config = ALERT_STYLES[variant] ?? ALERT_STYLES.info;
  const Icon = config.icon;
  const content = message ?? children;

  return (
    <div
      role={config.role}
      className={cn(
        'flex items-start justify-between gap-3 rounded-sm border px-3 py-2.5 type-body-md',
        config.container,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2">
        <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <div className="min-w-0 space-y-0.5">
          {title ? <p className="type-label-lg text-on-surface">{title}</p> : null}
          {content ? <div className="type-body-md">{content}</div> : null}
          {action ? <div className="pt-2">{action}</div> : null}
        </div>
      </div>
      {onDismiss ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          aria-label="Dismiss alert"
          className="-my-1 -mr-1.5 size-8 text-current hover:bg-surface-hover hover:text-on-surface"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}
