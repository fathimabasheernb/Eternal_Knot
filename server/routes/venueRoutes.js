const express = require("express");
const router = express.Router();
const {
  getVenues,
  getVenueById,
  addVenue,
  updateVenue,
  deleteVenue,
} = require("../controllers/venueController");
const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");
router.get("/", getVenues);
router.get("/:id", getVenueById);
router.post("/", protect, adminOnly, addVenue);
router.put("/:id", protect, adminOnly, updateVenue);
router.delete("/:id", protect, adminOnly, deleteVenue);
module.exports = router;