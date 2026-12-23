import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { positiveMoneyStringSchema, uuidSchema } from '@smart-expense-manager/contracts';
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { formatMonthLabel } from './budgets-utils';

const categoryBudgetFormSchema = z.object({
  categoryId: uuidSchema.min(1, 'Please select an expense category.'),
  amount: positiveMoneyStringSchema,
});

export function CategoryBudgetDialog({
  open,
  onOpenChange,
  month,
  currency = 'INR',
  categories = [],
  initialAllocation = null,
  isCategoriesLoading = false,
  categoriesError = null,
  isSubmitting = false,
  onSubmit,
}) {
  const isEdit = Boolean(initialAllocation?.categoryId);
  const [submitError, setSubmitError] = useState(null);

  const form = useForm({
    resolver: zodResolver(categoryBudgetFormSchema),
    defaultValues: {
      categoryId: '',
      amount: '',
    },
  });

  useEffect(() => {
    if (!open) return;
    if (initialAllocation) {
      form.reset({
        categoryId: initialAllocation.categoryId,
        amount: initialAllocation.limit ?? '',
      });
    } else {
      form.reset({
        categoryId: '',
        amount: '',
      });
    }
  }, [open, initialAllocation, form]);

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
      for (const detail of details) {
        const rawField = detail?.field?.replace(/^body\./, '');
        if (rawField === 'categoryId' || rawField === 'amount') {
          form.setError(rawField, { message: detail.message });
        }
      }
      setSubmitError(error?.message || 'Unable to save category budget. Please try again.');
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? `Edit ${initialAllocation.categoryName} budget` : 'Add category budget'}
          </DialogTitle>
          <DialogDescription>
            Allocate a spending limit for {formatMonthLabel(month)}.
          </DialogDescription>
        </DialogHeader>

        {categoriesError ? (
          <InlineAlert
            variant="error"
            title="Unable to load categories"
            message={categoriesError.message || 'Close this dialog and try again.'}
          />
        ) : null}

        {submitError ? (
          <InlineAlert
            variant="error"
            title="Could not save category budget"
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
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={
                      isEdit || isSubmitting || isCategoriesLoading || categories.length === 0
                    }
                  >
                    <FormControl>
                      <SelectTrigger aria-label="Category">
                        <SelectValue
                          placeholder={isCategoriesLoading ? 'Loading…' : 'Select category'}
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
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category limit ({currency})</FormLabel>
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
                {isEdit ? 'Save allocation' : 'Add allocation'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
