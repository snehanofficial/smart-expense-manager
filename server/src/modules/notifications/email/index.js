import { env } from '../../../config/env.js';
import { logger } from '../../../config/logger.js';
import { prisma } from '../../../lib/prisma.js';
import { createPrismaEmailDeliveryRepository } from './email-delivery.repository.js';
import { createEmailDeliveryService } from './email-delivery.service.js';
import { startEmailDeliveryWorker } from './email-delivery.worker.js';
import { createEmailProvider } from './email.provider.js';

export const defaultEmailProvider = createEmailProvider(env);

export const defaultEmailDeliveryService = createEmailDeliveryService({
  deliveryRepo: createPrismaEmailDeliveryRepository(prisma),
  emailProvider: defaultEmailProvider,
  appUrl: env.APP_URL ?? env.CLIENT_ORIGIN[0] ?? 'http://localhost:5173',
  maxAttempts: env.EMAIL_MAX_ATTEMPTS,
  retryBaseDelayMs: env.EMAIL_RETRY_BASE_DELAY_MS,
  logger,
});

export {
  createEmailDeliveryService,
  createEmailProvider,
  createPrismaEmailDeliveryRepository,
  startEmailDeliveryWorker,
};
