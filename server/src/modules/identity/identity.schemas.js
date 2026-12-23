import { z } from 'zod';

export const SUPPORTED_CURRENCIES = ['INR', 'USD', 'EUR', 'GBP'];

export const SUPPORTED_TIMEZONES = [
  'Asia/Kolkata',
  'UTC',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Berlin',
  'Asia/Singapore',
];

function isValidIanaTimezone(value) {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

export const accountPreferencesUpdateSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Name must be at least 2 characters.')
      .max(80, 'Name must be at most 80 characters.')
      .optional(),
    currency: z
      .enum(SUPPORTED_CURRENCIES, {
        errorMap: () => ({
          message: `Currency must be one of: ${SUPPORTED_CURRENCIES.join(', ')}.`,
        }),
      })
      .optional(),
    timezone: z
      .string()
      .trim()
      .min(1, 'Timezone is required.')
      .max(64, 'Timezone identifier is too long.')
      .refine(isValidIanaTimezone, 'Provide a valid IANA timezone identifier.')
      .optional(),
    emailNotificationsEnabled: z.boolean().optional(),
  })
  .strict()
  .refine(
    (payload) =>
      payload.name !== undefined ||
      payload.currency !== undefined ||
      payload.timezone !== undefined ||
      payload.emailNotificationsEnabled !== undefined,
    {
      message: 'Provide at least one field to update.',
    }
  );

export const accountProfileSchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  email: z.string().email(),
  emailVerified: z.boolean(),
  image: z.string().nullable(),
  currency: z.string().length(3),
  timezone: z.string().min(1),
  emailNotificationsEnabled: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
