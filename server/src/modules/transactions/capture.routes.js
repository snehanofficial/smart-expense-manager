import { Router } from 'express';
import {
  checkDuplicatesSchema,
  commitImportBatchSchema,
  importBatchParamsSchema,
  merchantPreferenceSchema,
} from '@smart-expense-manager/contracts';
import { validate } from '../../middleware/validate.js';
import { createCaptureController } from './capture.controller.js';

export function createCaptureRouter({ requireSessionMiddleware, captureService }) {
  const controller = createCaptureController({ captureService });
  const router = Router();

  if (requireSessionMiddleware) {
    router.use(requireSessionMiddleware);
  }

  router.get('/merchant-preferences', controller.listMerchantPreferences);
  router.put(
    '/merchant-preferences',
    validate({ body: merchantPreferenceSchema }),
    controller.upsertMerchantPreference
  );

  router.post(
    '/check-duplicates',
    validate({ body: checkDuplicatesSchema }),
    controller.checkDuplicates
  );

  router.get('/batches', controller.listImportBatches);
  router.post(
    '/batches',
    validate({ body: commitImportBatchSchema }),
    controller.commitImportBatch
  );
  router.post(
    '/batches/:id/reverse',
    validate({ params: importBatchParamsSchema }),
    controller.reverseImportBatch
  );

  return router;
}
