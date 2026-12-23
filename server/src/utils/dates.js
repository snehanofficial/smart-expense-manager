import { addDays, format, getDaysInMonth, startOfWeek, subDays } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import { DEFAULT_TIMEZONE, WEEK_STARTS_ON } from '@smart-expense-manager/contracts';

const WEEKLY_DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/**
 * Parses a YYYY-MM-DD string into a UTC-midnight Date for calendar arithmetic.
 */
export function parseDateOnlyUtc(dateOnly) {
  const [year, month, day] = dateOnly.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Formats a UTC Date as YYYY-MM-DD.
 */
export function formatDateOnlyUtc(date) {
  return date.toISOString().slice(0, 10);
}

/**
 * Returns today's YYYY-MM-DD and YYYY-MM in the configured application timezone.
 */
export function getCurrentPeriodInTimezone(timezone = DEFAULT_TIMEZONE, now = new Date()) {
  const dateOnly = formatInTimeZone(now, timezone, 'yyyy-MM-dd');
  return {
    dateOnly,
    monthKey: dateOnly.slice(0, 7),
  };
}

/**
 * Resolves a Monday-to-Sunday weekly range and its immediately preceding 7-day week.
 * If weekStart is omitted, uses the week containing today in the configured timezone.
 */
export function resolveWeeklyRange(weekStart, timezone = DEFAULT_TIMEZONE, now = new Date()) {
  const anchorDateOnly = weekStart ?? getCurrentPeriodInTimezone(timezone, now).dateOnly;
  const [year, month, day] = anchorDateOnly.split('-').map(Number);
  const localAnchor = new Date(year, month - 1, day);
  const monday = startOfWeek(localAnchor, { weekStartsOn: WEEK_STARTS_ON });

  const days = [];
  for (let i = 0; i < 7; i += 1) {
    const current = addDays(monday, i);
    days.push({
      date: format(current, 'yyyy-MM-dd'),
      label: WEEKLY_DAY_LABELS[i],
    });
  }

  const prevMonday = subDays(monday, 7);
  const prevSunday = subDays(monday, 1);

  return {
    from: days[0].date,
    to: days[6].date,
    previousFrom: format(prevMonday, 'yyyy-MM-dd'),
    previousTo: format(prevSunday, 'yyyy-MM-dd'),
    days,
  };
}

/**
 * Resolves a full calendar month range (YYYY-MM) and its immediately preceding month.
 */
export function resolveMonthlyRange(monthKey, timezone = DEFAULT_TIMEZONE, now = new Date()) {
  const resolvedMonth = monthKey ?? getCurrentPeriodInTimezone(timezone, now).monthKey;
  const [year, month] = resolvedMonth.split('-').map(Number);
  const firstOfMonth = new Date(year, month - 1, 1);
  const totalDays = getDaysInMonth(firstOfMonth);

  const days = [];
  for (let dayNum = 1; dayNum <= totalDays; dayNum += 1) {
    const dd = String(dayNum).padStart(2, '0');
    days.push({
      date: `${resolvedMonth}-${dd}`,
      label: dd,
    });
  }

  const prevYear = month === 1 ? year - 1 : year;
  const prevMonth = month === 1 ? 12 : month - 1;
  const prevMonthKey = `${prevYear}-${String(prevMonth).padStart(2, '0')}`;
  const prevTotalDays = getDaysInMonth(new Date(prevYear, prevMonth - 1, 1));

  return {
    month: resolvedMonth,
    from: days[0].date,
    to: days[days.length - 1].date,
    previousFrom: `${prevMonthKey}-01`,
    previousTo: `${prevMonthKey}-${String(prevTotalDays).padStart(2, '0')}`,
    days,
  };
}
