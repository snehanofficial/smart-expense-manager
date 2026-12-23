import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/lib/api-client';
import { NotificationsPage } from './NotificationsPage';

vi.mock('@/lib/api-client', () => ({
  apiClient: {
    get: vi.fn(),
    patch: vi.fn(),
    post: vi.fn(),
  },
}));

const NOTIF_UNREAD = {
  id: 'aaaaaaaa-aaaa-4aaa-8aaa-000000000001',
  userId: 'user_a',
  type: 'BUDGET_EXCEEDED',
  scope: 'OVERALL',
  budgetPeriod: '2026-12',
  categoryId: null,
  categoryName: null,
  message: 'Overall monthly budget for 2026-12 exceeded (INR 1050.00 spent of INR 1000.00 limit).',
  isRead: false,
  createdAt: '2026-12-23T05:30:00.000Z',
};

const NOTIF_READ = {
  id: 'aaaaaaaa-aaaa-4aaa-8aaa-000000000002',
  userId: 'user_a',
  type: 'BUDGET_80',
  scope: 'CATEGORY',
  budgetPeriod: '2026-12',
  categoryId: '11111111-1111-4111-8111-111111111111',
  categoryName: 'Food',
  message: 'Food budget for 2026-12 reached 80% (INR 425.00 spent of INR 500.00 limit).',
  isRead: true,
  createdAt: '2026-12-22T05:30:00.000Z',
};

function renderWithQuery(ui) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return {
    queryClient,
    ...render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>),
  };
}

beforeEach(() => {
  apiClient.get.mockReset();
  apiClient.patch.mockReset();
  apiClient.post.mockReset();
});

describe('NotificationsPage', () => {
  it('renders loading state while fetching notifications', () => {
    apiClient.get.mockImplementation(() => new Promise(() => {}));
    renderWithQuery(<NotificationsPage />);
    expect(screen.getByRole('status', { name: /loading notifications/i })).toBeInTheDocument();
  });

  it('renders error state and retries when clicking Try again', async () => {
    const user = userEvent.setup();
    apiClient.get
      .mockRejectedValueOnce({ message: 'Failed to load alerts' })
      .mockResolvedValueOnce({
        data: {
          data: [NOTIF_UNREAD],
          meta: { page: 1, limit: 20, total: 1, totalPages: 1, unreadCount: 1 },
        },
      });

    renderWithQuery(<NotificationsPage />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /try again/i }));

    expect(
      await screen.findByText(/overall monthly budget for 2026-12 exceeded/i)
    ).toBeInTheDocument();
  });

  it('renders empty state when no notifications exist', async () => {
    apiClient.get.mockResolvedValueOnce({
      data: {
        data: [],
        meta: { page: 1, limit: 20, total: 0, totalPages: 0, unreadCount: 0 },
      },
    });

    renderWithQuery(<NotificationsPage />);
    expect(await screen.findByText(/no budget alerts yet/i)).toBeInTheDocument();
  });

  it('renders notifications with scope/severity context and marks single or all as read', async () => {
    const user = userEvent.setup();
    apiClient.get.mockResolvedValue({
      data: {
        data: [NOTIF_UNREAD, NOTIF_READ],
        meta: { page: 1, limit: 20, total: 2, totalPages: 1, unreadCount: 1 },
      },
    });
    apiClient.patch.mockResolvedValueOnce({
      data: { data: { ...NOTIF_UNREAD, isRead: true } },
    });
    apiClient.post.mockResolvedValueOnce({
      data: { data: { updatedCount: 1 } },
    });

    const { queryClient } = renderWithQuery(<NotificationsPage />);
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    expect(await screen.findByText('Exceeded (>100%)')).toBeInTheDocument();
    expect(screen.getByText('Overall Budget')).toBeInTheDocument();
    expect(screen.getByText('Category: Food')).toBeInTheDocument();
    expect(screen.getByText('1 unread')).toBeInTheDocument();

    // Mark single notification as read
    await user.click(screen.getByRole('button', { name: /mark as read/i }));
    await waitFor(() => {
      expect(apiClient.patch).toHaveBeenCalledWith(`/notifications/${NOTIF_UNREAD.id}/read`);
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['notifications'] });
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['dashboard'] });
    });

    // Mark all as read
    invalidateSpy.mockClear();
    await user.click(screen.getByRole('button', { name: /mark all as read/i }));
    await waitFor(() => {
      expect(apiClient.post).toHaveBeenCalledWith('/notifications/read-all');
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['notifications'] });
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['dashboard'] });
    });

    // Filter unread only
    await user.click(screen.getByRole('tab', { name: /unread only/i }));
    await waitFor(() => {
      expect(apiClient.get).toHaveBeenLastCalledWith('/notifications', {
        params: { page: 1, limit: 20, unreadOnly: 'true' },
      });
    });
  });
});
