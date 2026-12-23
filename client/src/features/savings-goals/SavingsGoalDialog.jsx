import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  SAVINGS_GOAL_CATEGORIES,
  SAVINGS_GOAL_CATEGORY_VALUES,
  createSavingsGoalSchema,
  updateSavingsGoalSchema,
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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { dateOnlyToLocalDate, dateToDateOnly, getTodayDateOnly } from '@/lib/format';
import { getGoalCategoryLabel } from './savings-goals-utils';

export function SavingsGoalDialog({
  open,
  onOpenChange,
  currency = 'INR',
  goal = null,
  isSubmitting = false,
  onSubmit,
}) {
  const isEdit = Boolean(goal);
  const [submitError, setSubmitError] = useState(null);

  const form = useForm({
    resolver: zodResolver(isEdit ? updateSavingsGoalSchema : createSavingsGoalSchema),
    defaultValues: {
      name: '',
      description: '',
      category: SAVINGS_GOAL_CATEGORIES.PERSONAL,
      targetAmount: '',
      initialSavedAmount: '',
      startDate: getTodayDateOnly(),
      targetDate: '',
    },
  });

  useEffect(() => {
    if (!open) return;
    if (goal) {
      form.reset({
        name: goal.name ?? '',
        description: goal.description ?? '',
        category: goal.category ?? SAVINGS_GOAL_CATEGORIES.PERSONAL,
        targetAmount: goal.targetAmount ?? '',
        targetDate: goal.targetDate ?? '',
      });
    } else {
      form.reset({
        name: '',
        description: '',
        category: SAVINGS_GOAL_CATEGORIES.PERSONAL,
        targetAmount: '',
        initialSavedAmount: '',
        startDate: getTodayDateOnly(),
        targetDate: '',
      });
    }
  }, [open, goal, form]);

  const handleOpenChange = (nextOpen) => {
    if (isSubmitting) return;
    if (!nextOpen) setSubmitError(null);
    onOpenChange(nextOpen);
  };

  async function handleFormSubmit(values) {
    setSubmitError(null);
    try {
      if (isEdit) {
        await onSubmit({
          name: values.name,
          description: values.description ?? '',
          category: values.category,
          targetAmount: values.targetAmount,
          targetDate: values.targetDate,
        });
      } else {
        const payload = {
          name: values.name,
          description: values.description ?? '',
          category: values.category,
          targetAmount: values.targetAmount,
          startDate: values.startDate,
          targetDate: values.targetDate,
        };
        if (values.initialSavedAmount && values.initialSavedAmount.trim() !== '') {
          payload.initialSavedAmount = values.initialSavedAmount.trim();
        }
        await onSubmit(payload);
      }
    } catch (error) {
      const details = Array.isArray(error?.details) ? error.details : [];
      for (const issue of details) {
        const fieldName = issue?.field?.replace(/^body\./, '');
        if (fieldName && fieldName !== 'input') {
          form.setError(fieldName, { message: issue.message });
        }
      }
      setSubmitError(error?.message || 'Unable to save savings goal. Please try again.');
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit savings goal' : 'Create savings goal'}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Update your goal details. Target amount cannot be lowered below what you have already saved.'
              : 'Set a target amount and date to track how much to save daily, weekly, or monthly.'}
          </DialogDescription>
        </DialogHeader>

        {submitError ? (
          <InlineAlert variant="error" title="Could not save goal" message={submitError} />
        ) : null}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleFormSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Goal name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Buy a laptop"
                      disabled={isSubmitting}
                      aria-invalid={Boolean(form.formState.errors.name)}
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
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isSubmitting}
                    >
                      <FormControl>
                        <SelectTrigger aria-invalid={Boolean(form.formState.errors.category)}>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {SAVINGS_GOAL_CATEGORY_VALUES.map((category) => (
                          <SelectItem key={category} value={category}>
                            {getGoalCategoryLabel(category)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="targetAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target amount ({currency})</FormLabel>
                    <FormControl>
                      <AmountInput
                        currency={currency}
                        placeholder="0.00"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(form.formState.errors.targetAmount)}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {!isEdit ? (
              <FormField
                control={form.control}
                name="initialSavedAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Initial saved amount ({currency}, optional)</FormLabel>
                    <FormControl>
                      <AmountInput
                        currency={currency}
                        placeholder="0.00"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(form.formState.errors.initialSavedAmount)}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Recorded as your first contribution on the start date. Does not create an
                      expense or income transaction.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {!isEdit ? (
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start date</FormLabel>
                      <FormControl>
                        <DatePicker
                          value={dateOnlyToLocalDate(field.value)}
                          onChange={(date) => field.onChange(dateToDateOnly(date))}
                          ariaLabel="Start date"
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : null}

              <FormField
                control={form.control}
                name="targetDate"
                render={({ field }) => (
                  <FormItem className={isEdit ? 'sm:col-span-2' : undefined}>
                    <FormLabel>Target date</FormLabel>
                    <FormControl>
                      <DatePicker
                        value={dateOnlyToLocalDate(field.value)}
                        onChange={(date) => field.onChange(dateToDateOnly(date))}
                        ariaLabel="Target date"
                        disabled={isSubmitting}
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
                      placeholder="Short note about what you are saving for"
                      rows={3}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(form.formState.errors.description)}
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
                {isEdit ? 'Save changes' : 'Create goal'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
