import { Router } from 'express';
import { requireSession } from '../middleware/require-session.js';

export const apiV1Router = Router();

// Protected identity check helper for Dev-B and integration smoke tests.
// Business CRUD modules (categories, expenses, income, budgets, analytics, dashboard, notifications)
// are implemented by Dev-B under server/src/modules/ and mounted below.
apiV1Router.get('/session-check', requireSession, (req, res) => {
  res.json({
    data: {
      userId: req.user.id,
      currency: req.user.currency ?? 'INR',
      timezone: req.user.timezone ?? 'Asia/Kolkata',
    },
  });
});
