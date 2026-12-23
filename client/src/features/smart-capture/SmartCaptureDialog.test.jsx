import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SmartCaptureDialog } from './SmartCaptureDialog';

const mockCaptureApi = vi.hoisted(() => ({
  checkDuplicates: vi.fn().mockResolvedValue({ results: [] }),
  commitImportBatch: vi.fn(),
  listImportBatches: vi.fn().mockResolvedValue([]),
  listMerchantPreferences: vi.fn().mockResolvedValue([]),
  reverseImportBatch: vi.fn().mockResolvedValue({ deletedExpenses: 2, deletedIncome: 0 }),
  upsertMerchantPreference: vi.fn().mockResolvedValue({}),
}));

vi.mock('./capture.api', () => mockCaptureApi);
vi.mock('@/offline/OfflineProvider', () => ({
  useOffline: () => ({ activeUserId: 'u1', isOnline: true }),
}));
vi.mock('@/offline/repositories/foresight-repository', () => ({
  listMerchantPreferencesLocal: vi.fn().mockResolvedValue([]),
  saveMerchantPreferencesLocal: vi.fn().mockResolvedValue(undefined),
}));

const categories = [
  { id: '11111111-1111-4111-8111-111111111111', name: 'Food', type: 'EXPENSE' },
  { id: '22222222-2222-4222-8222-222222222222', name: 'Transportation', type: 'EXPENSE' },
];

function renderDialog({ onConfirmSingle = vi.fn().mockResolvedValue(undefined) } = {}) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const onOpenChange = vi.fn();
  const utils = render(
    <QueryClientProvider client={client}>
      <SmartCaptureDialog
        open
        onOpenChange={onOpenChange}
        kind="expense"
        currency="INR"
        categories={categories}
        onConfirmSingle={onConfirmSingle}
      />
    </QueryClientProvider>
  );
  return { ...utils, onConfirmSingle, onOpenChange };
}

describe('SmartCaptureDialog', () => {
  it('parses natural language input into an editable preview and requires explicit confirmation before saving', async () => {
    const user = userEvent.setup();
    const { onConfirmSingle } = renderDialog();

    await user.type(screen.getByLabelText('Describe or dictate your transaction'), 'Spent 250 on lunch using UPI');
    await user.click(screen.getByRole('button', { name: 'Parse sentence' }));

    expect(await screen.findByText('Review parsed preview')).toBeInTheDocument();
    expect(onConfirmSingle).not.toHaveBeenCalled();

    const amountInput = screen.getByLabelText(/Amount \(INR\)/i);
    expect(amountInput).toHaveValue('250.00');

    await user.click(screen.getByRole('button', { name: 'Confirm & save' }));
    expect(onConfirmSingle).toHaveBeenCalledTimes(1);
    expect(onConfirmSingle).toHaveBeenCalledWith(
      expect.objectContaining({
        amount: '250.00',
        categoryId: '11111111-1111-4111-8111-111111111111',
      })
    );
  });

  it('shows warning for ambiguous amounts and foreign currency without auto-converting', async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.type(screen.getByLabelText('Describe or dictate your transaction'), 'Paid $40 or 50 for coffee');
    await user.click(screen.getByRole('button', { name: 'Parse sentence' }));

    expect(await screen.findByText(/No automatic conversion was applied/i)).toBeInTheDocument();
    expect(screen.getByText(/Multiple amounts detected/i)).toBeInTheDocument();
  });

  it('parses receipt text distinguishing subtotal, tax, and grand total', async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.click(screen.getByRole('tab', { name: 'Receipt' }));
    await user.type(
      screen.getByLabelText('Receipt text to parse'),
      'Example Store\nDate: 20/12/2026\nSubtotal 400.00\nGST 50.00\nGrand Total 450.00'
    );
    await user.click(screen.getByRole('button', { name: 'Extract fields' }));

    expect(await screen.findByText('Review extracted receipt')).toBeInTheDocument();
    expect(screen.getByLabelText(/Total amount \(INR\)/i)).toHaveValue('450.00');
    expect(screen.getByText(/Detected breakdown: Subtotal 400.00/i)).toBeInTheDocument();
  });

  it('lists recent import batches and reverses a batch after confirmation', async () => {
    mockCaptureApi.listImportBatches.mockResolvedValueOnce([
      {
        id: 'batch-1',
        source: 'CSV',
        filename: 'december.csv',
        rowCount: 2,
        reversedAt: null,
        createdAt: '2026-12-23T10:00:00.000Z',
      },
    ]);
    const user = userEvent.setup();
    renderDialog();

    await user.click(screen.getByRole('tab', { name: 'Imports' }));
    expect(await screen.findByText('december.csv')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reverse' }));
    expect(await screen.findByText('Reverse import batch?')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Reverse batch' }));

    expect(mockCaptureApi.reverseImportBatch).toHaveBeenCalledWith('batch-1');
  });
});
