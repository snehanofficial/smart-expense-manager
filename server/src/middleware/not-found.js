import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../utils/app-error.js';

export function notFoundHandler(req, _res, next) {
  next(
    new AppError(404, ERROR_CODES.NOT_FOUND, `Route not found: ${req.method} ${req.originalUrl}`)
  );
}
