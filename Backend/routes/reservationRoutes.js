
import express from "express";
import {
  submitReservation,
  getReservations,
  updateReservation,
  cancelReservation
} from "../controllers/reservationController.js";

import customerAuthMiddleware from "../middleware/customerAuthMiddleware.js";

const router = express.Router();

// Submit customer reservation (2.2.1)
router.post("/", customerAuthMiddleware, submitReservation);

// Display customer reservation records (2.2.2)
router.get("/", customerAuthMiddleware, getReservations);

// Update customer's pending reservation (2.2.3)
router.put("/:reservationId", customerAuthMiddleware, updateReservation);

// Cancel customer's pending reservation (2.2.3)
router.patch("/:reservationId/cancel", customerAuthMiddleware, cancelReservation);

export default router;
