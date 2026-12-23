import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ReceiptText } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { BudgetCard, getBudgetStatus } from '@/components/common/BudgetCard';
import { DatePicker } from '@/components/common/DatePicker';
import { EmptyState } from '@/components/common/EmptyState';
import { FilterChip } from '@/components/common/FilterChip';
import { InlineAlert } from '@/components/common/InlineAlert';
import { Pagination } from '@/components/common/Pagination';
import { PeriodNavigator } from '@/components/common/PeriodNavigator';
import { SearchInput } from '@/components/common/SearchInput';
import { TransactionRow } from '@/components/common/TransactionRow';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { formatMoneyString, shiftMonthKey } from '@/lib/format';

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

  it('scrolls the list target into view when Pagination changes page', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const scrollIntoView = vi.fn();
    const targetRef = { current: { scrollIntoView } };

    render(
      <Pagination
        page={2}
        totalPages={3}
        scrollTargetRef={targetRef}
        onPageChange={onPageChange}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });

    await user.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onPageChange).toHaveBeenCalledWith(1);
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
  });

  it('forwards DOM/ARIA props on DatePicker, renders PeriodNavigator, and formats money safely', async () => {
    const user = userEvent.setup();
    const onPrevious = vi.fn();
    const onNext = vi.fn();

    render(
      <div>
        <DatePicker
          id="tx-date"
          aria-describedby="tx-date-err"
          aria-invalid={true}
          ariaLabel="Transaction date"
        />
        <PeriodNavigator label="December 2026" onPrevious={onPrevious} onNext={onNext} />
      </div>
    );

    const trigger = screen.getByRole('button', { name: 'Transaction date' });
    expect(trigger).toHaveAttribute('id', 'tx-date');
    expect(trigger).toHaveAttribute('aria-describedby', 'tx-date-err');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');

    await user.click(screen.getByRole('button', { name: 'Previous month' }));
    await user.click(screen.getByRole('button', { name: 'Next month' }));
    expect(onPrevious).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);

    expect(formatMoneyString('999999999999.99', 'INR')).toBe('₹9,99,99,99,99,999.99');
    expect(shiftMonthKey('2026-01', -1)).toBe('2025-12');
    expect(shiftMonthKey('2026-12', 1)).toBe('2027-01');
  });

  it('supports month mode in DatePicker and centers EmptyState content', async () => {
    const user = userEvent.setup();
    const onMonthChange = vi.fn();

    const { container } = render(
      <div>
        <DatePicker
          mode="month"
          value={new Date(2026, 11, 1)}
          onChange={onMonthChange}
          ariaLabel="Select month"
        />
        <EmptyState title="Nothing here yet" description="Add your first item." />
      </div>
    );

    const monthTrigger = screen.getByRole('button', { name: 'Select month' });
    expect(monthTrigger).toHaveTextContent('December 2026');

    await user.click(monthTrigger);
    expect(screen.getByRole('grid', { name: '2026 months' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'March 2026' }));
    expect(onMonthChange).toHaveBeenCalledTimes(1);
    expect(onMonthChange.mock.calls[0][0].getFullYear()).toBe(2026);
    expect(onMonthChange.mock.calls[0][0].getMonth()).toBe(2);

    const emptyBox = container.querySelector('.text-center.items-center');
    expect(emptyBox).toBeInTheDocument();
  });
});
