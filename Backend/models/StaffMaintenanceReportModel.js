import db from '../config/db.js';

// Submit maintenance report
export const createMaintenanceReport = async (
    staffId,
    issueTitle,
    description
) => {
    const sql = `
        INSERT INTO maintenance_reports
        (staff_id, issue_title, description)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
        staffId,
        issueTitle,
        description
    ]);

    return result.insertId;
};

// Get maintenance reports by staff ID
export const getMaintenanceReportsByStaff = async (staffId) => {
    const sql = `
        SELECT *
        FROM maintenance_reports
        WHERE staff_id = ?
        AND status != 'resolved'
        ORDER BY staff_id DESC
    `;

    const [rows] = await db.execute(sql, [staffId]);

    return rows;
};
