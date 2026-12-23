export function createNotificationsController({ notificationsService }) {
  return {
    async listNotifications(req, res, next) {
      try {
        const { page, limit, unreadOnly } = req.validated.query;
        const result = await notificationsService.listNotifications({
          userId: req.user.id,
          page,
          limit,
          unreadOnly,
        });

        return res.status(200).json({
          data: result.items,
          meta: result.meta,
        });
      } catch (error) {
        return next(error);
      }
    },

    async markAsRead(req, res, next) {
      try {
        const { id } = req.validated.params;
        const updated = await notificationsService.markAsRead({
          userId: req.user.id,
          notificationId: id,
        });

        return res.status(200).json({
          data: updated,
          meta: {},
        });
      } catch (error) {
        return next(error);
      }
    },

    async markAllAsRead(req, res, next) {
      try {
        const result = await notificationsService.markAllAsRead({
          userId: req.user.id,
        });

        return res.status(200).json({
          data: result,
          meta: {},
        });
      } catch (error) {
        return next(error);
      }
    },
  };
}
