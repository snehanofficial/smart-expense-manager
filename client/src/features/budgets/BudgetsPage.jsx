import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';

export function BudgetsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Budgets"
        description="Set overall monthly spending limits and category allocations."
        actions={<Badge variant="info">Ready for Dev-A</Badge>}
      />
      <EmptyState
        title="Budgets workspace ready"
        description="This route is wired to /api/v1/budgets. Dev-A can implement monthly limit controls, category allocations, and threshold progress bars here."
      />
    </PageContainer>
  );
}
