import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { transactionFormSchema } from './transaction-schemas';
import { dateOnlyToLocalDate, dateToDateOnly, getTodayDateOnly } from './transaction-utils';

export function TransactionFormDialog({
  open,
  onOpenChange,
  kind = 'expense',
  currency = 'INR',
  categories = [],
  isCategoriesLoading = false,
  categoriesError = null,
  initialTransaction = null,
  isSubmitting = false,
  onSubmit,
}) {
  const isEdit = Boolean(initialTransaction?.id);
  const isIncome = kind === 'income';
  const entityLabel = isIncome ? 'income' : 'expense';
  const categoryLabel = isIncome ? 'Income source' : 'Category';

  const [submitError, setSubmitError] = useState(null);

  const form = useForm({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      categoryId: '',
      amount: '',
      date: getTodayDateOnly(),
      description: '',
    },
  });

  const handleOpenChange = (nextOpen) => {
    if (isSubmitting) return;
    if (!nextOpen) {
      setSubmitError(null);
    }
    onOpenChange(nextOpen);
  };

  useEffect(() => {
    if (!open) return;

    if (initialTransaction) {
      form.reset({
        categoryId: initialTransaction.categoryId ?? '',
        amount: initialTransaction.amount ?? '',
        date: initialTransaction.date ?? getTodayDateOnly(),
        description: initialTransaction.description ?? '',
      });
    } else {
      form.reset({
        categoryId: '',
        amount: '',
        date: getTodayDateOnly(),
        description: '',
      });
    }
  }, [open, initialTransaction, form]);

  async function handleFormSubmit(values) {
    setSubmitError(null);

    try {
      await onSubmit(values);
    } catch (error) {
      const details = Array.isArray(error?.details) ? error.details : [];
      let mappedAnyField = false;

      for (const detail of details) {
        const rawField = detail?.field?.replace(/^body\./, '');
        if (rawField && ['categoryId', 'amount', 'date', 'description'].includes(rawField)) {
          form.setError(rawField, { message: detail.message });
          mappedAnyField = true;
        }
      }

      if (!mappedAnyField || details.length > 0) {
        setSubmitError(
          error?.message || `Unable to save ${entityLabel}. Please check the fields and try again.`
        );
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? `Edit ${entityLabel}` : `Add ${entityLabel}`}</DialogTitle>
          <DialogDescription>
            {isIncome
              ? 'Record an income entry with its source, amount, and transaction date.'
              : 'Record an expense with its category, amount, and transaction date.'}
          </DialogDescription>
        </DialogHeader>

        {categoriesError ? (
          <InlineAlert
            variant="error"
            title={`Unable to load ${categoryLabel.toLowerCase()} options`}
            message={categoriesError.message || 'Please close and try again.'}
          />
        ) : null}

        {submitError ? (
          <InlineAlert
            variant="error"
            title={`Could not save ${entityLabel}`}
            message={submitError}
          />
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
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{categoryLabel}</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isSubmitting || isCategoriesLoading || categories.length === 0}
                    >
                      <FormControl>
                        <SelectTrigger aria-label={categoryLabel}>
                          <SelectValue
                            placeholder={
                              isCategoriesLoading
                                ? 'Loading…'
                                : `Select ${categoryLabel.toLowerCase()}`
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectGroup>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <DatePicker
                        value={dateOnlyToLocalDate(field.value)}
                        onChange={(date) => field.onChange(dateToDateOnly(date))}
                        disabled={isSubmitting}
                        ariaLabel="Transaction date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      maxLength={280}
                      placeholder={
                        isIncome
                          ? 'e.g., Monthly allowance or project payout'
                          : 'e.g., Lunch at canteen'
                      }
                      disabled={isSubmitting}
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
              <Button
                type="submit"
                loading={isSubmitting}
                disabled={isCategoriesLoading || Boolean(categoriesError)}
              >
                {isEdit ? `Save ${entityLabel}` : `Add ${entityLabel}`}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
