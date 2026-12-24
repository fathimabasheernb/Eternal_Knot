const express = require("express");
const router = express.Router();
const {
  getVendors,
  getVendorById,
  addVendor,
  updateVendor,
  deleteVendor,
  updateVendorStatus,
} = require("../controllers/vendorController");
const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");
router.get("/", getVendors);
router.get("/:id", getVendorById);
router.post("/", protect, adminOnly, addVendor);
router.put("/:id", protect, adminOnly, updateVendor);
router.patch("/:id/status", protect, adminOnly, updateVendorStatus);
router.delete("/:id", protect, adminOnly, deleteVendor);
module.exports = router;