import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../utils/app-error.js';

export function validate(schemas = {}) {
  return (req, _res, next) => {
    const targets = ['params', 'query', 'body'];
    const details = [];

    for (const target of targets) {
      const schema = schemas[target];
      if (!schema) continue;

      const parsed = schema.safeParse(req[target]);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          details.push({
            field: issue.path.length > 0 ? `${target}.${issue.path.join('.')}` : target,
            message: issue.message,
            code: issue.code,
          });
        }
      } else {
        req.validated = req.validated ?? {};
        req.validated[target] = parsed.data;
      }
    }

    if (details.length > 0) {
      return next(
        new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'The request contains invalid data.',
          details
        )
      );
    }

    return next();
  };
}
