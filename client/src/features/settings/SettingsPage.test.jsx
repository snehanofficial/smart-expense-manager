import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SettingsPage } from './SettingsPage';

const mockGetAccountProfile = vi.fn();
const mockUpdateAccountPreferences = vi.fn();

const mockSession = {
  data: {
    user: {
      id: 'user_a',
      name: 'Asha Rao',
      email: 'asha@example.com',
      emailVerified: true,
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      emailNotificationsEnabled: true,
      createdAt: '2026-12-01T00:00:00.000Z',
    },
  },
};

vi.mock('@/lib/auth-client', () => ({
  useSession: () => mockSession,
  signOut: vi.fn(async () => {}),
}));

vi.mock('@/features/auth/account-api', () => ({
  getAccountProfile: (...args) => mockGetAccountProfile(...args),
  updateAccountPreferences: (...args) => mockUpdateAccountPreferences(...args),
}));

vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

function renderSettingsPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <SettingsPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('SettingsPage email notification preferences', () => {
  beforeEach(() => {
    mockGetAccountProfile.mockReset();
    mockUpdateAccountPreferences.mockReset();
    mockGetAccountProfile.mockResolvedValue({
      id: 'user_a',
      name: 'Asha Rao',
      email: 'asha@example.com',
      emailVerified: true,
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      emailNotificationsEnabled: true,
      createdAt: '2026-12-01T00:00:00.000Z',
      updatedAt: '2026-12-01T00:00:00.000Z',
    });
  });

  it('displays the email preference toggle and clearly states in-app alerts stay enabled', async () => {
    renderSettingsPage();

    const toggle = await screen.findByRole('switch', { name: /financial alert emails/i });
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText(/does not turn off in-app notifications/i)).toBeInTheDocument();
  });

  it('toggles and saves email notification preference', async () => {
    const user = userEvent.setup();
    mockUpdateAccountPreferences.mockResolvedValue({
      id: 'user_a',
      name: 'Asha Rao',
      email: 'asha@example.com',
      emailVerified: true,
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      emailNotificationsEnabled: false,
      createdAt: '2026-12-01T00:00:00.000Z',
      updatedAt: '2026-12-23T06:00:00.000Z',
    });

    renderSettingsPage();

    const toggle = await screen.findByRole('switch', { name: /financial alert emails/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');

    const saveButton = screen.getByRole('button', { name: /save changes/i });
    await user.click(saveButton);

    await waitFor(() => {
      expect(mockUpdateAccountPreferences).toHaveBeenCalledTimes(1);
      expect(mockUpdateAccountPreferences.mock.calls[0][0]).toEqual({
        name: 'Asha Rao',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
        emailNotificationsEnabled: false,
      });
    });
  });

  it('shows an error alert when saving fails', async () => {
    const user = userEvent.setup();
    mockUpdateAccountPreferences.mockRejectedValue(new Error('Network unavailable'));

    renderSettingsPage();

    const toggle = await screen.findByRole('switch', { name: /financial alert emails/i });
    await user.click(toggle);
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    expect(await screen.findByText(/network unavailable/i)).toBeInTheDocument();
  });
});
