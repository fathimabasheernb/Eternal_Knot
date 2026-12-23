
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Admin
import AdminLayout from "../src/admin/componets/AdminLyout";
import AdminDashboard from "../src/admin/pages/AdminDashboard";
import AdminBookings from "../src/admin/pages/AdminBookings";
import AdminVenues from "../src/admin/pages/AdminVenues";
import AdminVendors from "../src/admin/pages/AdminVendors";
import AdminEnquiries from "../src/admin/pages/AdminEnquiries";

// Main Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Explore from "../pages/Explore";

// Booking Pages
import Booking from "../pages/Booking";
import BookingConfirmation from "../pages/BookingConfirmation";
import MyBookings from "../pages/MyBookings";
import BookingDetails from "../pages/BookingDetails";

// Details Pages
import VenueDetails from "../pages/VenueDetails";
import VendorDetails from "../pages/VendorDetails";
import CategoryPage from "../pages/CategoryPage";

// Authentication
import Login from "../components/auth/Login";
import Register from "../components/auth/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="venues" element={<AdminVenues />} />
          <Route path="vendors" element={<AdminVendors />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
        </Route>

        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/explore" element={<Explore />} />

        {/* Category and Details */}
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/venue/:id" element={<VenueDetails />} />
        <Route path="/vendor/:id" element={<VendorDetails />} />

        {/* Booking Flow */}
        <Route path="/booking" element={<Booking />} />
        <Route
          path="/booking-confirmation"
          element={<BookingConfirmation />}
        />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/booking-details/:id" element={<BookingDetails />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Redirects */}
        <Route
          path="/Explore"
          element={<Navigate to="/explore" replace />}
        />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
