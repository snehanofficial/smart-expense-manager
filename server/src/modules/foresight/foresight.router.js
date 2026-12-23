import { Router } from 'express';
import {
  createObligationSchema,
  dismissInsightSchema,
  foresightSettingsSchema,
  obligationParamsSchema,
  projectionQuerySchema,
  riskRadarQuerySchema,
  scenarioInputSchema,
  updateObligationSchema,
} from '@smart-expense-manager/contracts';
import { validate } from '../../middleware/validate.js';
import { createForesightController } from './foresight.controller.js';

export function createForesightRouter({ requireSessionMiddleware, foresightService }) {
  const controller = createForesightController({ foresightService });
  const router = Router();

  if (requireSessionMiddleware) {
    router.use(requireSessionMiddleware);
  }

  router.get('/settings', controller.getSettings);
  router.put('/settings', validate({ body: foresightSettingsSchema }), controller.updateSettings);

  router.get('/obligations', controller.listObligations);
  router.post(
    '/obligations',
    validate({ body: createObligationSchema }),
    controller.createObligation
  );
  router.patch(
    '/obligations/:id',
    validate({ params: obligationParamsSchema, body: updateObligationSchema }),
    controller.updateObligation
  );
  router.delete(
    '/obligations/:id',
    validate({ params: obligationParamsSchema }),
    controller.deleteObligation
  );

  router.get(
    '/projection',
    validate({ query: projectionQuerySchema }),
    controller.getProjection
  );

  router.post(
    '/simulate',
    validate({ body: scenarioInputSchema }),
    controller.simulateScenario
  );

  router.get(
    '/risk-radar',
    validate({ query: riskRadarQuerySchema }),
    controller.getRiskRadar
  );
  router.post(
    '/risk-radar/state',
    validate({ body: dismissInsightSchema }),
    controller.updateInsightState
  );

  return router;
}
