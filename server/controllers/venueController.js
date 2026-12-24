const Venue = require("../models/Venue");
const getVenues = async (req, res) => {
  try {
    const venues = await Venue.find().sort({ createdAt: -1 });
    res.status(200).json({
      message: "Venues fetched successfully!",
      count: venues.length,
      venues,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch venues",
      error: error.message,
    });
  }
};
const getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findById(req.params.id);
    if (!venue) {
      return res.status(404).json({
        message: "Venue not found",
      });
    }
    res.status(200).json({
      message: "Venue fetched successfully!",
      venue,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid venue ID",
    });
  }
};
const addVenue = async (req, res) => {
  try {
    const {
      name,
      location,
      category,
      price,
      capacity,
      phone,
      email,
      address,
      image,
      description,
      featured,
      gallery,
      facilities,
      eventTypes,
    } = req.body;
    if (!name || !location || price === undefined || capacity === undefined) {
      return res.status(400).json({
        message: "Please provide name, location, price and capacity.",
      });
    }
    const venue = await Venue.create({
      name,
      location,
      category,
      price,
      capacity,
      phone,
      email,
      address,
      image,
      description,
      featured,
      gallery,
      facilities,
      eventTypes,
    });
    res.status(201).json({
      message: "Venue added successfully!",
      venue,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add venue",
      error: error.message,
    });
  }
};
const updateVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!venue) {
      return res.status(404).json({
        message: "Venue not found",
      });
    }
    res.status(200).json({
      message: "Venue updated successfully!",
      venue,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update venue",
      error: error.message,
    });
  }
};
const deleteVenue = async (req, res) => {
  try {
    const venue = await Venue.findByIdAndDelete(req.params.id);
    if (!venue) {
      return res.status(404).json({
        message: "Venue not found",
      });
    }
    res.status(200).json({
      message: "Venue deleted successfully!",
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete venue",
      error: error.message,
    });
  }
};
module.exports = {
  getVenues,
  getVenueById,
  addVenue,
  updateVenue,
  deleteVenue,
};