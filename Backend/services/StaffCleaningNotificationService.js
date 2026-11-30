import * as notificationModel from '../models/StaffCleaningNotificationModel.js';

// Get unread cleaning notifications
export const getUnreadNotifications = async (staffId) => {
    return await notificationModel.getUnreadNotifications(staffId);
};

// Get notification count
export const getNotificationCount = async (staffId) => {
    return await notificationModel.getNotificationCount(staffId);
};

// Mark notification as read
export const markNotificationAsRead = async (cleaningId, staffId) => {
    return await notificationModel.markNotificationAsRead(
        cleaningId,
        staffId
    );
};

