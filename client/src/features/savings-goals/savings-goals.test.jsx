import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/lib/api-client';
import { SavingsGoalDetailPage } from './SavingsGoalDetailPage';
import { SavingsGoalsPage } from './SavingsGoalsPage';

vi.mock('@/lib/api-client', () => ({
  apiClient: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock('@/lib/auth-client', () => ({
  useSession: () => ({
    data: { user: { id: 'user_a', currency: 'INR', timezone: 'Asia/Kolkata' } },
  }),
}));

const SAMPLE_GOAL = {
  id: '11111111-1111-4111-8111-111111111111',
  userId: 'user_a',
  name: 'Buy a laptop',
  description: 'Workstation laptop for college projects',
  category: 'ELECTRONICS',
  targetAmount: '30000.00',
  startDate: '2026-12-23',
  targetDate: '2027-06-23',
  status: 'IN_PROGRESS',
  savedAmount: '6000.00',
  remainingAmount: '24000.00',
  progressPercent: '20.00',
  daysRemaining: 182,
  isOverdue: false,
  requiredDailyAmount: '131.87',
  requiredWeeklyAmount: '923.08',
  requiredMonthlyAmount: '4000.00',
  contributionCount: 1,
  insights: {
    savedAmount: '6000.00',
    progressSinceLastMonth: '6000.00',
    completionPercent: '20.00',
    requiredMonthlyAmount: '4000.00',
    onTrack: true,
    estimatedCompletionDate: '2027-05-15',
    estimatedCompletionIsEstimate: true,
    summaryMessage:
      'You have saved INR 6000.00 so far. To reach your target by June 2027, aim to save approximately INR 4000.00 per month.',
  },
  createdAt: '2026-12-23T06:00:00.000Z',
  updatedAt: '2026-12-23T06:00:00.000Z',
};

const SAMPLE_CONTRIBUTION = {
  id: '22222222-2222-4222-8222-222222222222',
  savingsGoalId: SAMPLE_GOAL.id,
  amount: '6000.00',
  contributionDate: '2026-12-23',
  note: 'Initial contribution',
  createdAt: '2026-12-23T06:00:00.000Z',
  updatedAt: '2026-12-23T06:00:00.000Z',
};

function renderWithProviders(ui, initialEntry = '/savings-goals') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>
    </QueryClientProvider>
  );
}

describe('SavingsGoalsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state while fetching goals', () => {
    apiClient.get.mockReturnValue(new Promise(() => {}));
    renderWithProviders(<SavingsGoalsPage />);
    expect(screen.getByRole('status', { name: /Loading savings goals/i })).toBeInTheDocument();
  });

  it('renders summary metrics and active goal cards', async () => {
    apiClient.get.mockResolvedValue({
      data: {
        data: [SAMPLE_GOAL],
        meta: {
          summary: {
            activeCount: 1,
            completedCount: 0,
            totalCount: 1,
            combinedTargetAmount: '30000.00',
            combinedSavedAmount: '6000.00',
            combinedRemainingAmount: '24000.00',
            overallProgressPercent: '20.00',
            upcomingTargets: [SAMPLE_GOAL],
          },
        },
      },
    });

    renderWithProviders(<SavingsGoalsPage />);

    expect((await screen.findAllByText('Buy a laptop')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('20.00% complete').length).toBeGreaterThan(0);
    expect(screen.getByText('Electronics')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View details/i })).toHaveAttribute(
      'href',
      `/savings-goals/${SAMPLE_GOAL.id}`
    );
  });

  it('renders empty state when no goals exist', async () => {
    apiClient.get.mockResolvedValue({
      data: {
        data: [],
        meta: {
          summary: {
            activeCount: 0,
            completedCount: 0,
            totalCount: 0,
            combinedTargetAmount: '0.00',
            combinedSavedAmount: '0.00',
            combinedRemainingAmount: '0.00',
            overallProgressPercent: '0.00',
            upcomingTargets: [],
          },
        },
      },
    });

    renderWithProviders(<SavingsGoalsPage />);
    expect(await screen.findByText('No savings goals yet')).toBeInTheDocument();
  });

  it('renders error state and retries', async () => {
    apiClient.get.mockRejectedValueOnce({ message: 'Network down' }).mockResolvedValueOnce({
      data: {
        data: [SAMPLE_GOAL],
        meta: {
          page: 1,
          limit: 20,
          total: 1,
          totalPages: 1,
          summary: {
            activeCount: 1,
            completedCount: 0,
            totalCount: 1,
            combinedTargetAmount: '30000.00',
            combinedSavedAmount: '6000.00',
            combinedRemainingAmount: '24000.00',
            overallProgressPercent: '20.00',
            upcomingTargets: [SAMPLE_GOAL],
          },
        },
      },
    });

    renderWithProviders(<SavingsGoalsPage />);
    expect(await screen.findByText('Unable to load savings goals')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect((await screen.findAllByText('Buy a laptop')).length).toBeGreaterThan(0);
  });

  it('requests next page and renders pagination when totalPages > 1', async () => {
    const user = userEvent.setup();
    apiClient.get.mockImplementation((_url, config) => {
      const page = config?.params?.page ?? 1;
      return Promise.resolve({
        data: {
          data: [{ ...SAMPLE_GOAL, id: `goal-${page}`, name: `Goal page ${page}` }],
          meta: {
            page,
            limit: 20,
            total: 25,
            totalPages: 2,
            summary: {
              activeCount: 25,
              completedCount: 0,
              totalCount: 25,
              combinedTargetAmount: '30000.00',
              combinedSavedAmount: '6000.00',
              combinedRemainingAmount: '24000.00',
              overallProgressPercent: '20.00',
              upcomingTargets: [SAMPLE_GOAL],
            },
          },
        },
      });
    });

    renderWithProviders(<SavingsGoalsPage />);
    expect((await screen.findAllByText('Goal page 1')).length).toBeGreaterThan(0);
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect((await screen.findAllByText('Goal page 2')).length).toBeGreaterThan(0);
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
  });
});

describe('SavingsGoalDetailPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders goal details, savings plan, insights, and contribution history', async () => {
    apiClient.get.mockImplementation((url) => {
      if (url.includes('/contributions')) {
        return Promise.resolve({
          data: {
            data: [SAMPLE_CONTRIBUTION],
            meta: { page: 1, limit: 10, total: 1, totalPages: 1 },
          },
        });
      }
      return Promise.resolve({ data: { data: SAMPLE_GOAL } });
    });

    renderWithProviders(
      <Routes>
        <Route path="/savings-goals/:id" element={<SavingsGoalDetailPage />} />
      </Routes>,
      `/savings-goals/${SAMPLE_GOAL.id}`
    );

    expect(await screen.findByText('Buy a laptop')).toBeInTheDocument();
    expect(screen.getByText('20.00% completed')).toBeInTheDocument();
    expect(screen.getByText('₹131.87')).toBeInTheDocument();
    expect(screen.getByText('₹923.08')).toBeInTheDocument();
    expect(screen.getByText('₹4,000.00')).toBeInTheDocument();
    expect(screen.getByText('Initial contribution')).toBeInTheDocument();
    expect(screen.getByText('On track')).toBeInTheDocument();
  });

  it('opens delete confirmation dialog before deleting a goal', async () => {
    apiClient.get.mockImplementation((url) => {
      if (url.includes('/contributions')) {
        return Promise.resolve({
          data: {
            data: [],
            meta: { page: 1, limit: 10, total: 0, totalPages: 0 },
          },
        });
      }
      return Promise.resolve({ data: { data: SAMPLE_GOAL } });
    });

    renderWithProviders(
      <Routes>
        <Route path="/savings-goals/:id" element={<SavingsGoalDetailPage />} />
      </Routes>,
      `/savings-goals/${SAMPLE_GOAL.id}`
    );

    await screen.findByText('Buy a laptop');
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Delete savings goal?')).toBeInTheDocument();
  });
});
