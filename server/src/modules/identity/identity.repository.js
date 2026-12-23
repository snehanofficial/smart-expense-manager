import { prisma } from '../../lib/prisma.js';

const ACCOUNT_PROFILE_SELECT = {
  id: true,
  name: true,
  email: true,
  emailVerified: true,
  image: true,
  currency: true,
  timezone: true,
  emailNotificationsEnabled: true,
  createdAt: true,
  updatedAt: true,
};

export function createIdentityRepository(db = prisma) {
  return {
    async findUserById(userId) {
      return db.user.findUnique({
        where: { id: userId },
        select: ACCOUNT_PROFILE_SELECT,
      });
    },

    async updateUserPreferences(userId, data) {
      return db.user.update({
        where: { id: userId },
        data,
        select: ACCOUNT_PROFILE_SELECT,
      });
    },
  };
}

export const identityRepository = createIdentityRepository();
