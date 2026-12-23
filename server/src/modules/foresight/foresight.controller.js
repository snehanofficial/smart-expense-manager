export function createForesightController({ foresightService }) {
  return {
    async getSettings(req, res) {
      const data = await foresightService.getSettings({ userId: req.user.id });
      res.json({ data });
    },

    async updateSettings(req, res) {
      const data = await foresightService.updateSettings({
        userId: req.user.id,
        data: req.body,
      });
      res.json({ data });
    },

    async listObligations(req, res) {
      const data = await foresightService.listObligations({ userId: req.user.id });
      res.json({ data });
    },

    async createObligation(req, res) {
      const data = await foresightService.createObligation({
        userId: req.user.id,
        currency: req.user.currency,
        data: req.body,
      });
      res.status(201).json({ data });
    },

    async updateObligation(req, res) {
      const data = await foresightService.updateObligation({
        userId: req.user.id,
        id: req.params.id,
        data: req.body,
      });
      res.json({ data });
    },

    async deleteObligation(req, res) {
      const data = await foresightService.deleteObligation({
        userId: req.user.id,
        id: req.params.id,
      });
      res.json({ data });
    },

    async getProjection(req, res) {
      const data = await foresightService.getProjection({
        userId: req.user.id,
        currency: req.user.currency,
        timezone: req.user.timezone,
        ...req.query,
      });
      res.json({ data });
    },

    async simulateScenario(req, res) {
      const data = await foresightService.simulateScenario({
        userId: req.user.id,
        currency: req.user.currency,
        timezone: req.user.timezone,
        scenario: req.body,
      });
      res.json({ data });
    },

    async getRiskRadar(req, res) {
      const data = await foresightService.getRiskRadar({
        userId: req.user.id,
        currency: req.user.currency,
        timezone: req.user.timezone,
        ...req.query,
      });
      res.json({ data });
    },

    async updateInsightState(req, res) {
      const data = await foresightService.updateInsightState({
        userId: req.user.id,
        ...req.body,
      });
      res.json({ data });
    },
  };
}
