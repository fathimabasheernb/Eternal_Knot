import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  CalendarDays,
  MapPin,
  Users,
  User,
  Mail,
  Phone,
  ArrowRight,
  Home,
  Clock,
  Sparkles,
  Crown,
  Flower2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BookingConfirmation = () => {
  const location = useLocation();

  const storedBookings = JSON.parse(
    localStorage.getItem("eternalKnotBookings") || "[]"
  );

  const booking =
    location.state?.booking ||
    storedBookings[storedBookings.length - 1];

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

        <section className="min-h-[75vh] flex items-center justify-center px-6">
          <div className="text-center max-w-lg">
            <Flower2 size={55} className="text-[#B58A50] mx-auto mb-6" />

            <p className="text-[#A77B3D] uppercase tracking-[4px] text-xs mb-4">
              Eternal Knot
            </p>

            <h1 className="font-serif text-4xl text-[#300412] mb-4">
              No Booking Found
            </h1>

            <p className="text-[#806C6D] leading-7 mb-8">
              We couldn't find your booking details. Explore our
              wedding collections to begin your celebration.
            </p>

            <Link
              to="/explore"
              className="inline-flex items-center gap-3 bg-[#300412] text-[#FFCD77] px-8 py-4 rounded-full text-sm"
            >
              Explore Services <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  const reference = booking.id || "EK-BOOKING";

  const itemName =
    booking.itemName ||
    booking.venueName ||
    booking.vendorName ||
    booking.nameOfItem ||
    "Selected Wedding Service";

  const isVenue = booking.type === "venue";

  const Detail = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 shrink-0 rounded-full bg-[#F8F0E8] border border-[#EAD9C5] flex items-center justify-center">
        <Icon size={18} className="text-[#A77B3D]" />
      </div>

      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-[2px] text-[#9A8580] mb-1.5">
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

      {/* Luxury Hero */}
      <section className="relative overflow-hidden bg-[#300412] min-h-[480px] flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
          <div className="absolute -top-24 -left-20 w-96 h-96 border border-[#FFCD77] rounded-full" />
          <div className="absolute -bottom-32 -right-20 w-[450px] h-[450px] border border-[#FFCD77] rounded-full" />
          <div className="absolute top-10 right-[20%] w-32 h-32 border border-[#FFCD77] rotate-45" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full border border-[#FFCD77]/50 bg-[#FFCD77]/10 flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={42} className="text-[#FFCD77]" />
          </div>

          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-10 h-px bg-[#FFCD77]/60" />
            <span className="text-[#FFCD77] text-[10px] tracking-[5px] uppercase">
              Eternal Knot
            </span>
            <span className="w-10 h-px bg-[#FFCD77]/60" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl text-[#FFF8F0] leading-tight mb-6">
            A Beautiful Beginning
          </h1>

          <p className="text-[#E8D9CC] text-sm md:text-base leading-8 max-w-xl mx-auto">
            Your wedding booking request has been received.
            We're delighted to be a part of your special journey
            and look forward to making every detail memorable.
          </p>

          <div className="mt-9 inline-flex flex-col sm:flex-row items-center gap-3 border border-[#FFCD77]/30 bg-white/[0.04] px-7 py-4 rounded-xl">
            <span className="text-[#D8C4AD] text-[10px] tracking-[2px] uppercase">
              Booking Reference
            </span>

            <span className="text-[#FFCD77] font-serif text-lg tracking-wider">
              {reference}
            </span>
          </div>
        </div>
      </section>

      {/* Confirmation Content */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="text-center mb-12">
          <p className="text-[#A77B3D] text-[10px] uppercase tracking-[4px] mb-4">
            Your Celebration Details
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-[#300412]">
            Everything in One Place
          </h2>

          <div className="w-16 h-px bg-[#C5A66B] mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-7">

            {/* Status Card */}
            <div className="bg-white border border-[#E9DFD4] rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_rgba(48,4,18,0.04)]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#F8F0E8] flex items-center justify-center">
                  <Clock size={24} className="text-[#A77B3D]" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[2px] text-[#9A8580] mb-2">
                    Current Status
                  </p>

                  <h3 className="font-serif text-xl text-[#300412]">
                    Pending Confirmation
                  </h3>
                </div>

                <span className="ml-auto text-[9px] tracking-wider uppercase bg-[#F8F0E8] text-[#A77B3D] border border-[#EAD9C5] rounded-full px-3 py-2">
                  Submitted
                </span>
              </div>

              <div className="h-px bg-[#EEE5DC] my-6" />

              <p className="text-sm text-[#806C6D] leading-7">
                Your request has been successfully submitted.
                The selected venue or service provider will need
                to confirm availability and booking details.
              </p>
            </div>

            {/* Service Details */}
            <div className="bg-white border border-[#E9DFD4] rounded-2xl p-6 md:p-9 shadow-[0_12px_40px_rgba(48,4,18,0.04)]">
              <p className="text-[#A77B3D] text-[10px] tracking-[3px] uppercase mb-4">
                Your Selection
              </p>

              <h2 className="font-serif text-3xl text-[#300412] mb-8">
                {itemName}
              </h2>

              <div className="grid sm:grid-cols-2 gap-y-8 gap-x-6">
                <Detail
                  icon={MapPin}
                  label="Event Location"
                  value={booking.location}
                />

                <Detail
                  icon={CalendarDays}
                  label="Celebration Date"
                  value={formatDate(booking.eventDate)}
                />

                <Detail
                  icon={Users}
                  label="Expected Guests"
                  value={booking.guestCount}
                />

                <Detail
                  icon={Crown}
                  label="Selected Service"
                  value={isVenue ? "Wedding Venue" : "Wedding Service"}
                />
              </div>

              {booking.packageName && (
                <div className="mt-9 pt-7 border-t border-[#EEE5DC]">
                  <p className="text-[10px] uppercase tracking-[2px] text-[#9A8580] mb-3">
                    Selected Package
                  </p>

                  <div className="bg-[#FAF7F2] border border-[#E9DFD4] rounded-xl p-5">
                    <div className="flex items-center gap-3">
                      <Sparkles size={19} className="text-[#B58A50]" />

                      <h3 className="font-serif text-xl text-[#300412]">
                        {booking.packageName}
                      </h3>
                    </div>
                  </div>
                </div>
              )}

              {booking.message && (
                <div className="mt-7 pt-7 border-t border-[#EEE5DC]">
                  <p className="text-[10px] uppercase tracking-[2px] text-[#9A8580] mb-3">
                    Special Requirements
                  </p>

                  <p className="text-sm text-[#806C6D] leading-7">
                    {booking.message}
                  </p>
                </div>
              )}
            </div>

            {/* Customer Details */}
            <div className="bg-white border border-[#E9DFD4] rounded-2xl p-6 md:p-9 shadow-[0_12px_40px_rgba(48,4,18,0.04)]">
              <p className="text-[#A77B3D] text-[10px] tracking-[3px] uppercase mb-4">
                Personal Information
              </p>

              <h2 className="font-serif text-2xl text-[#300412] mb-8">
                Customer Details
              </h2>

              <div className="grid sm:grid-cols-2 gap-7">
                <Detail
                  icon={User}
                  label="Full Name"
                  value={booking.name}
                />

                <Detail
                  icon={Mail}
                  label="Email Address"
                  value={booking.email}
                />

                <Detail
                  icon={Phone}
                  label="Contact Number"
                  value={booking.phone}
                />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="bg-[#300412] rounded-2xl p-7 md:p-8 text-white lg:sticky lg:top-24 shadow-[0_20px_50px_rgba(48,4,18,0.15)]">
              <div className="w-12 h-12 border border-[#FFCD77]/40 rounded-full flex items-center justify-center mb-7">
                <Crown size={23} className="text-[#FFCD77]" />
              </div>

              <p className="text-[#FFCD77] text-[10px] uppercase tracking-[3px] mb-4">
                A Note From Us
              </p>

              <h2 className="font-serif text-3xl leading-tight mb-5">
                Every Detail Deserves to Be Beautiful.
              </h2>

              <p className="text-[#E8D9CC]/75 text-sm leading-8">
                Thank you for trusting Eternal Knot with your
                celebration. Keep your booking reference safe
                for future enquiries.
              </p>

              <div className="border-t border-[#FFCD77]/20 mt-8 pt-6">
                <p className="text-[#CDB9A6] text-[9px] uppercase tracking-[2px] mb-3">
                  Your Reference Number
                </p>

                <p className="font-serif text-xl text-[#FFCD77] break-all">
                  {reference}
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  to="/"
                  className="w-full flex items-center justify-center gap-3 bg-[#FFCD77] text-[#300412] rounded-full py-4 text-xs uppercase tracking-wider font-semibold hover:bg-white transition"
                >
                  <Home size={16} />
                  Return Home
                </Link>

                <Link
                  to="/my-bookings"
                  className="w-full flex items-center justify-center gap-3 border border-[#FFCD77]/40 text-[#FFCD77] rounded-full py-4 text-xs uppercase tracking-wider hover:bg-white/10 transition"
                >
                  My Bookings <ArrowRight size={16} />
                </Link>
              </div>

              <div className="text-center mt-8">
                <Flower2 size={21} className="text-[#FFCD77]/60 mx-auto" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookingConfirmation;