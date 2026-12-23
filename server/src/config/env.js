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

export const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
    LOG_LEVEL: z
      .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
      .default('info'),
    APP_TIMEZONE: z.string().min(1).default(DEFAULT_TIMEZONE),
    DEFAULT_CURRENCY: z.string().length(3).default(DEFAULT_CURRENCY),
    DATABASE_URL: z
      .string()
      .min(1, 'DATABASE_URL is required.')
      .refine(
        (url) => url.startsWith('postgresql://') || url.startsWith('postgres://'),
        'DATABASE_URL must be a valid PostgreSQL connection string.'
      ),
    BETTER_AUTH_SECRET: z
      .string()
      .min(32, 'BETTER_AUTH_SECRET must be at least 32 characters long.'),
    BETTER_AUTH_URL: z.string().url('BETTER_AUTH_URL must be a valid URL.'),
    CLIENT_ORIGIN: originListSchema,
    TRUSTED_ORIGINS: originListSchema,
    EMAIL_PROVIDER: z.enum(['smtp', 'disabled']).default('disabled'),
    EMAIL_FROM: z
      .string()
      .trim()
      .min(1, 'EMAIL_FROM must not be empty.')
      .default('Smart Expense Manager <no-reply@smartexpense.local>'),
    SMTP_HOST: z.string().trim().min(1).optional(),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
    SMTP_SECURE: z
      .union([z.boolean(), z.enum(['true', 'false'])])
      .transform((value) => value === true || value === 'true')
      .default(false),
    SMTP_USER: z.string().trim().min(1).optional(),
    SMTP_PASS: z.string().min(1).optional(),
    APP_URL: z.string().url('APP_URL must be a valid URL.').optional(),
    EMAIL_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(10).default(3),
    EMAIL_RETRY_BASE_DELAY_MS: z.coerce.number().int().min(100).max(60000).default(1000),
  })
  .superRefine((data, ctx) => {
    if (data.EMAIL_PROVIDER === 'smtp') {
      if (!data.SMTP_HOST) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['SMTP_HOST'],
          message: 'SMTP_HOST is required when EMAIL_PROVIDER is set to "smtp".',
        });
      }
      if (!data.SMTP_USER) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['SMTP_USER'],
          message: 'SMTP_USER is required when EMAIL_PROVIDER is set to "smtp".',
        });
      }
      if (!data.SMTP_PASS) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['SMTP_PASS'],
          message: 'SMTP_PASS is required when EMAIL_PROVIDER is set to "smtp".',
        });
      }
    }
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
