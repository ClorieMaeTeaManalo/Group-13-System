import * as staffMaintenanceReportService from '../services/StaffMaintenanceReportService.js';

// Submit maintenance report
export const submitMaintenanceReport = async (req, res) => {
    try {
        const { staffId, issueTitle, description } = req.body;

        const reportId =
            await staffMaintenanceReportService.submitMaintenanceReport(
                staffId,
                issueTitle,
                description
            );

        return res.status(201).json({
            success: true,
            message: 'Maintenance report submitted successfully!',
            reportId
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get maintenance reports by staff
export const getMaintenanceReports = async (req, res) => {
    try {
        const { staffId } = req.params;

        const reports =
            await staffMaintenanceReportService.getMaintenanceReports(
                staffId
            );

        return res.status(200).json({
            success: true,
            reports
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
