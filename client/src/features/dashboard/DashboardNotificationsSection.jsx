import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function renderNotificationBadge(type) {
  switch (type) {
    case 'BUDGET_EXCEEDED':
      return <StatusBadge variant="danger" label="Exceeded" />;
    case 'BUDGET_90':
      return <StatusBadge variant="warning" label="90%" />;
    case 'BUDGET_80':
      return <StatusBadge variant="info" label="80%" />;
    case 'GOAL_PROGRESS_100':
      return <StatusBadge variant="success" label="Goal reached" />;
    case 'GOAL_PROGRESS_75':
      return <StatusBadge variant="success" label="75% goal" />;
    case 'GOAL_PROGRESS_50':
      return <StatusBadge variant="info" label="50% goal" />;
    case 'GOAL_PROGRESS_25':
      return <StatusBadge variant="info" label="25% goal" />;
    case 'GOAL_OVERDUE':
      return <StatusBadge variant="danger" label="Goal overdue" />;
    case 'GOAL_UPCOMING_TARGET':
      return <StatusBadge variant="warning" label="Due soon" />;
    case 'GOAL_CONTRIBUTION_RECORDED':
      return <StatusBadge variant="success" label="Saved" />;
    case 'GOAL_CREATED':
      return <StatusBadge variant="info" label="New goal" />;
    default:
      return <StatusBadge variant="info" label="Alert" />;
  }
}

export function DashboardNotificationsSection({ notifications }) {
  const unreadCount = notifications?.unreadCount ?? 0;
  const latest = notifications?.latest ?? [];

  return (
    <Card className="lg:col-span-5">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>Budget Alerts</CardTitle>
            <Badge variant={unreadCount > 0 ? 'warning' : 'default'} className="tabular-nums">
              {unreadCount} unread
            </Badge>
          </div>
          <CardDescription>Latest threshold notifications for your account.</CardDescription>
        </div>
        <Link
          to="/notifications"
          className="shrink-0 type-label-md text-primary underline-offset-4 hover:underline"
        >
          View all
        </Link>
      </CardHeader>

      <CardContent>
        {latest.length === 0 ? (
          <div className="flex items-center gap-3 rounded-sm border border-border-subtle bg-surface-sunken p-4 type-body-sm text-on-surface-secondary">
            <Bell className="size-4 shrink-0 text-on-surface-muted" aria-hidden="true" />
            <span>No budget alerts triggered yet.</span>
          </div>
        ) : (
          <ul className="flex flex-col gap-2.5">
            {latest.map((item) => (
              <li
                key={item.id}
                className={`rounded-sm border px-3.5 py-3 type-body-sm ${
                  item.isRead
                    ? 'border-border-subtle bg-surface-sunken text-on-surface-secondary'
                    : 'border-border-default bg-surface-raised text-on-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {renderNotificationBadge(item.type)}
                    <Badge variant="default">
                      {item.scope === 'SAVINGS_GOAL'
                        ? item.savingsGoalName || 'Savings Goal'
                        : item.scope === 'CATEGORY'
                          ? item.categoryName || 'Category'
                          : 'Overall'}
                    </Badge>
                  </div>
                  {!item.isRead ? (
                    <span className="type-label-sm font-medium text-primary">Unread</span>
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
