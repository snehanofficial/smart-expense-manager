import { fromNodeHeaders } from 'better-auth/node';
import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { auth as defaultAuth } from './identity.auth.js';

/**
 * Resolves the Better Auth session from raw Node/Express request headers.
 * Returns null when no valid session exists.
 */
export async function getSessionFromHeaders(headers, authInstance = defaultAuth) {
  const session = await authInstance.api.getSession({
    headers: fromNodeHeaders(headers),
  });

  if (!session || !session.user) {
    return null;
  }

  return session;
}

/**
 * Resolves the Better Auth session from an Express request.
 */
export async function getSessionFromRequest(req, authInstance = defaultAuth) {
  return getSessionFromHeaders(req.headers, authInstance);
}

/**
 * Builds the normalized authenticated context attached to protected requests.
 */
export function buildAuthContext(session) {
  return {
    userId: session.user.id,
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      emailVerified: Boolean(session.user.emailVerified),
      image: session.user.image ?? null,
      currency: session.user.currency ?? 'INR',
      timezone: session.user.timezone ?? 'Asia/Kolkata',
    },
    session: session.session,
  };
}

/**
 * Reads the verified authenticated user ID from a request populated by `requireSession`.
 * Throws 401 if missing. Never trusts client-supplied user IDs.
 */
export function getAuthenticatedUserId(req) {
  const userId = req.auth?.userId ?? req.user?.id;
  if (!userId) {
    throw new AppError(
      401,
      ERROR_CODES.UNAUTHORIZED,
      'Authentication is required to access this resource.'
    );
  }
  return userId;
}

/**
 * Creates Express middleware requiring a valid Better Auth session.
 * Populates `req.session`, `req.user`, and `req.auth`.
 */
export function createRequireSession(authInstance = defaultAuth) {
  return async function requireSession(req, _res, next) {
    try {
      const session = await getSessionFromRequest(req, authInstance);

      if (!session) {
        return next(
          new AppError(
            401,
            ERROR_CODES.UNAUTHORIZED,
            'Authentication is required to access this resource.'
          )
        );
      }

      const authContext = buildAuthContext(session);
      req.session = authContext.session;
      req.user = session.user;
      req.auth = authContext;
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

/**
 * Creates Express middleware that attaches session context when present
 * without rejecting unauthenticated requests.
 */
export function createOptionalSession(authInstance = defaultAuth) {
  return async function optionalSession(req, _res, next) {
    try {
      const session = await getSessionFromRequest(req, authInstance);
      if (session) {
        const authContext = buildAuthContext(session);
        req.session = authContext.session;
        req.user = session.user;
        req.auth = authContext;
      } else {
        req.session = null;
        req.user = null;
        req.auth = null;
      }
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export const requireSession = createRequireSession();
export const optionalSession = createOptionalSession();
