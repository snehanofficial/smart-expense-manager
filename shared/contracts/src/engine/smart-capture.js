import { addDaysToDateOnly } from './dates.js';
import { formatMinorToMoney, parseMoneyToMinor } from './money.js';

const BUILTIN_MERCHANTS = [
  { normalized: 'swiggy', display: 'Swiggy', category: 'Food', aliases: ['swiggy instamart', 'bundl'] },
  { normalized: 'zomato', display: 'Zomato', category: 'Food', aliases: ['zomato hyperpure', 'eternal'] },
  { normalized: 'blinkit', display: 'Blinkit', category: 'Food', aliases: ['grofers'] },
  { normalized: 'bigbasket', display: 'BigBasket', category: 'Food', aliases: ['big basket'] },
  { normalized: 'dmart', display: 'DMart', category: 'Food', aliases: ['d-mart', 'avenue supermarts'] },
  { normalized: 'starbucks', display: 'Starbucks', category: 'Food', aliases: ['tata starbucks'] },
  { normalized: 'uber', display: 'Uber', category: 'Transportation', aliases: ['uber india', 'uber eats'] },
  { normalized: 'ola', display: 'Ola', category: 'Transportation', aliases: ['ani technologies', 'ola cabs'] },
  { normalized: 'rapido', display: 'Rapido', category: 'Transportation', aliases: [] },
  { normalized: 'irctc', display: 'IRCTC', category: 'Transportation', aliases: ['indian railways'] },
  { normalized: 'amazon', display: 'Amazon', category: 'Shopping', aliases: ['amzn', 'amazon pay'] },
  { normalized: 'flipkart', display: 'Flipkart', category: 'Shopping', aliases: [] },
  { normalized: 'myntra', display: 'Myntra', category: 'Shopping', aliases: [] },
  { normalized: 'netflix', display: 'Netflix', category: 'Entertainment', aliases: [] },
  { normalized: 'spotify', display: 'Spotify', category: 'Entertainment', aliases: [] },
  { normalized: 'bookmyshow', display: 'BookMyShow', category: 'Entertainment', aliases: ['bms'] },
  { normalized: 'apollo pharmacy', display: 'Apollo Pharmacy', category: 'Healthcare', aliases: ['apollo'] },
  { normalized: '1mg', display: 'Tata 1mg', category: 'Healthcare', aliases: ['tata 1mg'] },
];

const KEYWORD_CATEGORIES = [
  { category: 'Food', type: 'EXPENSE', keywords: ['lunch', 'dinner', 'breakfast', 'coffee', 'tea', 'cafe', 'restaurant', 'groceries', 'grocery', 'food', 'pizza', 'burger', 'snack', 'milk', 'vegetables'] },
  { category: 'Transportation', type: 'EXPENSE', keywords: ['cab', 'taxi', 'auto', 'bus', 'metro', 'train', 'flight', 'fuel', 'petrol', 'diesel', 'parking', 'toll', 'commute', 'ride'] },
  { category: 'Entertainment', type: 'EXPENSE', keywords: ['movie', 'cinema', 'concert', 'game', 'subscription', 'music', 'streaming', 'show'] },
  { category: 'Shopping', type: 'EXPENSE', keywords: ['clothes', 'shirt', 'shoes', 'laptop', 'phone', 'headphones', 'shopping', 'order', 'electronics', 'furniture'] },
  { category: 'Academic', type: 'EXPENSE', keywords: ['book', 'books', 'tuition', 'course', 'exam', 'college', 'university', 'notebook', 'stationery', 'workshop', 'fees'] },
  { category: 'Healthcare', type: 'EXPENSE', keywords: ['medicine', 'pharmacy', 'doctor', 'clinic', 'hospital', 'checkup', 'medical', 'health', 'dental'] },
  { category: 'Personal care', type: 'EXPENSE', keywords: ['haircut', 'salon', 'gym', 'fitness', 'skincare', 'cosmetics', 'spa'] },
  { category: 'Miscellaneous', type: 'EXPENSE', keywords: ['electricity', 'bill', 'rent', 'wifi', 'broadband', 'internet', 'recharge', 'mobile', 'utility', 'water'] },
  { category: 'Part-time employment', type: 'INCOME', keywords: ['salary', 'paycheck', 'wage', 'payroll', 'part-time'] },
  { category: 'Freelancing', type: 'INCOME', keywords: ['freelance', 'client', 'invoice', 'project payment', 'consulting'] },
  { category: 'Allowance', type: 'INCOME', keywords: ['allowance', 'pocket money'] },
  { category: 'Scholarship', type: 'INCOME', keywords: ['scholarship', 'grant'] },
  { category: 'Internship stipend', type: 'INCOME', keywords: ['stipend', 'internship'] },
  { category: 'Gift', type: 'INCOME', keywords: ['gift', 'bonus', 'cash gift'] },
];

export function normalizeMerchantName(raw) {
  return String(raw || '')
    .toLowerCase()
    .replaceAll(/[^a-z0-9\s]/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim();
}

/**
 * Layered local merchant and category recognition engine:
 * 1. User-confirmed merchant preferences
 * 2. Exact merchant dictionary
 * 3. Merchant aliases
 * 4. Normalized description matching
 * 5. Keyword classification
 * 6. Uncategorized fallback
 */
export function suggestMerchantAndCategory({
  text,
  type = 'EXPENSE',
  categories = [],
  userPreferences = [],
}) {
  const normalized = normalizeMerchantName(text);
  const categoryByName = new Map(
    categories
      .filter((c) => !type || String(c.type).toUpperCase() === String(type).toUpperCase())
      .map((c) => [c.name.toLowerCase(), c])
  );

  // 1. User-confirmed preferences (highest priority)
  for (const pref of userPreferences) {
    const prefNorm = normalizeMerchantName(pref.normalizedMerchant || pref.merchant);
    if (prefNorm && normalized.includes(prefNorm)) {
      return {
        merchant: pref.displayName || pref.merchant,
        categoryId: pref.categoryId,
        categoryName: categories.find((c) => c.id === pref.categoryId)?.name ?? null,
        confidence: 0.96,
        reason: 'user_preference',
      };
    }
  }

  // 2 & 3. Built-in merchant dictionary & aliases
  for (const entry of BUILTIN_MERCHANTS) {
    const matchesExact = normalized.includes(entry.normalized);
    const matchesAlias = entry.aliases.some((alias) => normalized.includes(alias));
    if (matchesExact || matchesAlias) {
      const cat = categoryByName.get(entry.category.toLowerCase());
      return {
        merchant: entry.display,
        categoryId: cat?.id ?? null,
        categoryName: cat?.name ?? entry.category,
        confidence: matchesExact ? 0.9 : 0.82,
        reason: matchesExact ? 'merchant_dictionary' : 'merchant_alias',
      };
    }
  }

  // 4 & 5. Keyword classification
  for (const group of KEYWORD_CATEGORIES) {
    if (type && group.type !== String(type).toUpperCase()) continue;
    const hit = group.keywords.find((kw) => normalized.includes(kw));
    if (hit) {
      const cat = categoryByName.get(group.category.toLowerCase());
      return {
        merchant: null,
        categoryId: cat?.id ?? null,
        categoryName: cat?.name ?? group.category,
        confidence: 0.72,
        reason: `keyword:${hit}`,
      };
    }
  }

  return {
    merchant: null,
    categoryId: null,
    categoryName: null,
    confidence: 0,
    reason: 'none',
  };
}

/**
 * Deterministic natural-language transaction parser.
 * Never invents missing amounts, never silently converts unknown currencies,
 * and always preserves the original sentence.
 */
export function parseNaturalLanguageTransaction({
  input,
  todayDateOnly,
  defaultCurrency = 'INR',
  categories = [],
  userPreferences = [],
}) {
  const originalInput = String(input || '').trim();
  const lower = originalInput.toLowerCase();

  // Detect type
  const incomeSignals = /\b(received|earned|got paid|salary|stipend|freelance|income|deposited|refund|allowance|scholarship|bonus)\b/;
  const expenseSignals = /\b(spent|paid|bought|purchased|ordered|bill|expense|charged|booked)\b/;
  const isIncome = incomeSignals.test(lower) && !expenseSignals.test(lower);
  const type = isIncome ? 'INCOME' : 'EXPENSE';

  // Detect explicit non-default currency symbols/codes
  let detectedCurrency = defaultCurrency;
  let currencyWarning = null;
  if (/\b(usd|dollars?)\b|\$/i.test(originalInput) && defaultCurrency !== 'USD') {
    detectedCurrency = 'USD';
    currencyWarning = `Detected USD, which differs from your account currency (${defaultCurrency}). No automatic conversion was applied.`;
  } else if (/\b(eur|euros?)\b|€/i.test(originalInput) && defaultCurrency !== 'EUR') {
    detectedCurrency = 'EUR';
    currencyWarning = `Detected EUR, which differs from your account currency (${defaultCurrency}). No automatic conversion was applied.`;
  } else if (/\b(gbp|pounds?)\b|£/i.test(originalInput) && defaultCurrency !== 'GBP') {
    detectedCurrency = 'GBP';
    currencyWarning = `Detected GBP, which differs from your account currency (${defaultCurrency}). No automatic conversion was applied.`;
  }

  // Extract numeric amounts (handling commas like 1,250.50 and ₹/Rs prefix)
  const amountMatches = [...originalInput.matchAll(/(?:₹|rs\.?|inr|\$|€|£)?\s*(\d{1,3}(?:,\d{2,3})+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/gi)];
  const parsedAmounts = amountMatches
    .map((m) => m[1].replaceAll(',', ''))
    .filter((raw) => {
      try {
        return parseMoneyToMinor(raw) > 0n;
      } catch {
        return false;
      }
    });

  let amount = null;
  let ambiguousAmount = false;
  if (parsedAmounts.length === 1) {
    amount = formatMinorToMoney(parseMoneyToMinor(parsedAmounts[0]));
  } else if (parsedAmounts.length > 1) {
    amount = formatMinorToMoney(parseMoneyToMinor(parsedAmounts[0]));
    ambiguousAmount = true;
  }

  // Relative date parsing
  let transactionDate = todayDateOnly;
  if (/\byesterday\b/.test(lower)) {
    transactionDate = addDaysToDateOnly(todayDateOnly, -1);
  } else if (/\bday before yesterday\b/.test(lower)) {
    transactionDate = addDaysToDateOnly(todayDateOnly, -2);
  } else if (/\btomorrow\b/.test(lower)) {
    transactionDate = addDaysToDateOnly(todayDateOnly, 1);
  } else {
    const isoMatch = originalInput.match(/\b(\d{4}-\d{2}-\d{2})\b/);
    if (isoMatch) {
      transactionDate = isoMatch[1];
    }
  }

  // Payment method detection
  let paymentMethod = null;
  if (/\bupi|gpay|phonepe|paytm\b/.test(lower)) paymentMethod = 'UPI';
  else if (/\bcredit card\b/.test(lower)) paymentMethod = 'Credit Card';
  else if (/\bdebit card|card\b/.test(lower)) paymentMethod = 'Card';
  else if (/\bcash\b/.test(lower)) paymentMethod = 'Cash';
  else if (/\bnet ?banking|bank transfer|neft|imps\b/.test(lower)) paymentMethod = 'Bank Transfer';

  const suggestion = suggestMerchantAndCategory({
    text: originalInput,
    type,
    categories,
    userPreferences,
  });

  // Derive concise clean description
  const description = originalInput.slice(0, 280);

  const missingFields = [];
  if (!amount) missingFields.push('amount');
  if (!suggestion.categoryId) missingFields.push('categoryId');

  let confidence = 'high';
  if (!amount || ambiguousAmount || currencyWarning) {
    confidence = 'low';
  } else if (!suggestion.categoryId) {
    confidence = 'medium';
  }

  return {
    type,
    amount,
    currency: detectedCurrency,
    currencyWarning,
    ambiguousAmount,
    candidateAmounts: parsedAmounts.map((a) => formatMinorToMoney(parseMoneyToMinor(a))),
    description,
    originalInput,
    merchant: suggestion.merchant,
    categoryId: suggestion.categoryId,
    categorySuggestion: suggestion.categoryName,
    categoryConfidence: suggestion.confidence,
    transactionDate,
    paymentMethod,
    confidence,
    missingFields,
  };
}

/**
 * Parses raw OCR receipt text into structured candidate fields while strictly
 * distinguishing subtotal, tax, discount, amount paid, change returned, and grand total.
 */
export function parseReceiptOcrText({ rawText, categories = [], userPreferences = [] }) {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const extractLastAmount = (line) => {
    const matches = [...line.matchAll(/(\d{1,3}(?:,\d{2,3})+(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/g)];
    if (matches.length === 0) return null;
    const raw = matches[matches.length - 1][1].replaceAll(',', '');
    try {
      const minor = parseMoneyToMinor(raw);
      return minor > 0n ? formatMinorToMoney(minor) : null;
    } catch {
      return null;
    }
  };

  let subtotal = null;
  let tax = null;
  let discount = null;
  let grandTotal = null;
  let amountPaid = null;
  let changeReturned = null;
  let detectedDate = null;

  for (const line of lines) {
    const lower = line.toLowerCase();

    // Date check (YYYY-MM-DD or DD/MM/YYYY or DD-MM-YYYY)
    if (!detectedDate) {
      const iso = line.match(/\b(\d{4}-\d{2}-\d{2})\b/);
      if (iso) {
        detectedDate = iso[1];
      } else {
        const dmy = line.match(/\b(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})\b/);
        if (dmy) {
          const dd = dmy[1].padStart(2, '0');
          const mm = dmy[2].padStart(2, '0');
          detectedDate = `${dmy[3]}-${mm}-${dd}`;
        }
      }
    }

    const amt = extractLastAmount(line);
    if (!amt) continue;

    if (/\b(sub[\s-]?total|item total)\b/.test(lower)) {
      subtotal = amt;
    } else if (/\b(gst|cgst|sgst|igst|vat|tax)\b/.test(lower)) {
      tax = amt;
    } else if (/\b(discount|savings|off|promo)\b/.test(lower)) {
      discount = amt;
    } else if (/\b(change|balance returned|change due)\b/.test(lower)) {
      changeReturned = amt;
    } else if (/\b(amount paid|cash tendered|paid|tender)\b/.test(lower)) {
      amountPaid = amt;
    } else if (/\b(grand total|net payable|total payable|total amount|amount due|total)\b/.test(lower)) {
      // Only treat as grand total if NOT subtotal
      grandTotal = amt;
    }
  }

  // First meaningful non-numeric header line is the best merchant candidate
  const merchantLine =
    lines.find((line) => line.length >= 2 && /[a-zA-Z]/.test(line) && !/invoice|receipt|tax|bill|date/i.test(line)) ??
    lines[0] ??
    null;

  const suggestion = suggestMerchantAndCategory({
    text: `${merchantLine || ''} ${lines.slice(0, 5).join(' ')}`,
    type: 'EXPENSE',
    categories,
    userPreferences,
  });

  const resolvedTotal = grandTotal ?? amountPaid ?? null;
  const requiresReview = !resolvedTotal || !detectedDate || !merchantLine || suggestion.confidence < 0.7;

  return {
    merchant: {
      value: suggestion.merchant || merchantLine,
      confidence: merchantLine ? (suggestion.merchant ? 0.9 : 0.65) : 0,
    },
    totalAmount: {
      value: resolvedTotal,
      confidence: grandTotal ? 0.88 : amountPaid ? 0.7 : 0,
    },
    subtotal,
    tax,
    discount,
    amountPaid,
    changeReturned,
    date: {
      value: detectedDate,
      confidence: detectedDate ? 0.86 : 0,
    },
    categorySuggestion: suggestion,
    requiresReview,
    rawLineCount: lines.length,
  };
}

/**
 * Computes a deterministic fingerprint string for duplicate detection / batch deduplication.
 */
export function buildRowFingerprint({ type, date, amount, description }) {
  const normDesc = normalizeMerchantName(description).slice(0, 60);
  const normAmount = formatMinorToMoney(parseMoneyToMinor(amount));
  return `${String(type).toUpperCase()}|${date}|${normAmount}|${normDesc}`;
}
