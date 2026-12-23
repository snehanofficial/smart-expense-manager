import { forwardRef, useState } from 'react';
import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export const DatePicker = forwardRef(function DatePicker(
  {
    value,
    onChange,
    placeholder = 'Select date',
    disabled = false,
    isDateDisabled,
    ariaLabel = 'Choose date',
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

  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = endOfWeek(monthEnd);

  const days = [];
  for (let day = gridStart; day <= gridEnd; day = addDays(day, 1)) {
    days.push(day);
  }

  function moveFocus(next) {
    setFocusedDate(next);
    if (!isSameMonth(next, viewMonth)) {
      setViewMonth(next);
    }
  }

  function handleKeyDown(event) {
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
          aria-label={ariaLabelledBy ? undefined : ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          className={cn(
            'h-11 w-full justify-start bg-surface-sunken px-3 font-normal text-on-surface hover:bg-surface-sunken aria-[invalid=true]:border-danger',
            !selectedDate && 'text-on-surface-muted',
            className
          )}
        >
          <CalendarIcon className="size-4 text-on-surface-muted" aria-hidden="true" />
          <span className="tabular-nums">
            {selectedDate ? format(selectedDate, 'dd MMM yyyy') : placeholder}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[296px] p-3">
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
          <span className="type-label-lg text-on-surface">{format(viewMonth, 'MMMM yyyy')}</span>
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
          onKeyDown={handleKeyDown}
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
      </PopoverContent>
    </Popover>
  );
});
