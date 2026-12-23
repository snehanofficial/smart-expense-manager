import { getAuthenticatedUserId } from './identity.session.js';
import { identityService as defaultService } from './identity.service.js';

export function createIdentityController(service = defaultService) {
  return {
    async getProfile(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const profile = await service.getAccountProfile(userId);
        return res.status(200).json({ data: profile });
      } catch (error) {
        return next(error);
      }
    },

    async updatePreferences(req, res, next) {
      try {
        const userId = getAuthenticatedUserId(req);
        const profile = await service.updateAccountPreferences(userId, req.body);
        return res.status(200).json({ data: profile });
      } catch (error) {
        return next(error);
      }
    },
  };
}

export const identityController = createIdentityController();
