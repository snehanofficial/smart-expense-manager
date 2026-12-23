import { addDays, format, startOfWeek, subDays } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';
import {
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  WEEK_STARTS_ON,
} from '@smart-expense-manager/contracts';

export function parseMoneyToPaise(value) {
  if (value === null || value === undefined || value === '') return 0n;
  const raw = String(value).trim();
  const match = /^(-)?(\d+)(?:\.(\d{1,2}))?$/.exec(raw);
  if (!match) return 0n;
  const [, sign, whole, frac = ''] = match;
  const paise = BigInt(whole) * 100n + BigInt(frac.padEnd(2, '0'));
  return sign ? -paise : paise;
}

export function formatPaiseToMoney(paise) {
  const neg = paise < 0n;
  const abs = neg ? -paise : paise;
  return `${neg ? '-' : ''}${(abs / 100n).toString()}.${(abs % 100n).toString().padStart(2, '0')}`;
}

export function formatCurrency(amountString, currency = DEFAULT_CURRENCY) {
  const numeric = Number(amountString ?? '0');
  if (Number.isNaN(numeric)) {
    return `${currency} 0.00`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);
}

export function computePeriodDelta(currentStr, previousStr) {
  if (previousStr === null || previousStr === undefined) {
    return null;
  }

  const currentPaise = parseMoneyToPaise(currentStr);
  const previousPaise = parseMoneyToPaise(previousStr);
  const diffPaise = currentPaise - previousPaise;

  if (previousPaise === 0n) {
    if (currentPaise === 0n) {
      return { direction: 'flat', diffFormatted: '0.00', percentLabel: '0.0%' };
    }
    return {
      direction: 'up',
      diffFormatted: formatPaiseToMoney(diffPaise),
      percentLabel: 'New activity',
    };
  }

  const absDiff = diffPaise < 0n ? -diffPaise : diffPaise;
  // Compute 1-decimal percentage: (absDiff * 1000) / previousPaise
  const tenths = (absDiff * 1000n * 2n + previousPaise) / (2n * previousPaise);
  const percentStr = `${(tenths / 10n).toString()}.${(tenths % 10n).toString()}%`;

  return {
    direction: diffPaise > 0n ? 'up' : diffPaise < 0n ? 'down' : 'flat',
    diffFormatted: formatPaiseToMoney(absDiff),
    percentLabel: percentStr,
  };
}

export function getDefaultMonthKey(timezone = DEFAULT_TIMEZONE, now = new Date()) {
  return formatInTimeZone(now, timezone, 'yyyy-MM');
}

export function getDefaultWeekStart(timezone = DEFAULT_TIMEZONE, now = new Date()) {
  const todayStr = formatInTimeZone(now, timezone, 'yyyy-MM-dd');
  const [y, m, d] = todayStr.split('-').map(Number);
  const monday = startOfWeek(new Date(y, m - 1, d), { weekStartsOn: WEEK_STARTS_ON });
  return format(monday, 'yyyy-MM-dd');
}

export function shiftMonthKey(monthKey, delta) {
  const [year, month] = monthKey.split('-').map(Number);
  const shifted = new Date(year, month - 1 + delta, 1);
  return format(shifted, 'yyyy-MM');
}

export function shiftWeekStart(weekStart, deltaWeeks) {
  const [y, m, d] = weekStart.split('-').map(Number);
  const base = new Date(y, m - 1, d);
  const shifted =
    deltaWeeks >= 0 ? addDays(base, deltaWeeks * 7) : subDays(base, Math.abs(deltaWeeks) * 7);
  return format(shifted, 'yyyy-MM-dd');
}
