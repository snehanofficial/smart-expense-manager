import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE } from '@smart-expense-manager/contracts';

export function createAnalyticsController({ analyticsService }) {
  return {
    async getExpenseAnalytics(req, res, next) {
      try {
        const { period, month, weekStart } = req.validated.query;
        const analytics = await analyticsService.getExpenseAnalytics({
          userId: req.user.id,
          currency: req.user.currency ?? DEFAULT_CURRENCY,
          timezone: req.user.timezone ?? DEFAULT_TIMEZONE,
          period,
          month,
          weekStart,
        });

        return res.status(200).json({
          data: analytics,
          meta: {
            generatedAt: new Date().toISOString(),
          },
        });
      } catch (error) {
        return next(error);
      }
    },
  };
}
