import { fromNodeHeaders } from 'better-auth/node';
import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { auth } from '../lib/auth.js';
import { AppError } from '../utils/app-error.js';

export async function requireSession(req, _res, next) {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session || !session.user) {
      return next(
        new AppError(
          401,
          ERROR_CODES.UNAUTHORIZED,
          'Authentication is required to access this resource.'
        )
      );
    }

    req.session = session.session;
    req.user = session.user;
    req.auth = {
      userId: session.user.id,
      user: session.user,
      session: session.session,
    };
    return next();
  } catch (error) {
    return next(error);
  }
}
