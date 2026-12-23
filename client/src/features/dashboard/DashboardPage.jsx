import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';

export function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        description="Overview of your income, expenses, balance, savings, and budget health."
        actions={<Badge variant="info">Ready for Dev-A</Badge>}
      />
      <EmptyState
        title="Dashboard workspace ready"
        description="This route is wired to GET /api/v1/dashboard/summary. Dev-A can implement summary metrics, budget progress, recent transactions, and charts here."
      />
    </PageContainer>
  );
}
