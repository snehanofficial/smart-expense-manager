import { formatMinorToMoney, parseNonNegativeMoneyToMinor } from '../transactions/index.js';

/**
 * Computes utilization percentage string with 2 decimal places using exact BigInt math.
 * Returns "0.00" if spent is 0. Returns null if limit is null or 0.
 * Example: spent = 80.00 (8000n), limit = 100.00 (10000n) -> "80.00".
 */
export function computeUtilizationPercent(spentMinor, limitMinor) {
  if (limitMinor === null || limitMinor === undefined || limitMinor <= 0n) {
    return null;
  }

  // Multiply by 10000 (100 for percentage * 100 for 2 decimal places) with half-up rounding.
  const scaled = (spentMinor * 10000n + limitMinor / 2n) / limitMinor;
  const integerPart = scaled / 100n;
  const fractionPart = (scaled % 100n).toString().padStart(2, '0');
  return `${integerPart.toString()}.${fractionPart}`;
}

/**
 * Determines normative budget status using exact BigInt minor units (no floats).
 * - limit === null or <= 0 -> 'unset'
 * - spent * 100 < limit * 80 -> 'normal'   (< 80%)
 * - spent * 100 <= limit * 100 -> 'warning' (80% .. 100% inclusive)
 * - spent > limit -> 'danger'               (> 100%)
 */
export function computeBudgetStatus(spentMinor, limitMinor) {
  if (limitMinor === null || limitMinor === undefined || limitMinor <= 0n) {
    return 'unset';
  }

  if (spentMinor > limitMinor) {
    return 'danger';
  }

  if (spentMinor * 100n >= limitMinor * 80n) {
    return 'warning';
  }

  return 'normal';
}

/**
 * Computes a signed difference (limitMinor - spentMinor) formatted as a 2-decimal string.
 */
export function computeRemainingMoney(limitMinor, spentMinor) {
  return formatMinorToMoney(limitMinor - spentMinor);
}

/**
 * Converts a Prisma Decimal or string amount to exact BigInt minor units.
 */
export function decimalToMinor(value) {
  if (value === null || value === undefined) {
    return 0n;
  }
  const raw =
    typeof value === 'object' && typeof value.toFixed === 'function'
      ? value.toFixed(2)
      : String(value).trim();
  return parseNonNegativeMoneyToMinor(raw);
}
