import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { PageContainer } from '@/components/common/PageContainer';
import { Button } from '@/components/ui/button';

export function NotFoundPage() {
  return (
    <main>
      <PageContainer className="max-w-xl py-16">
        <EmptyState
          title="Page not found"
          description="The address you opened does not exist in Ledgerline."
          action={
            <Button asChild>
              <Link to="/dashboard">Go to dashboard</Link>
            </Button>
          }
        />
      </PageContainer>
    </main>
  );
}
