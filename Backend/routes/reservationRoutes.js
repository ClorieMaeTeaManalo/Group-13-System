
import express from "express";
import {
  submitReservation,
  getReservations
} from "../controllers/reservationController.js";
import customerAuthMiddleware from "../middleware/customerAuthMiddleware.js";

const router = express.Router();

// Submit customer reservation (2.2.1)
router.post("/", customerAuthMiddleware, submitReservation);

// Display customer reservation records (2.2.2)
router.get("/", customerAuthMiddleware, getReservations);

export default router;
