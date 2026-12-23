import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';

export function ExpensesPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Expenses"
        description="Record, filter, edit, and review your spending transactions."
        actions={<StatusBadge variant="info" label="Ready for Dev-A" />}
      />
      <EmptyState
        title="Expenses workspace ready"
        description="This route is wired to /api/v1/expenses. Dev-A can implement the expense table, filters, create/edit forms, and delete confirmations here."
      />
    </PageContainer>
  );
}
