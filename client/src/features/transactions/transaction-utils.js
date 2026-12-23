import {
  ArrowDownLeft,
  BookOpen,
  Briefcase,
  Bus,
  CircleDot,
  Gift,
  GraduationCap,
  HeartPulse,
  Laptop,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wallet,
} from 'lucide-react';

const CURRENCY_SYMBOLS = {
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

const CATEGORY_ICON_MAP = {
  food: Utensils,
  transportation: Bus,
  entertainment: Sparkles,
  shopping: ShoppingBag,
  academic: BookOpen,
  healthcare: HeartPulse,
  'personal care': Sparkles,
  miscellaneous: CircleDot,
  allowance: Wallet,
  'part-time employment': Briefcase,
  freelancing: Laptop,
  scholarship: GraduationCap,
  'internship stipend': Briefcase,
  gift: Gift,
  other: ArrowDownLeft,
};

export function getCategoryIcon(categoryName) {
  if (!categoryName) return CircleDot;
  return CATEGORY_ICON_MAP[categoryName.trim().toLowerCase()] ?? CircleDot;
}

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
 * using pure string grouping — never converts the money value into a JS floating-point Number.
 */
export function formatMoneyString(amountStr, currency = 'INR') {
  if (amountStr === null || amountStr === undefined) {
    return `${CURRENCY_SYMBOLS[currency] ?? currency}0.00`;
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
 * Converts a local Date instance from DatePicker into a YYYY-MM-DD string.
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
 * Strips empty string / undefined query params so Axios sends clean query strings.
 */
export function buildCleanParams(params = {}) {
  const cleaned = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
}
