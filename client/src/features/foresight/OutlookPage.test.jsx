import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OutlookPage } from './OutlookPage';

const mockProjection = {
  currency: 'INR',
  startDate: '2026-12-23',
  endDate: '2027-01-21',
  horizonDays: 30,
  historyDays: 28,
  openingBalance: { amount: null, source: 'missing', reliable: false },
  minimumReserve: null,
  settings: { currency: 'INR', openingBalance: null, minimumReserve: null },
  summary: {
    projectedClosingBalance: null,
    projectedNetCashFlow: '-4500.00',
    lowestProjectedBalance: null,
    totalExpectedIncome: '0.00',
    totalConfirmedObligations: '3000.00',
    totalEstimatedVariableExpenses: '1500.00',
    estimatedDailyVariableExpense: '50.00',
    reserveBreachDate: null,
    negativeBalanceDate: null,
  },
  runway: {
    days: null,
    basis: 'missing_opening_balance',
    nextExpectedIncomeDate: null,
    reserveBreachDate: null,
  },
  savingsProjection: {
    currentWindowNetSavings: '4000.00',
    savingsRatePercent: '20.00',
    estimatedMonthlySavings: '3500.00',
    monthlyTarget: null,
    targetDifference: null,
  },
  budgetForecasts: [
    {
      categoryId: 'cat-food',
      categoryName: 'Food',
      limit: '5000.00',
      actualSpent: '2500.00',
      remaining: '2500.00',
      dailyPace: '100.00',
      projectedFinalSpend: '3300.00',
      projectedVariance: '1700.00',
      estimatedExhaustionDate: null,
      status: 'on_track',
      confidence: 'reasonable',
      explanation: 'Projected on track.',
    },
  ],
  upcomingObligations: [],
  dailyProjections: [
    {
      date: '2026-12-23',
      projectedClosingBalance: null,
      projectedCumulativeNetCashFlow: '-50.00',
    },
  ],
  confidence: {
    level: 'preliminary',
    assumptions: ['Based on 12 active days within the last 28 days.'],
  },
};

const mockRiskRadar = {
  asOfDate: '2026-12-23',
  currency: 'INR',
  insufficientHistory: false,
  insights: [
    {
      insightKey: 'drift:cat-food:2026-12',
      type: 'spending_drift',
      severity: 'warning',
      title: 'Food spending increased',
      explanation: 'Food spending is 30.00% higher than baseline.',
      evidence: { changePercent: '30.00', currency: 'INR' },
      suggestedAction: { type: 'review_category', label: 'Review food expenses', href: '/expenses' },
      confidence: 'reasonable',
      status: 'active',
    },
  ],
};

const mockSimulationResult = {
  type: 'purchase',
  description: 'Headphones',
  effectiveDate: '2026-12-23',
  delayDays: 0,
  currency: 'INR',
  horizonDays: 30,
  hasOpeningBalance: true,
  outcome: {
    code: 'fits_plan',
    label: 'Fits within the defined financial plan',
    detail: 'Projected balance remains above reserve.',
  },
  baseline: { projectedBalance: '12000.00', projectedNetCashFlow: '0.00' },
  scenario: { projectedBalance: '7500.00', projectedNetCashFlow: '-4500.00' },
  impact: { balanceDifference: '-4500.00', reserveBreached: false },
  comparisonSeries: [
    { date: '2026-12-23', baselineBalance: '12000.00', scenarioBalance: '7500.00', difference: '-4500.00' },
  ],
  delayedComparisons: [
    {
      delayDays: 0,
      effectiveDate: '2026-12-23',
      projectedBalance: '7500.00',
      projectedNetCashFlow: '-4500.00',
      outcome: { label: 'Fits within the defined financial plan' },
    },
  ],
  assumptions: ['Includes hypothetical one-time purchase of INR 4500.00.'],
};

const mockApi = vi.hoisted(() => ({
  fetchProjection: vi.fn(),
  fetchObligations: vi.fn(),
  fetchRiskRadar: vi.fn(),
  runScenarioSimulation: vi.fn(),
  updateRiskInsightState: vi.fn(),
  updateForesightSettings: vi.fn(),
  createObligation: vi.fn(),
  updateObligation: vi.fn(),
  deleteObligation: vi.fn(),
}));

vi.mock('./foresight.api', () => mockApi);
vi.mock('@/lib/auth-client', () => ({
  useSession: () => ({ data: { user: { id: 'u1', currency: 'INR' } } }),
}));
vi.mock('@/offline/OfflineProvider', () => ({
  useOffline: () => ({ activeUser: { id: 'u1', currency: 'INR' }, activeUserId: 'u1' }),
}));
vi.mock('@/features/transactions/use-transactions', () => ({
  useCategories: () => ({
    data: [{ id: 'cat-food', name: 'Food', type: 'EXPENSE' }],
  }),
}));

function renderOutlook(initialEntries = ['/outlook']) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={initialEntries}>
        <OutlookPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('OutlookPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockApi.fetchProjection.mockResolvedValue(mockProjection);
    mockApi.fetchObligations.mockResolvedValue([]);
    mockApi.fetchRiskRadar.mockResolvedValue(mockRiskRadar);
    mockApi.runScenarioSimulation.mockResolvedValue(mockSimulationResult);
    mockApi.updateRiskInsightState.mockResolvedValue({ insightKey: 'drift:cat-food:2026-12', status: 'dismissed' });
  });

  it('discloses missing opening balance and renders budget forecast & assumptions', async () => {
    renderOutlook();
    expect(await screen.findByText('Opening balance not set')).toBeInTheDocument();
    expect(screen.getByText('Savings projection')).toBeInTheDocument();
    expect(screen.getByText('20.00%')).toBeInTheDocument();
    expect(screen.getByText('Budget exhaustion forecasts')).toBeInTheDocument();
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Projected on track.')).toBeInTheDocument();
    expect(screen.getByText(/Based on 12 active days/i)).toBeInTheDocument();
  });

  it('opens the simulator tab when navigated via ?tab=simulator', async () => {
    renderOutlook(['/outlook?tab=simulator']);
    expect(await screen.findByRole('button', { name: 'Simulate scenario' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Can I afford this?' })).toHaveAttribute(
      'aria-selected',
      'true'
    );
  });

  it('runs a hypothetical purchase simulation and resets cleanly', async () => {
    const user = userEvent.setup();
    renderOutlook();
    await screen.findByText('Opening balance not set');

    await user.click(screen.getByRole('tab', { name: 'Can I afford this?' }));
    await user.type(screen.getByLabelText('Description'), 'Headphones');
    await user.type(screen.getByLabelText(/Amount \(INR\)/i), '4500.00');
    await user.click(screen.getByRole('button', { name: 'Simulate scenario' }));

    const outcomes = await screen.findAllByText('Fits within the defined financial plan');
    expect(outcomes.length).toBeGreaterThanOrEqual(1);
    expect(mockApi.runScenarioSimulation).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    await waitFor(() => {
      expect(screen.queryByText('Fits within the defined financial plan')).not.toBeInTheDocument();
    });
  });

  it('renders Risk Radar insights with text severity badge and allows dismissal', async () => {
    const user = userEvent.setup();
    renderOutlook();
    await screen.findByText('Opening balance not set');

    await user.click(screen.getByRole('tab', { name: 'Risk radar' }));
    expect(await screen.findByText('Food spending increased')).toBeInTheDocument();
    expect(screen.getByText('Attention')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Dismiss' }));
    await waitFor(() => {
      expect(mockApi.updateRiskInsightState).toHaveBeenCalledWith({
        insightKey: 'drift:cat-food:2026-12',
        status: 'dismissed',
        suppressDays: 30,
      });
    });
  });
});
