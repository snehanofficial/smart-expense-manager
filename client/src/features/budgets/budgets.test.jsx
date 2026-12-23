import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Toaster } from '@/components/ui/sonner';
import { BudgetsPage, DEPENDENT_BUDGET_QUERY_KEYS, formatMonthLabel, shiftMonthKey } from './index';
import * as budgetsApi from './budgets-api';

vi.mock('./budgets-api', () => ({
  fetchBudgetSummary: vi.fn(),
  upsertMonthlyBudget: vi.fn(),
  upsertCategoryBudget: vi.fn(),
  deleteCategoryBudget: vi.fn(),
}));

vi.mock('@/features/transactions', async () => {
  const actual = await vi.importActual('@/features/transactions');
  return {
    ...actual,
    useCategories: () => ({
      data: [
        { id: '11111111-1111-4111-8111-111111111111', name: 'Food', type: 'EXPENSE' },
        { id: '11111111-1111-4111-8111-111111111112', name: 'Transportation', type: 'EXPENSE' },
      ],
      isPending: false,
      error: null,
    }),
  };
});

vi.mock('@/lib/auth-client', () => ({
  useSession: () => ({
    data: {
      user: {
        id: 'user-alpha',
        name: 'Asha Rao',
        email: 'asha@example.com',
        currency: 'INR',
      },
    },
  }),
}));

const UNSET_SNAPSHOT = {
  month: '2026-12',
  currency: 'INR',
  overallLimit: null,
  totalSpent: '1200.00',
  remaining: null,
  utilizationPercent: null,
  status: 'unset',
  allocatedTotal: '0.00',
  allocationExceedsOverall: false,
  categories: [],
};

const ACTIVE_SNAPSHOT = {
  month: '2026-12',
  currency: 'INR',
  overallLimit: '6000.00',
  totalSpent: '5700.50',
  remaining: '299.50',
  utilizationPercent: '95.01',
  status: 'warning',
  allocatedTotal: '6500.00',
  allocationExceedsOverall: true,
  categories: [
    {
      id: 'cccccccc-cccc-4ccc-8ccc-cccccccccccc',
      categoryId: '11111111-1111-4111-8111-111111111111',
      categoryName: 'Food',
      limit: '4000.00',
      spent: '4500.50',
      remaining: '-500.50',
      utilizationPercent: '112.51',
      status: 'danger',
    },
  ],
};

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

function renderBudgetsPage(queryClient = createTestQueryClient()) {
  return {
    queryClient,
    ...render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <BudgetsPage />
          <Toaster />
        </MemoryRouter>
      </QueryClientProvider>
    ),
  };
}

describe('budget month helpers', () => {
  it('shifts across year boundaries and formats labels', () => {
    expect(shiftMonthKey('2026-01', -1)).toBe('2025-12');
    expect(shiftMonthKey('2026-12', 1)).toBe('2027-01');
    expect(formatMonthLabel('2026-12')).toBe('December 2026');
  });
});

describe('BudgetsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state then unset monthly budget prompt with current spend', async () => {
    budgetsApi.fetchBudgetSummary.mockResolvedValue(UNSET_SNAPSHOT);

    renderBudgetsPage();

    expect(screen.getByLabelText('Loading budgets')).toBeInTheDocument();
    expect(await screen.findByText(/No budget set for/i)).toBeInTheDocument();
    expect(screen.getByText('₹1,200.00')).toBeInTheDocument();
  });

  it('renders overall budget, overallocation warning, add button, and overspent category card', async () => {
    budgetsApi.fetchBudgetSummary.mockResolvedValue(ACTIVE_SNAPSHOT);

    renderBudgetsPage();

    expect(
      await screen.findByText('Category allocations exceed overall limit')
    ).toBeInTheDocument();
    expect(screen.getByText(/Allocated category budgets total ₹6,500\.00/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add category budget/i })).toBeInTheDocument();
    expect(screen.getByText('Approaching limit')).toBeInTheDocument();
    expect(screen.getByText('₹299.50')).toBeInTheDocument();
    expect(screen.getByText('Over budget')).toBeInTheDocument();
    expect(screen.getByText('₹500.50')).toBeInTheDocument();
  });

  it('edits monthly budget limit and invalidates dependent queries', async () => {
    const user = userEvent.setup();
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    budgetsApi.fetchBudgetSummary.mockResolvedValue(ACTIVE_SNAPSHOT);
    budgetsApi.upsertMonthlyBudget.mockResolvedValue({
      ...ACTIVE_SNAPSHOT,
      overallLimit: '8000.00',
      allocationExceedsOverall: false,
    });

    renderBudgetsPage(queryClient);
    await screen.findByText('Category allocations exceed overall limit');

    await user.click(screen.getByRole('button', { name: /edit limit/i }));
    const input = screen.getByLabelText(/overall limit/i);
    await user.clear(input);
    await user.type(input, '8000.00');
    await user.click(screen.getByRole('button', { name: /save limit/i }));

    await waitFor(() => {
      expect(budgetsApi.upsertMonthlyBudget).toHaveBeenCalledWith(
        expect.objectContaining({ amount: '8000.00' })
      );
    });

    for (const key of DEPENDENT_BUDGET_QUERY_KEYS) {
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: key });
    }
  });

  it('removes a category allocation after confirmation', async () => {
    const user = userEvent.setup();
    budgetsApi.fetchBudgetSummary.mockResolvedValue(ACTIVE_SNAPSHOT);
    budgetsApi.deleteCategoryBudget.mockResolvedValue(undefined);

    renderBudgetsPage();
    await screen.findByText('Food');

    await user.click(screen.getByRole('button', { name: 'Remove Food budget' }));
    expect(screen.getByText('Remove category budget?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove budget' }));

    await waitFor(() => {
      expect(budgetsApi.deleteCategoryBudget).toHaveBeenCalledWith(
        expect.objectContaining({
          categoryId: ACTIVE_SNAPSHOT.categories[0].categoryId,
        })
      );
    });
  });

  it('switches months independently when clicking previous month', async () => {
    const user = userEvent.setup();
    budgetsApi.fetchBudgetSummary.mockResolvedValue(ACTIVE_SNAPSHOT);

    renderBudgetsPage();
    await screen.findByText('Food');

    const initialCallMonth = budgetsApi.fetchBudgetSummary.mock.calls[0][0];
    await user.click(screen.getByRole('button', { name: 'Previous month' }));

    await waitFor(() => {
      expect(budgetsApi.fetchBudgetSummary).toHaveBeenCalledWith(
        shiftMonthKey(initialCallMonth, -1)
      );
    });
  });

  it('shows unauthorized error state on 401', async () => {
    budgetsApi.fetchBudgetSummary.mockRejectedValue({
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Session expired.',
    });

    renderBudgetsPage();

    expect(await screen.findByText('Your session has expired')).toBeInTheDocument();
  });
});
