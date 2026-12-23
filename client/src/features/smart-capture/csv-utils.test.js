import { describe, expect, it } from 'vitest';
import {
  autoDetectColumns,
  computeBatchFingerprint,
  parseCsvAmountString,
  parseCsvDateToDateOnly,
} from './csv-utils';

describe('csv-utils', () => {
  it('auto-detects common bank statement headers', () => {
    const mapped = autoDetectColumns(['Txn Date', 'Narration', 'Withdrawal Amt', 'Deposit Amt']);
    expect(mapped.date).toBe('Txn Date');
    expect(mapped.description).toBe('Narration');
    expect(mapped.debit).toBe('Withdrawal Amt');
    expect(mapped.credit).toBe('Deposit Amt');
  });

  it('parses ISO and DD/MM/YYYY dates strictly', () => {
    expect(parseCsvDateToDateOnly('2026-12-23')).toBe('2026-12-23');
    expect(parseCsvDateToDateOnly('5/1/2026')).toBe('2026-01-05');
    expect(parseCsvDateToDateOnly('invalid')).toBeNull();
  });

  it('parses currency-formatted amounts using BigInt minor units', () => {
    expect(parseCsvAmountString('₹1,250.50')).toEqual({ isNegative: false, absAmount: '1250.50' });
    expect(parseCsvAmountString('-450.25')).toEqual({ isNegative: true, absAmount: '450.25' });
    expect(parseCsvAmountString('0.00')).toBeNull();
    expect(parseCsvAmountString('abc')).toBeNull();
  });

  it('generates deterministic batch fingerprints', () => {
    const a = computeBatchFingerprint({ filename: 'dec.csv', rowCount: 10, sampleKey: '2026-12-01|100.00' });
    const b = computeBatchFingerprint({ filename: 'dec.csv', rowCount: 10, sampleKey: '2026-12-01|100.00' });
    expect(a).toBe(b);
  });
});
