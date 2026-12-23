import { apiClient } from '@/lib/api-client';

export async function fetchBudgetSummary(month) {
  const response = await apiClient.get('/budgets', {
    params: month ? { month } : undefined,
  });
  return response.data?.data;
}

export async function upsertMonthlyBudget({ month, amount, categoryBudgets }) {
  const body = { amount };
  if (Array.isArray(categoryBudgets)) {
    body.categoryBudgets = categoryBudgets;
  }
  const response = await apiClient.put(`/budgets/${month}`, body);
  return response.data?.data;
}

export async function upsertCategoryBudget({ month, categoryId, amount }) {
  const response = await apiClient.put(`/budgets/${month}/categories/${categoryId}`, {
    amount,
  });
  return response.data?.data;
}

export async function deleteCategoryBudget({ month, categoryId }) {
  await apiClient.delete(`/budgets/${month}/categories/${categoryId}`);
}
