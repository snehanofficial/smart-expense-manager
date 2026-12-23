import { describe, expect, it } from 'vitest';
import {
  analyzeFinancialRisks,
  buildRowFingerprint,
  calculateFinancialProjection,
  compareDelayedPurchases,
  parseNaturalLanguageTransaction,
  parseReceiptOcrText,
  simulateFinancialScenario,
  suggestMerchantAndCategory,
} from './index.js';

describe('Financial Foresight Engine', () => {
  it('handles missing opening balance without fabricating available balance', () => {
    const result = calculateFinancialProjection({
      openingBalance: null,
      transactions: [
        { id: 't1', type: 'EXPENSE', amount: '280.00', date: '2026-12-20', description: 'Lunch', categoryId: 'food' },
      ],
      obligations: [],
      startDate: '2026-12-23',
      horizonDays: 30,
      historyDays: 28,
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    expect(result.openingBalance.reliable).toBe(false);
    expect(result.openingBalance.amount).toBeNull();
    expect(result.summary.projectedClosingBalance).toBeNull();
    expect(result.runway.days).toBeNull();
    expect(result.runway.basis).toBe('missing_opening_balance');
    // 280 / 28 = 10.00 per day => -300.00 over 30 days
    expect(result.summary.estimatedDailyVariableExpense).toBe('10.00');
    expect(result.summary.projectedNetCashFlow).toBe('-300.00');
  });

  it('calculates positive cash flow with confirmed income and excludes transfers/refunds', () => {
    const result = calculateFinancialProjection({
      openingBalance: '10000.00',
      transactions: [
        { id: 't1', type: 'EXPENSE', amount: '1000.00', date: '2026-12-10', description: 'Self transfer to savings', categoryId: 'misc' },
        { id: 't2', type: 'EXPENSE', amount: '500.00', date: '2026-12-11', description: 'Order refund', categoryId: 'shop' },
      ],
      obligations: [
        { id: 'o1', merchant: 'Salary', type: 'INCOME', amount: '20000.00', frequency: 'MONTHLY', nextDueDate: '2026-12-25', status: 'CONFIRMED' },
        { id: 'o2', merchant: 'Rent', type: 'EXPENSE', amount: '8000.00', frequency: 'MONTHLY', nextDueDate: '2026-12-28', status: 'CONFIRMED' },
      ],
      startDate: '2026-12-23',
      horizonDays: 30,
      historyDays: 28,
      reserveAmount: '5000.00',
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    expect(result.summary.estimatedDailyVariableExpense).toBe('0.00');
    expect(result.summary.totalExpectedIncome).toBe('20000.00');
    expect(result.summary.totalConfirmedObligations).toBe('8000.00');
    expect(result.summary.projectedClosingBalance).toBe('22000.00');
    expect(result.summary.reserveBreachDate).toBeNull();
    expect(result.runway.basis).toBe('positive_or_neutral_cash_flow');
    expect(result.confidence.assumptions.some((a) => a.includes('transfer'))).toBe(true);
    expect(result.confidence.assumptions.some((a) => a.includes('refund'))).toBe(true);
  });

  it('detects reserve breach and negative projected balance accurately', () => {
    const result = calculateFinancialProjection({
      openingBalance: '3000.00',
      transactions: [],
      obligations: [
        { id: 'o1', merchant: 'Laptop EMI', type: 'EXPENSE', amount: '2000.00', frequency: 'ONCE', nextDueDate: '2026-12-24', status: 'CONFIRMED' },
        { id: 'o2', merchant: 'Course Fee', type: 'EXPENSE', amount: '2500.00', frequency: 'ONCE', nextDueDate: '2026-12-26', status: 'CONFIRMED' },
      ],
      startDate: '2026-12-23',
      horizonDays: 10,
      reserveAmount: '1500.00',
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    expect(result.summary.reserveBreachDate).toBe('2026-12-24');
    expect(result.summary.negativeBalanceDate).toBe('2026-12-26');
    expect(result.summary.projectedClosingBalance).toBe('-1500.00');
    expect(result.runway.days).toBe(4);
  });

  it('clamps month-end recurrence (Jan 31 -> Feb 28) without skipping February', () => {
    const result = calculateFinancialProjection({
      openingBalance: '5000.00',
      transactions: [],
      obligations: [
        { id: 'o1', merchant: 'Gym', type: 'EXPENSE', amount: '1000.00', frequency: 'MONTHLY', nextDueDate: '2026-01-31', status: 'CONFIRMED' },
      ],
      startDate: '2026-01-25',
      horizonDays: 40,
      nowIso: '2026-01-25T00:00:00.000Z',
    });

    const dates = result.upcomingObligations.map((o) => o.dueDate);
    expect(dates).toEqual(['2026-01-31', '2026-02-28']);
  });

  it('handles zero income and zero expenditure cleanly', () => {
    const result = calculateFinancialProjection({
      openingBalance: '0.00',
      transactions: [],
      obligations: [],
      startDate: '2026-12-23',
      horizonDays: 30,
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    expect(result.summary.projectedClosingBalance).toBe('0.00');
    expect(result.savingsProjection.savingsRatePercent).toBeNull();
    expect(result.confidence.level).toBe('insufficient');
  });

  it('does not double-count historical transactions that match confirmed obligations', () => {
    const result = calculateFinancialProjection({
      openingBalance: '10000.00',
      transactions: [
        { id: 't1', type: 'EXPENSE', amount: '2800.00', date: '2026-12-01', description: 'Netflix subscription', categoryId: 'ent' },
      ],
      obligations: [
        { id: 'o1', merchant: 'Netflix', type: 'EXPENSE', amount: '649.00', frequency: 'MONTHLY', nextDueDate: '2027-01-01', status: 'CONFIRMED' },
      ],
      startDate: '2026-12-23',
      horizonDays: 30,
      historyDays: 28,
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    expect(result.summary.estimatedDailyVariableExpense).toBe('0.00');
    expect(result.summary.totalConfirmedObligations).toBe('649.00');
    expect(result.summary.projectedClosingBalance).toBe('9351.00');
  });
});

describe('Can I Afford This? Scenario Simulator', () => {
  const baseInput = {
    openingBalance: '12000.00',
    transactions: [],
    obligations: [
      { id: 'o1', merchant: 'Rent', type: 'EXPENSE', amount: '3000.00', frequency: 'ONCE', nextDueDate: '2026-12-30', status: 'CONFIRMED' },
    ],
    budgets: {
      month: '2026-12',
      categories: [{ categoryId: 'shop', categoryName: 'Shopping', limit: '5000.00', spent: '2000.00' }],
    },
    startDate: '2026-12-23',
    horizonDays: 30,
    reserveAmount: '5000.00',
  };

  it('simulates one-time purchase without mutating baseline input', () => {
    const snapshot = JSON.stringify(baseInput);
    const result = simulateFinancialScenario({
      baselineInput: baseInput,
      scenario: {
        scenarioId: '11111111-1111-4111-8111-111111111111',
        type: 'purchase',
        description: 'Headphones',
        amount: '4500.00',
        effectiveDate: '2026-12-28',
        categoryId: 'shop',
        recurrence: { type: 'none' },
      },
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    expect(JSON.stringify(baseInput)).toBe(snapshot);
    expect(result.baseline.projectedBalance).toBe('9000.00');
    expect(result.scenario.projectedBalance).toBe('4500.00');
    expect(result.impact.balanceDifference).toBe('-4500.00');
    expect(result.impact.reserveBreached).toBe(true);
    expect(result.outcome.code).toBe('reduces_reserve');
  });

  it('supports recurring purchase and delayed purchase comparison', () => {
    const recurring = simulateFinancialScenario({
      baselineInput: baseInput,
      scenario: {
        type: 'purchase',
        description: 'Coffee Pass',
        amount: '500.00',
        effectiveDate: '2026-12-23',
        recurrence: { type: 'weekly' },
      },
      horizonDays: 22,
      nowIso: '2026-12-23T00:00:00.000Z',
    });
    // Days: Dec 23, Dec 30, Jan 6, Jan 13 -> 4 occurrences * 500 = 2000
    expect(recurring.impact.balanceDifference).toBe('-2000.00');

    const delayed = compareDelayedPurchases({
      baselineInput: baseInput,
      scenario: {
        type: 'purchase',
        description: 'Headphones',
        amount: '2000.00',
        effectiveDate: '2026-12-23',
        recurrence: { type: 'none' },
      },
      delayOptions: [0, 7, 15],
      horizonDays: 30,
    });
    expect(delayed).toHaveLength(3);
    expect(delayed[1].effectiveDate).toBe('2026-12-30');
    expect(delayed[2].effectiveDate).toBe('2027-01-07');
  });

  it('supports savings and budget what-if adjustments', () => {
    const result = simulateFinancialScenario({
      baselineInput: {
        ...baseInput,
        transactions: [
          { id: 't1', type: 'EXPENSE', amount: '2800.00', date: '2026-12-10', description: 'Dining', categoryId: 'food' },
        ],
      },
      scenario: {
        type: 'savings_adjustment',
        description: 'Trim food 25%',
        categoryId: 'food',
        categoryReductionPercent: 25,
      },
      horizonDays: 28,
    });
    expect(result.impact.balanceDifference).toBe('700.00');
  });
});

describe('Smart Capture Engine', () => {
  const categories = [
    { id: 'cat-food', name: 'Food', type: 'EXPENSE' },
    { id: 'cat-trans', name: 'Transportation', type: 'EXPENSE' },
    { id: 'cat-sal', name: 'Part-time employment', type: 'INCOME' },
  ];

  it('parses natural language expense and income with relative dates and payment method', () => {
    const lunch = parseNaturalLanguageTransaction({
      input: 'Spent 250 on lunch yesterday using UPI',
      todayDateOnly: '2026-12-23',
      categories,
    });
    expect(lunch.type).toBe('EXPENSE');
    expect(lunch.amount).toBe('250.00');
    expect(lunch.transactionDate).toBe('2026-12-22');
    expect(lunch.paymentMethod).toBe('UPI');
    expect(lunch.categoryId).toBe('cat-food');
    expect(lunch.originalInput).toBe('Spent 250 on lunch yesterday using UPI');

    const salary = parseNaturalLanguageTransaction({
      input: 'Received 15,000 salary',
      todayDateOnly: '2026-12-23',
      categories,
    });
    expect(salary.type).toBe('INCOME');
    expect(salary.amount).toBe('15000.00');
    expect(salary.categoryId).toBe('cat-sal');
  });

  it('flags ambiguous amounts and warns on foreign currency without converting', () => {
    const parsed = parseNaturalLanguageTransaction({
      input: 'Paid $45 or 50 for dinner',
      todayDateOnly: '2026-12-23',
      defaultCurrency: 'INR',
      categories,
    });
    expect(parsed.ambiguousAmount).toBe(true);
    expect(parsed.currencyWarning).toContain('USD');
    expect(parsed.confidence).toBe('low');
  });

  it('prefers user-confirmed merchant preferences over built-in dictionary', () => {
    const hit = suggestMerchantAndCategory({
      text: 'Swiggy Instamart order',
      type: 'EXPENSE',
      categories,
      userPreferences: [{ merchant: 'Swiggy', normalizedMerchant: 'swiggy', categoryId: 'cat-trans' }],
    });
    expect(hit.reason).toBe('user_preference');
    expect(hit.categoryId).toBe('cat-trans');
  });

  it('distinguishes subtotal, tax, discount, paid, change, and grand total on receipts', () => {
    const receipt = parseReceiptOcrText({
      rawText: [
        'Swiggy Mart',
        'Date: 20/12/2026',
        'Subtotal 400.00',
        'GST 50.00',
        'Discount 20.00',
        'Grand Total 430.00',
        'Cash Tendered 500.00',
        'Change Due 70.00',
      ].join('\n'),
      categories,
    });

    expect(receipt.subtotal).toBe('400.00');
    expect(receipt.tax).toBe('50.00');
    expect(receipt.discount).toBe('20.00');
    expect(receipt.totalAmount.value).toBe('430.00');
    expect(receipt.amountPaid).toBe('500.00');
    expect(receipt.changeReturned).toBe('70.00');
    expect(receipt.date.value).toBe('2026-12-20');
  });

  it('builds stable row fingerprints for duplicate detection', () => {
    const a = buildRowFingerprint({ type: 'EXPENSE', date: '2026-12-20', amount: '250', description: 'SWIGGY ORDER!' });
    const b = buildRowFingerprint({ type: 'expense', date: '2026-12-20', amount: '250.00', description: 'swiggy order' });
    expect(a).toBe(b);
  });
});

describe('Personal Financial Risk Radar Engine', () => {
  it('suppresses unsupported claims when history is insufficient', () => {
    const result = analyzeFinancialRisks({
      transactions: [
        { id: 't1', type: 'EXPENSE', amount: '100.00', date: '2026-12-22', categoryId: 'food', categoryName: 'Food', description: 'Tea' },
      ],
      asOfDate: '2026-12-23',
    });

    expect(result.insufficientHistory).toBe(true);
    expect(result.insights).toEqual([]);
  });

  it('detects spending drift, unusual tx (including MAD === 0), recurring suggestions, clustering, and respects dismissal', () => {
    const transactions = [
      // Previous 28d Food (Nov 1 - Nov 25): total 1000
      { id: 'p1', type: 'EXPENSE', amount: '500.00', date: '2026-11-05', categoryId: 'food', categoryName: 'Food', description: 'Groceries' },
      { id: 'p2', type: 'EXPENSE', amount: '500.00', date: '2026-11-18', categoryId: 'food', categoryName: 'Food', description: 'Groceries' },
      // Zero-MAD identical small food entries + one large unusual spike
      { id: 'c1', type: 'EXPENSE', amount: '200.00', date: '2026-12-01', categoryId: 'food', categoryName: 'Food', description: 'Lunch' },
      { id: 'c2', type: 'EXPENSE', amount: '200.00', date: '2026-12-04', categoryId: 'food', categoryName: 'Food', description: 'Lunch' },
      { id: 'c3', type: 'EXPENSE', amount: '200.00', date: '2026-12-08', categoryId: 'food', categoryName: 'Food', description: 'Lunch' },
      { id: 'c4', type: 'EXPENSE', amount: '200.00', date: '2026-12-12', categoryId: 'food', categoryName: 'Food', description: 'Lunch' },
      { id: 'c5', type: 'EXPENSE', amount: '1200.00', date: '2026-12-20', categoryId: 'food', categoryName: 'Food', description: 'Group Dinner' },
      // Recurring payment candidate (Spotify monthly)
      { id: 'r1', type: 'EXPENSE', amount: '119.00', date: '2026-11-10', categoryId: 'ent', categoryName: 'Entertainment', description: 'Spotify' },
      { id: 'r2', type: 'EXPENSE', amount: '119.00', date: '2026-12-10', categoryId: 'ent', categoryName: 'Entertainment', description: 'Spotify' },
    ];

    const projection = {
      upcomingObligations: [
        { merchant: 'Rent', type: 'EXPENSE', amount: '8000.00', dueDate: '2026-12-25' },
        { merchant: 'Internet', type: 'EXPENSE', amount: '799.00', dueDate: '2026-12-27' },
      ],
      summary: { reserveBreachDate: null },
      budgetForecasts: [],
    };

    const result = analyzeFinancialRisks({
      transactions,
      projection,
      dismissedKeys: new Set(['drift:food:2026-12']),
      asOfDate: '2026-12-23',
      nowIso: '2026-12-23T00:00:00.000Z',
    });

    const drift = result.insights.find((i) => i.type === 'spending_drift');
    expect(drift).toBeDefined();
    expect(drift.status).toBe('dismissed');

    const unusual = result.insights.find((i) => i.type === 'unusual_transaction');
    expect(unusual).toBeDefined();
    expect(unusual.evidence.transactionId).toBe('c5');
    expect(unusual.explanation.toLowerCase()).not.toContain('fraud');

    const spotify = result.detectedRecurringSuggestions.find((s) => s.merchant === 'Spotify');
    expect(spotify).toBeDefined();
    expect(spotify.frequency).toBe('MONTHLY');
    expect(spotify.status).toBe('SUGGESTED');

    const cluster = result.insights.find((i) => i.type === 'obligation_clustering');
    expect(cluster).toBeDefined();
    expect(cluster.evidence.totalAmount).toBe('8799.00');
  });
});
