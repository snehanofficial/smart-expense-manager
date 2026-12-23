import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';

export function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        description="Overview of your income, expenses, balance, savings, and budget health."
        actions={<StatusBadge variant="info" label="Ready for Dev-A" />}
      />
      <EmptyState
        title="Dashboard workspace ready"
        description="This route is wired to GET /api/v1/dashboard/summary. Dev-A can implement summary metrics, budget progress, recent transactions, and charts here."
      />
    </PageContainer>
  );
}
