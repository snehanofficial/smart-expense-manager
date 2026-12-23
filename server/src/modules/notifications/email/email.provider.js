import { createTransport as defaultCreateTransport } from 'nodemailer';
import { EMAIL_DELIVERY_STATUSES } from '@smart-expense-manager/contracts';

const RETRYABLE_ERROR_CODES = new Set([
  'ETIMEDOUT',
  'ECONNECTION',
  'ECONNRESET',
  'ESOCKET',
  'EDNS',
  'EAI_AGAIN',
  'EHOSTUNREACH',
  'ENETUNREACH',
]);

export class EmailProviderError extends Error {
  constructor(
    message,
    { retryable = false, statusCode = null, code = null, provider = 'unknown' } = {}
  ) {
    super(message);
    this.name = 'EmailProviderError';
    this.retryable = Boolean(retryable);
    this.statusCode = statusCode;
    this.code = code;
    this.provider = provider;
  }
}

function truncateErrorMessage(value, maxLength = 450) {
  const str = String(value ?? 'Unknown email provider error')
    .replace(/\s+/g, ' ')
    .trim();
  return str.length > maxLength ? `${str.slice(0, maxLength - 3)}...` : str;
}

function classifySmtpError(err) {
  const code = typeof err?.code === 'string' ? err.code.toUpperCase() : null;
  const responseCode = Number.isInteger(err?.responseCode) ? err.responseCode : null;

  // Permanent authentication / envelope failures should never be retried blindly.
  if (code === 'EAUTH' || code === 'EENVELOPE') {
    return { retryable: false, code, responseCode };
  }

  // SMTP 4xx replies indicate transient deferrals (greylisting, rate limits, temp mailbox busy).
  if (responseCode !== null && responseCode >= 400 && responseCode < 500) {
    return { retryable: true, code, responseCode };
  }

  // SMTP 5xx replies indicate permanent rejections (invalid mailbox, auth denied, policy block).
  if (responseCode !== null && responseCode >= 500) {
    return { retryable: false, code, responseCode };
  }

  if (code && RETRYABLE_ERROR_CODES.has(code)) {
    return { retryable: true, code, responseCode };
  }

  return { retryable: false, code, responseCode };
}

/**
 * Disabled provider used when EMAIL_PROVIDER=disabled (default for local dev/tests).
 * Reports SKIPPED explicitly instead of pretending an email was sent.
 */
export function createDisabledEmailProvider() {
  return {
    name: 'disabled',
    isEnabled: false,
    async send() {
      return {
        status: EMAIL_DELIVERY_STATUSES.SKIPPED,
        provider: 'disabled',
        providerMessageId: null,
        reason: 'Email provider is disabled in server configuration.',
      };
    },
  };
}

/**
 * SMTP provider backed by Nodemailer (works with Gmail App Passwords or any standard SMTP server).
 * Returns SENT when the SMTP server accepts the message for relay.
 * Note: actual recipient inbox delivery is asynchronous and not confirmed by SMTP alone.
 */
export function createSmtpEmailProvider({
  host,
  port = 587,
  secure = false,
  user,
  pass,
  from,
  connectionTimeoutMs = 10000,
  greetingTimeoutMs = 10000,
  socketTimeoutMs = 15000,
  createTransport = defaultCreateTransport,
}) {
  if (!host) {
    throw new Error('createSmtpEmailProvider requires an SMTP host.');
  }
  if (!user || !pass) {
    throw new Error('createSmtpEmailProvider requires SMTP user and pass credentials.');
  }
  if (!from) {
    throw new Error('createSmtpEmailProvider requires a from address.');
  }

  const transporter = createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: connectionTimeoutMs,
    greetingTimeout: greetingTimeoutMs,
    socketTimeout: socketTimeoutMs,
  });

  return {
    name: 'smtp',
    isEnabled: true,
    async send({ to, subject, html, text }) {
      let info;
      try {
        info = await transporter.sendMail({
          from,
          to,
          subject,
          html,
          text,
        });
      } catch (err) {
        const { retryable, code, responseCode } = classifySmtpError(err);
        const detail = responseCode
          ? `SMTP ${responseCode}: ${err?.message ?? 'Send failed'}`
          : (err?.message ?? 'SMTP send failed');
        throw new EmailProviderError(truncateErrorMessage(detail), {
          retryable,
          statusCode: responseCode,
          code,
          provider: 'smtp',
        });
      }

      const rejected = Array.isArray(info?.rejected) ? info.rejected : [];
      if (rejected.length > 0 && (!Array.isArray(info?.accepted) || info.accepted.length === 0)) {
        throw new EmailProviderError('SMTP server rejected the recipient address.', {
          retryable: false,
          code: 'EENVELOPE',
          provider: 'smtp',
        });
      }

      return {
        status: EMAIL_DELIVERY_STATUSES.SENT,
        provider: 'smtp',
        providerMessageId: typeof info?.messageId === 'string' ? info.messageId : null,
      };
    },
  };
}

export function createEmailProvider(envConfig) {
  if (envConfig.EMAIL_PROVIDER === 'smtp') {
    return createSmtpEmailProvider({
      host: envConfig.SMTP_HOST,
      port: envConfig.SMTP_PORT,
      secure: envConfig.SMTP_SECURE,
      user: envConfig.SMTP_USER,
      pass: envConfig.SMTP_PASS,
      from: envConfig.EMAIL_FROM,
    });
  }
  return createDisabledEmailProvider();
}
