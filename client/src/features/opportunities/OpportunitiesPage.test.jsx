import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchSavingOpportunities, updateSavingOpportunity } from './opportunities.api';
import { OpportunitiesPage } from './OpportunitiesPage';

vi.mock('./opportunities.api', () => ({
  fetchSavingOpportunities: vi.fn(),
  updateSavingOpportunity: vi.fn(),
}));

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <OpportunitiesPage />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

const samplePayload = {
  period: '2026-12',
  range: { from: '2026-12-01', to: '2026-12-31' },
  currency: 'INR',
  timezone: 'Asia/Kolkata',
  isCompleteMonth: false,
  summary: {
    totalEstimatedMonthlySavings: '720.00',
    totalEstimatedAnnualSavings: '8640.00',
    opportunityCount: 1,
    dismissedCount: 0,
    savingsGoalOpportunitiesCount: 1,
  },
  metrics: {
    currentMonthExpenseTotal: '2400.00',
    currentMonthIncomeTotal: '20000.00',
    previousMonthIncomeTotal: '20000.00',
    transactionCount: 6,
    hasSufficientHistory: true,
    budgetConfigured: true,
    activeSavingsGoalsCount: 1,
  },
  opportunities: [
    {
      id: '90000000-0000-4000-8000-000000000001',
      opportunityKey: 'pattern:food-delivery:2026-12',
      type: 'REDUCE_FREQUENT_DISCRETIONARY',
      group: 'HIGH_IMPACT',
      title: 'Reduce Food delivery Spending',
      explanation: 'You spent ₹2,400 on food delivery across 6 transactions in 2026-12.',
      suggestedAction: 'Trim food delivery spending by 30%.',
      whyThisRecommendation: 'Repeated discretionary pattern across 6 transactions.',
      categoryId: '11111111-1111-4111-8111-111111111111',
      categoryName: 'Food',
      period: '2026-12',
      currentSpending: '2400.00',
      targetSpending: '1680.00',
      suggestedReductionAmount: '720.00',
      suggestedReductionPercent: 30,
      estimatedMonthlySavings: '720.00',
      estimatedAnnualSavings: '8640.00',
      includedInTotal: true,
      overlapReason: null,
      calculationMethodology: '₹2,400 × 30% = ₹720/month (₹8,640/year).',
      confidence: 'HIGH',
      confidenceLabel: 'High confidence',
      evidenceSummary: '6 transactions totaling ₹2,400.',
      transactionCount: 6,
      previousMonthSpending: '1800.00',
      monthOverMonthChangePercent: '33.33',
      sampleTransactions: [
        {
          id: '10000000-0000-4000-8000-000000000001',
          date: '2026-12-10',
          amount: '400.00',
          description: 'Swiggy dinner',
        },
      ],
      relatedSavingsGoal: {
        id: '66666666-6666-4666-8666-666666666666',
        name: 'Laptop',
        targetAmount: '50000.00',
        savedAmount: '10000.00',
        remainingAmount: '40000.00',
        targetDate: '2027-06-01',
      },
      status: 'SUGGESTED',
      feedback: null,
      tracking: null,
      acceptedAt: null,
      dismissedAt: null,
      achievedAt: null,
    },
  ],
  trackedProgress: [],
};

describe('OpportunitiesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders summary metrics, opportunity card, and opens detailed analysis dialog', async () => {
    fetchSavingOpportunities.mockResolvedValue(samplePayload);
    const user = userEvent.setup();

    renderPage();

    expect(await screen.findByText('Money-Saving Opportunities')).toBeInTheDocument();
    expect(await screen.findByText('Reduce Food delivery Spending')).toBeInTheDocument();
    expect(screen.getAllByText('₹720.00').length).toBeGreaterThan(0);
    expect(screen.getByText('High confidence')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /view analysis/i }));

    expect(await screen.findByText('How this was calculated')).toBeInTheDocument();
    expect(screen.getByText('₹2,400 × 30% = ₹720/month (₹8,640/year).')).toBeInTheDocument();
    expect(screen.getByText('Swiggy dinner')).toBeInTheDocument();
    expect(screen.getByText('Laptop')).toBeInTheDocument();
  });

  it('shows empty state when no opportunities are identified', async () => {
    fetchSavingOpportunities.mockResolvedValue({
      ...samplePayload,
      summary: {
        totalEstimatedMonthlySavings: '0.00',
        totalEstimatedAnnualSavings: '0.00',
        opportunityCount: 0,
        dismissedCount: 0,
        savingsGoalOpportunitiesCount: 0,
      },
      opportunities: [],
    });

    renderPage();

    expect(await screen.findByText('No saving opportunities identified yet')).toBeInTheDocument();
  });

  it('shows error state when loading fails', async () => {
    fetchSavingOpportunities.mockRejectedValue(new Error('Network error'));

    renderPage();

    expect(await screen.findByText('Unable to load saving opportunities')).toBeInTheDocument();
  });

  it('calls update API when user dismisses or marks an opportunity helpful', async () => {
    fetchSavingOpportunities.mockResolvedValue(samplePayload);
    updateSavingOpportunity.mockResolvedValue({
      ...samplePayload.opportunities[0],
      status: 'DISMISSED',
      feedback: 'HELPFUL',
    });
    const user = userEvent.setup();

    renderPage();

    await screen.findByText('Reduce Food delivery Spending');
    await user.click(screen.getByRole('button', { name: /mark as helpful/i }));

    await waitFor(() => {
      expect(updateSavingOpportunity).toHaveBeenCalledWith({
        id: '90000000-0000-4000-8000-000000000001',
        payload: { feedback: 'HELPFUL' },
      });
    });

    await user.click(screen.getByRole('button', { name: /dismiss/i }));
    await waitFor(() => {
      expect(updateSavingOpportunity).toHaveBeenCalledWith({
        id: '90000000-0000-4000-8000-000000000001',
        payload: { status: 'DISMISSED' },
      });
    });
  });
});
