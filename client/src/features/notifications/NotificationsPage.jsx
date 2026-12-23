import { useRef, useState } from 'react';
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
import { Pagination } from '@/components/common/Pagination';
import { StatusBadge } from '@/components/common/StatusBadge';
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
  switch (type) {
    case NOTIFICATION_TYPES.BUDGET_EXCEEDED:
      return { label: 'Exceeded (>100%)', variant: 'danger', Icon: AlertOctagon };
    case NOTIFICATION_TYPES.BUDGET_90:
      return { label: 'Near limit (90%)', variant: 'warning', Icon: AlertTriangle };
    case NOTIFICATION_TYPES.BUDGET_80:
      return { label: 'Approaching (80%)', variant: 'info', Icon: Info };
    case NOTIFICATION_TYPES.GOAL_CREATED:
      return { label: 'Goal created', variant: 'info', Icon: Info };
    case NOTIFICATION_TYPES.GOAL_CONTRIBUTION_RECORDED:
      return { label: 'Contribution', variant: 'success', Icon: Check };
    case NOTIFICATION_TYPES.GOAL_PROGRESS_25:
      return { label: '25% milestone', variant: 'info', Icon: Info };
    case NOTIFICATION_TYPES.GOAL_PROGRESS_50:
      return { label: '50% milestone', variant: 'info', Icon: Info };
    case NOTIFICATION_TYPES.GOAL_PROGRESS_75:
      return { label: '75% milestone', variant: 'success', Icon: Check };
    case NOTIFICATION_TYPES.GOAL_PROGRESS_100:
      return { label: 'Goal reached', variant: 'success', Icon: CheckCheck };
    case NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET:
      return { label: 'Upcoming target', variant: 'warning', Icon: AlertTriangle };
    case NOTIFICATION_TYPES.GOAL_OVERDUE:
      return { label: 'Goal overdue', variant: 'danger', Icon: AlertOctagon };
    default:
      return { label: 'Notification', variant: 'info', Icon: Info };
  }
}

function formatTimestamp(isoString, timezone = DEFAULT_TIMEZONE) {
  try {
    return formatInTimeZone(new Date(isoString), timezone, 'dd MMM yyyy, hh:mm a');
  } catch {
    return isoString;
  }
}

export function NotificationsPage() {
  const listTopRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const unreadOnly = filter === 'unread';

  const { data, isPending, isError, error, refetch, isFetching } = useNotifications({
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
    <PageContainer className="flex flex-col gap-6">
      <PageHeader
        className="mb-0"
        title="Notifications"
        description="Persistent budget threshold alerts for approaching and exceeded limits."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <Badge
              variant={meta.unreadCount > 0 ? 'warning' : 'default'}
              className="h-9 gap-1.5 px-3 type-body-sm"
            >
              <Bell className="size-3.5" aria-hidden="true" />
              <span className="tabular-nums">{meta.unreadCount} unread</span>
            </Badge>

            <Button
              type="button"
              variant="secondary"
              disabled={meta.unreadCount === 0}
              loading={markAllMutation.isPending}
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
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread only</TabsTrigger>
          </TabsList>
        </Tabs>

        {!isPending && !isError ? (
          <p className="type-body-sm text-on-surface-secondary tabular-nums">
            Showing {items.length} of {meta.total} {meta.total === 1 ? 'alert' : 'alerts'}
          </p>
        ) : null}
      </div>

      {isPending ? (
        <LoadingState label="Loading notifications…" rows={4} showMetrics={false} />
      ) : null}

      {isError && !data ? (
        <ErrorState
          title="Unable to load notifications"
          description={error?.message || 'Your saved data has not been changed. Try again.'}
          onRetry={() => refetch()}
        />
      ) : null}

      {!isPending && data && items.length === 0 ? (
        <EmptyState
          title={unreadOnly ? 'No unread notifications' : 'No budget alerts yet'}
          description={
            unreadOnly
              ? 'All budget threshold alerts have been read. Switch to All to review past alerts.'
              : 'Alerts appear here automatically when your overall or category spending reaches 80%, 90%, or exceeds 100% of a configured monthly budget.'
          }
          action={
            unreadOnly ? (
              <Button type="button" variant="secondary" onClick={() => handleFilterChange('all')}>
                View all notifications
              </Button>
            ) : null
          }
        />
      ) : null}

      {!isPending && data && items.length > 0 ? (
        <div
          ref={listTopRef}
          className={`flex scroll-mt-20 flex-col gap-4 transition-opacity duration-150 ${isFetching ? 'opacity-80' : 'opacity-100'}`}
          aria-busy={isFetching || undefined}
        >
          <ul className="flex flex-col gap-3" aria-label="Budget threshold notifications">
            {items.map((item) => {
              const threshold = getThresholdMeta(item.type);
              const scopeLabel =
                item.scope === NOTIFICATION_SCOPES.SAVINGS_GOAL
                  ? `Goal: ${item.savingsGoalName || 'Savings Goal'}`
                  : item.scope === NOTIFICATION_SCOPES.CATEGORY
                    ? `Category: ${item.categoryName || 'Budgeted Category'}`
                    : 'Overall Budget';
              const isItemPending =
                markReadMutation.isPending && markReadMutation.variables === item.id;

              return (
                <li key={item.id}>
                  <Card
                    className={
                      item.isRead
                        ? 'bg-surface opacity-85'
                        : 'border-border-default bg-surface-raised'
                    }
                  >
                    <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <StatusBadge
                            variant={threshold.variant}
                            icon={threshold.Icon}
                            label={threshold.label}
                          />

                          <Badge variant="default">{scopeLabel}</Badge>

                          {item.budgetPeriod ? (
                            <Badge variant="default" className="tabular-nums">
                              {item.budgetPeriod}
                            </Badge>
                          ) : null}

                          {!item.isRead ? (
                            <Badge variant="primary">Unread</Badge>
                          ) : (
                            <span className="type-body-sm text-on-surface-muted">Read</span>
                          )}
                        </div>

                        <p className="type-body-md font-medium text-on-surface">{item.message}</p>

                        <p className="type-body-sm text-on-surface-muted">
                          {formatTimestamp(item.createdAt, item.timezone ?? DEFAULT_TIMEZONE)} (
                          {item.timezone ?? DEFAULT_TIMEZONE})
                        </p>
                      </div>

                      <div className="shrink-0">
                        {!item.isRead ? (
                          <Button
                            type="button"
                            variant="outline"
                            loading={isItemPending}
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
            <Pagination
              page={meta.page}
              totalPages={meta.totalPages}
              loading={isFetching}
              scrollTargetRef={listTopRef}
              onPageChange={setPage}
            />
          ) : null}
        </div>
      ) : null}
    </PageContainer>
  );
}
