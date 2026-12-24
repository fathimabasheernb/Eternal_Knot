const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Venue",
      default: null,
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      default: null,
    },
    bookingType: {
      type: String,
      enum: ["venue", "vendor"],
      required: true,
    },
    eventName: {
      type: String,
      default: "Wedding",
    },
    eventDate: {
      type: Date,
      required: true,
    },
    eventTime: {
      type: String,
      default: "",
    },
    guestCount: {
      type: Number,
      default: 0,
    },
    customerName: {
      type: String,
      required: true,
    },
    customerEmail: {
      type: String,
      required: true,
    },
    customerPhone: {
      type: String,
      required: true,
    },
    specialRequests: {
      type: String,
      default: "",
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    bookingStatus: {
      type: String,
      enum: ["Pending", "Confirmed", "Rejected", "Cancelled", "Completed"],
      default: "Pending",
    },
    paymentMethod: {
      type: String,
      default: "Not Selected",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    transactionId: {
      type: String,
      default: "",
    },
    paidAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    paymentDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Booking", bookingSchema);