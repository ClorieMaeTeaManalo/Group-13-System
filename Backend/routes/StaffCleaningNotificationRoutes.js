import express from 'express';

import {
    getUnreadNotifications,
    getNotificationCount,
    markNotificationAsRead
} from '../controllers/StaffCleaningNotificationController.js';

const router = express.Router();

// Get unread cleaning notifications
router.get(
    '/cleaning-notifications/:staffId',
    getUnreadNotifications
);

// Get notification count
router.get(
    '/cleaning-notifications/count/:staffId',
    getNotificationCount
);

// Mark notification as read
router.put(
    '/cleaning-notifications/:cleaningId/:staffId/read',
    markNotificationAsRead
);

export default router;

