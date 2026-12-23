// Public integration interface for the Identity & Account module (Dev-A).
// Dev-B's Express composition root (server/src/app.js) consumes these exports
// without importing private repository or controller files.

export {
  auth,
  createAuthConfig,
  createAuthHandler,
  mountBetterAuth,
  SESSION_EXPIRES_IN_SECONDS,
  SESSION_UPDATE_AGE_SECONDS,
} from './identity.auth.js';

export {
  buildAuthContext,
  createOptionalSession,
  createRequireSession,
  getAuthenticatedUserId,
  getSessionFromHeaders,
  getSessionFromRequest,
  optionalSession,
  requireSession,
} from './identity.session.js';

export {
  SUPPORTED_CURRENCIES,
  SUPPORTED_TIMEZONES,
  accountPreferencesUpdateSchema,
  accountProfileSchema,
} from './identity.schemas.js';

export {
  createIdentityService,
  identityService,
  getAccountProfile,
  updateAccountPreferences,
} from './identity.service.js';

export { createIdentityRouter } from './identity.routes.js';
