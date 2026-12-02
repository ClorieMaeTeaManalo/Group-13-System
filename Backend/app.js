import 'dotenv/config';
import express from 'express';
import cors from 'cors';

// Admin Routes
import adminAuthRoutes from './routes/adminAuthRoutes.js';
import adminDashboardRoutes from './routes/adminDashboardRoutes.js';

// Staff Routes
import staffCleaningTaskRoutes from './routes/StaffCleaningTaskRoutes.js';
import staffCleaningStatusRoutes from './routes/StaffCleaningStatusRoutes.js';
import staffLoginRoutes from './routes/StaffLoginRoutes.js';
import staffCleaningReportRoutes from './routes/StaffCleaningReportRoutes.js';
import staffMaintenanceReportRoutes from './routes/StaffMaintenanceReportRoutes.js';
import staffCleaningNotificationRoutes from './routes/StaffCleaningNotificationRoutes.js';

// Customer Routes
import customerRoutes from './routes/customerRoutes.js';
import customerLoginRoutes from './routes/customerLoginRoutes.js';
import customerProfileRoutes from './routes/customerProfileRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';

// Staff Account Creation
import accountRoutes from './routes/AccountRoutes.js';

// Payment Routes
import paymentRoutes from './routes/paymentRoutes.js';
import paymentProofRoutes from './routes/paymentProofRoutes.js';

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Admin Routes
app.use('/api/admin-auth', adminAuthRoutes);
app.use('/api/admin-dashboard', adminDashboardRoutes);

// Staff Routes
app.use('/api/staff', staffCleaningTaskRoutes);
app.use('/api/staff', staffCleaningStatusRoutes);
app.use('/api/staff-auth', staffLoginRoutes);
app.use('/api/staff', staffCleaningReportRoutes);
app.use('/api/staff', staffMaintenanceReportRoutes);
app.use('/api/staff', staffCleaningNotificationRoutes);

// Customer Routes
app.use('/api/customers', customerRoutes);
app.use('/api/customers', customerLoginRoutes);
app.use('/api/customers', customerProfileRoutes);
app.use('/api/reservations', reservationRoutes);

// Staff Account Creation Routes
app.use('/api/accounts', accountRoutes);

// Payment Information Routes
app.use('/api/payment', paymentRoutes);

// Payment Proof Routes
app.use('/api/payment-proofs', paymentProofRoutes);

// Static Image Folders
app.use('/uploads', express.static('uploads'));
app.use('/payment-proofs', express.static('uploadss'));

// Test Route
app.get('/', (req, res) => {
  res.send('Bella Beach Backend is running!');
});

// Server Port
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});