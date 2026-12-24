const Vendor = require("../models/Vendor");
const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({ createdAt: -1 });
    res.status(200).json({
      message: "Vendors fetched successfully!",
      count: vendors.length,
      vendors,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch vendors",
      error: error.message,
    });
  }
};
const getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }
    res.status(200).json({
      message: "Vendor fetched successfully!",
      vendor,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid vendor ID",
    });
  }
};
const addVendor = async (req, res) => {
  try {
    const {
      name,
      category,
      location,
      description,
      image,
      gallery,
      phone,
      email,
      address,
      price,
      services,
      packages,
      featured,
      active,
      verified,
    } = req.body;
    if (!name || !category || !location) {
      return res.status(400).json({
        message: "Name, category and location are required.",
      });
    }
    const vendor = await Vendor.create({
      name,
      category,
      location,
      description,
      image,
      gallery,
      phone,
      email,
      address,
      price,
      services,
      packages,
      featured,
      active,
      verified,
    });
    res.status(201).json({
      message: "Vendor added successfully!",
      vendor,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add vendor",
      error: error.message,
    });
  }
};
const updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }
    res.status(200).json({
      message: "Vendor updated successfully!",
      vendor,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update vendor",
      error: error.message,
    });
  }
};
const deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }
    res.status(200).json({
      message: "Vendor deleted successfully!",
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete vendor",
      error: error.message,
    });
  }
};
const updateVendorStatus = async (req, res) => {
  try {
    const { active, verified, featured } = req.body;
    const updates = {};
    if (typeof active === "boolean") updates.active = active;
    if (typeof verified === "boolean") updates.verified = verified;
    if (typeof featured === "boolean") updates.featured = featured;
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide a valid status to update.",
      });
    }
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );
    if (!vendor) {
      return res.status(404).json({
        message: "Vendor not found",
      });
    }
    res.status(200).json({
      message: "Vendor status updated successfully!",
      vendor,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update vendor status",
      error: error.message,
    });
  }
};
module.exports = {
  getVendors,
  getVendorById,
  addVendor,
  updateVendor,
  deleteVendor,
  updateVendorStatus,
};