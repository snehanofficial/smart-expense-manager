import { logger } from '../../../config/logger.js';

const DEFAULT_INTERVAL_MS = 30000;

/**
 * Minimal in-process retry poller for pending/retryable email delivery outbox rows.
 */
export function startEmailDeliveryWorker({
  emailDeliveryService,
  intervalMs = DEFAULT_INTERVAL_MS,
}) {
  if (!emailDeliveryService) {
    return { stop() {} };
  }

  const timer = setInterval(() => {
    emailDeliveryService.processPendingQueue().catch((err) => {
      logger.error(
        { error: err?.message ?? String(err) },
        'Email delivery retry worker cycle failed'
      );
    });
  }, intervalMs);

  // Do not keep Node.js process alive purely for the timer during graceful shutdown.
  if (typeof timer.unref === 'function') {
    timer.unref();
  }

  return {
    stop() {
      clearInterval(timer);
    },
  };
}
