
import Reservation from "../models/Reservation.js";

// Get today's date
const getTodayString = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");
};

// Validate reservation information
const validateReservation = (reservationData) => {
  const {
    check_in,
    check_out,
    guests,
    special_requests
  } = reservationData;

  // Validate required fields
  if (!check_in || !check_out || guests === undefined || guests === null) {
    throw new Error("Check-in date, check-out date, and number of guests are required.");
  }

  // Validate date format and actual calendar dates
  const isValidDate = (date) => {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return false;
    }

    const parsedDate = new Date(`${date}T00:00:00Z`);

    return !Number.isNaN(parsedDate.getTime()) &&
      parsedDate.toISOString().slice(0, 10) === date;
  };

  if (!isValidDate(check_in) || !isValidDate(check_out)) {
    throw new Error("Please enter valid check-in and check-out dates.");
  }

  // Check-in must not be in the past
  if (check_in < getTodayString()) {
    throw new Error("Check-in date cannot be in the past.");
  }

  // Check-out must be after check-in
  if (check_out <= check_in) {
    throw new Error("Check-out date must be after check-in date.");
  }

  // Validate number of guests
  if (
    !Number.isInteger(Number(guests)) ||
    Number(guests) <= 0
  ) {
    throw new Error("Number of guests must be a positive whole number.");
  }

  // Validate special requests
  if (
    special_requests !== undefined &&
    special_requests !== null &&
    typeof special_requests !== "string"
  ) {
    throw new Error("Special requests must be valid text.");
  }

  return {
    check_in,
    check_out,
    guests: Number(guests),
    special_requests: special_requests?.trim() || ""
  };
};

// Validate and create customer reservation
const createReservation = async (customerId, reservationData) => {
  const validatedData = validateReservation(reservationData);

  // Save reservation
  const reservationId = await Reservation.create({
    customer_id: customerId,
    ...validatedData
  });

  return reservationId;
};

// Retrieve reservations belonging to the logged-in customer
export const getCustomerReservations = async (customerId) => {
  return await Reservation.findByCustomerId(customerId);
};

// Update customer's own pending reservation
export const updateCustomerReservation = async (
  customerId,
  reservationId,
  reservationData
) => {
  // Check reservation ownership
  const reservation = await Reservation.findByIdAndCustomerId(
    reservationId,
    customerId
  );

  if (!reservation) {
    throw new Error("Reservation not found or you are not allowed to modify it.");
  }

  // Only pending reservations can be updated
  if (reservation.status !== "pending") {
    throw new Error("Only pending reservations can be updated.");
  }

  // Validate updated information
  const validatedData = validateReservation(reservationData);

  const affectedRows = await Reservation.updatePendingByIdAndCustomerId(
    reservationId,
    customerId,
    validatedData
  );

  if (affectedRows === 0) {
    throw new Error("Reservation could not be updated. Please try again.");
  }

  return true;
};

// Cancel customer's own pending reservation
export const cancelCustomerReservation = async (
  customerId,
  reservationId
) => {
  // Check reservation ownership
  const reservation = await Reservation.findByIdAndCustomerId(
    reservationId,
    customerId
  );

  if (!reservation) {
    throw new Error("Reservation not found or you are not allowed to modify it.");
  }

  // Only pending reservations can be cancelled
  if (reservation.status !== "pending") {
    throw new Error("Only pending reservations can be cancelled.");
  }

  const affectedRows = await Reservation.cancelPendingByIdAndCustomerId(
    reservationId,
    customerId
  );

  if (affectedRows === 0) {
    throw new Error("Reservation could not be cancelled. Please try again.");
  }

  return true;
};

export default createReservation;
