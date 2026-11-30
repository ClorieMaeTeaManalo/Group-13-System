import express from 'express';

import {
    submitMaintenanceReport,
    getMaintenanceReports
} from '../controllers/StaffMaintenanceReportController.js';

const router = express.Router();

// Submit maintenance report
router.post('/maintenance-reports', submitMaintenanceReport);

// Get maintenance reports
router.get('/maintenance-reports/:staffId', getMaintenanceReports);

export default router;