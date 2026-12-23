import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { env } from '../config/env.js';
import { logger } from '../config/logger.js';
import { AppError } from '../utils/app-error.js';

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details ?? [],
      },
    });
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        code: ERROR_CODES.VALIDATION_ERROR,
        message: 'Invalid JSON request body.',
        details: [],
      },
    });
  }

  if (err?.code === 'LIMIT_FILE_SIZE' || err?.status === 413) {
    return res.status(413).json({
      error: {
        code: ERROR_CODES.VALIDATION_ERROR,
        message: 'Request payload is too large.',
        details: [],
      },
    });
  }

  logger.error(
    {
      err: {
        name: err?.name,
        message: err?.message,
        code: err?.code,
      },
      method: req.method,
      url: req.originalUrl,
    },
    'Unhandled server error'
  );

  const isProd = env.NODE_ENV === 'production';

  return res.status(500).json({
    error: {
      code: ERROR_CODES.INTERNAL_ERROR,
      message: isProd ? 'An unexpected server error occurred.' : err?.message || 'Internal error.',
      details: [],
    },
  });
}
