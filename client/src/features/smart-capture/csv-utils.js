import { formatMinorToMoney, parseMoneyToMinor } from '@smart-expense-manager/contracts';

export function autoDetectColumns(headers = []) {
  const lower = headers.map((h) => h.toLowerCase());
  const find = (patterns) => {
    const idx = lower.findIndex((h) => patterns.some((p) => h.includes(p)));
    return idx >= 0 ? headers[idx] : '';
  };

  return {
    date: find(['date', 'txn date', 'value date', 'posted']),
    description: find(['description', 'narration', 'particulars', 'merchant', 'details', 'memo']),
    amount: find(['amount', 'txn amount', 'value']),
    debit: find(['debit', 'withdrawal', 'dr', 'outflow']),
    credit: find(['credit', 'deposit', 'cr', 'inflow']),
  };
}

export function parseCsvDateToDateOnly(rawValue) {
  const raw = String(rawValue || '').trim();
  if (!raw) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return raw;
  }

  // DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY
  const dmy = raw.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (dmy) {
    const day = Number(dmy[1]);
    const month = Number(dmy[2]);
    const year = Number(dmy[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
  }

  return null;
}

export function parseCsvAmountString(rawValue) {
  const cleaned = String(rawValue || '')
    .trim()
    .replaceAll(/[₹$€£,\s]/g, '');
  if (!cleaned) return null;
  try {
    const minor = parseMoneyToMinor(cleaned);
    if (minor === 0n) return null;
    return {
      isNegative: minor < 0n,
      absAmount: formatMinorToMoney(minor < 0n ? -minor : minor),
    };
  } catch {
    return null;
  }
}

export function computeBatchFingerprint({ filename, rowCount, sampleKey }) {
  const input = `${filename || 'csv'}|${rowCount}|${sampleKey || ''}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `batch-${(hash >>> 0).toString(16).padStart(8, '0')}-${rowCount}`;
}

export function parseCsvInWorker(text) {
  if (typeof Worker === 'undefined') {
    return Promise.reject(new Error('Web Workers are not available in this environment.'));
  }
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./csv-parser.worker.js', import.meta.url), {
      type: 'module',
    });
    worker.addEventListener('message', (event) => {
      worker.terminate();
      if (event.data?.ok) resolve(event.data);
      else reject(new Error(event.data?.error || 'Failed to parse CSV.'));
    });
    worker.addEventListener('error', (err) => {
      worker.terminate();
      reject(new Error(err?.message || 'CSV parser worker failed.'));
    });
    worker.postMessage({ text });
  });
}
