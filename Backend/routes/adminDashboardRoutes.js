import express from 'express';
import {
  getDashboardSummary,
  getAllReservations,
  updateReservationStatus,
  updateReservationPaymentStatus,
  getAllCleaningRequests,
  assignStaffToCleaningRequestController,
  updateCleaningDescriptionController,
  getAllMaintenanceReports,
  updateMaintenanceReportController
} from '../controllers/adminDashboardController.js';

const router = express.Router();

// Get administrator dashboard summary
router.get('/summary', getDashboardSummary);

// Get all reservation records
router.get('/reservations', getAllReservations);

// Update reservation status
router.patch('/reservations/:reservationId/status', updateReservationStatus);

router.patch(
  '/reservations/:reservationId/payment',
  updateReservationPaymentStatus
);

// Get all cleaning requests
router.get('/cleaning-requests', getAllCleaningRequests);

// Assign staff to a cleaning request
router.patch(
  '/cleaning-requests/:cleaningId/assign',
  assignStaffToCleaningRequestController
);

// Update cleaning task description
router.patch(
  '/cleaning-requests/:cleaningId/description',
  updateCleaningDescriptionController
);

// Get all maintenance reports
router.get('/maintenance-reports', getAllMaintenanceReports);

 // Update maintenance report status and admin notes
router.patch(
  '/maintenance-reports/:maintenanceId',
  updateMaintenanceReportController
);

export default router;
