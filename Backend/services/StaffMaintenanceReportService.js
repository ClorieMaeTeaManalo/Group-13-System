import * as staffMaintenanceReportModel from '../models/StaffMaintenanceReportModel.js';

// Submit maintenance report
export const submitMaintenanceReport = async (
    staffId,
    issueTitle,
    description
) => {

    if (!staffId || !issueTitle || !description) {
        throw new Error('All maintenance report information is required!');
    }

    return await staffMaintenanceReportModel.createMaintenanceReport(
        staffId,
        issueTitle,
        description
    );
};

// Get maintenance reports
export const getMaintenanceReports = async (staffId) => {

    if (!staffId) {
        throw new Error('Staff ID is required!');
    }

    return await staffMaintenanceReportModel.getMaintenanceReportsByStaff(
        staffId
    );
};
