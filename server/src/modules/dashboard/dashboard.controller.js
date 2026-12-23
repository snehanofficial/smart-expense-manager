import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE } from '@smart-expense-manager/contracts';

export function createDashboardController({ dashboardService }) {
  return {
    async getDashboardSummary(req, res, next) {
      try {
        const { month } = req.validated.query;
        const summary = await dashboardService.getDashboardSummary({
          userId: req.user.id,
          currency: req.user.currency ?? DEFAULT_CURRENCY,
          timezone: req.user.timezone ?? DEFAULT_TIMEZONE,
          month,
        });

        return res.status(200).json({
          data: summary,
          meta: {
            generatedAt: new Date().toISOString(),
            ...(summary.degradedModules.length > 0
              ? { degradedModules: summary.degradedModules }
              : {}),
          },
        });
      } catch (error) {
        return next(error);
      }
    },
  };
}
