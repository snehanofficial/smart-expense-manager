import { DECIMAL_MONEY_REGEX } from '@smart-expense-manager/contracts';

const MINOR_UNIT_SCALE = 100n;
const MAX_MONEY_MINOR_UNITS = 99999999999999n; // 12 integer digits + 2 fractional digits

/**
 * Parses a positive decimal money string (up to 12 integer digits, 2 decimal places)
 * into exact BigInt minor units (paise/cents) without binary floating-point arithmetic.
 */
export function parsePositiveMoneyToMinor(value) {
  if (typeof value !== 'string') {
    throw new Error('Money value must be a decimal string.');
  }

  const trimmed = value.trim();
  if (!DECIMAL_MONEY_REGEX.test(trimmed)) {
    throw new Error('Amount must be a positive decimal string with up to 2 decimal places.');
  }

  return parseNonNegativeMoneyToMinor(trimmed);
}

/**
 * Parses a non-negative decimal string (e.g. from Prisma Decimal.toString())
 * into exact BigInt minor units.
 */
export function parseNonNegativeMoneyToMinor(value) {
  const str = typeof value === 'string' ? value.trim() : value?.toString?.();
  if (typeof str !== 'string' || !/^\d{1,12}(?:\.\d{1,2})?$/.test(str)) {
    throw new Error(`Invalid decimal money string: ${String(value)}`);
  }

  const [integerPart, fractionPart = ''] = str.split('.');
  const paddedFraction = fractionPart.padEnd(2, '0');
  const minor = BigInt(integerPart) * MINOR_UNIT_SCALE + BigInt(paddedFraction);

  if (minor > MAX_MONEY_MINOR_UNITS) {
    throw new Error('Money value exceeds supported precision (14,2).');
  }

  return minor;
}

/**
 * Formats an exact BigInt minor unit value as a fixed 2-decimal string (e.g. "1250.50").
 */
export function formatMinorToMoney(minorUnits) {
  if (typeof minorUnits !== 'bigint') {
    throw new Error('minorUnits must be a bigint.');
  }

  const isNegative = minorUnits < 0n;
  const abs = isNegative ? -minorUnits : minorUnits;
  const integerPart = abs / MINOR_UNIT_SCALE;
  const fractionPart = (abs % MINOR_UNIT_SCALE).toString().padStart(2, '0');
  return `${isNegative ? '-' : ''}${integerPart.toString()}.${fractionPart}`;
}

/**
 * Normalizes a Prisma Decimal, numeric string, or zero aggregate value to a 2-decimal string.
 * Throws if an invalid non-decimal value is encountered. Never uses binary float rounding.
 */
export function toDecimalString(value) {
  if (value === null || value === undefined) {
    return '0.00';
  }

  const raw =
    typeof value === 'object' && typeof value.toFixed === 'function'
      ? value.toFixed(2)
      : String(value).trim();

  if (/^-\d{1,12}(?:\.\d{1,2})?$/.test(raw)) {
    const unsigned = parseNonNegativeMoneyToMinor(raw.slice(1));
    return formatMinorToMoney(-unsigned);
  }

  return formatMinorToMoney(parseNonNegativeMoneyToMinor(raw));
}

/**
 * Sums an iterable of Prisma Decimal values or decimal strings using exact BigInt minor units.
 */
export function sumMoneyValues(values) {
  let total = 0n;
  for (const value of values) {
    if (value === null || value === undefined) continue;
    const str =
      typeof value === 'object' && typeof value.toFixed === 'function'
        ? value.toFixed(2)
        : String(value).trim();
    total += parseNonNegativeMoneyToMinor(str);
  }
  return formatMinorToMoney(total);
}

/**
 * Compares two decimal money strings or Prisma Decimals.
 * Returns -1 if a < b, 0 if a === b, 1 if a > b.
 */
export function compareMoney(a, b) {
  const minorA = parseNonNegativeMoneyToMinor(toDecimalString(a));
  const minorB = parseNonNegativeMoneyToMinor(toDecimalString(b));
  if (minorA < minorB) return -1;
  if (minorA > minorB) return 1;
  return 0;
}
