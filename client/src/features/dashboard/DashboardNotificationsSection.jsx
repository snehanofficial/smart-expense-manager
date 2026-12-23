import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function getNotificationBadge(type) {
  if (type === 'BUDGET_EXCEEDED') {
    return <Badge variant="danger">Exceeded</Badge>;
  }
  if (type === 'BUDGET_90') {
    return <Badge variant="warning">90%</Badge>;
  }
  return <Badge variant="info">80%</Badge>;
}

export function DashboardNotificationsSection({ notifications }) {
  const unreadCount = notifications?.unreadCount ?? 0;
  const latest = notifications?.latest ?? [];

  return (
    <Card className="border-border-subtle bg-surface lg:col-span-5">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-semibold text-on-surface">Budget Alerts</CardTitle>
            <Badge variant={unreadCount > 0 ? 'warning' : 'outline'} className="tabular-nums">
              {unreadCount} unread
            </Badge>
          </div>
          <CardDescription className="mt-1 text-xs text-on-surface-secondary">
            Latest threshold notifications for your account.
          </CardDescription>
        </div>
        <Link
          to="/notifications"
          className="text-xs font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus"
        >
          View all
        </Link>
      </CardHeader>

      <CardContent>
        {latest.length === 0 ? (
          <div className="flex items-center gap-3 rounded-md border border-border-subtle bg-surface-sunken p-4 text-xs text-on-surface-secondary">
            <Bell className="size-4 shrink-0 text-on-surface-muted" aria-hidden="true" />
            <span>No budget alerts triggered yet.</span>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {latest.map((item) => (
              <li
                key={item.id}
                className={`rounded-md border px-3.5 py-3 text-xs ${
                  item.isRead
                    ? 'border-border-subtle bg-surface-sunken text-on-surface-secondary'
                    : 'border-border-default bg-surface-raised text-on-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {getNotificationBadge(item.type)}
                    <Badge variant="outline" className="text-[11px]">
                      {item.scope === 'CATEGORY' ? item.categoryName || 'Category' : 'Overall'}
                    </Badge>
                  </div>
                  {!item.isRead ? (
                    <span className="text-[11px] font-medium text-primary">Unread</span>
                  ) : null}
                </div>
                <p className="mt-2 leading-relaxed">{item.message}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
