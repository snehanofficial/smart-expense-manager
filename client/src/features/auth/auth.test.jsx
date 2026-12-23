import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/app/providers/AppProviders';
import { routeConfig } from '@/app/router/route-config.jsx';
import { createQueryClient } from '@/lib/query-client';

const mockUseSession = vi.fn();
const mockSignInEmail = vi.fn();
const mockSignUpEmail = vi.fn();
const mockSignOut = vi.fn();

vi.mock('@/lib/auth-client', () => ({
  useSession: () => mockUseSession(),
  signIn: { email: (...args) => mockSignInEmail(...args) },
  signUp: { email: (...args) => mockSignUpEmail(...args) },
  signOut: (...args) => mockSignOut(...args),
  getSession: vi.fn(),
}));

vi.mock('@/features/auth/account-api', () => ({
  getAccountProfile: vi.fn(async () => ({
    id: 'user_1',
    name: 'Asha Rao',
    email: 'asha@example.com',
    emailVerified: true,
    image: null,
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    createdAt: '2026-12-23T05:00:00.000Z',
    updatedAt: '2026-12-23T05:00:00.000Z',
  })),
  updateAccountPreferences: vi.fn(async (payload) => ({
    id: 'user_1',
    name: payload.name ?? 'Asha Rao',
    email: 'asha@example.com',
    emailVerified: true,
    image: null,
    currency: payload.currency ?? 'INR',
    timezone: payload.timezone ?? 'Asia/Kolkata',
    createdAt: '2026-12-23T05:00:00.000Z',
    updatedAt: '2026-12-23T06:00:00.000Z',
  })),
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

describe('identity frontend workflows', () => {
  beforeEach(() => {
    mockUseSession.mockReset();
    mockSignInEmail.mockReset();
    mockSignUpEmail.mockReset();
    mockSignOut.mockReset();
  });

  it('validates sign-in fields and surfaces invalid credential errors', async () => {
    const user = userEvent.setup();
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });
    mockSignInEmail.mockResolvedValue({
      error: {
        status: 401,
        code: 'INVALID_EMAIL_OR_PASSWORD',
        message: 'Invalid email or password',
      },
    });

    renderAt('/auth/sign-in');

    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument();
    expect(mockSignInEmail).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText('Email'), 'asha@example.com');
    await user.type(screen.getByLabelText('Password'), 'wrongpass123');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(
      await screen.findByText('Invalid email or password. Check your details and try again.')
    ).toBeInTheDocument();
  });

  it('shows expired session banner when redirected with reason=session-expired', async () => {
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });
    renderAt('/auth/sign-in?reason=session-expired');

    expect(
      await screen.findByText('Your session expired. Sign in again to continue.')
    ).toBeInTheDocument();
  });

  it('validates password confirmation and handles duplicate registration errors', async () => {
    const user = userEvent.setup();
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });
    mockSignUpEmail.mockResolvedValue({
      error: { code: 'USER_ALREADY_EXISTS', message: 'User already exists' },
    });

    renderAt('/auth/sign-up');

    await user.type(screen.getByLabelText('Name'), 'Asha Rao');
    await user.type(screen.getByLabelText('Email'), 'asha@example.com');
    await user.type(screen.getByLabelText('Password'), 'password123');
    await user.type(screen.getByLabelText('Confirm password'), 'different123');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(await screen.findByText('Passwords do not match.')).toBeInTheDocument();
    expect(mockSignUpEmail).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText('Confirm password'));
    await user.type(screen.getByLabelText('Confirm password'), 'password123');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(
      await screen.findByText('An account with this email already exists. Try signing in instead.')
    ).toBeInTheDocument();
  });

  it('toggles password visibility on sign-in', async () => {
    const user = userEvent.setup();
    mockUseSession.mockReturnValue({ data: null, isPending: false, error: null });

    renderAt('/auth/sign-in');
    const passwordInput = screen.getByLabelText('Password');
    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('renders account profile and preferences on Settings page', async () => {
    mockUseSession.mockReturnValue({
      data: {
        user: {
          id: 'user_1',
          name: 'Asha Rao',
          email: 'asha@example.com',
          emailVerified: true,
          currency: 'INR',
          timezone: 'Asia/Kolkata',
          createdAt: '2026-12-23T05:00:00.000Z',
        },
      },
      isPending: false,
      error: null,
    });

    renderAt('/settings');

    expect(await screen.findByRole('heading', { level: 1, name: 'Settings' })).toBeInTheDocument();
    expect(await screen.findByText('asha@example.com')).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByLabelText('Display name')).toHaveValue('Asha Rao');
    });
  });
});
