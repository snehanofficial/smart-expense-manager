import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/lib/api-client';
import { DashboardPage } from './DashboardPage';

vi.mock('@/lib/api-client', () => ({
  apiClient: {
    get: vi.fn(),
  },
}));

vi.mock('recharts', async () => {
  const actual = await vi.importActual('recharts');
  return {
    ...actual,
    ResponsiveContainer: ({ children }) => (
      <div data-testid="recharts-responsive-container" style={{ width: 400, height: 210 }}>
        {children}
      </div>
    ),
  };
});

const POPULATED_DASHBOARD = {
  month: '2026-12',
  range: { from: '2026-12-01', to: '2026-12-31' },
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  incomeTotal: '5000.00',
  expenseTotal: '1800.00',
  balance: '3200.00',
  savings: '3200.00',
  budgetStatus: 'warning',
  budgetUtilizationPercent: '90.00',
  unreadNotificationCount: 1,
  budget: {
    month: '2026-12',
    overallLimit: '2000.00',
    totalSpent: '1800.00',
    remaining: '200.00',
    utilizationPercent: '90.00',
    status: 'warning',
    categories: [
      {
        categoryId: '11111111-1111-4111-8111-111111111111',
        categoryName: 'Food',
        limit: '1000.00',
        spent: '950.00',
        remaining: '50.00',
        utilizationPercent: '95.00',
        status: 'warning',
      },
    ],
  },
  recentTransactions: [
    {
      id: 'tx-1',
      type: 'expense',
      amount: '450.00',
      date: '2026-12-22',
      description: 'Weekly groceries',
      categoryId: '11111111-1111-4111-8111-111111111111',
      categoryName: 'Food',
      createdAt: '2026-12-22T12:00:00.000Z',
    },
    {
      id: 'tx-2',
      type: 'income',
      amount: '5000.00',
      date: '2026-12-01',
      description: 'Monthly salary',
      categoryId: '33333333-3333-4333-8333-333333333333',
      categoryName: 'Salary',
      createdAt: '2026-12-01T09:00:00.000Z',
    },
  ],
  categoryBreakdown: [
    {
      categoryId: '11111111-1111-4111-8111-111111111111',
      categoryName: 'Food',
      total: '1200.00',
      percentage: '66.67',
      transactionCount: 4,
    },
    {
      categoryId: '22222222-2222-4222-8222-222222222222',
      categoryName: 'Transport',
      total: '600.00',
      percentage: '33.33',
      transactionCount: 2,
    },
  ],
  analyticsSummary: {
    averageDailyExpense: '58.06',
    highestCategory: {
      categoryId: '11111111-1111-4111-8111-111111111111',
      categoryName: 'Food',
      total: '1200.00',
      percentage: '66.67',
      transactionCount: 4,
    },
    previousPeriodTotal: '1500.00',
  },
  notifications: {
    unreadCount: 1,
    latest: [
      {
        id: 'notif-1',
        userId: 'user_a',
        type: 'BUDGET_90',
        scope: 'OVERALL',
        budgetPeriod: '2026-12',
        categoryId: null,
        categoryName: null,
        message: 'Overall monthly budget for 2026-12 reached 90%.',
        isRead: false,
        createdAt: '2026-12-22T12:05:00.000Z',
      },
    ],
  },
  savingsGoals: {
    activeCount: 1,
    completedCount: 0,
    totalCount: 1,
    combinedTargetAmount: '30000.00',
    combinedSavedAmount: '6000.00',
    combinedRemainingAmount: '24000.00',
    overallProgressPercent: '20.00',
    goalsPreview: [
      {
        id: 'goal-1',
        name: 'Buy a laptop',
        status: 'IN_PROGRESS',
        savedAmount: '6000.00',
        targetAmount: '30000.00',
        progressPercent: '20.00',
        targetDate: '2027-06-23',
        daysRemaining: 182,
      },
    ],
    upcomingTargets: [],
  },
  degradedModules: [],
};

const EMPTY_DASHBOARD = {
  month: '2026-12',
  range: { from: '2026-12-01', to: '2026-12-31' },
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  incomeTotal: '0.00',
  expenseTotal: '0.00',
  balance: '0.00',
  savings: '0.00',
  budgetStatus: 'unset',
  budgetUtilizationPercent: null,
  unreadNotificationCount: 0,
  budget: {
    month: '2026-12',
    overallLimit: null,
    totalSpent: '0.00',
    remaining: null,
    utilizationPercent: null,
    status: 'unset',
    categories: [],
  },
  recentTransactions: [],
  categoryBreakdown: [],
  analyticsSummary: {
    averageDailyExpense: '0.00',
    highestCategory: null,
    previousPeriodTotal: '0.00',
  },
  notifications: {
    unreadCount: 0,
    latest: [],
  },
  degradedModules: [],
};

function renderDashboard() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('DashboardPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state while fetching dashboard summary', () => {
    apiClient.get.mockReturnValue(new Promise(() => {}));
    renderDashboard();

    expect(screen.getByRole('status', { name: /Loading dashboard summary/i })).toBeInTheDocument();
  });

  it('renders error state and retries when clicking Try again', async () => {
    apiClient.get
      .mockRejectedValueOnce({ message: 'Server unavailable' })
      .mockResolvedValueOnce({ data: { data: POPULATED_DASHBOARD } })
      .mockResolvedValue({
        data: { data: { summary: { totalEstimatedMonthlySavings: '0.00' }, opportunities: [] } },
      });

    renderDashboard();

    expect(await screen.findByText('Unable to load dashboard')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('Weekly groceries')).toBeInTheDocument();
    const dashboardCalls = apiClient.get.mock.calls.filter(([url]) => url === '/dashboard/summary');
    expect(dashboardCalls).toHaveLength(2);
  });

  it('renders financial overview, budget progress, category chart, recent transactions, notifications, and quick actions', async () => {
    apiClient.get.mockResolvedValue({ data: { data: POPULATED_DASHBOARD } });
    renderDashboard();

    expect(await screen.findByText('Total Income')).toBeInTheDocument();
    expect(screen.getByText('Total Expenses')).toBeInTheDocument();
    expect(screen.getByText('Balance')).toBeInTheDocument();
    expect(screen.getByText('Savings')).toBeInTheDocument();

    // Budget progress & category breakdown
    expect(screen.getByText('Monthly Budget Progress')).toBeInTheDocument();
    expect(screen.getByText('90.00% utilized')).toBeInTheDocument();
    expect(screen.getByText('Category Expenditure')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Category expenditure breakdown chart' })
    ).toBeInTheDocument();
    expect(screen.getByText('Transport')).toBeInTheDocument();

    // Recent transactions & notifications
    expect(screen.getByText('Weekly groceries')).toBeInTheDocument();
    expect(screen.getByText('Monthly salary')).toBeInTheDocument();
    expect(screen.getByText('1 unread')).toBeInTheDocument();
    expect(screen.getByText('Overall monthly budget for 2026-12 reached 90%.')).toBeInTheDocument();

    // Quick action navigation links
    expect(screen.getByRole('link', { name: /Add expense/i })).toHaveAttribute('href', '/expenses');
    expect(screen.getByRole('link', { name: /Add income/i })).toHaveAttribute('href', '/income');

    // Savings goals integration
    expect(screen.getByText('Savings Goals')).toBeInTheDocument();
    expect(screen.getByText('Buy a laptop')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View all goals/i })).toHaveAttribute(
      'href',
      '/savings-goals'
    );
  });

  it('updates query when stepping to the previous month', async () => {
    apiClient.get.mockImplementation((url) => {
      if (url === '/financial-insights/saving-opportunities') {
        return Promise.resolve({
          data: { data: { summary: { totalEstimatedMonthlySavings: '0.00' }, opportunities: [] } },
        });
      }
      return Promise.resolve({ data: { data: POPULATED_DASHBOARD } });
    });
    renderDashboard();

    await screen.findByText('Weekly groceries');
    expect(await screen.findByText('Opportunities to Save')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View all opportunities/i })).toHaveAttribute(
      'href',
      '/opportunities'
    );

    const prevButton = screen.getByRole('button', { name: 'Previous month' });
    await userEvent.click(prevButton);

    await waitFor(() => {
      const dashboardCalls = apiClient.get.mock.calls.filter(
        ([url]) => url === '/dashboard/summary'
      );
      expect(dashboardCalls).toHaveLength(2);
    });
  });

  it('renders empty account and no-budget states cleanly', async () => {
    apiClient.get.mockResolvedValue({ data: { data: EMPTY_DASHBOARD } });
    renderDashboard();

    expect(await screen.findByText('No transactions recorded for this month')).toBeInTheDocument();
    expect(screen.getByText('No monthly budget set for this period')).toBeInTheDocument();
    expect(screen.getByText('No budget alerts triggered yet.')).toBeInTheDocument();
  });

  it('displays partial-data notice when optional modules are degraded', async () => {
    apiClient.get.mockResolvedValue({
      data: {
        data: {
          ...POPULATED_DASHBOARD,
          degradedModules: ['budgets', 'notifications'],
        },
      },
    });
    renderDashboard();

    expect(
      await screen.findByText(/Some secondary sections \(budgets, notifications\)/i)
    ).toBeInTheDocument();
    expect(screen.getByText('Total Income')).toBeInTheDocument();
  });
});
