import { Router } from 'express';
import { requireSession } from '../middleware/require-session.js';
import { analyticsRouter } from '../modules/analytics/analytics.router.js';
import { dashboardRouter } from '../modules/dashboard/dashboard.router.js';
import { notificationsRouter } from '../modules/notifications/notifications.router.js';

export const apiV1Router = Router();

// Protected identity check helper for Dev-B and integration smoke tests.
apiV1Router.get('/session-check', requireSession, (req, res) => {
  res.json({
    data: {
      userId: req.user.id,
      currency: req.user.currency ?? 'INR',
      timezone: req.user.timezone ?? 'Asia/Kolkata',
    },
  });
});

apiV1Router.use('/analytics', analyticsRouter);
apiV1Router.use('/dashboard', dashboardRouter);
apiV1Router.use('/notifications', notificationsRouter);
