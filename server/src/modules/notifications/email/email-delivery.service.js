import {
  EMAIL_DELIVERY_STATUSES,
  NOTIFICATION_EMAIL_POLICY,
} from '@smart-expense-manager/contracts';
import { logger as defaultLogger } from '../../../config/logger.js';
import { renderNotificationEmail } from './email.templates.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmailAddress(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  return trimmed.length > 0 && trimmed.length <= 320 && EMAIL_PATTERN.test(trimmed);
}

export function isNotificationEmailEligible(notificationType) {
  return Boolean(NOTIFICATION_EMAIL_POLICY[notificationType]?.emailEligible);
}

export function computeRetryDelayMs(attemptCount, baseDelayMs = 1000) {
  const safeAttempt = Math.max(1, Number(attemptCount) || 1);
  return baseDelayMs * 2 ** (safeAttempt - 1);
}

export function createEmailDeliveryService({
  deliveryRepo,
  emailProvider,
  appUrl = 'http://localhost:5173',
  maxAttempts = 3,
  retryBaseDelayMs = 1000,
  logger = defaultLogger,
  nowFn = () => new Date(),
}) {
  if (!deliveryRepo || !emailProvider) {
    throw new Error('createEmailDeliveryService requires deliveryRepo and emailProvider.');
  }

  let isFlushing = false;

  async function deliverRecord(record) {
    const now = nowFn();
    const user = record.user;
    const recipientEmail = user?.email ?? record.recipientEmail;

    if (user && user.emailNotificationsEnabled === false) {
      const updated = await deliveryRepo.markSkipped({
        id: record.id,
        provider: emailProvider.name,
        reason: 'Email notifications disabled by user preference.',
      });
      logger.info(
        {
          deliveryId: record.id,
          notificationId: record.notificationId,
          notificationType: record.notificationType,
          status: EMAIL_DELIVERY_STATUSES.SKIPPED,
        },
        'Skipped notification email due to user preference'
      );
      return updated;
    }

    if (!isValidEmailAddress(recipientEmail)) {
      const updated = await deliveryRepo.markFailed({
        id: record.id,
        provider: emailProvider.name,
        error: 'Invalid or missing recipient email address.',
        attemptCount: record.attemptCount ?? 0,
        nextRetryAt: null,
        failedAt: now,
      });
      logger.warn(
        {
          deliveryId: record.id,
          notificationId: record.notificationId,
          notificationType: record.notificationType,
          status: EMAIL_DELIVERY_STATUSES.FAILED,
        },
        'Notification email permanently failed: invalid recipient address'
      );
      return updated;
    }

    if (!emailProvider.isEnabled) {
      const updated = await deliveryRepo.markSkipped({
        id: record.id,
        provider: emailProvider.name,
        reason: 'Email provider is disabled in server configuration.',
      });
      logger.info(
        {
          deliveryId: record.id,
          notificationId: record.notificationId,
          notificationType: record.notificationType,
          provider: emailProvider.name,
          status: EMAIL_DELIVERY_STATUSES.SKIPPED,
        },
        'Skipped notification email because email provider is disabled'
      );
      return updated;
    }

    const nextAttempt = (record.attemptCount ?? 0) + 1;
    await deliveryRepo.markProcessing(record.id);

    const rendered = renderNotificationEmail({
      notificationType: record.notificationType,
      payload: record.payload ?? {},
      recipientName: user?.name ?? '',
      appUrl,
    });

    try {
      const result = await emailProvider.send({
        to: recipientEmail.trim(),
        subject: rendered.subject,
        html: rendered.html,
        text: rendered.text,
      });

      if (result.status === EMAIL_DELIVERY_STATUSES.SKIPPED) {
        return deliveryRepo.markSkipped({
          id: record.id,
          provider: result.provider ?? emailProvider.name,
          reason: result.reason ?? 'Skipped by email provider.',
        });
      }

      if (result.status === EMAIL_DELIVERY_STATUSES.SENT) {
        const updated = await deliveryRepo.markSent({
          id: record.id,
          provider: result.provider ?? emailProvider.name,
          providerMessageId: result.providerMessageId ?? null,
          attemptCount: nextAttempt,
          sentAt: nowFn(),
        });
        logger.info(
          {
            deliveryId: record.id,
            notificationId: record.notificationId,
            notificationType: record.notificationType,
            provider: result.provider ?? emailProvider.name,
            status: EMAIL_DELIVERY_STATUSES.SENT,
            attemptCount: nextAttempt,
          },
          'Notification email sent'
        );
        return updated;
      }

      const updated = await deliveryRepo.markAccepted({
        id: record.id,
        provider: result.provider ?? emailProvider.name,
        providerMessageId: result.providerMessageId ?? null,
        attemptCount: nextAttempt,
        acceptedAt: nowFn(),
      });
      logger.info(
        {
          deliveryId: record.id,
          notificationId: record.notificationId,
          notificationType: record.notificationType,
          provider: result.provider ?? emailProvider.name,
          status: EMAIL_DELIVERY_STATUSES.ACCEPTED,
          attemptCount: nextAttempt,
        },
        'Notification email accepted by provider'
      );
      return updated;
    } catch (error) {
      const limit = record.maxAttempts ?? maxAttempts;
      const shouldRetry = Boolean(error?.retryable) && nextAttempt < limit;
      const nextRetryAt = shouldRetry
        ? new Date(now.getTime() + computeRetryDelayMs(nextAttempt, retryBaseDelayMs))
        : null;

      const updated = await deliveryRepo.markFailed({
        id: record.id,
        provider: error?.provider ?? emailProvider.name,
        error: error?.message ?? 'Email delivery failed.',
        attemptCount: nextAttempt,
        nextRetryAt,
        failedAt: now,
      });

      logger.warn(
        {
          deliveryId: record.id,
          notificationId: record.notificationId,
          notificationType: record.notificationType,
          provider: error?.provider ?? emailProvider.name,
          status: EMAIL_DELIVERY_STATUSES.FAILED,
          attemptCount: nextAttempt,
          retryable: shouldRetry,
          nextRetryAt: nextRetryAt ? nextRetryAt.toISOString() : null,
          error: error?.message ?? 'Email delivery failed.',
        },
        shouldRetry
          ? 'Notification email delivery failed temporarily; scheduled retry'
          : 'Notification email delivery failed permanently'
      );

      return updated;
    }
  }

  async function processPendingQueue({ limit = 20 } = {}) {
    if (isFlushing) {
      return { processedCount: 0, skippedConcurrent: true };
    }
    isFlushing = true;
    let processedCount = 0;

    try {
      const readyRecords = await deliveryRepo.findReadyToProcess({
        now: nowFn(),
        limit,
      });

      for (const record of readyRecords) {
        try {
          await deliverRecord(record);
          processedCount += 1;
        } catch (err) {
          logger.error(
            {
              deliveryId: record.id,
              notificationType: record.notificationType,
              error: err?.message ?? String(err),
            },
            'Unexpected error processing email delivery record'
          );
        }
      }

      return { processedCount, skippedConcurrent: false };
    } finally {
      isFlushing = false;
    }
  }

  function scheduleFlush() {
    setImmediate(() => {
      processPendingQueue().catch((err) => {
        logger.error(
          { error: err?.message ?? String(err) },
          'Background email delivery flush failed'
        );
      });
    });
  }

  return {
    /**
     * Persists outbox records for eligible notifications and schedules non-blocking delivery.
     * Never throws so financial operations and in-app notifications are completely isolated.
     */
    async enqueueForNotifications(entries = [], { flushAsync = true } = {}) {
      const eligible = entries.filter((entry) => isNotificationEmailEligible(entry.type));
      if (eligible.length === 0) {
        return { enqueuedCount: 0, skippedIneligibleCount: entries.length };
      }

      try {
        const userCache = new Map();
        const outboxRecords = [];
        const now = nowFn();

        for (const entry of eligible) {
          if (!entry.notificationId) continue;

          let userPref = userCache.get(entry.userId);
          if (userPref === undefined) {
            userPref = await deliveryRepo.getUserEmailPreference(entry.userId);
            userCache.set(entry.userId, userPref ?? null);
          }

          const recipientEmail = userPref?.email ?? '';
          const preferenceDisabled = userPref?.emailNotificationsEnabled === false;
          const validEmail = isValidEmailAddress(recipientEmail);

          let status = EMAIL_DELIVERY_STATUSES.PENDING;
          let lastError = null;
          let failedAt = null;

          if (preferenceDisabled) {
            status = EMAIL_DELIVERY_STATUSES.SKIPPED;
            lastError = 'Email notifications disabled by user preference.';
          } else if (!validEmail) {
            status = EMAIL_DELIVERY_STATUSES.FAILED;
            lastError = 'Invalid or missing recipient email address.';
            failedAt = now;
          } else if (!emailProvider.isEnabled) {
            status = EMAIL_DELIVERY_STATUSES.SKIPPED;
            lastError = 'Email provider is disabled in server configuration.';
          }

          outboxRecords.push({
            notificationId: entry.notificationId,
            userId: entry.userId,
            recipientEmail: validEmail ? recipientEmail.trim() : '',
            dedupeKey: `email:${entry.dedupeKey}`,
            notificationType: entry.type,
            status,
            provider: emailProvider.name,
            providerMessageId: null,
            attemptCount: 0,
            maxAttempts,
            nextRetryAt: null,
            lastError,
            failedAt,
            sentAt: null,
            acceptedAt: null,
            deliveredAt: null,
            payload: entry.payload ?? {},
          });
        }

        const enqueuedCount =
          outboxRecords.length > 0
            ? await deliveryRepo.enqueueManyIgnoreDuplicates(outboxRecords)
            : 0;

        if (
          flushAsync &&
          enqueuedCount > 0 &&
          outboxRecords.some((r) => r.status === EMAIL_DELIVERY_STATUSES.PENDING)
        ) {
          scheduleFlush();
        }

        return {
          enqueuedCount,
          skippedIneligibleCount: entries.length - eligible.length,
        };
      } catch (err) {
        logger.error(
          { error: err?.message ?? String(err) },
          'Failed to enqueue email notifications; in-app notifications remain unaffected'
        );
        return { enqueuedCount: 0, skippedIneligibleCount: entries.length - eligible.length };
      }
    },

    processPendingQueue,
    deliverRecord,
  };
}
