import { z } from 'zod';

export const SUPPORTED_CURRENCIES = [
  { code: 'INR', label: 'INR: Indian Rupee (₹)' },
  { code: 'USD', label: 'USD: US Dollar ($)' },
  { code: 'EUR', label: 'EUR: Euro (€)' },
  { code: 'GBP', label: 'GBP: British Pound (£)' },
];

export const SUPPORTED_TIMEZONES = [
  { value: 'Asia/Kolkata', label: 'India Standard Time (Asia/Kolkata)' },
  { value: 'UTC', label: 'Coordinated Universal Time (UTC)' },
  { value: 'America/New_York', label: 'Eastern Time (America/New_York)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (America/Los_Angeles)' },
  { value: 'Europe/London', label: 'London (Europe/London)' },
  { value: 'Europe/Berlin', label: 'Central European Time (Europe/Berlin)' },
  { value: 'Asia/Singapore', label: 'Singapore (Asia/Singapore)' },
];

export const signInSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Enter your name (at least 2 characters).')
      .max(80, 'Name must be at most 80 characters.'),
    email: z.string().trim().email('Enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters.')
      .max(128, 'Password must be at most 128 characters.'),
    confirmPassword: z.string().min(1, 'Confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const accountPreferencesSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(80, 'Name must be at most 80 characters.'),
  currency: z.enum(['INR', 'USD', 'EUR', 'GBP']),
  timezone: z.string().trim().min(1, 'Select a timezone.'),
  emailNotificationsEnabled: z.boolean(),
});
