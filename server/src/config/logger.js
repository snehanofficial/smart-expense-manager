import pino from 'pino';
import pinoHttp from 'pino-http';
import { env } from './env.js';

export const REDACT_PATHS = [
  'req.headers.authorization',
  'req.headers.cookie',
  'res.headers["set-cookie"]',
  'password',
  'newPassword',
  'currentPassword',
  'token',
  'secret',
  'betterAuthSecret',
  'apiKey',
  'emailApiKey',
  'EMAIL_API_KEY',
  'SMTP_PASS',
  'smtpPass',
  'pass',
  'auth.pass',
  'authorization',
  'req.body.password',
  'req.body.newPassword',
  'req.body.currentPassword',
  'req.body.amount',
  'req.body.description',
  'req.body.categoryBudgets',
  'body.password',
  'body.token',
  'body.amount',
  'body.description',
];

export const logger = pino({
  level: env.NODE_ENV === 'test' ? 'silent' : env.LOG_LEVEL,
  redact: {
    paths: REDACT_PATHS,
    censor: '[REDACTED]',
  },
  base: {
    service: 'smart-expense-manager-api',
  },
});

export const httpLogger = pinoHttp({
  logger,
  serializers: {
    req(req) {
      return {
        id: req.id,
        method: req.method,
        url: req.url,
        remoteAddress: req.remoteAddress,
      };
    },
    res(res) {
      return {
        statusCode: res.statusCode,
      };
    },
  },
});
