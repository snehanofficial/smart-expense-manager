import 'dotenv/config';
import { z } from 'zod';
import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE } from '@smart-expense-manager/contracts';

const originListSchema = z
  .string()
  .min(1)
  .transform((value) =>
    value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  )
  .refine(
    (origins) =>
      origins.length > 0 &&
      origins.every((origin) => {
        try {
          const url = new URL(origin);
          return url.protocol === 'http:' || url.protocol === 'https:';
        } catch {
          return false;
        }
      }),
    'Origins must be valid comma-separated http(s) URLs.'
  );

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  APP_TIMEZONE: z.string().min(1).default(DEFAULT_TIMEZONE),
  DEFAULT_CURRENCY: z.string().length(3).default(DEFAULT_CURRENCY),
  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL is required.')
    .refine(
      (url) => url.startsWith('postgresql://') || url.startsWith('postgres://'),
      'DATABASE_URL must be a valid PostgreSQL connection string.'
    ),
  BETTER_AUTH_SECRET: z.string().min(32, 'BETTER_AUTH_SECRET must be at least 32 characters long.'),
  BETTER_AUTH_URL: z.string().url('BETTER_AUTH_URL must be a valid URL.'),
  CLIENT_ORIGIN: originListSchema,
  TRUSTED_ORIGINS: originListSchema,
});

export function loadEnv(rawEnv = process.env) {
  const result = envSchema.safeParse(rawEnv);

  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid server environment configuration:\n${issues}`);
  }

  return result.data;
}

export const env = loadEnv();
