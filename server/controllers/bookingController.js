const Booking = require("../models/Booking");
const Venue = require("../models/Venue");
const Vendor = require("../models/Vendor");
const createBooking = async (req, res) => {
  try {
    const {
      bookingType,
      venue,
      vendor,
      eventName,
      eventDate,
      eventTime,
      guestCount,
      customerName,
      customerEmail,
      customerPhone,
      specialRequests,
    } = req.body;
    if (
      !bookingType ||
      !eventDate ||
      !customerName ||
      !customerEmail ||
      !customerPhone
    ) {
      return res.status(400).json({
        message: "Please provide all required booking details.",
      });
    }
    if (!["venue", "vendor"].includes(bookingType)) {
      return res.status(400).json({
        message: "Invalid booking type.",
      });
    }
    let selectedItem;
    let totalAmount;
    if (bookingType === "venue") {
      if (!venue) {
        return res.status(400).json({
          message: "Please select a venue.",
        });
      }
      selectedItem = await Venue.findById(venue);
      if (!selectedItem) {
        return res.status(404).json({
          message: "Venue not found.",
        });
      }
      totalAmount = selectedItem.price;
    } else {
      if (!vendor) {
        return res.status(400).json({
          message: "Please select a vendor.",
        });
      }
      selectedItem = await Vendor.findById(vendor);
      if (!selectedItem || !selectedItem.active) {
        return res.status(404).json({
          message: "Vendor not found or unavailable.",
        });
      }
      totalAmount = selectedItem.price;
    }
    const parsedDate = new Date(eventDate);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate <= new Date()) {
      return res.status(400).json({
        message: "Please select a valid future event date.",
      });
    }
    if (guestCount !== undefined && Number(guestCount) < 0) {
      return res.status(400).json({
        message: "Guest count cannot be negative.",
      });
    }
    const booking = await Booking.create({
      customer: req.user._id,
      venue: bookingType === "venue" ? venue : null,
      vendor: bookingType === "vendor" ? vendor : null,
      bookingType,
      eventName,
      eventDate: parsedDate,
      eventTime,
      guestCount,
      customerName,
      customerEmail,
      customerPhone,
      specialRequests,
      totalAmount,
    });
    res.status(201).json({
      message: "Booking created successfully!",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create booking.",
      error: error.message,
    });
  }
};
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customer", "name email phone")
      .populate("venue", "name location image price")
      .populate("vendor", "name category location image price")
      .sort({ createdAt: -1 });
    res.status(200).json({
      message: "Bookings fetched successfully!",
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings.",
      error: error.message,
    });
  }
};
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      customer: req.user._id,
    })
      .populate("venue", "name location image price")
      .populate("vendor", "name category location image price")
      .sort({ createdAt: -1 });
    res.status(200).json({
      message: "Your bookings fetched successfully!",
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your bookings.",
      error: error.message,
    });
  }
};
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("customer", "name email phone")
      .populate("venue")
      .populate("vendor");
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found.",
      });
    }
    if (
      req.user.role !== "admin" &&
      booking.customer._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not allowed to view this booking.",
      });
    }
    res.status(200).json({
      message: "Booking fetched successfully!",
      booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid booking ID.",
    });
  }
};
const updateBookingStatus = async (req, res) => {
  try {
    const { bookingStatus } = req.body;
    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Rejected",
      "Cancelled",
      "Completed",
    ];
    if (!allowedStatuses.includes(bookingStatus)) {
      return res.status(400).json({
        message: "Invalid booking status.",
      });
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { bookingStatus },
      { new: true, runValidators: true }
    );
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found.",
      });
    }
    res.status(200).json({
      message: "Booking status updated successfully!",
      booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update booking status.",
      error: error.message,
    });
  }
};
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      customer: req.user._id,
    });
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found.",
      });
    }
    if (!["Pending", "Confirmed"].includes(booking.bookingStatus)) {
      return res.status(400).json({
        message: "This booking cannot be cancelled.",
      });
    }
    booking.bookingStatus = "Cancelled";
    await booking.save();
    res.status(200).json({
      message: "Booking cancelled successfully!",
      booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to cancel booking.",
      error: error.message,
    });
  }
};
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentStatus, paymentMethod, transactionId, paidAmount } =
      req.body;
    const allowedStatuses = ["Pending", "Paid", "Failed", "Refunded"];
    if (!allowedStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        message: "Invalid payment status.",
      });
    }
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        message: "Booking not found.",
      });
    }
    if (paymentMethod !== undefined) {
      booking.paymentMethod = paymentMethod;
    }
    if (transactionId !== undefined) {
      booking.transactionId = transactionId;
    }
    if (paymentStatus === "Paid") {
      const amount = Number(paidAmount ?? booking.totalAmount);
      if (
        !Number.isFinite(amount) ||
        amount < 0 ||
        amount > booking.totalAmount
      ) {
        return res.status(400).json({
          message: "Invalid paid amount.",
        });
      }
      booking.paidAmount = amount;
      booking.paymentDate = new Date();
    }
    booking.paymentStatus = paymentStatus;
    await booking.save();
    res.status(200).json({
      message: "Payment status updated successfully!",
      booking,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update payment status.",
      error: error.message,
    });
  }
};
module.exports = {
  createBooking,
  getAllBookings,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking,
  updatePaymentStatus,
};