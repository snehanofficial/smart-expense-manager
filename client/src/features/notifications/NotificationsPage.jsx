import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';

export function NotificationsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Notifications"
        description="Persistent budget threshold alerts for approaching and exceeded limits."
        actions={<Badge variant="info">Ready for Dev-A</Badge>}
      />
      <EmptyState
        title="Notifications workspace ready"
        description="This route is wired to /api/v1/notifications. Dev-A can implement alert lists, unread filters, and mark-as-read actions here."
      />
    </PageContainer>
  );
}
