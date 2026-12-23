import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';
import { ErrorState } from '@/components/common/ErrorState';
import { PageContainer } from '@/components/common/PageContainer';
import { Button } from '@/components/ui/button';

export function RouteErrorBoundary() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : 500;
  const message = isRouteErrorResponse(error)
    ? error.statusText || 'The requested page could not be loaded.'
    : 'An unexpected error occurred while rendering this page.';

  return (
    <main>
      <PageContainer className="max-w-xl py-16">
        <div className="flex flex-col items-start gap-4">
          <ErrorState
            title={status === 404 ? 'Page not found' : 'Something went wrong'}
            description={message}
          />
          <Button asChild variant="secondary">
            <Link to="/dashboard">Return to dashboard</Link>
          </Button>
        </div>
      </PageContainer>
    </main>
  );
}
