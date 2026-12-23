const SCALE = 100n;
const MONEY_RE = /^(-)?(\d+)(?:\.(\d{1,2}))?$/;

/**
 * Parses a decimal money value (string, Prisma Decimal-like object, or BigInt)
 * into integer minor units (BigInt). Never uses binary floating-point arithmetic.
 */
export function parseMoneyToMinor(value) {
  if (value === null || value === undefined) {
    return 0n;
  }
  if (typeof value === 'bigint') {
    return value;
  }
  const raw = String(value).trim();
  if (raw === '') {
    return 0n;
  }
  const match = MONEY_RE.exec(raw);
  if (!match) {
    throw new Error(`Invalid monetary value: "${raw}"`);
  }
  const [, sign, wholePart, fractionalPart = ''] = match;
  const minor = BigInt(wholePart) * SCALE + BigInt(fractionalPart.padEnd(2, '0'));
  return sign ? -minor : minor;
}

/**
 * Formats integer minor units (BigInt) as a fixed 2-decimal string (e.g. "1250.50").
 */
export function formatMinorToMoney(minor) {
  const value = typeof minor === 'bigint' ? minor : BigInt(minor ?? 0);
  const isNegative = value < 0n;
  const abs = isNegative ? -value : value;
  const whole = abs / SCALE;
  const fraction = (abs % SCALE).toString().padStart(2, '0');
  return `${isNegative ? '-' : ''}${whole.toString()}.${fraction}`;
}

/**
 * Divides integer minor units by a positive integer divisor using half-up rounding.
 */
export function divideMinorHalfUp(minor, divisor) {
  const bigDivisor = BigInt(divisor);
  if (bigDivisor <= 0n) {
    throw new Error('Divisor must be a positive integer.');
  }
  if (minor === 0n) {
    return 0n;
  }
  const isNegative = minor < 0n;
  const abs = isNegative ? -minor : minor;
  const rounded = (abs * 2n + bigDivisor) / (2n * bigDivisor);
  return isNegative ? -rounded : rounded;
}

/**
 * Multiplies integer minor units by a percentage (e.g. 10 -> 10%) with half-up rounding.
 */
export function multiplyMinorByPercent(minor, percent) {
  const bps = BigInt(Math.round(Number(percent) * 100));
  if (minor === 0n || bps === 0n) {
    return 0n;
  }
  return divideMinorHalfUp(minor * bps, 10000n);
}

/**
 * Computes percentage string with 2 decimal places (e.g. "42.50") using half-up rounding.
 * Returns null if totalMinor <= 0n (undefined percentage).
 */
export function computePercentStringOrNull(partMinor, totalMinor) {
  if (totalMinor <= 0n) {
    return null;
  }
  const isNegative = partMinor < 0n;
  const absPart = isNegative ? -partMinor : partMinor;
  const scaled = absPart * 10000n;
  const basisPoints = (scaled * 2n + totalMinor) / (2n * totalMinor);
  const whole = basisPoints / 100n;
  const fraction = (basisPoints % 100n).toString().padStart(2, '0');
  return `${isNegative && basisPoints > 0n ? '-' : ''}${whole.toString()}.${fraction}`;
}

/**
 * Computes exact median of a non-empty array of BigInt values.
 * For even length, averages the two middle elements with half-up rounding.
 */
export function medianMinor(values) {
  if (!Array.isArray(values) || values.length === 0) {
    return 0n;
  }
  const sorted = [...values].toSorted((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return divideMinorHalfUp(sorted[mid - 1] + sorted[mid], 2n);
}
