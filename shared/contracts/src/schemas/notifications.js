import { z } from 'zod';
import { NOTIFICATION_SCOPE_VALUES, NOTIFICATION_TYPE_VALUES } from '../constants/index.js';
import { isoTimestampSchema, monthKeySchema, paginationQuerySchema, uuidSchema } from './common.js';

export const notificationTypeSchema = z.enum(NOTIFICATION_TYPE_VALUES);
export const notificationScopeSchema = z.enum(NOTIFICATION_SCOPE_VALUES);

export const notificationParamsSchema = z.object({
  id: uuidSchema,
});

export const notificationListQuerySchema = paginationQuerySchema.extend({
  unreadOnly: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
});

export const notificationSchema = z.object({
  id: uuidSchema,
  userId: z.string(),
  type: notificationTypeSchema,
  scope: notificationScopeSchema,
  budgetPeriod: monthKeySchema,
  categoryId: uuidSchema.nullable(),
  categoryName: z.string().nullable().optional(),
  message: z.string(),
  isRead: z.boolean(),
  createdAt: isoTimestampSchema,
});
