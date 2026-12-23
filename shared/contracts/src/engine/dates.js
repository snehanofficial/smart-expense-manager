const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Parses YYYY-MM-DD strictly as UTC midnight Date.
 */
export function parseDateOnly(dateOnly) {
  const [year, month, day] = String(dateOnly).split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Formats a UTC Date as YYYY-MM-DD.
 */
export function formatDateOnly(date) {
  return date.toISOString().slice(0, 10);
}

/**
 * Adds integer days to a YYYY-MM-DD date string using UTC calendar math.
 */
export function addDaysToDateOnly(dateOnly, days) {
  const base = parseDateOnly(dateOnly);
  return formatDateOnly(new Date(base.getTime() + days * MS_PER_DAY));
}

/**
 * Returns signed day difference (toDate - fromDate) between two YYYY-MM-DD strings.
 */
export function diffDaysDateOnly(fromDate, toDate) {
  const start = parseDateOnly(fromDate).getTime();
  const end = parseDateOnly(toDate).getTime();
  return Math.round((end - start) / MS_PER_DAY);
}

/**
 * Returns YYYY-MM-DD for the last day of the given YYYY-MM month.
 */
export function getMonthBounds(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return {
    from: `${monthKey}-01`,
    to: `${monthKey}-${String(lastDay).padStart(2, '0')}`,
    daysInMonth: lastDay,
  };
}

/**
 * Advances a YYYY-MM-DD string by one obligation recurrence interval,
 * clamping month-end days cleanly (e.g. Jan 31 -> Feb 28/29).
 */
export function advanceDateByFrequency(dateOnly, frequency) {
  const freq = String(frequency || 'ONCE').toUpperCase();
  if (freq === 'WEEKLY') return addDaysToDateOnly(dateOnly, 7);
  if (freq === 'FORTNIGHTLY') return addDaysToDateOnly(dateOnly, 14);

  const [year, month, day] = dateOnly.split('-').map(Number);
  if (freq === 'MONTHLY' || freq === 'QUARTERLY' || freq === 'ANNUALLY') {
    const monthsToAdd = freq === 'MONTHLY' ? 1 : freq === 'QUARTERLY' ? 3 : 12;
    const totalMonths = year * 12 + (month - 1) + monthsToAdd;
    const nextYear = Math.floor(totalMonths / 12);
    const nextMonth = (totalMonths % 12) + 1;
    const maxDay = new Date(Date.UTC(nextYear, nextMonth, 0)).getUTCDate();
    const clampedDay = Math.min(day, maxDay);
    return `${nextYear}-${String(nextMonth).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`;
  }

  return null;
}

/**
 * Expands a recurring obligation into concrete occurrence dates within [windowStart, windowEnd].
 */
export function expandObligationDates({ nextDueDate, frequency, windowStart, windowEnd }) {
  const dates = [];
  const freq = String(frequency || 'ONCE').toUpperCase();
  if (!nextDueDate) return dates;

  if (freq === 'ONCE' || freq === 'NONE') {
    if (nextDueDate >= windowStart && nextDueDate <= windowEnd) {
      dates.push(nextDueDate);
    }
    return dates;
  }

  let cursor = nextDueDate;
  let guard = 0;
  // Advance past dates before the window start.
  while (cursor && cursor < windowStart && guard < 400) {
    cursor = advanceDateByFrequency(cursor, freq);
    guard += 1;
  }
  while (cursor && cursor <= windowEnd && guard < 800) {
    dates.push(cursor);
    cursor = advanceDateByFrequency(cursor, freq);
    guard += 1;
  }
  return dates;
}
