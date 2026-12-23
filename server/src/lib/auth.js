import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { env } from '../config/env.js';
import { prisma } from './prisma.js';

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  basePath: '/api/auth',
  secret: env.BETTER_AUTH_SECRET,
  trustedOrigins: env.TRUSTED_ORIGINS,
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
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
  },
});
