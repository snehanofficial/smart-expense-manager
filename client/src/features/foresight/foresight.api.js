import { apiClient } from '@/lib/api-client';
import {
  analyzeRisksLocal,
  calculateProjectionLocal,
  listObligationsLocal,
  saveForesightSettingsLocal,
  saveObligationsLocal,
  simulateScenarioLocal,
} from '@/offline/repositories/foresight-repository';

function isNetworkFailure(error) {
  return !error?.response && (typeof navigator === 'undefined' || !navigator.onLine || error?.code === 'ERR_NETWORK');
}

export async function fetchProjection({ userId, currency, horizonDays = 30, historyDays = 28 } = {}) {
  try {
    const response = await apiClient.get('/foresight/projection', {
      params: { horizonDays, historyDays },
    });
    const data = response.data.data;
    if (userId && data?.settings) {
      saveForesightSettingsLocal(userId, data.settings).catch(() => {});
    }
    return data;
  } catch (error) {
    if (userId && isNetworkFailure(error)) {
      return calculateProjectionLocal({ userId, currency, horizonDays, historyDays });
    }
    throw error;
  }
}

export async function fetchObligations({ userId } = {}) {
  try {
    const response = await apiClient.get('/foresight/obligations');
    const data = response.data.data;
    if (userId && Array.isArray(data)) {
      saveObligationsLocal(userId, data).catch(() => {});
    }
    return data;
  } catch (error) {
    if (userId && isNetworkFailure(error)) {
      return listObligationsLocal(userId);
    }
    throw error;
  }
}

export async function updateForesightSettings(payload) {
  const response = await apiClient.put('/foresight/settings', payload);
  return response.data.data;
}

export async function createObligation(payload) {
  const response = await apiClient.post('/foresight/obligations', payload);
  return response.data.data;
}

export async function updateObligation(id, payload) {
  const response = await apiClient.patch(`/foresight/obligations/${id}`, payload);
  return response.data.data;
}

export async function deleteObligation(id) {
  const response = await apiClient.delete(`/foresight/obligations/${id}`);
  return response.data.data;
}

export async function runScenarioSimulation({ userId, currency, scenario }) {
  try {
    const response = await apiClient.post('/foresight/simulate', scenario);
    return response.data.data;
  } catch (error) {
    if (userId && isNetworkFailure(error)) {
      return simulateScenarioLocal({ userId, currency, scenario });
    }
    throw error;
  }
}

export async function fetchRiskRadar({ userId, currency, asOfDate, includeDismissed = false } = {}) {
  try {
    const response = await apiClient.get('/foresight/risk-radar', {
      params: { ...(asOfDate ? { asOfDate } : {}), includeDismissed },
    });
    return response.data.data;
  } catch (error) {
    if (userId && isNetworkFailure(error)) {
      return analyzeRisksLocal({ userId, currency, asOfDate });
    }
    throw error;
  }
}

export async function updateRiskInsightState(payload) {
  const response = await apiClient.post('/foresight/risk-radar/state', payload);
  return response.data.data;
}
