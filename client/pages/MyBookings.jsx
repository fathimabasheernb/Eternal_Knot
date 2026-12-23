import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Users,
  ClipboardList,
  Clock,
  XCircle,
  ArrowRight,
  Trash2,
  Search,
  Sparkles,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const STORAGE_KEY = "eternalKnotBookings";

const getStoredBookings = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return saved.reverse();
  } catch (error) {
    console.error("Unable to load bookings:", error);
    return [];
  }
};

const MyBookings = () => {
  const [bookings, setBookings] = useState(getStoredBookings);

  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  // LISTEN FOR ADMIN BOOKING UPDATES
  useEffect(() => {
    const updateBookings = () => {
      setBookings(getStoredBookings());
    };

    window.addEventListener(
      "eternalKnotBookingsUpdated",
      updateBookings
    );

    window.addEventListener("storage", updateBookings);

    return () => {
      window.removeEventListener(
        "eternalKnotBookingsUpdated",
        updateBookings
      );

      window.removeEventListener("storage", updateBookings);
    };
  }, []);

  // SAVE BOOKINGS
  const saveBookings = (updatedBookings) => {
    setBookings(updatedBookings);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...updatedBookings].reverse())
    );

    window.dispatchEvent(
      new Event("eternalKnotBookingsUpdated")
    );
  };

  // NORMALIZE BOOKING STATUS
  const getStatus = (booking) => {
    const status = (
      booking.status ||
      booking.bookingStatus ||
      "Pending"
    ).toLowerCase();

    if (status === "confirmed" || status === "approved") {
      return "Confirmed";
    }

    if (status === "rejected") {
      return "Rejected";
    }

    if (status === "cancelled" || status === "canceled") {
      return "Cancelled";
    }

    return "Pending";
  };

  // STATUS COLORS
  const getStatusStyle = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-50 text-green-700";

      case "Rejected":
        return "bg-red-50 text-red-600";

      case "Cancelled":
        return "bg-gray-100 text-gray-600";

      default:
        return "bg-[#FFF0E0] text-[#A77B3D]";
    }
  };

  // CANCEL BOOKING
  const cancelBooking = (bookingId) => {
    if (!bookingId) {
      alert("Booking reference is missing.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    const updatedBookings = bookings.map((booking) =>
      String(booking.id) === String(bookingId)
        ? {
            ...booking,
            status: "Cancelled",
            bookingStatus: "Cancelled",
            updatedAt: new Date().toISOString(),
          }
        : booking
    );

    saveBookings(updatedBookings);
  };

  // SEARCH AND FILTER
  const filteredBookings = bookings.filter((booking) => {
    const itemName =
      booking.itemName ||
      booking.venueName ||
      booking.vendorName ||
      booking.nameOfItem ||
      "";

    const status = getStatus(booking);

    const search = searchTerm.toLowerCase();

    const matchesSearch = [
      itemName,
      booking.location,
      booking.name,
      booking.email,
      booking.id,
    ]
      .filter(Boolean)
      .some((value) =>
        String(value).toLowerCase().includes(search)
      );

    const matchesFilter =
      activeFilter === "All" ||
      status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not specified";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // GET ITEM NAME
  const getItemName = (booking) =>
    booking.itemName ||
    booking.venueName ||
    booking.vendorName ||
    booking.nameOfItem ||
    "Wedding Service";

  // GET BOOKING REFERENCE
  const getReference = (booking) =>
    booking.id || "Not available";

  // STATISTICS
  const pendingCount = bookings.filter(
    (booking) => getStatus(booking) === "Pending"
  ).length;

  const confirmedCount = bookings.filter(
    (booking) => getStatus(booking) === "Confirmed"
  ).length;

  const rejectedCount = bookings.filter(
    (booking) => getStatus(booking) === "Rejected"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => getStatus(booking) === "Cancelled"
  ).length;

  return (
    <div className="min-h-screen bg-[#FFF8F6]">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#300412] px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">

          <div className="flex items-center gap-2 text-[#FFCD77] text-xs tracking-[3px] uppercase mb-4">
            <Sparkles size={16} />
            Your Wedding Journey
          </div>

          <h1 className="text-4xl md:text-6xl font-serif text-white mb-5">
            My Bookings
          </h1>

          <p className="text-white/65 max-w-xl text-sm md:text-base leading-7">
            Keep track of your wedding bookings, selected services
            and upcoming celebrations, all in one place.
          </p>

        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">

        {/* STATISTICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">

          <div className="bg-white rounded-2xl p-5 border border-[#EADFD9]">
            <ClipboardList className="text-[#A77B3D] mb-4" size={24} />

            <p className="text-3xl font-serif text-[#300412]">
              {bookings.length}
            </p>

            <p className="text-xs text-[#806C6D] mt-1">
              Total Bookings
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#EADFD9]">
            <Clock className="text-[#A77B3D] mb-4" size={24} />

            <p className="text-3xl font-serif text-[#300412]">
              {pendingCount}
            </p>

            <p className="text-xs text-[#806C6D] mt-1">
              Pending
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#EADFD9]">
            <CheckCircle2 className="text-green-600 mb-4" size={24} />

            <p className="text-3xl font-serif text-[#300412]">
              {confirmedCount}
            </p>

            <p className="text-xs text-[#806C6D] mt-1">
              Confirmed
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#EADFD9]">
            <XCircle className="text-red-500 mb-4" size={24} />

            <p className="text-3xl font-serif text-[#300412]">
              {rejectedCount + cancelledCount}
            </p>

            <p className="text-xs text-[#806C6D] mt-1">
              Rejected / Cancelled
            </p>
          </div>

        </div>

        {/* SEARCH AND FILTERS */}
        <div className="flex flex-col gap-4 justify-between mb-8">

          <div className="relative w-full md:max-w-md">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
            />

            <input
              type="text"
              placeholder="Search bookings or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#EADFD9] rounded-full pl-12 pr-5 py-3.5 text-sm outline-none focus:border-[#A77B3D]"
            />

          </div>

          <div className="flex gap-2 flex-wrap">

            {[
              "All",
              "Pending",
              "Confirmed",
              "Rejected",
              "Cancelled",
            ].map((filter) => (

              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium transition ${
                  activeFilter === filter
                    ? "bg-[#300412] text-[#FFCD77]"
                    : "bg-white border border-[#EADFD9] text-[#806C6D]"
                }`}
              >
                {filter}
              </button>

            ))}

          </div>

        </div>

        {/* BOOKING LIST */}
        {filteredBookings.length > 0 ? (

          <div className="space-y-5">

            {filteredBookings.map((booking, index) => {

              const status = getStatus(booking);

              const canCancel =
                status === "Pending" ||
                status === "Confirmed";

              return (

                <div
                  key={booking.id || index}
                  className="bg-white rounded-2xl border border-[#EADFD9] overflow-hidden shadow-sm hover:shadow-md transition"
                >

                  <div className="p-5 md:p-7">

                    {/* BOOKING HEADER */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">

                      <div>

                        <div className="flex items-center gap-2 mb-3 flex-wrap">

                          <span className="text-[10px] uppercase tracking-[2px] text-[#A77B3D]">
                            {booking.type === "venue"
                              ? "Venue Booking"
                              : "Vendor Booking"}
                          </span>

                          <span
                            className={`text-[10px] px-3 py-1 rounded-full font-semibold ${getStatusStyle(status)}`}
                          >
                            {status === "Confirmed"
                              ? "Booking Confirmed"
                              : status === "Rejected"
                              ? "Booking Rejected"
                              : status === "Cancelled"
                              ? "Booking Cancelled"
                              : "Pending Confirmation"}
                          </span>

                        </div>

                        <h2 className="text-2xl font-serif text-[#300412] mb-2">
                          {getItemName(booking)}
                        </h2>

                        <p className="text-xs text-[#806C6D]">
                          Reference: {getReference(booking)}
                        </p>

                      </div>

                      {/* ACTIONS */}
                      <div className="flex flex-wrap items-center gap-3">

                        {booking.id && (
                          <Link
                            to={`/booking-details/${booking.id}`}
                            state={{ booking }}
                            className="inline-flex items-center gap-2 text-[#A77B3D] border border-[#EADFD9] rounded-full px-5 py-2.5 text-xs hover:bg-[#FFF8F6] transition"
                          >
                            View Details
                            <ArrowRight size={15} />
                          </Link>
                        )}

                        {canCancel && (
                          <button
                            onClick={() => cancelBooking(booking.id)}
                            className="flex items-center justify-center gap-2 text-red-500 border border-red-100 rounded-full px-5 py-2.5 text-xs hover:bg-red-50 transition"
                          >
                            <Trash2 size={15} />
                            Cancel Booking
                          </button>
                        )}

                      </div>

                    </div>

                    {/* BOOKING INFORMATION */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7 pt-6 border-t border-[#F0E6E1]">

                      <div className="flex items-center gap-3">
                        <CalendarDays className="text-[#A77B3D]" size={20} />

                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                            Event Date
                          </p>

                          <p className="text-sm text-[#300412] font-medium">
                            {formatDate(booking.eventDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin className="text-[#A77B3D]" size={20} />

                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                            Location
                          </p>

                          <p className="text-sm text-[#300412] font-medium">
                            {booking.location || "Not specified"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Users className="text-[#A77B3D]" size={20} />

                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                            Guests
                          </p>

                          <p className="text-sm text-[#300412] font-medium">
                            {booking.guestCount || booking.guests || "Not specified"}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* SELECTED PACKAGE */}
                    {booking.packageName && (
                      <div className="mt-5 bg-[#FFF8F6] rounded-xl p-4">

                        <p className="text-[10px] uppercase tracking-wider text-[#806C6D] mb-1">
                          Selected Package
                        </p>

                        <p className="text-sm font-semibold text-[#300412]">
                          {booking.packageName}
                        </p>

                      </div>
                    )}

                  </div>

                </div>

              );
            })}

          </div>

        ) : (

          /* EMPTY STATE */
          <div className="bg-white rounded-2xl border border-[#EADFD9] py-16 px-6 text-center">

            <div className="w-20 h-20 bg-[#FFF0E9] rounded-full flex items-center justify-center mx-auto mb-6">
              <CalendarCheck
                size={35}
                className="text-[#A77B3D]"
              />
            </div>

            <h2 className="text-2xl font-serif text-[#300412] mb-3">
              No Bookings Found
            </h2>

            <p className="text-sm text-[#806C6D] max-w-md mx-auto mb-7">
              {bookings.length === 0
                ? "You haven't made any wedding bookings yet. Start exploring our services."
                : "No bookings match your current search or filter."}
            </p>

            {bookings.length === 0 && (
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 bg-[#300412] text-[#FFCD77] px-7 py-3 rounded-full text-xs uppercase tracking-wider hover:bg-[#4A071B] transition"
              >
                Explore Services
                <ArrowRight size={16} />
              </Link>
            )}

          </div>

        )}

      </section>

      <Footer />
    </div>
  );
};

export default MyBookings;