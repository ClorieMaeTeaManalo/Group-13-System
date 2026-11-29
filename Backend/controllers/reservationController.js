
import createReservation, {
  getCustomerReservations,
  updateCustomerReservation,
  cancelCustomerReservation
} from "../services/reservationService.js";

// Submit customer reservation (2.2.1)
export const submitReservation = async (req, res) => {
  try {
    const customerId = req.customer.customer_id;

    const reservationId = await createReservation(
      customerId,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Reservation submitted successfully!",
      data: {
        reservation_id: reservationId,
        status: "pending"
      }
    });

  } catch (error) {
    console.error("Reservation Submission Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Display reservations belonging to the logged-in customer (2.2.2)
export const getReservations = async (req, res) => {
  try {
    const customerId = req.customer.customer_id;

    const reservations = await getCustomerReservations(customerId);

    return res.status(200).json({
      success: true,
      data: reservations
    });

  } catch (error) {
    console.error("Get Customer Reservations Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while retrieving reservations."
    });
  }
};

// Update customer's pending reservation (2.2.3)
export const updateReservation = async (req, res) => {
  try {
    const customerId = req.customer.customer_id;
    const reservationId = Number(req.params.reservationId);

    if (!Number.isInteger(reservationId) || reservationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation ID."
      });
    }

    await updateCustomerReservation(
      customerId,
      reservationId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Reservation updated successfully!"
    });

  } catch (error) {
    console.error("Update Reservation Error:", error);

    const statusCode = error.message.includes("not found") ? 404 :
      error.message.includes("Only pending") ? 403 :
      error.message.includes("could not be updated") ? 409 :
      400;

    return res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};

// Cancel customer's pending reservation (2.2.3)
export const cancelReservation = async (req, res) => {
  try {
    const customerId = req.customer.customer_id;
    const reservationId = Number(req.params.reservationId);

    if (!Number.isInteger(reservationId) || reservationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid reservation ID."
      });
    }

    await cancelCustomerReservation(
      customerId,
      reservationId
    );

    return res.status(200).json({
      success: true,
      message: "Reservation cancelled successfully!"
    });

  } catch (error) {
    console.error("Cancel Reservation Error:", error);

    const statusCode = error.message.includes("not found") ? 404 :
      error.message.includes("Only pending") ? 403 :
      error.message.includes("could not be cancelled") ? 409 :
      500;

    return res.status(statusCode).json({
      success: false,
      message: error.message
    });
  }
};
