import { Router } from 'express';
import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { createIdentityController } from './identity.controller.js';
import { accountPreferencesUpdateSchema } from './identity.schemas.js';
import { identityService } from './identity.service.js';
import { requireSession as defaultRequireSession } from './identity.session.js';

function validateBody(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(
        new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'The request contains invalid data.',
          result.error.issues.map((issue) => ({
            field: issue.path.join('.') || 'body',
            message: issue.message,
          }))
        )
      );
    }
    req.body = result.data;
    return next();
  };
}

/**
 * Creates the Express router for application-owned account profile & preferences.
 * Intended to be mounted by Dev-B at `/api/v1/account`.
 * Does NOT duplicate Better Auth endpoints under `/api/auth/*`.
 */
export function createIdentityRouter(options = {}) {
  const { requireSessionMiddleware = defaultRequireSession, service = identityService } = options;

  const controller = createIdentityController(service);
  const router = Router();

  router.use(requireSessionMiddleware);
  router.get('/', controller.getProfile);
  router.patch('/', validateBody(accountPreferencesUpdateSchema), controller.updatePreferences);

  return router;
}
