import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { identityRepository as defaultRepository } from './identity.repository.js';

function serializeAccountProfile(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    emailVerified: Boolean(user.emailVerified),
    image: user.image ?? null,
    currency: user.currency ?? 'INR',
    timezone: user.timezone ?? 'Asia/Kolkata',
    emailNotificationsEnabled: user.emailNotificationsEnabled ?? true,
    createdAt: user.createdAt instanceof Date ? user.createdAt.toISOString() : user.createdAt,
    updatedAt: user.updatedAt instanceof Date ? user.updatedAt.toISOString() : user.updatedAt,
  };
}

export function createIdentityService(repository = defaultRepository) {
  return {
    async getAccountProfile(userId) {
      if (!userId) {
        throw new AppError(
          401,
          ERROR_CODES.UNAUTHORIZED,
          'Authentication is required to access this resource.'
        );
      }

      const user = await repository.findUserById(userId);
      if (!user) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Account not found.');
      }

      return serializeAccountProfile(user);
    },

    async updateAccountPreferences(userId, input) {
      if (!userId) {
        throw new AppError(
          401,
          ERROR_CODES.UNAUTHORIZED,
          'Authentication is required to update account preferences.'
        );
      }

      // Explicitly pick allowed fields to prevent mass assignment.
      const allowedUpdates = {};
      if (input.name !== undefined) {
        allowedUpdates.name = input.name;
      }
      if (input.currency !== undefined) {
        allowedUpdates.currency = input.currency;
      }
      if (input.timezone !== undefined) {
        allowedUpdates.timezone = input.timezone;
      }
      if (input.emailNotificationsEnabled !== undefined) {
        allowedUpdates.emailNotificationsEnabled = input.emailNotificationsEnabled;
      }

      if (Object.keys(allowedUpdates).length === 0) {
        throw new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'Provide at least one account preference to update.'
        );
      }

      const existing = await repository.findUserById(userId);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Account not found.');
      }

      const updated = await repository.updateUserPreferences(userId, allowedUpdates);
      return serializeAccountProfile(updated);
    },
  };
}

export const identityService = createIdentityService();
export const { getAccountProfile, updateAccountPreferences } = identityService;
