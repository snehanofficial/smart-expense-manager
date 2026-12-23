import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { positiveMoneyStringSchema } from '@smart-expense-manager/contracts';
import { AmountInput } from '@/components/common/AmountInput';
import { InlineAlert } from '@/components/common/InlineAlert';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { formatMonthLabel } from './budgets-utils';

const monthlyBudgetFormSchema = z.object({
  amount: positiveMoneyStringSchema,
});

export function MonthlyBudgetDialog({
  open,
  onOpenChange,
  month,
  currency = 'INR',
  initialAmount = null,
  isSubmitting = false,
  onSubmit,
}) {
  const isEdit = Boolean(initialAmount);
  const [submitError, setSubmitError] = useState(null);

  const form = useForm({
    resolver: zodResolver(monthlyBudgetFormSchema),
    defaultValues: {
      amount: initialAmount ?? '',
    },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      amount: initialAmount ?? '',
    });
  }, [open, initialAmount, form]);

  const handleOpenChange = (nextOpen) => {
    if (isSubmitting) return;
    if (!nextOpen) setSubmitError(null);
    onOpenChange(nextOpen);
  };

  async function handleFormSubmit(values) {
    setSubmitError(null);
    try {
      await onSubmit(values);
    } catch (error) {
      const details = Array.isArray(error?.details) ? error.details : [];
      const amountIssue = details.find((d) => d?.field?.replace(/^body\./, '') === 'amount');
      if (amountIssue) {
        form.setError('amount', { message: amountIssue.message });
      }
      setSubmitError(error?.message || 'Unable to save monthly budget. Please try again.');
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit monthly budget' : 'Set monthly budget'}</DialogTitle>
          <DialogDescription>
            Choose the overall spending limit for {formatMonthLabel(month)}. Historical months
            remain independent.
          </DialogDescription>
        </DialogHeader>

        {submitError ? (
          <InlineAlert variant="danger" title="Could not save budget" description={submitError} />
        ) : null}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4" noValidate>
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Overall limit ({currency})</FormLabel>
                  <FormControl>
                    <AmountInput
                      currency={currency}
                      placeholder="0.00"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(form.formState.errors.amount)}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="gap-2 pt-2 sm:gap-0">
              <Button
                type="button"
                variant="secondary"
                disabled={isSubmitting}
                onClick={() => handleOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting || undefined}>
                {isSubmitting ? 'Saving…' : isEdit ? 'Save limit' : 'Set limit'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
