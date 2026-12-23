export const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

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

function groupDigitsIndian(integerStr) {
  if (integerStr.length <= 3) return integerStr;
  const lastThree = integerStr.slice(-3);
  const rest = integerStr.slice(0, -3);
  return `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${lastThree}`;
}

function groupDigitsWestern(integerStr) {
  return integerStr.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Formats a decimal money string (e.g. "12500.50") into a display currency string
 * using pure string grouping so binary floating-point rounding never occurs.
 */
export function formatMoneyString(amountStr, currency = 'INR') {
  if (amountStr === null || amountStr === undefined || amountStr === '') {
    return `${CURRENCY_SYMBOLS[currency] ?? `${currency} `}0.00`;
  }

  const trimmed = String(amountStr).trim();
  const isNegative = trimmed.startsWith('-');
  const unsigned = isNegative ? trimmed.slice(1) : trimmed;
  const [rawInt = '0', rawFrac = '00'] = unsigned.split('.');
  const cleanInt = rawInt.replace(/^0+(?=\d)/, '') || '0';
  const cleanFrac = rawFrac.padEnd(2, '0').slice(0, 2);
  const groupedInt =
    currency === 'INR' ? groupDigitsIndian(cleanInt) : groupDigitsWestern(cleanInt);
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;

  return `${isNegative ? '-' : ''}${symbol}${groupedInt}.${cleanFrac}`;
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

/**
 * Formats a YYYY-MM-DD date-only string as "23 Dec 2026" without timezone shifting.
 */
export function formatDateOnly(dateOnly) {
  if (!dateOnly || !/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) {
    return dateOnly ?? '';
  }
  const [year, month, day] = dateOnly.split('-');
  const monthLabel = MONTH_NAMES[Number(month) - 1] ?? month;
  return `${day} ${monthLabel} ${year}`;
}

/**
 * Converts a local Date instance into a YYYY-MM-DD date-only string.
 */
export function dateToDateOnly(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return '';
  }
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD string into a local Date instance for DatePicker display.
 */
export function dateOnlyToLocalDate(dateOnly) {
  if (!dateOnly || !/^\d{4}-\d{2}-\d{2}$/.test(dateOnly)) {
    return null;
  }
  const [year, month, day] = dateOnly.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Returns today's date as YYYY-MM-DD in the browser's local calendar.
 */
export function getTodayDateOnly() {
  return dateToDateOnly(new Date());
}

/**
 * Returns the current calendar month key (YYYY-MM).
 */
export function getCurrentMonthKey(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

/**
 * Shifts a YYYY-MM month key using pure integer math (no DST or timezone drift).
 */
export function shiftMonthKey(monthKey, deltaMonths) {
  const [year, month] = String(monthKey).split('-').map(Number);
  const totalMonths = year * 12 + (month - 1) + Number(deltaMonths || 0);
  const nextYear = Math.floor(totalMonths / 12);
  const nextMonth = ((totalMonths % 12) + 12) % 12;
  return `${String(nextYear).padStart(4, '0')}-${String(nextMonth + 1).padStart(2, '0')}`;
}

export function formatMonthLabel(monthKey) {
  if (!monthKey || !/^\d{4}-(0[1-9]|1[0-2])$/.test(monthKey)) {
    return monthKey ?? '';
  }
  const [year, month] = monthKey.split('-');
  return `${MONTH_LABELS[Number(month) - 1] ?? month} ${year}`;
}

export function getInitials(name = '', email = '') {
  const source = name.trim() || email.trim() || 'User';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}
