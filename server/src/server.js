import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { prisma } from './lib/prisma.js';
import {
  defaultEmailDeliveryService,
  defaultEmailProvider,
  startEmailDeliveryWorker,
} from './modules/notifications/email/index.js';

const app = createApp();

const emailWorker =
  env.NODE_ENV !== 'test' && defaultEmailProvider.isEnabled
    ? startEmailDeliveryWorker({ emailDeliveryService: defaultEmailDeliveryService })
    : { stop() {} };

const server = app.listen(env.PORT, () => {
  logger.info(
    {
      port: env.PORT,
      env: env.NODE_ENV,
      timezone: env.APP_TIMEZONE,
      emailProvider: defaultEmailProvider.name,
    },
    'Smart Expense Manager API started'
  );
});

async function shutdown(signal) {
  logger.info({ signal }, 'Shutting down server');
  emailWorker.stop();
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
