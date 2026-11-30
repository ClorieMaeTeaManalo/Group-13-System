import * as notificationService from '../services/StaffCleaningNotificationService.js';

// Get unread notifications
export const getUnreadNotifications = async (req, res) => {
    const { staffId } = req.params;

    try {
        const notifications =
            await notificationService.getUnreadNotifications(staffId);

        res.status(200).json({
            success: true,
            notifications
        });

    } catch (error) {
        console.log('Get notifications error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve notifications'
        });
    }
};

// Get notification count
export const getNotificationCount = async (req, res) => {
    const { staffId } = req.params;

    try {
        const count =
            await notificationService.getNotificationCount(staffId);

        res.status(200).json({
            success: true,
            notificationCount: count
        });

    } catch (error) {
        console.log('Notification count error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve notification count'
        });
    }
};

// Mark notification as read
export const markNotificationAsRead = async (req, res) => {
    const { cleaningId, staffId } = req.params;

    try {
        const result =
            await notificationService.markNotificationAsRead(
                cleaningId,
                staffId
            );

        if (result === 0) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Notification marked as read'
        });

    } catch (error) {
        console.log('Mark notification error:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read'
        });
    }
};

