import db from '../config/db.js';

// Get unread cleaning task notifications
export const getUnreadNotifications = async (staffId) => {
    const sql = `
        SELECT
            cleaning_id,
            reservation_id,
            description,
            status,
            created_at
        FROM cleaning_reports
        WHERE staff_id = ?
        AND notification_read = 0
        ORDER BY created_at DESC
    `;

    const [result] = await db.query(sql, [staffId]);

    return result;
};

// Get notification count
export const getNotificationCount = async (staffId) => {
    const sql = `
        SELECT COUNT(*) AS notification_count
        FROM cleaning_reports
        WHERE staff_id = ?
        AND notification_read = 0
    `;

    const [result] = await db.query(sql, [staffId]);

    return result[0].notification_count;
};

// Mark notification as read
export const markNotificationAsRead = async (cleaningId, staffId) => {
    const sql = `
        UPDATE cleaning_reports
        SET notification_read = 1
        WHERE cleaning_id = ?
        AND staff_id = ?
    `;

    const [result] = await db.query(sql, [cleaningId, staffId]);

    return result.affectedRows;
};

