import * as adminDashboardService from '../services/adminDashboardService.js';

// Get administrator dashboard summary
export const getDashboardSummary = async (req, res) => {
  try {
    const summary = await adminDashboardService.getDashboardSummary();

    res.status(200).json({
      success: true,
      message: 'Dashboard summary retrieved successfully!',
      data: summary
    });

  } catch (error) {
    console.error('Dashboard Summary Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard summary.'
    });
  }
};

// Get all reservation records
export const getAllReservations = async (req, res) => {
  try {
    const reservations = await adminDashboardService.getAllReservations();

    res.status(200).json({
      success: true,
      message: 'Reservation records retrieved successfully!',
      data: reservations
    });

  } catch (error) {
    console.error('Get Reservations Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to retrieve reservation records.'
    });
  }
};

// Update reservation status
export const updateReservationStatus = async (req, res) => {
  try {
    const { reservationId } = req.params;
    const { status } = req.body;

    await adminDashboardService.updateReservationStatus(
      reservationId,
      status
    );

    res.status(200).json({
      success: true,
      message: 'Reservation status updated successfully!'
    });

  } catch (error) {
    console.error('Update Reservation Status Error:', error);

    const statusCode =
      error.message === 'Reservation not found.' ? 404 :
      error.message === 'Invalid reservation ID.' ||
      error.message === 'Invalid reservation status.' ? 400 : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || 'Failed to update reservation status.'
    });
  }
};

// Get all cleaning requests
export const getAllCleaningRequests = async (req, res) => {
  try {
    const cleaningRequests =
      await adminDashboardService.getAllCleaningRequests();

    res.status(200).json({
      success: true,
      message: 'Cleaning requests retrieved successfully!',
      data: cleaningRequests
    });

  } catch (error) {
    console.error('Get Cleaning Requests Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to retrieve cleaning requests.'
    });
  }
};

// Assign staff to a cleaning request
export const assignStaffToCleaningRequestController = async (req, res) => {
  try {
    const { cleaningId } = req.params;
    const { staffId } = req.body;

    await adminDashboardService.assignStaffToCleaningRequest(
      cleaningId,
      staffId
    );

    res.status(200).json({
      success: true,
      message: 'Staff assigned successfully!'
    });

  } catch (error) {
    console.error('Assign Staff Error:', error);

    const statusCode =
      error.message === 'Cleaning request not found.' ||
      error.message === 'Staff member not found.' ? 404 :
      error.message === 'Invalid cleaning request ID.' ||
      error.message === 'Invalid staff ID.' ? 400 : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || 'Failed to assign staff.'
    });
  }
};


 // Update cleaning task description
export const updateCleaningDescriptionController = async (req, res) => {
  try {
    // Get cleaning request ID from URL
    const { cleaningId } = req.params;

    // Get description from request body
    const { description } = req.body;

    // Send data to the service
    await adminDashboardService.updateCleaningDescription(
      cleaningId,
      description
    );

    // Send success response
    res.status(200).json({
      success: true,
      message: 'Cleaning description updated successfully!'
    });

  } catch (error) {
    console.error('Update Cleaning Description Error:', error);

    const statusCode =
      error.message === 'Cleaning request not found.' ? 404 :
      error.message === 'Invalid cleaning request ID.' ||
      error.message === 'Cleaning description is required.' ? 400 : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || 'Failed to update cleaning description.'
    });
  }
};

// Get all maintenance reports
export const getAllMaintenanceReports = async (req, res) => {
  try {
    const reports = await adminDashboardService.getAllMaintenanceReports();

    res.status(200).json({
      success: true,
      message: 'Maintenance reports retrieved successfully!',
      data: reports
    });

  } catch (error) {
    console.error('Get Maintenance Reports Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to retrieve maintenance reports.'
    });
  }
};

 // Update maintenance report status and admin notes
export const updateMaintenanceReportController = async (req, res) => {
  try {
    // Get maintenance report ID from URL
    const { maintenanceId } = req.params;

    // Get status and admin notes from request body
    const { status, adminNotes } = req.body;

    // Send the data to the service
    await adminDashboardService.updateMaintenanceReport(
      maintenanceId,
      status,
      adminNotes
    );

    // Send success response
    res.status(200).json({
      success: true,
      message: 'Maintenance report updated successfully!'
    });

  } catch (error) {
    // Send error response
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Verify or reject customer payment proof
export const updateReservationPaymentStatus = async (req, res) => {
  try {
    const { reservationId } = req.params;
    const { paymentStatus, adminNote } = req.body;

    await adminDashboardService.updateReservationPaymentStatus(
      reservationId,
      paymentStatus,
      adminNote
    );

    res.status(200).json({
      success: true,
      message: 'Payment status updated successfully!'
    });

  } catch (error) {
    console.error('Update Payment Status Error:', error);

    const statusCode =
      error.message === 'Invalid reservation ID.' ||
      error.message === 'Invalid payment status.' ? 400 :
      error.message === 'Payment proof not found or already processed.' ? 404 : 500;

    res.status(statusCode).json({
      success: false,
      message: error.message || 'Failed to update payment status.'
    });
  }
};