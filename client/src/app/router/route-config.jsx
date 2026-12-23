import { lazy, Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import { AppShell } from '@/app/layouts/AppShell';
import { AuthLayout } from '@/app/layouts/AuthLayout';
import { LoadingState } from '@/components/common/LoadingState';
import { PageContainer } from '@/components/common/PageContainer';
import { SignInPage } from '@/features/auth/SignInPage';
import { SignUpPage } from '@/features/auth/SignUpPage';
import { BudgetsPage } from '@/features/budgets/BudgetsPage';
import { ExpensesPage } from '@/features/expenses/ExpensesPage';
import { IncomePage } from '@/features/income/IncomePage';
import { NotificationsPage } from '@/features/notifications/NotificationsPage';
import { OpportunitiesPage } from '@/features/opportunities/OpportunitiesPage';
import { SavingsGoalDetailPage } from '@/features/savings-goals/SavingsGoalDetailPage';
import { SavingsGoalsPage } from '@/features/savings-goals/SavingsGoalsPage';
import { SettingsPage } from '@/features/settings/SettingsPage';
import { NotFoundPage } from './NotFoundPage';
import { RequireAuth } from './RequireAuth';
import { RequireGuest } from './RequireGuest';
import { RouteErrorBoundary } from './RouteErrorBoundary';

// Lazy-load charting-heavy routes so initial auth/list views avoid shipping Recharts.
const DashboardPage = lazy(() =>
  import('@/features/dashboard/DashboardPage').then((mod) => ({ default: mod.DashboardPage }))
);
const AnalyticsPage = lazy(() =>
  import('@/features/analytics/AnalyticsPage').then((mod) => ({ default: mod.AnalyticsPage }))
);
const OutlookPage = lazy(() =>
  import('@/features/foresight/OutlookPage').then((mod) => ({ default: mod.OutlookPage }))
);

function RouteFallback({ label }) {
  return (
    <PageContainer>
      <LoadingState label={label} />
    </PageContainer>
  );
}

export const routeConfig = [
  {
    path: '/auth',
    element: <RequireGuest />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: 'sign-in', element: <SignInPage /> },
          { path: 'sign-up', element: <SignUpPage /> },
        ],
      },
    ],
  },
  {
    path: '/',
    element: <RequireAuth />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          {
            path: 'dashboard',
            element: (
              <Suspense fallback={<RouteFallback label="Loading dashboard…" />}>
                <DashboardPage />
              </Suspense>
            ),
          },
          { path: 'expenses', element: <ExpensesPage /> },
          { path: 'income', element: <IncomePage /> },
          { path: 'budgets', element: <BudgetsPage /> },
          {
            path: 'outlook',
            element: (
              <Suspense fallback={<RouteFallback label="Loading financial outlook…" />}>
                <OutlookPage />
              </Suspense>
            ),
          },
          { path: 'savings-goals', element: <SavingsGoalsPage /> },
          { path: 'savings-goals/:id', element: <SavingsGoalDetailPage /> },
          { path: 'opportunities', element: <OpportunitiesPage /> },
          {
            path: 'analytics',
            element: (
              <Suspense fallback={<RouteFallback label="Loading analytics…" />}>
                <AnalyticsPage />
              </Suspense>
            ),
          },
          { path: 'notifications', element: <NotificationsPage /> },
          { path: 'settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];
