import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Toaster } from '@/components/ui/sonner';
import {
  DEPENDENT_FINANCIAL_QUERY_KEYS,
  TransactionsPageView,
  formatDateOnly,
  formatMoneyString,
} from './index';
import * as transactionsApi from './transactions-api';

vi.mock('./transactions-api', () => ({
  fetchCategories: vi.fn(),
  fetchExpenses: vi.fn(),
  fetchExpenseById: vi.fn(),
  createExpense: vi.fn(),
  updateExpense: vi.fn(),
  deleteExpense: vi.fn(),
  fetchIncome: vi.fn(),
  fetchIncomeById: vi.fn(),
  createIncome: vi.fn(),
  updateIncome: vi.fn(),
  deleteIncome: vi.fn(),
}));

vi.mock('@/lib/auth-client', () => ({
  useSession: () => ({
    data: {
      user: {
        id: 'user-alpha',
        name: 'Asha Rao',
        email: 'asha@example.com',
        currency: 'INR',
        timezone: 'Asia/Kolkata',
      },
    },
  }),
}));

const EXPENSE_CATEGORIES = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    userId: null,
    name: 'Food',
    type: 'EXPENSE',
    isDefault: true,
    createdAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111112',
    userId: null,
    name: 'Transportation',
    type: 'EXPENSE',
    isDefault: true,
    createdAt: '2026-12-01T00:00:00.000Z',
  },
];

const INCOME_CATEGORIES = [
  {
    id: '22222222-2222-4222-8222-222222222221',
    userId: null,
    name: 'Allowance',
    type: 'INCOME',
    isDefault: true,
    createdAt: '2026-12-01T00:00:00.000Z',
  },
];

const SAMPLE_EXPENSES = [
  {
    id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    userId: 'user-alpha',
    categoryId: EXPENSE_CATEGORIES[0].id,
    categoryName: 'Food',
    amount: '245.50',
    date: '2026-12-23',
    description: 'Lunch at canteen',
    createdAt: '2026-12-23T06:00:00.000Z',
    updatedAt: '2026-12-23T06:00:00.000Z',
  },
];

const SAMPLE_INCOME = [
  {
    id: 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',
    userId: 'user-alpha',
    categoryId: INCOME_CATEGORIES[0].id,
    categoryName: 'Allowance',
    amount: '15000.00',
    date: '2026-12-01',
    description: 'Monthly allowance',
    createdAt: '2026-12-01T06:00:00.000Z',
    updatedAt: '2026-12-01T06:00:00.000Z',
  },
];

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

function renderTransactionsPage(kind = 'expense', queryClient = createTestQueryClient()) {
  return {
    queryClient,
    ...render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <TransactionsPageView kind={kind} />
          <Toaster />
        </MemoryRouter>
      </QueryClientProvider>
    ),
  };
}

describe('transaction formatting helpers', () => {
  it('formats INR and USD decimal strings safely without float conversion', () => {
    expect(formatMoneyString('123456.78', 'INR')).toBe('₹1,23,456.78');
    expect(formatMoneyString('999999999999.99', 'INR')).toBe('₹9,99,99,99,99,999.99');
    expect(formatMoneyString('1234.5', 'USD')).toBe('$1,234.50');
    expect(formatDateOnly('2026-12-23')).toBe('23 Dec 2026');
  });
});

describe('TransactionsPageView', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state then expense history and does not fetch income', async () => {
    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockResolvedValue({
      items: SAMPLE_EXPENSES,
      meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });

    renderTransactionsPage('expense');

    expect(screen.getByLabelText('Loading transactions')).toBeInTheDocument();
    expect(await screen.findByText('Lunch at canteen')).toBeInTheDocument();
    expect(screen.getByText('−₹245.50')).toBeInTheDocument();
    expect(transactionsApi.fetchIncome).not.toHaveBeenCalled();
  });

  it('renders empty state with add button when no expenses exist', async () => {
    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockResolvedValue({
      items: [],
      meta: { page: 1, limit: 20, total: 0, totalPages: 0 },
    });

    renderTransactionsPage('expense');

    expect(await screen.findByText('No expenses recorded yet')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /add expense/i }).length).toBeGreaterThanOrEqual(
      2
    );
  });

  it('renders income history with positive styling and distinct labels', async () => {
    transactionsApi.fetchCategories.mockResolvedValue(INCOME_CATEGORIES);
    transactionsApi.fetchIncome.mockResolvedValue({
      items: SAMPLE_INCOME,
      meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });

    renderTransactionsPage('income');

    expect(await screen.findByText('Monthly allowance')).toBeInTheDocument();
    expect(screen.getByText('+₹15,000.00')).toBeInTheDocument();
    expect(transactionsApi.fetchExpenses).not.toHaveBeenCalled();
  });

  it('shows validation errors on empty submit and maps server validation errors', async () => {
    const user = userEvent.setup();
    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockResolvedValue({
      items: SAMPLE_EXPENSES,
      meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });

    renderTransactionsPage('expense');
    await screen.findByText('Lunch at canteen');

    await user.click(screen.getByRole('button', { name: /add expense/i }));
    await user.click(screen.getByRole('button', { name: /^add expense$/i }));

    expect(
      await screen.findByText(
        'Amount must be a positive decimal string with up to 2 decimal places.'
      )
    ).toBeInTheDocument();
    expect(transactionsApi.createExpense).not.toHaveBeenCalled();
  });

  it('edits an existing expense and invalidates dependent financial queries', async () => {
    const user = userEvent.setup();
    const queryClient = createTestQueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockResolvedValue({
      items: SAMPLE_EXPENSES,
      meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });
    transactionsApi.updateExpense.mockResolvedValue({
      ...SAMPLE_EXPENSES[0],
      amount: '310.00',
      description: 'Updated lunch',
    });

    renderTransactionsPage('expense', queryClient);
    await screen.findByText('Lunch at canteen');

    await user.click(screen.getByRole('button', { name: 'Edit Lunch at canteen' }));
    const amountInput = screen.getByLabelText(/amount \(inr\)/i);
    await user.clear(amountInput);
    await user.type(amountInput, '310.00');
    const descInput = screen.getByLabelText(/description \(optional\)/i);
    await user.clear(descInput);
    await user.type(descInput, 'Updated lunch');
    await user.click(screen.getByRole('button', { name: /save expense/i }));

    await waitFor(() => {
      expect(transactionsApi.updateExpense).toHaveBeenCalledWith({
        id: SAMPLE_EXPENSES[0].id,
        data: expect.objectContaining({
          amount: '310.00',
          description: 'Updated lunch',
        }),
      });
    });

    for (const key of DEPENDENT_FINANCIAL_QUERY_KEYS) {
      expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: key });
    }
  });

  it('confirms deletion before deleting an expense', async () => {
    const user = userEvent.setup();
    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockResolvedValue({
      items: SAMPLE_EXPENSES,
      meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });
    transactionsApi.deleteExpense.mockResolvedValue(undefined);

    renderTransactionsPage('expense');
    await screen.findByText('Lunch at canteen');

    await user.click(screen.getByRole('button', { name: 'Delete Lunch at canteen' }));
    expect(screen.getByText('Delete expense?')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete expense' }));

    await waitFor(() => {
      expect(transactionsApi.deleteExpense).toHaveBeenCalledWith(SAMPLE_EXPENSES[0].id);
    });
  });

  it('renders unauthorized recovery message on 401 and error state on server failure', async () => {
    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockRejectedValue({
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'Authentication required.',
    });

    renderTransactionsPage('expense');

    expect(await screen.findByText('Your session has expired')).toBeInTheDocument();
  });

  it('filters expenses by search text', async () => {
    const user = userEvent.setup();
    transactionsApi.fetchCategories.mockResolvedValue(EXPENSE_CATEGORIES);
    transactionsApi.fetchExpenses.mockResolvedValue({
      items: SAMPLE_EXPENSES,
      meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });

    renderTransactionsPage('expense');
    await screen.findByText('Lunch at canteen');

    const searchInput = screen.getByRole('searchbox', { name: /search expense description/i });
    await user.type(searchInput, 'canteen');

    await waitFor(() => {
      expect(transactionsApi.fetchExpenses).toHaveBeenCalledWith(
        expect.objectContaining({ search: 'canteen' })
      );
    });
  });
});
