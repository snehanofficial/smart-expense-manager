import { forwardRef, useState } from 'react';
import {
  addDays,
  addMonths,
  addYears,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isThisMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
  subYears,
} from 'date-fns';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const DatePicker = forwardRef(function DatePicker(
  {
    value,
    onChange,
    mode = 'date',
    placeholder,
    disabled = false,
    isDateDisabled,
    ariaLabel,
    displayFormat,
    className,
    id,
    name,
    onBlur,
    'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid,
    'aria-labelledby': ariaLabelledBy,
  },
  ref
) {
  const isMonthMode = mode === 'month';
  const resolvedPlaceholder = placeholder ?? (isMonthMode ? 'Select month' : 'Select date');
  const resolvedAriaLabel = ariaLabel ?? (isMonthMode ? 'Choose month' : 'Choose date');
  const resolvedFormat = displayFormat ?? (isMonthMode ? 'MMMM yyyy' : 'dd MMM yyyy');

  const selectedDate = value instanceof Date && !Number.isNaN(value.getTime()) ? value : null;
  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => selectedDate ?? new Date());
  const [focusedDate, setFocusedDate] = useState(() => selectedDate ?? new Date());

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) {
      const target = selectedDate ?? new Date();
      setViewMonth(target);
      setFocusedDate(target);
    }
    setOpen(nextOpen);
  };

  function moveFocus(next) {
    setFocusedDate(next);
    if (isMonthMode) {
      if (next.getFullYear() !== viewMonth.getFullYear()) {
        setViewMonth(next);
      }
    } else if (!isSameMonth(next, viewMonth)) {
      setViewMonth(next);
    }
  }

  function handleDayKeyDown(event) {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        moveFocus(addDays(focusedDate, -1));
        break;
      case 'ArrowRight':
        event.preventDefault();
        moveFocus(addDays(focusedDate, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveFocus(addDays(focusedDate, -7));
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveFocus(addDays(focusedDate, 7));
        break;
      case 'Home':
        event.preventDefault();
        moveFocus(startOfWeek(focusedDate));
        break;
      case 'End':
        event.preventDefault();
        moveFocus(endOfWeek(focusedDate));
        break;
      case 'PageUp':
        event.preventDefault();
        moveFocus(subMonths(focusedDate, 1));
        break;
      case 'PageDown':
        event.preventDefault();
        moveFocus(addMonths(focusedDate, 1));
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!isDateDisabled?.(focusedDate)) {
          onChange?.(focusedDate);
          setOpen(false);
        }
        break;
      default:
        break;
    }
  }

  function handleMonthKeyDown(event) {
    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        moveFocus(addMonths(focusedDate, -1));
        break;
      case 'ArrowRight':
        event.preventDefault();
        moveFocus(addMonths(focusedDate, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveFocus(addMonths(focusedDate, -3));
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveFocus(addMonths(focusedDate, 3));
        break;
      case 'Home':
        event.preventDefault();
        moveFocus(new Date(focusedDate.getFullYear(), 0, 1));
        break;
      case 'End':
        event.preventDefault();
        moveFocus(new Date(focusedDate.getFullYear(), 11, 1));
        break;
      case 'PageUp':
        event.preventDefault();
        moveFocus(subYears(focusedDate, 1));
        break;
      case 'PageDown':
        event.preventDefault();
        moveFocus(addYears(focusedDate, 1));
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (!isDateDisabled?.(focusedDate)) {
          onChange?.(startOfMonth(focusedDate));
          setOpen(false);
        }
        break;
      default:
        break;
    }
  }

  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);

  const days = [];
  if (!isMonthMode) {
    for (let day = gridStart; day <= gridEnd; day = addDays(day, 1)) {
      days.push(day);
    }
  }

  const viewYear = viewMonth.getFullYear();

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          ref={ref}
          id={id}
          name={name}
          type="button"
          variant="secondary"
          disabled={disabled}
          onBlur={onBlur}
          aria-label={ariaLabelledBy ? undefined : resolvedAriaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cn(
            'h-11 w-full justify-start bg-surface-sunken px-3 font-normal text-on-surface hover:bg-surface-sunken aria-[invalid=true]:border-danger',
            !selectedDate && 'text-on-surface-muted',
            className
          )}
        >
          <CalendarIcon className="size-4 shrink-0 text-on-surface-muted" aria-hidden="true" />
          <span className="truncate tabular-nums">
            {selectedDate ? format(selectedDate, resolvedFormat) : resolvedPlaceholder}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[296px] p-3">
        {isMonthMode ? (
          <>
            <div className="mb-3 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 pointer-coarse:size-11"
                aria-label="Previous year"
                onClick={() => setViewMonth((prev) => subYears(prev, 1))}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <span className="type-label-lg text-on-surface tabular-nums">{viewYear}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 pointer-coarse:size-11"
                aria-label="Next year"
                onClick={() => setViewMonth((prev) => addYears(prev, 1))}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <div
              role="grid"
              aria-label={`${viewYear} months`}
              onKeyDown={handleMonthKeyDown}
              className="grid grid-cols-3 gap-1.5"
            >
              {MONTHS.map((label, monthIndex) => {
                const candidate = new Date(viewYear, monthIndex, 1);
                const isSelected = selectedDate ? isSameMonth(candidate, selectedDate) : false;
                const isCurrent = isThisMonth(candidate);
                const isFocused = isSameMonth(candidate, focusedDate);
                const monthDisabled = Boolean(isDateDisabled?.(candidate));

                return (
                  <button
                    key={label}
                    type="button"
                    disabled={monthDisabled}
                    tabIndex={isFocused ? 0 : -1}
                    aria-selected={isSelected}
                    aria-current={isCurrent ? 'date' : undefined}
                    aria-label={format(candidate, 'MMMM yyyy')}
                    onClick={() => {
                      onChange?.(candidate);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex h-10 w-full items-center justify-center rounded-sm type-data-md transition-colors duration-[var(--motion-state-change-duration)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none disabled:text-on-surface-disabled pointer-coarse:h-11',
                      isSelected
                        ? 'bg-primary font-semibold text-on-primary'
                        : isCurrent
                          ? 'border border-primary text-primary hover:bg-surface-hover'
                          : 'text-on-surface hover:bg-surface-hover'
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 pointer-coarse:size-11"
                aria-label="Previous month"
                onClick={() => setViewMonth((prev) => subMonths(prev, 1))}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Button>
              <span className="type-label-lg text-on-surface">
                {format(viewMonth, 'MMMM yyyy')}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 pointer-coarse:size-11"
                aria-label="Next month"
                onClick={() => setViewMonth((prev) => addMonths(prev, 1))}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="mb-1 grid grid-cols-7 text-center" aria-hidden="true">
              {WEEKDAYS.map((day) => (
                <span key={day} className="py-1 type-label-sm text-on-surface-muted">
                  {day}
                </span>
              ))}
            </div>

            <div
              role="grid"
              aria-label={format(viewMonth, 'MMMM yyyy')}
              onKeyDown={handleDayKeyDown}
              className="grid grid-cols-7 gap-1"
            >
              {days.map((day) => {
                const inMonth = isSameMonth(day, viewMonth);
                const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
                const isCurrent = isToday(day);
                const isFocused = isSameDay(day, focusedDate);
                const dayDisabled = Boolean(isDateDisabled?.(day));

                return (
                  <button
                    key={day.toISOString()}
                    type="button"
                    disabled={dayDisabled}
                    tabIndex={isFocused ? 0 : -1}
                    aria-selected={isSelected}
                    aria-current={isCurrent ? 'date' : undefined}
                    aria-label={format(day, 'dd MMM yyyy')}
                    onClick={() => {
                      onChange?.(day);
                      setOpen(false);
                    }}
                    className={cn(
                      'flex h-9 w-full items-center justify-center rounded-sm type-data-md tabular-nums transition-colors duration-[var(--motion-state-change-duration)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus disabled:pointer-events-none disabled:text-on-surface-disabled pointer-coarse:h-10',
                      isSelected
                        ? 'bg-primary font-semibold text-on-primary'
                        : isCurrent
                          ? 'border border-primary text-primary hover:bg-surface-hover'
                          : inMonth
                            ? 'text-on-surface hover:bg-surface-hover'
                            : 'text-on-surface-muted hover:bg-surface-hover'
                    )}
                  >
                    {format(day, 'd')}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
});
