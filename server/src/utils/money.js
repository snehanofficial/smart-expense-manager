const MONEY_STRING_REGEX = /^(-)?(\d+)(?:\.(\d{1,2}))?$/;

/**
 * Parses a decimal money value (string or Prisma Decimal) into integer paise (BigInt).
 * Avoids binary floating-point arithmetic for financial calculations.
 */
export function parseMoneyToPaise(value) {
  if (value === null || value === undefined) {
    return 0n;
  }

  const raw = typeof value === 'bigint' ? value.toString() : String(value).trim();
  if (raw === '') {
    return 0n;
  }

  const match = MONEY_STRING_REGEX.exec(raw);
  if (!match) {
    throw new Error(`Invalid monetary value: "${raw}"`);
  }

  const [, sign, wholePart, fractionalPart = ''] = match;
  const paddedFraction = fractionalPart.padEnd(2, '0');
  const paise = BigInt(wholePart) * 100n + BigInt(paddedFraction);

  return sign ? -paise : paise;
}

/**
 * Formats integer paise (BigInt) as a fixed 2-decimal string (e.g. "1250.50").
 */
export function formatPaiseToMoney(paise) {
  const isNegative = paise < 0n;
  const absPaise = isNegative ? -paise : paise;
  const whole = absPaise / 100n;
  const fraction = (absPaise % 100n).toString().padStart(2, '0');
  return `${isNegative ? '-' : ''}${whole.toString()}.${fraction}`;
}

/**
 * Divides integer paise by a positive integer divisor using half-up rounding.
 */
export function dividePaiseHalfUp(paise, divisor) {
  const bigDivisor = BigInt(divisor);
  if (bigDivisor <= 0n) {
    throw new Error('Divisor must be a positive integer.');
  }
  if (paise === 0n) {
    return 0n;
  }

  const isNegative = paise < 0n;
  const abs = isNegative ? -paise : paise;
  const rounded = (abs * 2n + bigDivisor) / (2n * bigDivisor);
  return isNegative ? -rounded : rounded;
}

/**
 * Computes a percentage string with 2 decimal places (e.g. "42.50") using half-up rounding.
 */
export function computePercentageString(partPaise, totalPaise) {
  if (totalPaise <= 0n || partPaise <= 0n) {
    return '0.00';
  }

  // Basis points: (part / total) * 100.00 -> scale by 10000
  const scaled = partPaise * 10000n;
  const basisPoints = (scaled * 2n + totalPaise) / (2n * totalPaise);
  const whole = basisPoints / 100n;
  const fraction = (basisPoints % 100n).toString().padStart(2, '0');
  return `${whole.toString()}.${fraction}`;
}
