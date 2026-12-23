import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  MapPin,
  Star,
  Users,
  Heart,
  CheckCircle2,
  CalendarDays,
  Phone,
  Mail,
  Building2,
  ChevronRight,
  ShieldCheck,
  Send,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useVenues } from "../src/data/venueStorage";

const VenueDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Get dynamically updated venues
  const venues = useVenues();

  const venue = venues.find(
    (item) => String(item.id) === String(id)
  );

  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guests: "",
    message: "",
  });

  if (!venue) {
    return (
      <>
        <Navbar />

        <div className="min-h-[65vh] flex flex-col items-center justify-center bg-[#FFF8F6] px-6 text-center">
          <Building2
            size={55}
            className="text-[#A77B3D] mb-5"
          />

          <h2 className="font-serif text-3xl text-[#300412]">
            Venue Not Found
          </h2>

          <p className="text-[#806C6D] mt-3">
            The venue you're looking for is unavailable.
          </p>

          <Link
            to="/explore"
            className="mt-7 bg-[#300412] text-white px-7 py-3 text-sm"
          >
            Explore Venues
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  const gallery = venue.gallery?.length
    ? venue.gallery
    : [venue.image];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(
      `Thank you, ${formData.name}! Your enquiry for ${venue.name} has been submitted.`
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      eventDate: "",
      guests: "",
      message: "",
    });
  };

  const overviewCards = [
    {
      icon: Users,
      title: "Guest Capacity",
      value: venue.capacity || "Contact for details",
    },
    {
      icon: Star,
      title: "Guest Rating",
      value: `${venue.rating || 0} / 5`,
    },
    {
      icon: Building2,
      title: "Venue Type",
      value: venue.category || "Wedding Venue",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-[#FFF8F6] min-h-screen">

        {/* BREADCRUMB */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex items-center gap-2 text-xs text-[#806C6D]">

            <Link to="/" className="hover:text-[#A77B3D]">
              Home
            </Link>

            <ChevronRight size={13} />

            <Link to="/explore" className="hover:text-[#A77B3D]">
              Explore
            </Link>

            <ChevronRight size={13} />

            <span className="text-[#300412]">
              {venue.name}
            </span>

          </div>
        </div>

        {/* VENUE HERO */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-12">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">

            <div>
              <p className="text-[#A77B3D] uppercase tracking-[4px] text-xs mb-3">
                {venue.category}
              </p>

              <h1 className="font-serif text-3xl md:text-5xl text-[#300412]">
                {venue.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-4">

                <span className="flex items-center gap-2 text-sm text-[#806C6D]">
                  <MapPin size={16} className="text-[#A77B3D]" />
                  {venue.location}
                </span>

                <span className="flex items-center gap-2 text-sm text-[#806C6D]">
                  <Star
                    size={16}
                    fill="#A77B3D"
                    className="text-[#A77B3D]"
                  />

                  {venue.rating || 0} ({venue.reviews || 0} reviews)
                </span>

              </div>
            </div>

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex items-center gap-2 border border-[#E8D9D5] px-5 py-3 text-sm text-[#300412] hover:border-[#A77B3D] transition"
            >
              <Heart
                size={17}
                className={
                  isFavorite
                    ? "fill-[#8B1E3F] text-[#8B1E3F]"
                    : ""
                }
              />

              {isFavorite ? "Saved" : "Save Venue"}
            </button>

          </div>

          {/* IMAGE GALLERY */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 h-auto md:h-[490px]">

            <div className="md:col-span-2 md:row-span-2 relative overflow-hidden h-[300px] md:h-full">

              <img
                src={gallery[activeImage] || venue.image}
                alt={venue.name}
                className="w-full h-full object-cover"
              />

              <span className="absolute bottom-5 left-5 bg-[#300412] text-[#FFCD77] px-4 py-2 text-xs tracking-wider uppercase">
                Featured Venue
              </span>

            </div>

            {gallery.slice(0, 3).map((image, index) => (

              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className="relative overflow-hidden h-40 md:h-full group"
              >
                <img
                  src={image}
                  alt={`${venue.name} gallery ${index + 1}`}
                  className={`w-full h-full object-cover group-hover:scale-110 transition duration-500 ${
                    activeImage === index ? "opacity-80" : ""
                  }`}
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition" />

              </button>

            ))}

          </div>

        </section>

        {/* MAIN CONTENT */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-20">

          <div className="grid lg:grid-cols-3 gap-12">

            {/* LEFT CONTENT */}
            <div className="lg:col-span-2">

              {/* OVERVIEW */}
              <div className="pb-10 border-b border-[#E8D9D5]">

                <p className="text-[#A77B3D] uppercase tracking-[3px] text-xs mb-4">
                  Welcome To
                </p>

                <h2 className="font-serif text-3xl text-[#300412] mb-5">
                  A Beautiful Space For Your Beautiful Beginning
                </h2>

                <p className="text-[#806C6D] leading-8 text-sm">
                  {venue.description ||
                    "Discover a beautiful space for your special celebration."}
                </p>

                {/* OVERVIEW CARDS */}
                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-5 mt-9 md:pb-0 md:grid md:grid-cols-3 md:overflow-visible">

                  {overviewCards.map((item, index) => (

                    <div
                      key={index}
                      className="min-w-[78%] sm:min-w-[45%] md:min-w-0 snap-start bg-white p-5 border border-[#F0E5E1]"
                    >
                      <item.icon
                        className="text-[#A77B3D] mb-3"
                        size={23}
                      />

                      <p className="text-xs text-[#806C6D]">
                        {item.title}
                      </p>

                      <p className="text-[#300412] font-semibold mt-2">
                        {item.value}
                      </p>
                    </div>

                  ))}

                </div>

                <p className="text-center text-[10px] tracking-widest text-[#A77B3D] mt-2 md:hidden">
                  SWIPE TO EXPLORE →
                </p>

              </div>

              {/* FACILITIES */}
              <div className="py-10 border-b border-[#E8D9D5]">

                <p className="text-[#A77B3D] uppercase tracking-[3px] text-xs mb-4">
                  Everything You Need
                </p>

                <h2 className="font-serif text-3xl text-[#300412] mb-8">
                  Facilities & Amenities
                </h2>

                <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-5 md:pb-0 md:grid md:grid-cols-2 md:gap-y-6 md:gap-x-10 md:overflow-visible">

                  {(venue.facilities || []).length > 0 ? (
                    venue.facilities.map((facility, index) => (

                      <div
                        key={index}
                        className="min-w-[78%] sm:min-w-[45%] md:min-w-0 snap-start bg-white border border-[#F0E5E1] p-5 flex items-center gap-3"
                      >
                        <CheckCircle2
                          size={19}
                          className="text-[#A77B3D] shrink-0"
                        />

                        <span className="text-sm text-[#806C6D]">
                          {facility}
                        </span>
                      </div>

                    ))
                  ) : (
                    <p className="text-sm text-[#806C6D]">
                      Contact the venue for facility information.
                    </p>
                  )}

                </div>

                {venue.facilities?.length > 1 && (
                  <p className="text-center text-[10px] tracking-widest text-[#A77B3D] mt-2 md:hidden">
                    SWIPE TO EXPLORE →
                  </p>
                )}

              </div>

              {/* EVENT TYPES */}
              <div className="py-10 border-b border-[#E8D9D5]">

                <p className="text-[#A77B3D] uppercase tracking-[3px] text-xs mb-4">
                  Celebrate Every Occasion
                </p>

                <h2 className="font-serif text-3xl text-[#300412] mb-7">
                  Suitable For
                </h2>

                <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-4 md:flex-wrap md:overflow-visible">

                  {(venue.eventTypes || []).length > 0 ? (
                    venue.eventTypes.map((event, index) => (

                      <span
                        key={index}
                        className="shrink-0 snap-start bg-[#F4E8E3] text-[#300412] px-5 py-3 text-sm"
                      >
                        {event}
                      </span>

                    ))
                  ) : (
                    <p className="text-sm text-[#806C6D]">
                      Contact the venue for available event types.
                    </p>
                  )}

                </div>

                {venue.eventTypes?.length > 2 && (
                  <p className="text-center text-[10px] tracking-widest text-[#A77B3D] mt-2 md:hidden">
                    SWIPE TO EXPLORE →
                  </p>
                )}

              </div>

              {/* LOCATION */}
              <div className="py-10 border-b border-[#E8D9D5]">

                <p className="text-[#A77B3D] uppercase tracking-[3px] text-xs mb-4">
                  Find Your Venue
                </p>

                <h2 className="font-serif text-3xl text-[#300412] mb-5">
                  Location & Address
                </h2>

                <div className="flex items-start gap-4 bg-white border border-[#F0E5E1] p-6">

                  <MapPin
                    className="text-[#A77B3D] shrink-0"
                    size={24}
                  />

                  <div>
                    <p className="font-semibold text-[#300412]">
                      {venue.name}
                    </p>

                    <p className="text-sm text-[#806C6D] mt-2">
                      {venue.address || venue.location}
                    </p>
                  </div>

                </div>

              </div>

              {/* REVIEWS */}
              <div className="py-10">

                <p className="text-[#A77B3D] uppercase tracking-[3px] text-xs mb-4">
                  Guest Experiences
                </p>

                <h2 className="font-serif text-3xl text-[#300412] mb-7">
                  Reviews & Ratings
                </h2>

                <div className="bg-white border border-[#F0E5E1] p-7 flex flex-col sm:flex-row items-center gap-7">

                  <div className="text-center">

                    <h3 className="font-serif text-5xl text-[#300412]">
                      {venue.rating || 0}
                    </h3>

                    <div className="flex justify-center text-[#A77B3D] mt-3">

                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="currentColor"
                        />
                      ))}

                    </div>

                    <p className="text-xs text-[#806C6D] mt-2">
                      {venue.reviews || 0} sample reviews
                    </p>

                  </div>

                  <div className="border-t sm:border-t-0 sm:border-l border-[#E8D9D5] pt-5 sm:pt-0 sm:pl-7 flex-1">

                    <p className="font-serif text-xl text-[#300412]">
                      A place for beautiful memories
                    </p>

                    <p className="text-sm text-[#806C6D] leading-7 mt-3">
                      Explore this venue's facilities, capacity and
                      event options before making your booking enquiry.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* RIGHT SIDEBAR */}
            <aside>

              <div className="bg-white border border-[#E8D9D5] p-7 lg:sticky lg:top-8">

                <p className="text-[#A77B3D] uppercase tracking-[3px] text-xs mb-4">
                  Venue Pricing
                </p>

                <p className="text-xs text-[#806C6D]">
                  Starting from
                </p>

                <h2 className="font-serif text-4xl text-[#300412] mt-2">
                  ₹{Number(venue.price || 0).toLocaleString("en-IN")}
                </h2>

                <p className="text-xs text-[#806C6D] mt-2">
                  Final pricing depends on your event requirements.
                </p>

                <div className="border-t border-[#E8D9D5] my-7" />

                <div className="space-y-5">

                  <div className="flex items-center gap-3">
                    <CalendarDays className="text-[#A77B3D]" size={19} />

                    <span className="text-sm text-[#806C6D]">
                      Flexible event dates
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="text-[#A77B3D]" size={19} />

                    <span className="text-sm text-[#806C6D]">
                      {venue.capacity || "Contact for capacity"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <ShieldCheck className="text-[#A77B3D]" size={19} />

                    <span className="text-sm text-[#806C6D]">
                      Enquiry directly to venue
                    </span>
                  </div>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate("/booking", {
                      state: {
                        type: "venue",
                        id: venue.id,
                      },
                    })
                  }
                  className="mt-8 w-full bg-[#300412] text-[#FFCD77] py-4 flex items-center justify-center gap-3 text-sm hover:bg-[#A77B3D] hover:text-white transition"
                >
                  Book Now
                  <CalendarDays size={16} />
                </button>

                <a
                  href="#booking-enquiry"
                  className="mt-3 w-full bg-[#300412] text-white py-4 flex items-center justify-center gap-3 text-sm hover:bg-[#571027] transition"
                >
                  Enquire About This Venue
                  <Send size={16} />
                </a>

                {venue.phone && (
                  <a
                    href={`tel:${venue.phone}`}
                    className="flex items-center gap-3 text-sm text-[#806C6D] hover:text-[#A77B3D] mt-6"
                  >
                    <Phone size={17} />
                    {venue.phone}
                  </a>
                )}

                {venue.email && (
                  <a
                    href={`mailto:${venue.email}`}
                    className="flex items-center gap-3 text-sm text-[#806C6D] hover:text-[#A77B3D] break-all mt-4"
                  >
                    <Mail size={17} />
                    {venue.email}
                  </a>
                )}

              </div>

            </aside>

          </div>

        </section>

        {/* BOOKING ENQUIRY */}
        <section
          id="booking-enquiry"
          className="bg-[#300412] py-20 px-6"
        >

          <div className="max-w-5xl mx-auto">

            <div className="text-center mb-12">

              <p className="text-[#FFCD77] uppercase tracking-[4px] text-xs mb-5">
                Start Your Celebration
              </p>

              <h2 className="font-serif text-3xl md:text-5xl text-white">
                Make Your Wedding
                <br />

                <span className="italic text-[#FFCD77]">
                  Unforgettable
                </span>
              </h2>

              <p className="text-white/60 text-sm mt-5">
                Send an enquiry to learn more about this venue.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white p-7 md:p-10 grid sm:grid-cols-2 gap-6"
            >

              <div>
                <label className="block text-xs text-[#806C6D] mb-2">
                  Your Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full border border-[#E8D9D5] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#806C6D] mb-2">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full border border-[#E8D9D5] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#806C6D] mb-2">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                  className="w-full border border-[#E8D9D5] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#806C6D] mb-2">
                  Expected Event Date
                </label>

                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full border border-[#E8D9D5] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#806C6D] mb-2">
                  Expected Guests
                </label>

                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  placeholder="Number of guests"
                  min="1"
                  className="w-full border border-[#E8D9D5] px-4 py-3 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#806C6D] mb-2">
                  Venue
                </label>

                <input
                  type="text"
                  value={venue.name}
                  readOnly
                  className="w-full border border-[#E8D9D5] bg-[#FFF8F6] px-4 py-3 text-sm text-[#806C6D] outline-none"
                />
              </div>

              <div className="sm:col-span-2">

                <label className="block text-xs text-[#806C6D] mb-2">
                  Additional Requirements
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about your wedding requirements..."
                  className="w-full border border-[#E8D9D5] px-4 py-3 text-sm outline-none resize-none focus:border-[#A77B3D]"
                />

              </div>

              <div className="sm:col-span-2">

                <button
                  type="submit"
                  className="bg-[#300412] text-white px-9 py-4 text-sm flex items-center justify-center gap-3 hover:bg-[#571027] transition"
                >
                  Submit Enquiry
                  <Send size={16} />
                </button>

              </div>

            </form>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default VenueDetails;