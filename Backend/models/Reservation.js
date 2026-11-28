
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
      `SELECT reservation_id, check_in, check_out, status
       FROM reservations
       WHERE customer_id = ?
       ORDER BY check_in DESC`,
      [customerId]
    );

    return rows;
  }

};

export default Reservation;
