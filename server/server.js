const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const venueRoutes = require("./routes/venueRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());
mongoose
  .connect("mongodb+srv://fathimabasheer017_db_user:R9egCWTZnJlGJKTX@user.1gkvlfb.mongodb.net/")
  .then(() => {
    console.log("MongoDB connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB connection Error:", error.message);
  });
app.get("/", (req, res) => {
  res.send("ETERNAL KNOT Backend Server is Running!");
});
app.get("/api/test", (req, res) => {
  res.json({
    message: "ETERNAL KNOT Backend is Working Successfully!",
  });
});
app.use("/api/auth", authRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/bookings", bookingRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("\n ETERNAL KNOT Backend Started Successfully!");
  console.log(` Local URL: http://localhost:${PORT}`);
  console.log(` API Test: http://localhost:${PORT}/api/test`);
  console.log("--------------------------------------");
});