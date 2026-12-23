import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/app/providers/AppProviders';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingState } from '@/components/common/LoadingState';
import { createQueryClient } from '@/lib/query-client';
import { routeConfig } from './route-config.jsx';

const mockUseSession = vi.fn();

vi.mock('@/lib/auth-client', () => ({
  useSession: () => mockUseSession(),
  signIn: { email: vi.fn() },
  signUp: { email: vi.fn() },
  signOut: vi.fn(async () => ({})),
  getSession: vi.fn(),
}));

function renderAt(initialEntry) {
  const router = createMemoryRouter(routeConfig, {
    initialEntries: [initialEntry],
  });
  const queryClient = createQueryClient();

  return render(
    <AppProviders client={queryClient}>
      <RouterProvider router={router} />
    </AppProviders>
  );
}

describe('frontend foundation', () => {
  beforeEach(() => {
    mockUseSession.mockReset();
  });

  it('shows loading state while session is pending on protected routes', () => {
    mockUseSession.mockReturnValue({ data: null, isPending: true, error: null });
    renderAt('/dashboard');
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('redirects unauthenticated users to sign-in', async () => {
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });
    renderAt('/expenses');
    expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('renders sign-up page for guests', async () => {
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });
    renderAt('/auth/sign-up');
    expect(await screen.findByRole('heading', { name: 'Create account' })).toBeInTheDocument();
  });

  it('renders AppShell and all authenticated MVP routes', async () => {
    mockUseSession.mockReturnValue({
      data: { user: { id: 'u1', name: 'Asha Rao', email: 'asha@example.com' } },
      isPending: false,
      error: null,
    });

    const cases = [
      ['/dashboard', 'Dashboard'],
      ['/expenses', 'Expenses'],
      ['/income', 'Income'],
      ['/budgets', 'Budgets'],
      ['/analytics', 'Analytics'],
      ['/notifications', 'Notifications'],
      ['/settings', 'Settings'],
    ];

    for (const [path, heading] of cases) {
      const { unmount } = renderAt(path);
      expect(
        await screen.findByRole('heading', { level: 1, name: heading }, { timeout: 5000 })
      ).toBeInTheDocument();
      unmount();
    }
  });

  it('renders not-found route for unknown paths', async () => {
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });
    renderAt('/missing-route');
    expect(await screen.findByText('Page not found')).toBeInTheDocument();
  });

  it('renders shared feedback states', () => {
    const { rerender } = render(<LoadingState label="Loading items" />);
    expect(screen.getByRole('status')).toBeInTheDocument();

    rerender(<EmptyState title="No items" description="Add one to begin." />);
    expect(screen.getByText('No items')).toBeInTheDocument();

    rerender(<ErrorState title="Load failed" description="Try again." onRetry={() => {}} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});
