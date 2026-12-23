import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { useSession } from '@/lib/auth-client';

export function RequireGuest() {
  const location = useLocation();
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <PageContainer className="max-w-md py-16">
        <LoadingState label="Loading account state…" rows={2} showMetrics={false} />
      </PageContainer>
    );
  }

  if (session?.user) {
    const destination =
      typeof location.state?.from === 'string' && location.state.from.startsWith('/')
        ? location.state.from
        : '/dashboard';
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}
