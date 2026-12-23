import { useState } from 'react';
import { formatInTimeZone } from 'date-fns-tz';
import { AlertOctagon, AlertTriangle, Bell, Check, CheckCheck, Info } from 'lucide-react';
import {
  DEFAULT_TIMEZONE,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
} from '@smart-expense-manager/contracts';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from './useNotifications';

function getThresholdMeta(type) {
  if (type === NOTIFICATION_TYPES.BUDGET_EXCEEDED) {
    return {
      label: 'Exceeded (>100%)',
      variant: 'danger',
      Icon: AlertOctagon,
      accentClass: 'border-l-4 border-l-danger',
    };
  }
  if (type === NOTIFICATION_TYPES.BUDGET_90) {
    return {
      label: 'Near limit (90%)',
      variant: 'warning',
      Icon: AlertTriangle,
      accentClass: 'border-l-4 border-l-warning',
    };
  }
  return {
    label: 'Approaching (80%)',
    variant: 'info',
    Icon: Info,
    accentClass: 'border-l-4 border-l-info',
  };
}

function formatTimestamp(isoString) {
  try {
    return formatInTimeZone(new Date(isoString), DEFAULT_TIMEZONE, 'dd MMM yyyy, hh:mm a');
  } catch {
    return isoString;
  }
}

export function NotificationsPage() {
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const unreadOnly = filter === 'unread';

  const { data, isLoading, isError, error, refetch } = useNotifications({
    page,
    limit: 20,
    unreadOnly,
  });

  const markReadMutation = useMarkNotificationRead();
  const markAllMutation = useMarkAllNotificationsRead();

  const items = data?.items ?? [];
  const meta = data?.meta ?? { page: 1, totalPages: 0, unreadCount: 0, total: 0 };

  function handleFilterChange(nextFilter) {
    setFilter(nextFilter);
    setPage(1);
  }

  return (
    <PageContainer className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Persistent budget threshold alerts for approaching and exceeded limits."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant={meta.unreadCount > 0 ? 'warning' : 'outline'}
              className="h-9 gap-1.5 px-3 text-xs"
            >
              <Bell className="size-3.5" aria-hidden="true" />
              <span className="tabular-nums">{meta.unreadCount} unread</span>
            </Badge>

            <Button
              type="button"
              variant="secondary"
              className="min-h-11 gap-2"
              disabled={meta.unreadCount === 0 || markAllMutation.isPending}
              onClick={() => markAllMutation.mutate()}
            >
              <CheckCheck className="size-4" aria-hidden="true" />
              <span>Mark all as read</span>
            </Button>
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={filter} onValueChange={handleFilterChange}>
          <TabsList className="h-11 bg-surface-raised">
            <TabsTrigger value="all" className="min-h-9 px-4">
              All
            </TabsTrigger>
            <TabsTrigger value="unread" className="min-h-9 px-4">
              Unread only
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {!isLoading && !isError ? (
          <p className="tabular-nums text-xs text-on-surface-secondary">
            Showing {items.length} of {meta.total} {meta.total === 1 ? 'alert' : 'alerts'}
          </p>
        ) : null}
      </div>

      {isLoading ? <LoadingState label="Loading notifications…" rows={4} /> : null}

      {isError ? (
        <ErrorState
          title="Unable to load notifications"
          description={error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isLoading && !isError && items.length === 0 ? (
        <EmptyState
          title={unreadOnly ? 'No unread notifications' : 'No budget alerts yet'}
          description={
            unreadOnly
              ? 'All budget threshold alerts have been read. Switch to All to review past alerts.'
              : 'Alerts appear here automatically when your overall or category spending reaches 80%, 90%, or exceeds 100% of a configured monthly budget.'
          }
          action={
            unreadOnly ? (
              <Button
                type="button"
                variant="secondary"
                className="min-h-11"
                onClick={() => handleFilterChange('all')}
              >
                View all notifications
              </Button>
            ) : null
          }
        />
      ) : null}

      {!isLoading && !isError && items.length > 0 ? (
        <div className="space-y-4">
          <ul className="space-y-3" aria-label="Budget threshold notifications">
            {items.map((item) => {
              const threshold = getThresholdMeta(item.type);
              const ThresholdIcon = threshold.Icon;
              const scopeLabel =
                item.scope === NOTIFICATION_SCOPES.CATEGORY
                  ? `Category: ${item.categoryName || 'Budgeted Category'}`
                  : 'Overall Budget';

              return (
                <li key={item.id}>
                  <Card
                    className={`border-border-subtle bg-surface ${
                      item.isRead ? 'opacity-85' : threshold.accentClass
                    }`}
                  >
                    <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={threshold.variant} className="gap-1.5">
                            <ThresholdIcon className="size-3.5" aria-hidden="true" />
                            <span>{threshold.label}</span>
                          </Badge>

                          <Badge
                            variant="outline"
                            className="border-border-default bg-surface-sunken text-on-surface-secondary"
                          >
                            {scopeLabel}
                          </Badge>

                          <Badge
                            variant="outline"
                            className="tabular-nums border-border-subtle bg-surface-sunken text-on-surface-muted"
                          >
                            {item.budgetPeriod}
                          </Badge>

                          {!item.isRead ? (
                            <Badge variant="default" className="text-xs">
                              Unread
                            </Badge>
                          ) : (
                            <span className="text-xs text-on-surface-muted">Read</span>
                          )}
                        </div>

                        <p className="text-sm font-medium text-on-surface">{item.message}</p>

                        <p className="text-xs text-on-surface-muted">
                          {formatTimestamp(item.createdAt)} ({DEFAULT_TIMEZONE})
                        </p>
                      </div>

                      <div className="shrink-0">
                        {!item.isRead ? (
                          <Button
                            type="button"
                            variant="outline"
                            className="min-h-11 gap-2"
                            disabled={markReadMutation.isPending}
                            onClick={() => markReadMutation.mutate(item.id)}
                          >
                            <Check className="size-4" aria-hidden="true" />
                            <span>Mark as read</span>
                          </Button>
                        ) : null}
                      </div>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ul>

          {meta.totalPages > 1 ? (
            <div className="flex items-center justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <span className="tabular-nums text-xs text-on-surface-secondary">
                Page {meta.page} of {meta.totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                disabled={page >= meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </PageContainer>
  );
}
