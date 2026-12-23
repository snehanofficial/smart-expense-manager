import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';

export function AnalyticsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Analytics"
        description="Weekly and monthly spending trends with category breakdowns."
        actions={<Badge variant="info">Ready for Dev-A</Badge>}
      />
      <EmptyState
        title="Analytics workspace ready"
        description="This route is wired to GET /api/v1/analytics/expenses. Dev-A can implement Recharts visualizations and accessible tabular summaries here."
      />
    </PageContainer>
  );
}
