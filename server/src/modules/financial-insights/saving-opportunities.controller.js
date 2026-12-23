import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE } from '@smart-expense-manager/contracts';

export function createSavingOpportunitiesController({ service }) {
  return {
    async getSavingOpportunities(req, res, next) {
      try {
        const data = await service.getSavingOpportunities({
          userId: req.user.id,
          currency: req.user.currency ?? DEFAULT_CURRENCY,
          timezone: req.user.timezone ?? DEFAULT_TIMEZONE,
          month: req.query.month,
        });
        res.json({ data });
      } catch (err) {
        next(err);
      }
    },

    async updateSavingOpportunity(req, res, next) {
      try {
        const data = await service.updateSavingOpportunity({
          userId: req.user.id,
          id: req.params.id,
          payload: req.body,
        });
        res.json({ data });
      } catch (err) {
        next(err);
      }
    },
  };
}
