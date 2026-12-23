import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReceiptText } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetCard, getBudgetStatus } from '@/components/common/BudgetCard';
import { FilterChip } from '@/components/common/FilterChip';
import { InlineAlert } from '@/components/common/InlineAlert';
import { Pagination } from '@/components/common/Pagination';
import { SearchInput } from '@/components/common/SearchInput';
import { TransactionRow } from '@/components/common/TransactionRow';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

describe('Ledgerline design system components', () => {
  it('enforces exact budget threshold rules', () => {
    expect(getBudgetStatus(79.9)).toMatchObject({ key: 'normal', label: 'On track' });
    expect(getBudgetStatus(80)).toMatchObject({ key: 'warning', label: 'Approaching limit' });
    expect(getBudgetStatus(100)).toMatchObject({ key: 'warning', label: 'Budget reached' });
    expect(getBudgetStatus(112.5)).toMatchObject({ key: 'over', label: 'Over budget' });
  });

  it('clamps BudgetCard visual progress to 100% while displaying true percentage', () => {
    render(
      <BudgetCard
        category="Food & Groceries"
        spentFormatted="₹12,000.00"
        limitFormatted="₹10,000.00"
        remainingFormatted="₹0.00"
        overspentFormatted="₹2,000.00"
        percent={120}
      />
    );

    expect(screen.getByText('Over budget')).toBeInTheDocument();
    expect(screen.getByText('120.0% spent')).toBeInTheDocument();
    expect(screen.getByText('₹2,000.00')).toBeInTheDocument();
    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toHaveAttribute('aria-valuenow', '100');
  });

  it('renders signed income and expense transaction rows with accessible text', () => {
    const { rerender } = render(
      <TransactionRow
        icon={ReceiptText}
        title="Groceries"
        metadata="Food"
        date="23 Dec 2026"
        account="Main Account"
        amountFormatted="₹450.00"
        type="expense"
      />
    );
    expect(screen.getByText('−₹450.00')).toBeInTheDocument();

    rerender(
      <TransactionRow
        icon={ReceiptText}
        title="Monthly stipend"
        metadata="Income"
        date="23 Dec 2026"
        account="Main Account"
        amountFormatted="₹15,000.00"
        type="income"
      />
    );
    expect(screen.getByText('+₹15,000.00')).toBeInTheDocument();
  });

  it('supports interactive Switch, FilterChip, SearchInput, InlineAlert, Pagination, and Button loading', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onChipClick = vi.fn();
    const onClear = vi.fn();
    const onDismiss = vi.fn();
    const onPageChange = vi.fn();

    const { rerender } = render(
      <div>
        <Switch aria-label="Email alerts" checked={false} onCheckedChange={onCheckedChange} />
        <FilterChip label="Food" selected={false} onClick={onChipClick} />
        <SearchInput value="coffee" onChange={() => {}} onClear={onClear} />
        <InlineAlert variant="error" message="Request failed." onDismiss={onDismiss} />
        <Pagination page={1} totalPages={3} onPageChange={onPageChange} />
        <Button loading>Save changes</Button>
      </div>
    );

    await user.click(screen.getByRole('switch', { name: 'Email alerts' }));
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.any(Object));

    await user.click(screen.getByRole('button', { name: 'Food' }));
    expect(onChipClick).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(onClear).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Dismiss alert' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);

    expect(screen.getByRole('button', { name: 'Save changes' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Save changes' })).toHaveAttribute(
      'aria-busy',
      'true'
    );

    rerender(<Pagination page={3} totalPages={3} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });
});
