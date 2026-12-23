import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Users,
  User,
  Mail,
  Phone,
  ClipboardList,
  Clock,
  Crown,
  Sparkles,
  Flower2,
  XCircle,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BookingDetails = () => {
  const { id } = useParams();
  const location = useLocation();

  const storedBookings = JSON.parse(
    localStorage.getItem("eternalKnotBookings") || "[]"
  );

  const booking =
    location.state?.booking ||
    storedBookings.find((item) => String(item.id) === String(id));

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (!booking) {
    return (
      <div className="min-h-screen bg-[#FAF7F2]">
        <Navbar />

        <section className="min-h-[65vh] flex flex-col items-center justify-center px-6 text-center">
          <ClipboardList size={55} className="text-[#B58A50] mb-6" />

          <h1 className="font-serif text-4xl text-[#300412] mb-4">
            Booking Not Found
          </h1>

          <p className="text-[#806C6D] text-sm mb-8">
            We couldn't find the requested booking.
          </p>

          <Link
            to="/my-bookings"
            className="bg-[#300412] text-[#FFCD77] px-7 py-3 rounded-full text-sm"
          >
            Back to My Bookings
          </Link>
        </section>

        <Footer />
      </div>
    );
  }

  const itemName =
    booking.itemName ||
    booking.venueName ||
    booking.vendorName ||
    booking.nameOfItem ||
    "Wedding Service";

  const cancelled = booking.status === "Cancelled";

  const Detail = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-full bg-[#F8F0E8] border border-[#EAD9C5] flex items-center justify-center shrink-0">
        <Icon size={18} className="text-[#A77B3D]" />
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-[2px] text-[#9A8580] mb-2">
          {label}
        </p>

        <p className="text-sm text-[#300412] font-medium break-words">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#300412] relative overflow-hidden">
        <div className="absolute -right-20 -top-32 w-96 h-96 border border-[#FFCD77]/10 rounded-full" />

        <div className="relative max-w-6xl mx-auto px-6 md:px-8 py-16 md:py-20">
          <Link
            to="/my-bookings"
            className="inline-flex items-center gap-2 text-[#FFCD77] text-xs uppercase tracking-wider mb-10 hover:gap-4 transition-all"
          >
            <ArrowLeft size={16} />
            Back to My Bookings
          </Link>

          <p className="text-[#FFCD77] text-[10px] uppercase tracking-[4px] mb-5">
            Eternal Knot · Booking Management
          </p>

          <h1 className="font-serif text-4xl md:text-6xl text-[#FFF8F0] mb-5">
            Booking Details
          </h1>

          <p className="text-[#E8D9CC]/70 text-sm">
            A closer look at your wedding arrangements.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Main */}
          <div className="lg:col-span-2 space-y-7">

            {/* Booking Overview */}
            <div className="bg-white border border-[#E9DFD4] rounded-xl p-6 md:p-9 shadow-sm">
              <div className="flex flex-wrap justify-between gap-4 mb-7">
                <div>
                  <p className="text-[#A77B3D] text-[10px] uppercase tracking-[3px] mb-3">
                    {booking.type === "venue"
                      ? "Venue Reservation"
                      : "Wedding Service"}
                  </p>

                  <h2 className="font-serif text-3xl text-[#300412]">
                    {itemName}
                  </h2>
                </div>

                <span
                  className={`h-fit px-4 py-2 rounded-full text-[9px] uppercase tracking-wider ${
                    cancelled
                      ? "bg-red-50 text-red-600"
                      : "bg-[#F8F0E8] text-[#A77B3D]"
                  }`}
                >
                  {cancelled ? "Cancelled" : "Pending Confirmation"}
                </span>
              </div>

              <div className="border-t border-[#EEE5DC] pt-7 grid sm:grid-cols-2 gap-8">
                <Detail
                  icon={ClipboardList}
                  label="Booking Reference"
                  value={booking.id}
                />

                <Detail
                  icon={CalendarDays}
                  label="Event Date"
                  value={formatDate(booking.eventDate)}
                />

                <Detail
                  icon={MapPin}
                  label="Location"
                  value={booking.location}
                />

                <Detail
                  icon={Users}
                  label="Expected Guests"
                  value={booking.guestCount}
                />
              </div>
            </div>

            {/* Package */}
            <div className="bg-white border border-[#E9DFD4] rounded-xl p-6 md:p-9 shadow-sm">
              <p className="text-[#A77B3D] text-[10px] uppercase tracking-[3px] mb-4">
                Your Selection
              </p>

              <h2 className="font-serif text-2xl text-[#300412] mb-6">
                Package Information
              </h2>

              {booking.packageName ? (
                <div className="bg-[#FAF7F2] border border-[#E9DFD4] rounded-lg p-5 flex items-center gap-4">
                  <Sparkles className="text-[#B58A50]" size={23} />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#9A8580] mb-1">
                      Selected Package
                    </p>

                    <p className="font-serif text-xl text-[#300412]">
                      {booking.packageName}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#806C6D]">
                  No specific package was selected.
                </p>
              )}
            </div>

            {/* Customer */}
            <div className="bg-white border border-[#E9DFD4] rounded-xl p-6 md:p-9 shadow-sm">
              <p className="text-[#A77B3D] text-[10px] uppercase tracking-[3px] mb-4">
                Customer Information
              </p>

              <h2 className="font-serif text-2xl text-[#300412] mb-7">
                Personal Details
              </h2>

              <div className="grid sm:grid-cols-2 gap-8">
                <Detail
                  icon={User}
                  label="Full Name"
                  value={booking.name}
                />

                <Detail
                  icon={Mail}
                  label="Email"
                  value={booking.email}
                />

                <Detail
                  icon={Phone}
                  label="Phone"
                  value={booking.phone}
                />
              </div>
            </div>

            {/* Additional Message */}
            {booking.message && (
              <div className="bg-white border border-[#E9DFD4] rounded-xl p-6 md:p-9 shadow-sm">
                <p className="text-[#A77B3D] text-[10px] uppercase tracking-[3px] mb-4">
                  Additional Requirements
                </p>

                <p className="text-sm text-[#806C6D] leading-8">
                  {booking.message}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside>
            <div className="bg-[#300412] rounded-xl p-7 md:p-8 text-white lg:sticky lg:top-24">
              <Crown size={27} className="text-[#FFCD77] mb-6" />

              <p className="text-[#FFCD77] text-[10px] uppercase tracking-[3px] mb-4">
                Booking Summary
              </p>

              <h2 className="font-serif text-3xl leading-tight mb-6">
                Your Special Day Matters.
              </h2>

              <div className="border-y border-[#FFCD77]/20 py-6 space-y-5">
                <div>
                  <p className="text-white/50 text-[9px] uppercase tracking-wider mb-2">
                    Reference Number
                  </p>

                  <p className="text-[#FFCD77] text-sm break-all">
                    {booking.id || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-[9px] uppercase tracking-wider mb-2">
                    Current Status
                  </p>

                  <p className="text-sm">
                    {cancelled
                      ? "Cancelled"
                      : "Awaiting Confirmation"}
                  </p>
                </div>

                <div>
                  <p className="text-white/50 text-[9px] uppercase tracking-wider mb-2">
                    Event Date
                  </p>

                  <p className="text-sm">
                    {formatDate(booking.eventDate)}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <p className="text-white/65 text-xs leading-7 mb-7">
                  Thank you for choosing Eternal Knot. We look
                  forward to being part of your celebration.
                </p>

                <Link
                  to="/my-bookings"
                  className="w-full flex items-center justify-center gap-2 bg-[#FFCD77] text-[#300412] py-4 rounded-full text-[10px] uppercase tracking-wider font-semibold hover:bg-white transition"
                >
                  <ArrowLeft size={15} />
                  Back to My Bookings
                </Link>
              </div>

              <Flower2
                size={23}
                className="text-[#FFCD77]/50 mx-auto mt-8"
              />
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookingDetails;