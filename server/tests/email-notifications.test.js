import { describe, expect, it, vi } from 'vitest';
import {
  EMAIL_DELIVERY_STATUSES,
  NOTIFICATION_EMAIL_POLICY,
  NOTIFICATION_PRIORITIES,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
} from '@smart-expense-manager/contracts';
import {
  EmailProviderError,
  createDisabledEmailProvider,
  createSmtpEmailProvider,
} from '../src/modules/notifications/email/email.provider.js';
import {
  escapeHtml,
  renderNotificationEmail,
} from '../src/modules/notifications/email/email.templates.js';
import { createEmailDeliveryService } from '../src/modules/notifications/email/email-delivery.service.js';
import { createNotificationsService } from '../src/modules/notifications/notifications.service.js';

function createSilentLogger() {
  return {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  };
}

function createInMemoryDeliveryRepo(usersMap = new Map()) {
  const rows = [];
  let seq = 1;

  return {
    rows,
    async getUserEmailPreference(userId) {
      return usersMap.get(userId) ?? null;
    },
    async enqueueManyIgnoreDuplicates(records) {
      let created = 0;
      for (const rec of records) {
        const duplicate = rows.some(
          (row) => row.dedupeKey === rec.dedupeKey || row.notificationId === rec.notificationId
        );
        if (!duplicate) {
          rows.push({
            id: `deliv-${seq++}`,
            ...rec,
            user: usersMap.get(rec.userId) ?? null,
            createdAt: new Date('2026-12-23T06:00:00.000Z'),
            updatedAt: new Date('2026-12-23T06:00:00.000Z'),
          });
          created += 1;
        }
      }
      return created;
    },
    async findReadyToProcess({ now = new Date(), limit = 20 }) {
      return rows
        .filter((r) => {
          if (r.status === EMAIL_DELIVERY_STATUSES.PENDING) {
            return !r.nextRetryAt || r.nextRetryAt.getTime() <= now.getTime();
          }
          if (r.status === EMAIL_DELIVERY_STATUSES.FAILED && r.nextRetryAt) {
            return r.nextRetryAt.getTime() <= now.getTime();
          }
          return false;
        })
        .slice(0, limit);
    },
    async markProcessing(id) {
      const row = rows.find((r) => r.id === id);
      if (row) row.status = EMAIL_DELIVERY_STATUSES.PROCESSING;
      return row;
    },
    async markAccepted({ id, provider, providerMessageId, attemptCount, acceptedAt }) {
      const row = rows.find((r) => r.id === id);
      Object.assign(row, {
        status: EMAIL_DELIVERY_STATUSES.ACCEPTED,
        provider,
        providerMessageId,
        attemptCount,
        acceptedAt,
        nextRetryAt: null,
        lastError: null,
      });
      return row;
    },
    async markSent({ id, provider, providerMessageId, attemptCount, sentAt }) {
      const row = rows.find((r) => r.id === id);
      Object.assign(row, {
        status: EMAIL_DELIVERY_STATUSES.SENT,
        provider,
        providerMessageId,
        attemptCount,
        sentAt,
        nextRetryAt: null,
        lastError: null,
      });
      return row;
    },
    async markSkipped({ id, provider, reason }) {
      const row = rows.find((r) => r.id === id);
      Object.assign(row, {
        status: EMAIL_DELIVERY_STATUSES.SKIPPED,
        provider,
        lastError: reason,
        nextRetryAt: null,
      });
      return row;
    },
    async markFailed({ id, provider, error, attemptCount, nextRetryAt, failedAt }) {
      const row = rows.find((r) => r.id === id);
      Object.assign(row, {
        status: EMAIL_DELIVERY_STATUSES.FAILED,
        provider,
        attemptCount,
        lastError: error,
        nextRetryAt,
        failedAt,
      });
      return row;
    },
  };
}

describe('notification email classification policy', () => {
  it('classifies critical and important alerts as email-eligible and informational as in-app only', () => {
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.BUDGET_EXCEEDED]).toEqual({
      priority: NOTIFICATION_PRIORITIES.CRITICAL,
      emailEligible: true,
    });
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.BUDGET_90].emailEligible).toBe(true);
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.BUDGET_80].emailEligible).toBe(true);
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_PROGRESS_25].emailEligible).toBe(true);
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_PROGRESS_50].emailEligible).toBe(true);
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_PROGRESS_75].emailEligible).toBe(true);
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_PROGRESS_100]).toEqual({
      priority: NOTIFICATION_PRIORITIES.CRITICAL,
      emailEligible: true,
    });
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET].emailEligible).toBe(
      true
    );
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_OVERDUE]).toEqual({
      priority: NOTIFICATION_PRIORITIES.CRITICAL,
      emailEligible: true,
    });

    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_CREATED]).toEqual({
      priority: NOTIFICATION_PRIORITIES.INFORMATIONAL,
      emailEligible: false,
    });
    expect(NOTIFICATION_EMAIL_POLICY[NOTIFICATION_TYPES.GOAL_CONTRIBUTION_RECORDED]).toEqual({
      priority: NOTIFICATION_PRIORITIES.INFORMATIONAL,
      emailEligible: false,
    });
  });
});

describe('email templates & escaping', () => {
  it('escapes untrusted HTML content safely', () => {
    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
    );
  });

  it('renders budget 80%, 90%, and exceeded emails with exact data and no amounts in subject', () => {
    const email80 = renderNotificationEmail({
      notificationType: NOTIFICATION_TYPES.BUDGET_80,
      payload: {
        scope: NOTIFICATION_SCOPES.CATEGORY,
        categoryName: 'Food',
        budgetPeriod: '2026-12',
        limit: '5000.00',
        spent: '4000.00',
        currency: 'INR',
      },
      recipientName: 'Asha',
      appUrl: 'https://app.example.com',
    });

    expect(email80.subject).toBe('Your Food Budget Has Reached 80%');
    expect(email80.subject).not.toContain('₹');
    expect(email80.text).toContain('₹5,000');
    expect(email80.text).toContain('₹4,000');
    expect(email80.text).toContain('₹1,000');
    expect(email80.html).toContain('https://app.example.com/budgets');

    const email90 = renderNotificationEmail({
      notificationType: NOTIFICATION_TYPES.BUDGET_90,
      payload: {
        scope: NOTIFICATION_SCOPES.CATEGORY,
        categoryName: 'Food',
        budgetPeriod: '2026-12',
        limit: '5000.00',
        spent: '4500.00',
        currency: 'INR',
      },
    });
    expect(email90.subject).toBe('Your Food Budget Is Almost Used Up');
    expect(email90.text).toContain('₹500');

    const emailExceeded = renderNotificationEmail({
      notificationType: NOTIFICATION_TYPES.BUDGET_EXCEEDED,
      payload: {
        scope: NOTIFICATION_SCOPES.CATEGORY,
        categoryName: 'Food',
        budgetPeriod: '2026-12',
        limit: '5000.00',
        spent: '5300.00',
        currency: 'INR',
      },
    });
    expect(emailExceeded.subject).toBe('Your Food Budget Has Been Exceeded');
    expect(emailExceeded.text).toContain('Exceeded by: ₹300');
  });

  it('renders savings goal milestone, upcoming, and overdue templates safely', () => {
    const milestone = renderNotificationEmail({
      notificationType: NOTIFICATION_TYPES.GOAL_PROGRESS_50,
      payload: {
        goalId: 'goal-1',
        goalName: 'Laptop <b>Pro</b>',
        percent: 50,
        targetAmount: '30000.00',
        savedAmount: '15000.00',
        remainingAmount: '15000.00',
        currency: 'INR',
      },
      appUrl: 'https://app.example.com',
    });

    expect(milestone.subject).toBe('Congratulations! Your Savings Goal Reached 50%');
    expect(milestone.html).toContain('Laptop &lt;b&gt;Pro&lt;/b&gt;');
    expect(milestone.html).not.toContain('<b>Pro</b>');
    expect(milestone.html).toContain('https://app.example.com/savings-goals/goal-1');

    const upcoming = renderNotificationEmail({
      notificationType: NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET,
      payload: {
        goalId: 'goal-1',
        goalName: 'Emergency Fund',
        targetDate: '2026-12-28',
        daysRemaining: 5,
        targetAmount: '20000.00',
        savedAmount: '12000.00',
        remainingAmount: '8000.00',
        currency: 'INR',
      },
    });
    expect(upcoming.subject).toBe('Upcoming Deadline for Your Savings Goal');
    expect(upcoming.text).toContain('5 days');

    const overdue = renderNotificationEmail({
      notificationType: NOTIFICATION_TYPES.GOAL_OVERDUE,
      payload: {
        goalId: 'goal-1',
        goalName: 'Travel Fund',
        targetDate: '2026-12-20',
        targetAmount: '10000.00',
        savedAmount: '4000.00',
        remainingAmount: '6000.00',
        currency: 'INR',
      },
    });
    expect(overdue.subject).toBe('Your Savings Goal Target Date Has Passed');
    expect(overdue.text).toContain('₹6,000');
  });
});

describe('email providers', () => {
  it('disabled provider explicitly reports SKIPPED', async () => {
    const provider = createDisabledEmailProvider();
    expect(provider.isEnabled).toBe(false);
    const result = await provider.send({
      to: 'asha@example.com',
      subject: 'Test',
      html: '<p>Test</p>',
      text: 'Test',
    });
    expect(result.status).toBe(EMAIL_DELIVERY_STATUSES.SKIPPED);
  });

  it('smtp provider distinguishes SENT, retryable failures, and permanent failures', async () => {
    const sendMail = vi.fn(async () => ({
      messageId: '<msg-123@smtp.gmail.com>',
      accepted: ['asha@example.com'],
      rejected: [],
    }));
    const smtp = createSmtpEmailProvider({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      user: 'sender@gmail.com',
      pass: 'app-password',
      from: 'Smart Expense Manager <sender@gmail.com>',
      createTransport: () => ({ sendMail }),
    });
    const okRes = await smtp.send({
      to: 'asha@example.com',
      subject: 'Alert',
      html: '<p>Alert</p>',
      text: 'Alert',
    });
    expect(okRes).toEqual({
      status: EMAIL_DELIVERY_STATUSES.SENT,
      provider: 'smtp',
      providerMessageId: '<msg-123@smtp.gmail.com>',
    });

    const tempErr = Object.assign(new Error('Too many connections'), { responseCode: 421 });
    const tempSmtp = createSmtpEmailProvider({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      user: 'sender@gmail.com',
      pass: 'app-password',
      from: 'Smart Expense Manager <sender@gmail.com>',
      createTransport: () => ({ sendMail: vi.fn(async () => Promise.reject(tempErr)) }),
    });
    await expect(
      tempSmtp.send({ to: 'a@b.com', subject: 's', html: 'h', text: 't' })
    ).rejects.toMatchObject({ retryable: true, statusCode: 421 });

    const authErr = Object.assign(new Error('Invalid login'), { code: 'EAUTH', responseCode: 535 });
    const permSmtp = createSmtpEmailProvider({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      user: 'sender@gmail.com',
      pass: 'bad-password',
      from: 'Smart Expense Manager <sender@gmail.com>',
      createTransport: () => ({ sendMail: vi.fn(async () => Promise.reject(authErr)) }),
    });
    await expect(
      permSmtp.send({ to: 'a@b.com', subject: 's', html: 'h', text: 't' })
    ).rejects.toMatchObject({ retryable: false, statusCode: 535 });

    const rejectedSmtp = createSmtpEmailProvider({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      user: 'sender@gmail.com',
      pass: 'app-password',
      from: 'Smart Expense Manager <sender@gmail.com>',
      createTransport: () => ({
        sendMail: vi.fn(async () => ({
          accepted: [],
          rejected: ['bad@example.com'],
        })),
      }),
    });
    await expect(
      rejectedSmtp.send({ to: 'bad@example.com', subject: 's', html: 'h', text: 't' })
    ).rejects.toMatchObject({ retryable: false, code: 'EENVELOPE' });
  });
});

describe('email delivery service reliability & isolation', () => {
  const userEnabled = {
    id: 'user_a',
    name: 'Asha',
    email: 'asha@example.com',
    emailNotificationsEnabled: true,
  };
  const userDisabled = {
    id: 'user_b',
    name: 'Rohan',
    email: 'rohan@example.com',
    emailNotificationsEnabled: false,
  };
  const userInvalidEmail = {
    id: 'user_c',
    name: 'Invalid',
    email: 'not-an-email',
    emailNotificationsEnabled: true,
  };

  it('delivers important notifications, skips informational, and deduplicates duplicates', async () => {
    const users = new Map([['user_a', userEnabled]]);
    const repo = createInMemoryDeliveryRepo(users);
    const send = vi.fn(async () => ({
      status: EMAIL_DELIVERY_STATUSES.SENT,
      provider: 'smtp',
      providerMessageId: '<msg-1@smtp.gmail.com>',
    }));
    const service = createEmailDeliveryService({
      deliveryRepo: repo,
      emailProvider: { name: 'smtp', isEnabled: true, send },
      logger: createSilentLogger(),
    });

    await service.enqueueForNotifications(
      [
        {
          notificationId: 'n1',
          userId: 'user_a',
          type: NOTIFICATION_TYPES.GOAL_CREATED,
          dedupeKey: 'goal:1:created',
          payload: {},
        },
        {
          notificationId: 'n2',
          userId: 'user_a',
          type: NOTIFICATION_TYPES.BUDGET_80,
          dedupeKey: 'user_a:2026-12:OVERALL:OVERALL:BUDGET_80',
          payload: {
            scope: NOTIFICATION_SCOPES.OVERALL,
            budgetPeriod: '2026-12',
            limit: '10000.00',
            spent: '8000.00',
            currency: 'INR',
          },
        },
        // Duplicate of n2
        {
          notificationId: 'n2',
          userId: 'user_a',
          type: NOTIFICATION_TYPES.BUDGET_80,
          dedupeKey: 'user_a:2026-12:OVERALL:OVERALL:BUDGET_80',
          payload: {},
        },
      ],
      { flushAsync: false }
    );

    expect(repo.rows).toHaveLength(1);
    await service.processPendingQueue();
    expect(send).toHaveBeenCalledTimes(1);
    expect(repo.rows[0].status).toBe(EMAIL_DELIVERY_STATUSES.SENT);
    expect(repo.rows[0].recipientEmail).toBe('asha@example.com');
  });

  it('skips email when user disabled email notifications preference', async () => {
    const users = new Map([['user_b', userDisabled]]);
    const repo = createInMemoryDeliveryRepo(users);
    const send = vi.fn();
    const service = createEmailDeliveryService({
      deliveryRepo: repo,
      emailProvider: { name: 'resend', isEnabled: true, send },
      logger: createSilentLogger(),
    });

    await service.enqueueForNotifications(
      [
        {
          notificationId: 'n3',
          userId: 'user_b',
          type: NOTIFICATION_TYPES.BUDGET_EXCEEDED,
          dedupeKey: 'user_b:2026-12:OVERALL:OVERALL:BUDGET_EXCEEDED',
          payload: { limit: '5000.00', spent: '6000.00', currency: 'INR' },
        },
      ],
      { flushAsync: false }
    );

    await service.processPendingQueue();
    expect(send).not.toHaveBeenCalled();
    expect(repo.rows[0].status).toBe(EMAIL_DELIVERY_STATUSES.SKIPPED);
  });

  it('fails permanently on invalid email address without retrying', async () => {
    const users = new Map([['user_c', userInvalidEmail]]);
    const repo = createInMemoryDeliveryRepo(users);
    const send = vi.fn();
    const service = createEmailDeliveryService({
      deliveryRepo: repo,
      emailProvider: { name: 'resend', isEnabled: true, send },
      logger: createSilentLogger(),
    });

    await service.enqueueForNotifications(
      [
        {
          notificationId: 'n4',
          userId: 'user_c',
          type: NOTIFICATION_TYPES.BUDGET_90,
          dedupeKey: 'user_c:2026-12:OVERALL:OVERALL:BUDGET_90',
          payload: { limit: '5000.00', spent: '4500.00', currency: 'INR' },
        },
      ],
      { flushAsync: false }
    );

    expect(repo.rows[0].status).toBe(EMAIL_DELIVERY_STATUSES.FAILED);
    expect(repo.rows[0].nextRetryAt).toBeNull();
    expect(send).not.toHaveBeenCalled();
  });

  it('retries temporary failures with backoff and stops on permanent failure or max attempts', async () => {
    const baseTime = new Date('2026-12-23T06:00:00.000Z');
    let currentTime = baseTime;
    const users = new Map([['user_a', userEnabled]]);
    const repo = createInMemoryDeliveryRepo(users);

    const send = vi
      .fn()
      .mockRejectedValueOnce(new EmailProviderError('Temporary 503', { retryable: true }))
      .mockRejectedValueOnce(new EmailProviderError('Permanent 400', { retryable: false }));

    const service = createEmailDeliveryService({
      deliveryRepo: repo,
      emailProvider: { name: 'resend', isEnabled: true, send },
      maxAttempts: 3,
      retryBaseDelayMs: 1000,
      logger: createSilentLogger(),
      nowFn: () => currentTime,
    });

    await service.enqueueForNotifications(
      [
        {
          notificationId: 'n5',
          userId: 'user_a',
          type: NOTIFICATION_TYPES.BUDGET_EXCEEDED,
          dedupeKey: 'user_a:2026-12:OVERALL:OVERALL:BUDGET_EXCEEDED',
          payload: { limit: '5000.00', spent: '5500.00', currency: 'INR' },
        },
      ],
      { flushAsync: false }
    );

    // Attempt 1: temporary failure -> scheduled retry
    await service.processPendingQueue();
    expect(repo.rows[0].status).toBe(EMAIL_DELIVERY_STATUSES.FAILED);
    expect(repo.rows[0].attemptCount).toBe(1);
    expect(repo.rows[0].nextRetryAt).toEqual(new Date(baseTime.getTime() + 1000));

    // Before nextRetryAt: should not re-attempt
    await service.processPendingQueue();
    expect(send).toHaveBeenCalledTimes(1);

    // After nextRetryAt: attempt 2 permanent failure -> no further retry
    currentTime = new Date(baseTime.getTime() + 1500);
    await service.processPendingQueue();
    expect(send).toHaveBeenCalledTimes(2);
    expect(repo.rows[0].attemptCount).toBe(2);
    expect(repo.rows[0].nextRetryAt).toBeNull();
  });

  it('keeps in-app notification creation intact even if email enqueue fails', async () => {
    const store = [];
    const notificationRepo = {
      async createManyIgnoreDuplicates(records) {
        let count = 0;
        for (const r of records) {
          if (!store.some((s) => s.dedupeKey === r.dedupeKey)) {
            store.push({ id: `n-${store.length + 1}`, ...r });
            count += 1;
          }
        }
        return count;
      },
      async findByDedupeKeys(keys) {
        return store.filter((s) => keys.includes(s.dedupeKey));
      },
      async deleteStaleForMonth() {
        return 0;
      },
    };
    const budgetSnapshotReader = {
      async getBudgetSnapshotForMonth() {
        return {
          month: '2026-12',
          currency: 'INR',
          overallLimit: '5000.00',
          totalSpent: '4100.00',
          categories: [],
        };
      },
    };
    const failingEmailService = {
      enqueueForNotifications: vi.fn(async () => {
        throw new Error('Email outage');
      }),
    };

    const service = createNotificationsService({
      notificationRepo,
      budgetSnapshotReader,
      emailDeliveryService: failingEmailService,
    });

    const result = await service.recalculateForFinancialChange({
      userId: 'user_a',
      affectedMonths: ['2026-12'],
    });

    expect(result.createdCount).toBe(1);
    expect(store).toHaveLength(1);
    expect(store[0].type).toBe(NOTIFICATION_TYPES.BUDGET_80);
    expect(failingEmailService.enqueueForNotifications).toHaveBeenCalledTimes(1);
  });
});
