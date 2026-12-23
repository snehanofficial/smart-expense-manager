import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { useSession } from '@/lib/auth-client';

export function RequireAuth() {
  const location = useLocation();
  const queryClient = useQueryClient();
  const { data: session, isPending, error, refetch } = useSession();
  const [hadSession, setHadSession] = useState(Boolean(session?.user));

  if (session?.user && !hadSession) {
    setHadSession(true);
  }

  useEffect(() => {
    if (!isPending && !session?.user && hadSession) {
      queryClient.clear();
    }
  }, [isPending, session?.user, hadSession, queryClient]);

  if (isPending) {
    return (
      <PageContainer className="py-10">
        <LoadingState label="Checking your session…" rows={5} />
      </PageContainer>
    );
  }

  if (error && error.status === 401) {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    return (
      <Navigate to="/auth/sign-in" state={{ from: returnTo, reason: 'session-expired' }} replace />
    );
  }

  if (error) {
    return (
      <PageContainer className="max-w-xl py-16">
        <ErrorState
          title="Could not verify your session"
          description="Your saved data has not been changed. Try checking your connection and retry."
          onRetry={() => refetch?.()}
        />
      </PageContainer>
    );
  }

  if (!session?.user) {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    const reason = hadSession ? 'session-expired' : undefined;
    return <Navigate to="/auth/sign-in" state={{ from: returnTo, reason }} replace />;
  }

  return <Outlet />;
}
