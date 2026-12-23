import { ERROR_CODES } from '@smart-expense-manager/contracts';

export class AppError extends Error {
  constructor(statusCode, code = ERROR_CODES.INTERNAL_ERROR, message, details = []) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}
