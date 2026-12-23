const SCALE = 100n;
const MONEY_RE = /^-?\d+(?:\.\d{1,2})?$/;

/**
 * Parses a decimal string (e.g. "1250.50", "-42.5", "0") into BigInt minor units (paise/cents).
 * Never uses binary floating-point arithmetic.
 */
export function parseMoneyToMinor(value) {
  if (value === null || value === undefined || value === '') return 0n;
  const str = String(value).trim();
  if (!MONEY_RE.test(str)) {
    throw new Error(`Invalid money value: "${str}"`);
  }
  const negative = str.startsWith('-');
  const unsigned = negative ? str.slice(1) : str;
  const [intPart = '0', fracPart = ''] = unsigned.split('.');
  const minor = BigInt(intPart) * SCALE + BigInt(fracPart.padEnd(2, '0'));
  return negative ? -minor : minor;
}

/**
 * Formats BigInt minor units back to a fixed 2-decimal string (e.g. "1250.50").
 */
export function formatMinorToMoney(minor) {
  const value = typeof minor === 'bigint' ? minor : BigInt(minor ?? 0);
  const negative = value < 0n;
  const abs = negative ? -value : value;
  const intPart = abs / SCALE;
  const fracPart = String(abs % SCALE).padStart(2, '0');
  return `${negative ? '-' : ''}${intPart}.${fracPart}`;
}

export function sumMoneyStrings(values) {
  let total = 0n;
  for (const val of values) {
    total += parseMoneyToMinor(val);
  }
  return formatMinorToMoney(total);
}

export function addMoney(a, b) {
  return formatMinorToMoney(parseMoneyToMinor(a) + parseMoneyToMinor(b));
}

export function subtractMoney(a, b) {
  return formatMinorToMoney(parseMoneyToMinor(a) - parseMoneyToMinor(b));
}

export function compareMoney(a, b) {
  const ma = parseMoneyToMinor(a);
  const mb = parseMoneyToMinor(b);
  if (ma < mb) return -1;
  if (ma > mb) return 1;
  return 0;
}

/**
 * Computes utilization percentage (spent / limit * 100) rounded to 2 decimal places
 * using pure BigInt integer division with half-up rounding.
 */
export function calculateUtilizationPercent(spentMinor, limitMinor) {
  const spent = typeof spentMinor === 'bigint' ? spentMinor : parseMoneyToMinor(spentMinor);
  const limit = typeof limitMinor === 'bigint' ? limitMinor : parseMoneyToMinor(limitMinor);
  if (limit <= 0n) return '0.00';
  const scaled = spent * 10000n;
  const quotient = scaled / limit;
  const remainder = scaled % limit;
  const rounded = remainder * 2n >= limit ? quotient + 1n : quotient;
  return formatMinorToMoney(rounded);
}

/**
 * Computes average daily spend over `dayCount` days using pure BigInt math.
 */
export function divideMinorByCount(minor, count) {
  const total = typeof minor === 'bigint' ? minor : parseMoneyToMinor(minor);
  const divisor = BigInt(count);
  if (divisor <= 0n) return '0.00';
  const quotient = total / divisor;
  const remainder = total % divisor;
  const rounded = remainder * 2n >= divisor ? quotient + 1n : quotient;
  return formatMinorToMoney(rounded);
}

export function getBudgetStatusFromPercent(percentStr) {
  const minor = parseMoneyToMinor(percentStr);
  if (minor >= 10000n) return 'danger';
  if (minor >= 8000n) return 'warning';
  return 'normal';
}

export function getCategorySharePercent(categoryMinor, totalMinor) {
  return calculateUtilizationPercent(categoryMinor, totalMinor);
}
