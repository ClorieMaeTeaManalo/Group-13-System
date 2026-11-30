
import pool from "../config/db.js";

const Reservation = {

  // Create new reservation
  async create(reservationData) {
    const {
      customer_id,
      check_in,
      check_out,
      guests,
      special_requests
    } = reservationData;

    const [result] = await pool.query(
      `INSERT INTO reservations
       (customer_id, check_in, check_out, guests, special_requests, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        customer_id,
        check_in,
        check_out,
        guests,
        special_requests,
        "pending"
      ]
    );

    return result.insertId;
  },

  // Retrieve reservations belonging to a specific customer
  async findByCustomerId(customerId) {
    const [rows] = await pool.query(
      `SELECT reservation_id, check_in, check_out,
              guests, special_requests, status
       FROM reservations
       WHERE customer_id = ?
       ORDER BY check_in DESC`,
      [customerId]
    );

    return rows;
  },

  // Find a reservation owned by a specific customer
  async findByIdAndCustomerId(reservationId, customerId) {
    const [rows] = await pool.query(
      `SELECT reservation_id, check_in, check_out, guests,
              special_requests, status
       FROM reservations
       WHERE reservation_id = ? AND customer_id = ?`,
      [reservationId, customerId]
    );

    return rows[0];
  },

  // Update only pending reservations owned by the customer
  async updatePendingByIdAndCustomerId(
    reservationId,
    customerId,
    reservationData
  ) {
    const {
      check_in,
      check_out,
      guests,
      special_requests
    } = reservationData;

    const [result] = await pool.query(
      `UPDATE reservations
       SET check_in = ?, check_out = ?, guests = ?,
           special_requests = ?
       WHERE reservation_id = ?
         AND customer_id = ?
         AND status = 'pending'`,
      [
        check_in,
        check_out,
        guests,
        special_requests,
        reservationId,
        customerId
      ]
    );

    return result.affectedRows;
  },

  // Cancel only pending reservations owned by the customer
  async cancelPendingByIdAndCustomerId(reservationId, customerId) {
    const [result] = await pool.query(
      `UPDATE reservations
       SET status = 'cancelled'
       WHERE reservation_id = ?
         AND customer_id = ?
         AND status = 'pending'`,
      [reservationId, customerId]
    );

    return result.affectedRows;
  }

};

export default Reservation;
