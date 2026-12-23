import { create, isAxiosError } from 'axios';
import { API_PREFIX, ERROR_CODES } from '@smart-expense-manager/contracts';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export const apiClient = create({
  baseURL: `${API_BASE_URL.replace(/\/$/, '')}${API_PREFIX}`,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export function normalizeApiError(error) {
  if (isAxiosError(error)) {
    const serverError = error.response?.data?.error;
    if (serverError && typeof serverError === 'object') {
      return {
        status: error.response?.status ?? 500,
        code: serverError.code ?? ERROR_CODES.INTERNAL_ERROR,
        message: serverError.message ?? 'Something went wrong. Please try again.',
        details: Array.isArray(serverError.details) ? serverError.details : [],
      };
    }

    if (!error.response) {
      return {
        status: 0,
        code: 'NETWORK_ERROR',
        message: 'Unable to reach the server. Check your connection and try again.',
        details: [],
      };
    }

    return {
      status: error.response.status,
      code:
        error.response.status === 401
          ? ERROR_CODES.UNAUTHORIZED
          : error.response.status === 403
            ? ERROR_CODES.FORBIDDEN
            : error.response.status === 404
              ? ERROR_CODES.NOT_FOUND
              : ERROR_CODES.INTERNAL_ERROR,
      message: error.message || 'Request failed. Please try again.',
      details: [],
    };
  }

  return {
    status: 500,
    code: ERROR_CODES.INTERNAL_ERROR,
    message: error instanceof Error ? error.message : 'An unexpected error occurred.',
    details: [],
  };
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(normalizeApiError(error))
);
