import * as React from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

const AmountInput = React.forwardRef(
  (
    {
      currency = 'INR',
      currencySymbol,
      className,
      wrapperClassName,
      disabled = false,
      readOnly = false,
      ...props
    },
    ref
  ) => {
    const symbol = currencySymbol ?? CURRENCY_SYMBOLS[currency] ?? currency;

    return (
      <div className={cn('relative flex w-full items-center', wrapperClassName)}>
        <span
          className={cn(
            'pointer-events-none absolute left-3 select-none type-body-md font-medium',
            disabled ? 'text-on-surface-disabled' : 'text-on-surface-secondary'
          )}
          aria-hidden="true"
        >
          {symbol}
        </span>
        <Input
          ref={ref}
          type="text"
          inputMode="decimal"
          disabled={disabled}
          readOnly={readOnly}
          className={cn('pl-9 text-right type-metric-sm tabular-nums', className)}
          {...props}
        />
      </div>
    );
  }
);
AmountInput.displayName = 'AmountInput';

export { AmountInput };
