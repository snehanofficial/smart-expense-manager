import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { PageHeader } from '@/components/common/PageHeader';
import { Badge } from '@/components/ui/badge';

export function SettingsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Settings"
        description="Manage your account details, currency preference, and timezone."
        actions={<Badge variant="info">Ready for Dev-A</Badge>}
      />
      <EmptyState
        title="Settings workspace ready"
        description="Account preferences default to INR and Asia/Kolkata. Dev-A can implement user preference controls once the backend exposes them."
      />
    </PageContainer>
  );
}
