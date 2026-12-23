import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  createSavingsContributionSchema,
  updateSavingsContributionSchema,
} from '@smart-expense-manager/contracts';
import { AmountInput } from '@/components/common/AmountInput';
import { DatePicker } from '@/components/common/DatePicker';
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  dateOnlyToLocalDate,
  dateToDateOnly,
  formatMoneyString,
  getTodayDateOnly,
} from '@/lib/format';

export function ContributionDialog({
  open,
  onOpenChange,
  currency = 'INR',
  goalName,
  remainingAmount = null,
  contribution = null,
  isSubmitting = false,
  onSubmit,
}) {
  const isEdit = Boolean(contribution);
  const [submitError, setSubmitError] = useState(null);

  const form = useForm({
    resolver: zodResolver(
      isEdit ? updateSavingsContributionSchema : createSavingsContributionSchema
    ),
    defaultValues: {
      amount: '',
      contributionDate: getTodayDateOnly(),
      note: '',
    },
  });

  useEffect(() => {
    if (!open) return;
    if (contribution) {
      form.reset({
        amount: contribution.amount ?? '',
        contributionDate: contribution.contributionDate ?? getTodayDateOnly(),
        note: contribution.note ?? '',
      });
    } else {
      form.reset({
        amount: '',
        contributionDate: getTodayDateOnly(),
        note: '',
      });
    }
  }, [open, contribution, form]);

  const handleOpenChange = (nextOpen) => {
    if (isSubmitting) return;
    if (!nextOpen) setSubmitError(null);
    onOpenChange(nextOpen);
  };

  async function handleFormSubmit(values) {
    setSubmitError(null);
    try {
      await onSubmit({
        amount: values.amount,
        contributionDate: values.contributionDate,
        note: values.note ?? '',
      });
    } catch (error) {
      const details = Array.isArray(error?.details) ? error.details : [];
      for (const issue of details) {
        const fieldName = issue?.field?.replace(/^body\./, '');
        if (fieldName && fieldName !== 'input') {
          form.setError(fieldName, { message: issue.message });
        }
      }
      setSubmitError(error?.message || 'Unable to save contribution. Please try again.');
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit contribution' : 'Add contribution'}</DialogTitle>
          <DialogDescription>
            {goalName
              ? `Allocate money toward "${goalName}". Contributions do not create expense or income transactions.`
              : 'Allocate money toward this savings goal.'}
          </DialogDescription>
        </DialogHeader>

        {submitError ? (
          <InlineAlert variant="error" title="Could not save contribution" message={submitError} />
        ) : null}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleFormSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount ({currency})</FormLabel>
                  <FormControl>
                    <AmountInput
                      currency={currency}
                      placeholder="0.00"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(form.formState.errors.amount)}
                      {...field}
                    />
                  </FormControl>
                  {remainingAmount !== null && !isEdit ? (
                    <FormDescription className="tabular-nums">
                      Remaining target: {formatMoneyString(remainingAmount, currency)}
                    </FormDescription>
                  ) : null}
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contributionDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contribution date</FormLabel>
                  <FormControl>
                    <DatePicker
                      value={dateOnlyToLocalDate(field.value)}
                      onChange={(date) => field.onChange(dateToDateOnly(date))}
                      ariaLabel="Contribution date"
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g. Monthly allocation from stipend"
                      rows={2}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(form.formState.errors.note)}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="secondary"
                disabled={isSubmitting}
                onClick={() => handleOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" loading={isSubmitting}>
                {isEdit ? 'Save changes' : 'Add contribution'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
