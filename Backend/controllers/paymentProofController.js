import pool from '../config/db.js';

// Upload customer payment proof
export const uploadPaymentProof = async (req, res) => {
  try {
    const reservationId = req.params.reservationId;

    // Check if a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload your payment proof.'
      });
    }

    // Check if the reservation exists and is confirmed
    const [reservations] = await pool.query(
      `SELECT reservation_id
       FROM reservations
       WHERE reservation_id = ?
       AND status = 'confirmed'`,
      [reservationId]
    );

    if (reservations.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Only confirmed reservations can upload payment proof.'
      });
    }

    const paymentProof = req.file.filename;

    // Check if a payment record already exists
    const [payments] = await pool.query(
      `SELECT payment_id
       FROM reservation_payments
       WHERE reservation_id = ?`,
      [reservationId]
    );

    if (payments.length > 0) {
      // Update existing payment record
      await pool.query(
        `UPDATE reservation_payments
         SET payment_proof = ?,
             payment_status = 'pending_verification',
             admin_note = NULL,
             uploaded_at = NOW(),
             verified_at = NULL
         WHERE reservation_id = ?`,
        [paymentProof, reservationId]
      );
    } else {
      // Create a new payment record
      await pool.query(
        `INSERT INTO reservation_payments
         (reservation_id, payment_proof, payment_status, uploaded_at)
         VALUES (?, ?, 'pending_verification', NOW())`,
        [reservationId, paymentProof]
      );
    }

    res.status(200).json({
      success: true,
      message: 'Payment proof uploaded successfully!'
    });

  } catch (error) {
    console.error('Payment Proof Upload Error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to upload payment proof.'
    });
  }
};