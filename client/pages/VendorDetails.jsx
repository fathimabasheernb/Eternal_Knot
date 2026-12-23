import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  MapPin,
  Star,
  Heart,
  ArrowLeft,
  CheckCircle2,
  Phone,
  Mail,
  Sparkles,
  Camera,
  Send,
  ArrowUpRight,
  ShieldCheck,
  Package,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { useVendors } from "../src/data/vendorStorage";

const VendorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Get dynamically updated vendors
  const vendors = useVendors();

  const vendor = vendors.find(
    (item) => String(item.id) === String(id)
  );

  const [selectedImage, setSelectedImage] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    message: "",
  });

  // CATEGORY NOT FOUND
  if (!vendor) {
    return (
      <div className="min-h-screen bg-[#FFF8F6]">
        <Navbar />

        <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
          <Sparkles size={40} className="text-[#A77B3D]" />

          <h1 className="mt-6 font-serif text-4xl text-[#300412]">
            Vendor Not Found
          </h1>

          <p className="mt-4 text-sm text-[#806C6D]">
            Sorry, this wedding professional could not be found.
          </p>

          <Link
            to="/explore"
            className="mt-8 rounded-full bg-[#300412] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#FFCD77]"
          >
            Back to Explore
          </Link>
        </div>

        <Footer />
      </div>
    );
  }

  const gallery = [
    vendor.image,
    ...(vendor.gallery || []),
  ].filter(Boolean);

  const activeImage =
    selectedImage || vendor.image || gallery[0] || "";

  const services = vendor.services || [];
  const packages = vendor.packages || [];

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const handleInputChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please complete the required fields.");
      return;
    }

    const enquiry = {
      id: Date.now().toString(),
      vendorId: vendor.id,
      vendorName: vendor.name,
      ...formData,
      selectedPackage:
        selectedPackage?.name || "Not selected",
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    // Save enquiry locally
    try {
      const savedEnquiries = JSON.parse(
        localStorage.getItem("eternalKnotEnquiries") || "[]"
      );

      savedEnquiries.push(enquiry);

      localStorage.setItem(
        "eternalKnotEnquiries",
        JSON.stringify(savedEnquiries)
      );

      window.dispatchEvent(
        new Event("eternalKnotEnquiriesUpdated")
      );

      alert(
        "Thank you! Your enquiry has been submitted successfully."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        eventDate: "",
        message: "",
      });
    } catch (error) {
      console.error("Error saving enquiry:", error);
      alert("Unable to submit your enquiry. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F6] text-[#300412]">
      <Navbar />

      {/* HERO IMAGE */}
      <section className="relative h-[380px] overflow-hidden md:h-[500px]">
        <img
          src={vendor.image}
          alt={vendor.name}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#20000D]/90 via-[#20000D]/35 to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-12 sm:px-8 md:pb-16">
          <Link
            to="/explore"
            className="absolute left-5 top-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:text-[#FFCD77] sm:left-8"
          >
            <ArrowLeft size={17} />
            Back to Explore
          </Link>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="rounded-full bg-[#FFCD77] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#300412]">
                {vendor.category}
              </span>

              <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
                {vendor.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/85">
                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#FFCD77]" />
                  {vendor.location}
                </span>

                <span className="flex items-center gap-2">
                  <Star
                    size={16}
                    fill="currentColor"
                    className="text-[#FFCD77]"
                  />
                  {vendor.rating || "New"} Rating
                </span>

                {vendor.reviews && (
                  <span>{vendor.reviews} Reviews</span>
                )}
              </div>
            </div>

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="flex w-fit items-center gap-3 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm text-white backdrop-blur-md transition hover:bg-white hover:text-[#300412]"
            >
              <Heart
                size={18}
                fill={isFavorite ? "#FFCD77" : "none"}
                className={isFavorite ? "text-[#FFCD77]" : ""}
              />
              {isFavorite ? "Saved" : "Save Provider"}
            </button>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_360px]">

          {/* LEFT CONTENT */}
          <div className="min-w-0">

            {/* QUICK INFORMATION */}
            <div className="mb-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                {
                  icon: Star,
                  label: "Rating",
                  value: vendor.rating || "New",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: vendor.location || "Not specified",
                },
                {
                  icon: Package,
                  label: "Packages",
                  value: packages.length || "Custom",
                },
                {
                  icon: ShieldCheck,
                  label: "Starting Price",
                  value: `₹${formatPrice(vendor.price)}`,
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#F0E5E3] bg-white p-4"
                  >
                    <div className="rounded-xl bg-[#FFF1E6] p-3">
                      <Icon
                        size={19}
                        className="text-[#A77B3D]"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                        {item.label}
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ABOUT */}
            <div className="mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                Get to Know
              </span>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                About the Provider
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#806C6D]">
                {vendor.description ||
                  `${vendor.name} provides professional wedding services in ${vendor.location}. Contact them to discuss your wedding requirements and create a celebration that matches your vision.`}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="flex items-center gap-2 rounded-full bg-[#F8EDE8] px-5 py-3 text-xs font-medium">
                  <CheckCircle2
                    size={15}
                    className="text-[#A77B3D]"
                  />
                  Professional Service
                </span>

                <span className="flex items-center gap-2 rounded-full bg-[#F8EDE8] px-5 py-3 text-xs font-medium">
                  <ShieldCheck
                    size={15}
                    className="text-[#A77B3D]"
                  />
                  Wedding Specialist
                </span>
              </div>
            </div>

            {/* SERVICES */}
            {services.length > 0 && (
              <div className="mb-16">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                  What We Offer
                </span>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                  Our Services
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 rounded-2xl border border-[#F0E5E3] bg-white p-5"
                    >
                      <div className="rounded-xl bg-[#FFF1E6] p-3">
                        <CheckCircle2
                          size={19}
                          className="text-[#A77B3D]"
                        />
                      </div>

                      <span className="text-sm font-medium">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PACKAGES */}
            <div className="mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                Choose Your Experience
              </span>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                Available Packages
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#806C6D]">
                Explore the available packages and select the one
                that suits your wedding requirements.
              </p>

              {packages.length > 0 ? (
                <div className="mt-9 grid gap-6 md:grid-cols-2">
                  {packages.map((item, index) => {
                    const isSelected =
                      selectedPackage?.name === item.name;

                    return (
                      <div
                        key={index}
                        className={`relative flex flex-col rounded-2xl border bg-white p-7 transition ${
                          isSelected
                            ? "border-[#A77B3D] shadow-lg"
                            : "border-[#F0E5E3] hover:border-[#D5B77F]"
                        }`}
                      >
                        {item.popular && (
                          <span className="absolute right-5 top-5 rounded-full bg-[#FFCD77] px-4 py-2 text-[9px] font-bold uppercase tracking-wider text-[#300412]">
                            Popular
                          </span>
                        )}

                        <div className="mb-5">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A77B3D]">
                            Package {index + 1}
                          </span>

                          <h3 className="mt-3 max-w-[75%] font-serif text-2xl">
                            {item.name}
                          </h3>
                        </div>

                        <p className="text-sm leading-7 text-[#806C6D]">
                          {item.description ||
                            "A thoughtfully designed package for your special celebration."}
                        </p>

                        <div className="my-7 border-y border-[#F0E5E3] py-5">
                          <span className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                            Package Price
                          </span>

                          <p className="mt-2 font-serif text-3xl font-semibold">
                            ₹{formatPrice(item.price)}
                          </p>
                        </div>

                        {item.features?.length > 0 && (
                          <div className="mb-7 space-y-4">
                            {item.features.map((feature, featureIndex) => (
                              <div
                                key={featureIndex}
                                className="flex items-start gap-3 text-sm text-[#806C6D]"
                              >
                                <CheckCircle2
                                  size={16}
                                  className="mt-0.5 shrink-0 text-[#A77B3D]"
                                />
                                {feature}
                              </div>
                            ))}
                          </div>
                        )}

                        <button
                          onClick={() =>
                            setSelectedPackage(
                              isSelected ? null : item
                            )
                          }
                          className={`mt-auto w-full rounded-full py-4 text-xs font-bold uppercase tracking-widest transition ${
                            isSelected
                              ? "bg-[#A77B3D] text-white"
                              : "bg-[#300412] text-[#FFCD77] hover:bg-[#A77B3D] hover:text-white"
                          }`}
                        >
                          {isSelected
                            ? "Package Selected"
                            : "Select Package"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-8 rounded-2xl border border-[#F0E5E3] bg-white p-8">
                  <Package
                    size={30}
                    className="text-[#A77B3D]"
                  />

                  <h3 className="mt-4 font-serif text-xl">
                    Custom Packages Available
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#806C6D]">
                    Contact this provider to discuss pricing and
                    create a package based on your requirements.
                  </p>
                </div>
              )}
            </div>

            {/* GALLERY */}
            {gallery.length > 0 && (
              <div className="mb-16">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                  Our Work
                </span>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
                  Portfolio Gallery
                </h2>

                <div className="mt-8 overflow-hidden rounded-2xl">
                  <img
                    src={activeImage}
                    alt={vendor.name}
                    className="h-[300px] w-full object-cover sm:h-[480px]"
                  />
                </div>

                <div className="mt-4 flex gap-4 overflow-x-auto pb-3">
                  {gallery.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(image)}
                      className={`h-24 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-28 sm:w-36 ${
                        activeImage === image
                          ? "border-[#A77B3D]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Portfolio ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* CONTACT INFORMATION */}
            <div className="rounded-2xl border border-[#F0E5E3] bg-white p-7 sm:p-9">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                Get in Touch
              </span>

              <h2 className="mt-4 font-serif text-3xl">
                Contact Information
              </h2>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#FFF1E6] p-4">
                    <Phone
                      size={20}
                      className="text-[#A77B3D]"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-[#806C6D]">
                      Phone Number
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {vendor.phone || "Contact through enquiry"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#FFF1E6] p-4">
                    <Mail
                      size={20}
                      className="text-[#A77B3D]"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#806C6D]">
                      Email Address
                    </p>

                    <p className="mt-1 break-all text-sm font-semibold">
                      {vendor.email || "Contact through enquiry"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="h-fit rounded-2xl border border-[#F0E5E3] bg-white p-7 shadow-sm lg:sticky lg:top-8">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
              Let's Plan Together
            </span>

            <h2 className="mt-4 font-serif text-3xl">
              Send an Enquiry
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#806C6D]">
              Interested in working with {vendor.name}? Share
              your details and requirements.
            </p>

            <button
              type="button"
              onClick={() =>
                navigate("/booking", {
                  state: {
                    type: "vendor",
                    id: vendor.id,
                    packageName: selectedPackage?.name || "",
                  },
                })
              }
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#300412] py-4 text-xs font-bold uppercase tracking-widest text-[#FFCD77] transition hover:bg-[#A77B3D] hover:text-white"
            >
              Book Now
              <ArrowUpRight size={16} />
            </button>

            {selectedPackage && (
              <div className="mt-6 rounded-xl bg-[#FFF1E6] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A77B3D]">
                  Selected Package
                </p>

                <p className="mt-2 font-serif text-lg">
                  {selectedPackage.name}
                </p>

                <p className="mt-1 text-sm font-semibold">
                  ₹{formatPrice(selectedPackage.price)}
                </p>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Your Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-[#E9DCDD] bg-[#FFFDFC] px-4 py-4 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-[#E9DCDD] bg-[#FFFDFC] px-4 py-4 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-xl border border-[#E9DCDD] bg-[#FFFDFC] px-4 py-4 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Wedding Date
                </label>

                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#E9DCDD] bg-[#FFFDFC] px-4 py-4 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Your Requirements
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell us about your wedding..."
                  className="w-full resize-none rounded-xl border border-[#E9DCDD] bg-[#FFFDFC] px-4 py-4 text-sm outline-none focus:border-[#A77B3D]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#300412] py-4 text-xs font-bold uppercase tracking-widest text-[#FFCD77] transition hover:bg-[#A77B3D] hover:text-white"
              >
                Send Enquiry
                <Send size={16} />
              </button>
            </form>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#FFF8F6] p-4">
              <ShieldCheck
                size={19}
                className="shrink-0 text-[#A77B3D]"
              />

              <p className="text-xs leading-6 text-[#806C6D]">
                Your enquiry details are used to help coordinate
                your wedding requirements.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#300412] px-6 py-16 text-center sm:px-12">
          <Camera
            size={30}
            className="mx-auto text-[#FFCD77]"
          />

          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl text-white sm:text-4xl">
            Every Beautiful Wedding Starts With the Right People
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
            Discover more talented professionals and make your
            wedding celebration unforgettable.
          </p>

          <Link
            to="/explore"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#300412] transition hover:bg-white"
          >
            Explore More
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VendorDetails;