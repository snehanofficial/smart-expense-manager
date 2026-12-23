import { apiClient } from '@/lib/api-client';
import { buildCleanParams } from './transaction-utils';

export async function fetchCategories(type) {
  const response = await apiClient.get('/categories', {
    params: buildCleanParams({ type }),
  });
  return response.data?.data ?? [];
}

export async function fetchExpenses(query = {}) {
  const response = await apiClient.get('/expenses', {
    params: buildCleanParams(query),
  });
  return {
    items: response.data?.data ?? [],
    meta: response.data?.meta ?? { page: 1, limit: 20, total: 0, totalPages: 0 },
  };
}

export async function fetchExpenseById(id) {
  const response = await apiClient.get(`/expenses/${id}`);
  return response.data?.data;
}

export async function createExpense(payload) {
  const response = await apiClient.post('/expenses', payload);
  return response.data?.data;
}

export async function updateExpense({ id, data }) {
  const response = await apiClient.patch(`/expenses/${id}`, data);
  return response.data?.data;
}

export async function deleteExpense(id) {
  await apiClient.delete(`/expenses/${id}`);
}

export async function fetchIncome(query = {}) {
  const response = await apiClient.get('/income', {
    params: buildCleanParams(query),
  });
  return {
    items: response.data?.data ?? [],
    meta: response.data?.meta ?? { page: 1, limit: 20, total: 0, totalPages: 0 },
  };
}

export async function fetchIncomeById(id) {
  const response = await apiClient.get(`/income/${id}`);
  return response.data?.data;
}

export async function createIncome(payload) {
  const response = await apiClient.post('/income', payload);
  return response.data?.data;
}

export async function updateIncome({ id, data }) {
  const response = await apiClient.patch(`/income/${id}`, data);
  return response.data?.data;
}

export async function deleteIncome(id) {
  await apiClient.delete(`/income/${id}`);
}
