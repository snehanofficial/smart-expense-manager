import { formatMoneyString } from '@/features/transactions';

const MONTH_LABELS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function getCurrentMonthKey(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function shiftMonthKey(monthKey, deltaMonths) {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1 + deltaMonths, 1));
  const nextYear = date.getUTCFullYear();
  const nextMonth = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${nextYear}-${nextMonth}`;
}

export function formatMonthLabel(monthKey) {
  if (!monthKey || !/^\d{4}-(0[1-9]|1[0-2])$/.test(monthKey)) {
    return monthKey ?? '';
  }
  const [year, month] = monthKey.split('-');
  return `${MONTH_LABELS[Number(month) - 1] ?? month} ${year}`;
}

export function formatAbsoluteMoneyString(amountStr, currency = 'INR') {
  const trimmed = String(amountStr ?? '0.00').trim();
  const unsigned = trimmed.startsWith('-') ? trimmed.slice(1) : trimmed;
  return formatMoneyString(unsigned, currency);
}

export function isNegativeMoneyString(amountStr) {
  return String(amountStr ?? '')
    .trim()
    .startsWith('-');
}
