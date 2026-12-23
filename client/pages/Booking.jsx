import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  Users,
  Phone,
  Mail,
  User,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Clock,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { venues as initialVenues, vendors } from "../src/data/WeddingData";

const VENUES_STORAGE_KEY = "eternalKnotVenues";
const BOOKINGS_STORAGE_KEY = "eternalKnotBookings";

const getStoredVenues = () => {
  try {
    const savedVenues = localStorage.getItem(VENUES_STORAGE_KEY);

    return savedVenues
      ? JSON.parse(savedVenues)
      : initialVenues;
  } catch (error) {
    console.error("Error loading venues:", error);
    return initialVenues;
  }
};

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const bookingData = location.state || {};

  const selectedType = bookingData.type || "venue";
  const selectedId = bookingData.id;

  const [venueList, setVenueList] = useState(getStoredVenues);

  useEffect(() => {
    const updateVenues = () => {
      setVenueList(getStoredVenues());
    };

    window.addEventListener("eternalKnotVenuesUpdated", updateVenues);
    window.addEventListener("storage", updateVenues);

    return () => {
      window.removeEventListener("eternalKnotVenuesUpdated", updateVenues);
      window.removeEventListener("storage", updateVenues);
    };
  }, []);

  const selectedItem = useMemo(() => {
    const collection =
      selectedType === "vendor" ? vendors : venueList;

    return collection.find(
      (item) => String(item.id) === String(selectedId)
    );
  }, [selectedType, selectedId, venueList]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "Wedding",
    eventDate: "",
    guestCount: "",
    location: "",
    packageName: bookingData.packageName || "",
    message: "",
  });

  const packages = selectedItem?.packages || [];

  const selectedPackage = packages.find(
    (item) => item.name === formData.packageName
  );

  const packagePrice = Number(selectedPackage?.price || 0);
  const basePrice = Number(selectedItem?.price || 0);

  const estimatedPrice = selectedPackage
    ? packagePrice
    : basePrice;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedItem) {
      alert("Please select a venue or vendor first.");
      return;
    }

    const booking = {
      ...formData,
      id: `EK-${Date.now()}`,
      itemId: selectedItem.id,
      itemName: selectedItem.name,
      itemType: selectedType,
      itemImage: selectedItem.image,
      itemLocation: selectedItem.location,
      packageName: selectedPackage?.name || formData.packageName,
      packagePrice: estimatedPrice,
      status: "Pending",
      bookingStatus: "Pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const existingBookings = JSON.parse(
        localStorage.getItem(BOOKINGS_STORAGE_KEY) || "[]"
      );

      localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify([...existingBookings, booking])
      );

      window.dispatchEvent(
        new Event("eternalKnotBookingsUpdated")
      );

      navigate("/booking-confirmation", {
        state: { booking },
      });
    } catch (error) {
      console.error("Booking could not be saved:", error);
      alert("Unable to save your booking. Please try again.");
    }
  };

  if (!selectedItem) {
    return (
      <>
        <Navbar />

        <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FFF8F6] px-6 text-center">
          <Sparkles size={45} className="text-[#A77B3D] mb-5" />

          <h1 className="text-3xl font-serif text-[#300412]">
            Choose Your Wedding Service
          </h1>

          <p className="text-[#806C6D] mt-3 max-w-md">
            Please select a venue or wedding service before proceeding
            with your booking.
          </p>

          <button
            onClick={() => navigate("/explore")}
            className="mt-7 bg-[#300412] text-white px-8 py-3 rounded-full"
          >
            Explore Services
          </button>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <div className="bg-[#FFF8F6] min-h-screen">
      <Navbar />

      <section className="relative bg-[#300412] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#FFCD77] mb-8 hover:gap-3 transition-all"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <p className="uppercase tracking-[0.35em] text-xs text-[#FFCD77] mb-4">
            Your Celebration Begins Here
          </p>

          <h1 className="font-serif text-4xl md:text-6xl">
            Make Your <span className="text-[#FFCD77]">Booking</span>
          </h1>

          <p className="text-white/70 mt-5 max-w-xl leading-7">
            Tell us about your special day. We'll help bring every
            beautiful detail together.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Booking Form */}

          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-sm border border-[#EADDD8] p-6 md:p-10">

              <div className="mb-9">
                <p className="text-[#A77B3D] uppercase tracking-[0.25em] text-xs">
                  Booking Information
                </p>

                <h2 className="font-serif text-3xl text-[#300412] mt-3">
                  Tell Us About Your Day
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">

                {/* Personal Information */}

                <div>
                  <h3 className="font-serif text-xl text-[#300412] mb-5">
                    Personal Information
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Full Name *
                      </label>

                      <div className="relative">
                        <User
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                        />

                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full pl-11 pr-4 py-3 border border-[#EADDD8] rounded-xl outline-none focus:border-[#A77B3D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Email Address *
                      </label>

                      <div className="relative">
                        <Mail
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                        />

                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full pl-11 pr-4 py-3 border border-[#EADDD8] rounded-xl outline-none focus:border-[#A77B3D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Phone Number *
                      </label>

                      <div className="relative">
                        <Phone
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                        />

                        <input
                          required
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Your phone number"
                          className="w-full pl-11 pr-4 py-3 border border-[#EADDD8] rounded-xl outline-none focus:border-[#A77B3D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Event Location *
                      </label>

                      <div className="relative">
                        <MapPin
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                        />

                        <input
                          required
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          placeholder="Enter event location"
                          className="w-full pl-11 pr-4 py-3 border border-[#EADDD8] rounded-xl outline-none focus:border-[#A77B3D]"
                        />
                      </div>
                    </div>

                  </div>
                </div>

                <div className="border-t border-[#EADDD8]" />

                {/* Event Information */}

                <div>
                  <h3 className="font-serif text-xl text-[#300412] mb-5">
                    Event Information
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Event Type *
                      </label>

                      <select
                        required
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-[#EADDD8] rounded-xl bg-white outline-none focus:border-[#A77B3D]"
                      >
                        <option>Wedding</option>
                        <option>Engagement</option>
                        <option>Reception</option>
                        <option>Mehendi</option>
                        <option>Haldi</option>
                        <option>Pre-Wedding</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Event Date *
                      </label>

                      <div className="relative">
                        <CalendarDays
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                        />

                        <input
                          required
                          type="date"
                          name="eventDate"
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.eventDate}
                          onChange={handleChange}
                          className="w-full pl-11 pr-4 py-3 border border-[#EADDD8] rounded-xl outline-none focus:border-[#A77B3D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-[#806C6D]">
                        Expected Guests *
                      </label>

                      <div className="relative">
                        <Users
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A77B3D]"
                        />

                        <input
                          required
                          type="number"
                          min="1"
                          name="guestCount"
                          value={formData.guestCount}
                          onChange={handleChange}
                          placeholder="Number of guests"
                          className="w-full pl-11 pr-4 py-3 border border-[#EADDD8] rounded-xl outline-none focus:border-[#A77B3D]"
                        />
                      </div>
                    </div>

                    {packages.length > 0 && (
                      <div>
                        <label className="block text-sm mb-2 text-[#806C6D]">
                          Select Package
                        </label>

                        <select
                          name="packageName"
                          value={formData.packageName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-[#EADDD8] rounded-xl bg-white outline-none focus:border-[#A77B3D]"
                        >
                          <option value="">Choose a package</option>

                          {packages.map((pkg, index) => (
                            <option key={index} value={pkg.name}>
                              {pkg.name} - ₹
                              {Number(pkg.price).toLocaleString("en-IN")}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                  </div>
                </div>

                <div className="border-t border-[#EADDD8]" />

                {/* Additional Requirements */}

                <div>
                  <label className="block text-sm mb-2 text-[#806C6D]">
                    Additional Requirements
                  </label>

                  <textarea
                    rows="4"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your wedding plans..."
                    className="w-full px-4 py-3 border border-[#EADDD8] rounded-xl outline-none resize-none focus:border-[#A77B3D]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#300412] text-white py-4 rounded-full hover:bg-[#4A0A20] transition-all"
                >
                  Submit Booking Request
                  <ArrowRight size={19} />
                </button>

                <p className="text-xs text-center text-[#806C6D]">
                  Your booking request will be saved and marked as pending.
                </p>

              </form>
            </div>
          </div>

          {/* Booking Summary */}

          <aside className="lg:sticky lg:top-8 h-fit">

            <div className="bg-white rounded-3xl overflow-hidden border border-[#EADDD8] shadow-sm">

              <div className="relative h-64">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <div className="absolute bottom-5 left-5 text-white">
                  <span className="text-xs uppercase tracking-widest text-[#FFCD77]">
                    Selected {selectedType}
                  </span>

                  <h3 className="font-serif text-2xl mt-2">
                    {selectedItem.name}
                  </h3>
                </div>
              </div>

              <div className="p-6">

                <div className="flex items-center gap-2 text-sm text-[#806C6D] mb-5">
                  <MapPin size={16} className="text-[#A77B3D]" />
                  {selectedItem.location}
                </div>

                <div className="border-t border-[#EADDD8] pt-5 space-y-4">

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#806C6D]">
                      Starting Price
                    </span>

                    <span className="font-semibold text-[#300412]">
                      ₹{basePrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {selectedPackage && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-[#806C6D]">
                        Selected Package
                      </span>

                      <span className="text-sm font-medium text-[#300412]">
                        {selectedPackage.name}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#806C6D]">
                      Estimated Amount
                    </span>

                    <span className="text-xl font-semibold text-[#A77B3D]">
                      ₹{estimatedPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                </div>

                <div className="mt-6 bg-[#FFF8F6] rounded-2xl p-4">
                  <div className="flex gap-3 items-start">
                    <Clock
                      size={19}
                      className="text-[#A77B3D] mt-1"
                    />

                    <div>
                      <p className="text-sm font-medium text-[#300412]">
                        Booking Confirmation
                      </p>

                      <p className="text-xs text-[#806C6D] mt-1 leading-5">
                        Your request will be reviewed by the service provider.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex gap-3 items-center text-xs text-[#806C6D]">
                  <CheckCircle2 size={17} className="text-[#A77B3D]" />
                  No payment is collected at this stage.
                </div>

              </div>
            </div>

          </aside>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Booking;