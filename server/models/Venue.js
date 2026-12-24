const mongoose = require("mongoose");
const venueSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: "Wedding Venue",
    },
    price: {
      type: Number,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
    },
    phone: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 0,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    gallery: {
      type: [String],
      default: [],
    },
    facilities: {
      type: [String],
      default: [],
    },
    eventTypes: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Venue", venueSchema);