export function createCaptureController({ captureService }) {
  return {
    async listMerchantPreferences(req, res) {
      const data = await captureService.listMerchantPreferences({ userId: req.user.id });
      res.json({ data });
    },

    async upsertMerchantPreference(req, res) {
      const data = await captureService.upsertMerchantPreference({
        userId: req.user.id,
        data: req.body,
      });
      res.json({ data });
    },

    async checkDuplicates(req, res) {
      const data = await captureService.checkDuplicates({
        userId: req.user.id,
        candidates: req.body.candidates,
      });
      res.json({ data });
    },

    async listImportBatches(req, res) {
      const data = await captureService.listImportBatches({ userId: req.user.id });
      res.json({ data });
    },

    async commitImportBatch(req, res) {
      const data = await captureService.commitImportBatch({
        userId: req.user.id,
        data: req.body,
      });
      res.status(201).json({ data });
    },

    async reverseImportBatch(req, res) {
      const data = await captureService.reverseImportBatch({
        userId: req.user.id,
        batchId: req.params.id,
      });
      res.json({ data });
    },
  };
}
