import { DEFAULT_TIMEZONE, WEEK_STARTS_ON } from '@smart-expense-manager/contracts';

/**
 * Converts a validated YYYY-MM-DD string into a UTC-midnight Date object
 * for storage/querying against PostgreSQL DATE columns.
 */
export function dateOnlyToUtcDate(dateOnly) {
  const [year, month, day] = dateOnly.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Converts a Date (from Prisma @db.Date) or YYYY-MM-DD string into YYYY-MM-DD.
 */
export function toDateOnlyString(value) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }
  const date = value instanceof Date ? value : new Date(value);
  const year = String(date.getUTCFullYear()).padStart(4, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Extracts the YYYY-MM budget period key from a YYYY-MM-DD date string or Date.
 */
export function toMonthKey(value) {
  return toDateOnlyString(value).slice(0, 7);
}

/**
 * Returns the inclusive { from, to } YYYY-MM-DD bounds for a YYYY-MM month key.
 */
export function getMonthDateRange(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const mm = String(month).padStart(2, '0');
  return {
    from: `${year}-${mm}-01`,
    to: `${year}-${mm}-${String(lastDay).padStart(2, '0')}`,
  };
}

/**
 * Resolves effective { from, to } date-only bounds from list query parameters.
 * Explicit from/to narrow the selected month when both are supplied.
 */
export function resolveEffectiveDateRange({ from, to, month } = {}) {
  let effectiveFrom = from;
  let effectiveTo = to;

  if (month) {
    const bounds = getMonthDateRange(month);
    if (!effectiveFrom || effectiveFrom < bounds.from) {
      effectiveFrom = bounds.from;
    }
    if (!effectiveTo || effectiveTo > bounds.to) {
      effectiveTo = bounds.to;
    }
  }

  return {
    from: effectiveFrom,
    to: effectiveTo,
  };
}

/**
 * Computes the Monday-start week anchor (YYYY-MM-DD) for a given YYYY-MM-DD date.
 */
export function getWeekStartDateOnly(dateOnly) {
  const utc = dateOnlyToUtcDate(dateOnly);
  const dayOfWeek = utc.getUTCDay(); // 0 = Sun, 1 = Mon, ...
  const diff = (dayOfWeek - WEEK_STARTS_ON + 7) % 7;
  utc.setUTCDate(utc.getUTCDate() - diff);
  return toDateOnlyString(utc);
}

/**
 * Returns period metadata for grouping transactions by day, week (Monday start), or month.
 */
export function getPeriodBucket(dateOnly, groupBy) {
  if (groupBy === 'month') {
    const monthKey = dateOnly.slice(0, 7);
    return {
      period: monthKey,
      date: `${monthKey}-01`,
      label: monthKey,
    };
  }

  if (groupBy === 'week') {
    const weekStart = getWeekStartDateOnly(dateOnly);
    return {
      period: weekStart,
      date: weekStart,
      label: `Week of ${weekStart}`,
    };
  }

  return {
    period: dateOnly,
    date: dateOnly,
    label: dateOnly,
  };
}

/**
 * Formats a Date timestamp as an ISO 8601 UTC string.
 */
export function toIsoTimestamp(value) {
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString();
}

export { DEFAULT_TIMEZONE };
