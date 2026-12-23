import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { toNodeHandler } from 'better-auth/node';
import { AUTH_BASE_PATH } from '@smart-expense-manager/contracts';
import { env } from '../../config/env.js';
import { prisma } from '../../lib/prisma.js';

export const SESSION_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const SESSION_UPDATE_AGE_SECONDS = 60 * 60 * 24; // 24 hours

export function createAuthConfig(overrides = {}) {
  return {
    baseURL: env.BETTER_AUTH_URL,
    basePath: AUTH_BASE_PATH,
    secret: env.BETTER_AUTH_SECRET,
    trustedOrigins: env.TRUSTED_ORIGINS,
    database: prismaAdapter(prisma, {
      provider: 'postgresql',
    }),
    emailAndPassword: {
      enabled: true,
      autoSignIn: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
    },
    session: {
      expiresIn: SESSION_EXPIRES_IN_SECONDS,
      updateAge: SESSION_UPDATE_AGE_SECONDS,
    },
    rateLimit: {
      enabled: env.NODE_ENV === 'production',
      window: 60,
      max: 100,
      customRules: {
        '/sign-in/email': { window: 60, max: 5 },
        '/sign-up/email': { window: 60, max: 5 },
      },
    },
    user: {
      additionalFields: {
        currency: {
          type: 'string',
          required: false,
          defaultValue: env.DEFAULT_CURRENCY,
          input: false,
        },
        timezone: {
          type: 'string',
          required: false,
          defaultValue: env.APP_TIMEZONE,
          input: false,
        },
        emailNotificationsEnabled: {
          type: 'boolean',
          required: false,
          defaultValue: true,
          input: false,
        },
      },
    },
    advanced: {
      useSecureCookies: env.NODE_ENV === 'production',
      disableCSRFCheck: false,
      defaultCookieAttributes: {
        httpOnly: true,
        sameSite: 'lax',
      },
    },
    ...overrides,
  };
}

export const auth = betterAuth(createAuthConfig());

/**
 * Returns the Node/Express handler for Better Auth routes (/api/auth/*splat).
 */
export function createAuthHandler(authInstance = auth) {
  return toNodeHandler(authInstance);
}

/**
 * Mounts Better Auth on an Express 5 app at `/api/auth/*splat`.
 * MUST be called before `express.json()` so request streams are not consumed first.
 */
export function mountBetterAuth(app, options = {}) {
  const { authInstance = auth, basePath = AUTH_BASE_PATH, rateLimiter } = options;
  const handler = createAuthHandler(authInstance);
  const routePattern = `${basePath}/*splat`;

  if (rateLimiter) {
    app.all(routePattern, rateLimiter, handler);
  } else {
    app.all(routePattern, handler);
  }

  return handler;
}
