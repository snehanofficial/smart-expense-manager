import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const STATUS_ICONS = {
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
  info: Info,
};

export function StatusBadge({
  variant = 'info',
  icon: IconProp,
  label,
  children,
  className,
  ...props
}) {
  const Icon = IconProp ?? STATUS_ICONS[variant];
  const text = label ?? children;

  return (
    <Badge variant={variant} className={className} {...props}>
      {Icon ? <Icon className="size-3 shrink-0" aria-hidden="true" /> : null}
      <span>{text}</span>
    </Badge>
  );
}
