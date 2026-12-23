import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';

export function IncomePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Income"
        description="Track your allowance, stipends, part-time work, and other income sources."
        actions={<StatusBadge variant="info" label="Ready for Dev-A" />}
      />
      <EmptyState
        title="Income workspace ready"
        description="This route is wired to /api/v1/income. Dev-A can implement income listing, filters, and CRUD forms here."
      />
    </PageContainer>
  );
}
