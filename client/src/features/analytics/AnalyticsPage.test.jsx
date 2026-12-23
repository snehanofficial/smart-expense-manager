import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { apiClient } from '@/lib/api-client';
import { AnalyticsPage } from './AnalyticsPage';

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
      <div data-testid="recharts-responsive-container" style={{ width: 600, height: 280 }}>
        {children}
      </div>
    ),
  };
});

const MONTHLY_RESPONSE = {
  period: 'monthly',
  range: { from: '2026-12-01', to: '2026-12-31' },
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  totalExpense: '1250.50',
  averageDailyExpense: '40.34',
  highestCategory: {
    categoryId: '11111111-1111-4111-8111-111111111111',
    categoryName: 'Food',
    total: '800.50',
    percentage: '64.01',
    transactionCount: 5,
  },
  previousPeriodTotal: '1000.00',
  categories: [
    {
      categoryId: '11111111-1111-4111-8111-111111111111',
      categoryName: 'Food',
      total: '800.50',
      percentage: '64.01',
      transactionCount: 5,
    },
    {
      categoryId: '22222222-2222-4222-8222-222222222222',
      categoryName: 'Transportation',
      total: '450.00',
      percentage: '35.99',
      transactionCount: 3,
    },
  ],
  series: [
    { label: '01', date: '2026-12-01', total: '800.50' },
    { label: '02', date: '2026-12-02', total: '450.00' },
  ],
};

const WEEKLY_RESPONSE = {
  period: 'weekly',
  range: { from: '2026-12-21', to: '2026-12-27' },
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  totalExpense: '320.00',
  averageDailyExpense: '45.71',
  highestCategory: {
    categoryId: '22222222-2222-4222-8222-222222222222',
    categoryName: 'Transportation',
    total: '320.00',
    percentage: '100.00',
    transactionCount: 2,
  },
  previousPeriodTotal: '400.00',
  categories: [
    {
      categoryId: '22222222-2222-4222-8222-222222222222',
      categoryName: 'Transportation',
      total: '320.00',
      percentage: '100.00',
      transactionCount: 2,
    },
  ],
  series: [
    { label: 'Mon', date: '2026-12-21', total: '120.00' },
    { label: 'Tue', date: '2026-12-22', total: '0.00' },
    { label: 'Wed', date: '2026-12-23', total: '200.00' },
    { label: 'Thu', date: '2026-12-24', total: '0.00' },
    { label: 'Fri', date: '2026-12-25', total: '0.00' },
    { label: 'Sat', date: '2026-12-26', total: '0.00' },
    { label: 'Sun', date: '2026-12-27', total: '0.00' },
  ],
};

const EMPTY_RESPONSE = {
  period: 'monthly',
  range: { from: '2026-12-01', to: '2026-12-31' },
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  totalExpense: '0.00',
  averageDailyExpense: '0.00',
  highestCategory: null,
  previousPeriodTotal: '0.00',
  categories: [],
  series: [{ label: '01', date: '2026-12-01', total: '0.00' }],
};

function renderWithQuery(ui) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

beforeAll(() => {
  if (!globalThis.ResizeObserver) {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

beforeEach(() => {
  apiClient.get.mockReset();
});

describe('AnalyticsPage', () => {
  it('renders loading state while fetching analytics', () => {
    apiClient.get.mockImplementation(() => new Promise(() => {}));
    renderWithQuery(<AnalyticsPage />);

    expect(screen.getByRole('status', { name: /loading expense analytics/i })).toBeInTheDocument();
  });

  it('renders error state and retries when clicking Try again', async () => {
    const user = userEvent.setup();
    apiClient.get
      .mockRejectedValueOnce({ message: 'Analytics service unavailable' })
      .mockResolvedValueOnce({ data: { data: MONTHLY_RESPONSE } });

    renderWithQuery(<AnalyticsPage />);

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/analytics service unavailable/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /try again/i }));

    expect(await screen.findByRole('heading', { name: 'Category Breakdown' })).toBeInTheDocument();
    expect(apiClient.get).toHaveBeenCalledTimes(2);
  });

  it('renders empty state when period has zero expenses', async () => {
    apiClient.get.mockResolvedValueOnce({ data: { data: EMPTY_RESPONSE } });

    renderWithQuery(<AnalyticsPage />);

    expect(await screen.findByText(/no expenses for this period/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /switch to weekly view/i })).toBeInTheDocument();
  });

  it('renders summary cards, category breakdown, and reconciles totals', async () => {
    apiClient.get.mockResolvedValueOnce({ data: { data: MONTHLY_RESPONSE } });

    renderWithQuery(<AnalyticsPage />);

    expect(await screen.findByText('Category Breakdown')).toBeInTheDocument();
    expect(screen.getByText('Total Expenses')).toBeInTheDocument();
    expect(screen.getByText('Average Daily Expense')).toBeInTheDocument();
    expect(screen.getByText('Highest Spending Category')).toBeInTheDocument();

    // Summary & table values reconcile
    expect(screen.getAllByText(/1,250\.50/).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/40\.34/)).toBeInTheDocument();
    expect(screen.getByText(/\+25\.1%/)).toBeInTheDocument();
    expect(screen.getAllByText('Food').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Transportation').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('100.00%')).toBeInTheDocument();
  });

  it('switches between monthly and weekly views and requests updated API params', async () => {
    const user = userEvent.setup();
    apiClient.get
      .mockResolvedValueOnce({ data: { data: MONTHLY_RESPONSE } })
      .mockResolvedValueOnce({ data: { data: WEEKLY_RESPONSE } });

    renderWithQuery(<AnalyticsPage />);

    expect(await screen.findByText('Monthly Spending Trend')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /weekly/i }));

    await waitFor(() => {
      expect(apiClient.get).toHaveBeenLastCalledWith('/analytics/expenses', {
        params: expect.objectContaining({
          period: 'weekly',
          weekStart: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
        }),
      });
    });

    expect(await screen.findByText('Daily Spending (Mon–Sun)')).toBeInTheDocument();
    expect(screen.getByText(/-20\.0%/)).toBeInTheDocument();
  });
});
