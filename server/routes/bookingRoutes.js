const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  updatePaymentStatus,
} = require("../controllers/bookingController");
const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");
router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.patch("/:id/cancel", protect, cancelBooking);
router.get("/", protect, adminOnly, getAllBookings);
router.patch("/:id/status", protect, adminOnly, updateBookingStatus);
router.patch("/:id/payment", protect, adminOnly, updatePaymentStatus);
router.get("/:id", protect, getBookingById);
module.exports = router;