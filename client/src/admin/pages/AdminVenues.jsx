import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  MapPin,
  Users,
  Pencil,
  Trash2,
  X,
  Star,
  Building2,
  IndianRupee,
  Eye,
  ImagePlus,
} from "lucide-react";

import { venues as initialVenues } from "../../data/WeddingData";

const STORAGE_KEY = "eternalKnotVenues";

const emptyForm = {
  name: "",
  location: "",
  category: "Auditorium",
  price: "",
  capacity: "",
  image: "",
  description: "",
  phone: "",
  email: "",
  address: "",
  featured: false,
};

const AdminVenues = () => {
  const [venues, setVenues] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    try {
      const savedVenues = localStorage.getItem(STORAGE_KEY);

      if (savedVenues) {
        setVenues(JSON.parse(savedVenues));
      } else {
        setVenues(initialVenues);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVenues));
      }
    } catch (error) {
      console.error("Unable to load venues:", error);
      setVenues(initialVenues);
    }
  }, []);

  const saveVenues = (updatedVenues) => {
    setVenues(updatedVenues);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedVenues));

    window.dispatchEvent(new Event("eternalKnotVenuesUpdated"));
  };

  const filteredVenues = venues.filter((venue) => {
    const searchText = search.toLowerCase();

    return (
      venue.name?.toLowerCase().includes(searchText) ||
      venue.location?.toLowerCase().includes(searchText) ||
      venue.category?.toLowerCase().includes(searchText)
    );
  });

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (venue) => {
    setEditingId(venue.id);

    setFormData({
      name: venue.name || "",
      location: venue.location || "",
      category: venue.category || "Auditorium",
      price: venue.price ?? "",
      capacity: venue.capacity || "",
      image: venue.image || "",
      description: venue.description || "",
      phone: venue.phone || "",
      email: venue.email || "",
      address: venue.address || "",
      featured: Boolean(venue.featured),
    });

    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.location.trim()) {
      alert("Please enter the venue name and location.");
      return;
    }

    const venueData = {
      ...formData,
      id: editingId || `venue-${Date.now()}`,
      price: Number(formData.price) || 0,
      rating: editingId
        ? venues.find((venue) => venue.id === editingId)?.rating || 0
        : 0,
      reviews: editingId
        ? venues.find((venue) => venue.id === editingId)?.reviews || 0
        : 0,
      gallery: editingId
        ? venues.find((venue) => venue.id === editingId)?.gallery || [formData.image]
        : [formData.image],
      facilities: editingId
        ? venues.find((venue) => venue.id === editingId)?.facilities || []
        : [],
      eventTypes: editingId
        ? venues.find((venue) => venue.id === editingId)?.eventTypes || []
        : [],
    };

    let updatedVenues;

    if (editingId) {
      updatedVenues = venues.map((venue) =>
        venue.id === editingId ? venueData : venue
      );
    } else {
      updatedVenues = [venueData, ...venues];
    }

    saveVenues(updatedVenues);
    setShowModal(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleDelete = (venue) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${venue.name}"?`
    );

    if (!confirmed) return;

    const updatedVenues = venues.filter(
      (item) => item.id !== venue.id
    );

    saveVenues(updatedVenues);

    if (selectedVenue?.id === venue.id) {
      setSelectedVenue(null);
    }
  };

  const toggleFeatured = (venue) => {
    const updatedVenues = venues.map((item) =>
      item.id === venue.id
        ? { ...item, featured: !item.featured }
        : item
    );

    saveVenues(updatedVenues);
  };

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#8B7777]">
            Manage your marketplace
          </p>

          <h1 className="font-serif text-3xl text-[#251B1B] sm:text-4xl">
            Venue Management
          </h1>

          <p className="mt-2 text-sm text-[#806F6F]">
            Manage wedding venues, pricing and venue information.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-[#300412]"
        >
          <Plus size={18} />
          Add New Venue
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#EEE8E1] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#827575]">Total Venues</p>
            <Building2 size={20} className="text-black" />
          </div>
          <h2 className="mt-3 font-serif text-3xl">{venues.length}</h2>
        </div>

        <div className="rounded-2xl border border-[#EEE8E1] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#827575]">Featured Venues</p>
            <Star size={20} className="text-black" />
          </div>
          <h2 className="mt-3 font-serif text-3xl">
            {venues.filter((venue) => venue.featured).length}
          </h2>
        </div>

        <div className="rounded-2xl border border-[#EEE8E1] bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#827575]">Venue Categories</p>
            <GridIcon />
          </div>
          <h2 className="mt-3 font-serif text-3xl">
            {new Set(venues.map((venue) => venue.category)).size}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#EEE8E1] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#897B7B]"
          />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search venue, location or category..."
            className="w-full rounded-full border border-[#EAE3DC] bg-[#FAF7F2] py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
          />
        </div>

        <p className="text-sm text-[#827575]">
          Showing <span className="font-semibold text-black">{filteredVenues.length}</span> venues
        </p>
      </div>

      {/* Venue Cards */}
      {filteredVenues.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D8CEC5] bg-white px-5 py-16 text-center">
          <Building2 size={35} className="mx-auto text-[#9B8D8D]" />
          <h3 className="mt-4 font-serif text-xl">No venues found</h3>
          <p className="mt-2 text-sm text-[#827575]">
            Try another search or add a new venue.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredVenues.map((venue) => (
            <div
              key={venue.id}
              className="group overflow-hidden rounded-2xl border border-[#EEE8E1] bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-52 overflow-hidden bg-[#F0EBE5]">
                {venue.image ? (
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#A99B91]">
                    <ImagePlus size={38} />
                  </div>
                )}

                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#300412]">
                  {venue.category}
                </span>

                <button
                  onClick={() => toggleFeatured(venue)}
                  className={`absolute right-4 top-4 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    venue.featured
                      ? "bg-black text-white"
                      : "bg-white text-black"
                  }`}
                >
                  <Star size={13} fill={venue.featured ? "currentColor" : "none"} />
                  {venue.featured ? "Featured" : "Feature"}
                </button>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <h3 className="font-serif text-xl text-[#251B1B]">
                    {venue.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-[#827575]">
                    <MapPin size={15} />
                    {venue.location}
                  </p>
                </div>

                <div className="flex items-center justify-between border-y border-[#F0EBE5] py-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#988989]">
                      Starting Price
                    </p>
                    <p className="mt-1 flex items-center gap-1 font-semibold text-[#251B1B]">
                      <IndianRupee size={15} />
                      {Number(venue.price || 0).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#988989]">
                      Capacity
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-[#251B1B]">
                      <Users size={15} />
                      {venue.capacity || "Not specified"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setSelectedVenue(venue)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#DED6CE] py-2.5 text-xs font-semibold transition hover:bg-[#FAF7F2]"
                  >
                    <Eye size={15} />
                    View
                  </button>

                  <button
                    onClick={() => openEditModal(venue)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black py-2.5 text-xs font-semibold text-white transition hover:bg-[#300412]"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(venue)}
                    className="rounded-full border border-[#E9DCDC] p-2.5 text-[#8C3030] transition hover:bg-[#FFF1F1]"
                    aria-label={`Delete ${venue.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-6 w-full max-w-2xl rounded-3xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#EEE8E1] px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[3px] text-[#958383]">
                  Eternal Knot Admin
                </p>

                <h2 className="mt-1 font-serif text-2xl">
                  {editingId ? "Edit Venue" : "Add New Venue"}
                </h2>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-full p-2 transition hover:bg-[#F5F1EC]"
                aria-label="Close modal"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  label="Venue Name *"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter venue name"
                  required
                />

                <FormField
                  label="Location *"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Kochi, Kerala"
                  required
                />

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#655858]">
                    Venue Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E8E0D8] bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-black"
                  >
                    <option>Auditorium</option>
                    <option>Convention Centre</option>
                    <option>Wedding Hall</option>
                    <option>Resort</option>
                    <option>Garden Venue</option>
                    <option>Beach Venue</option>
                  </select>
                </div>

                <FormField
                  label="Starting Price (₹)"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="85000"
                  min="0"
                />

                <FormField
                  label="Guest Capacity"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="1000 Guests"
                />

                <FormField
                  label="Phone Number"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                />

                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="venue@example.com"
                />

                <FormField
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Full venue address"
                />
              </div>

              <FormField
                label="Venue Image URL"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Paste an image URL"
              />

              {formData.image && (
                <img
                  src={formData.image}
                  alt="Venue preview"
                  className="h-40 w-full rounded-xl object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#655858]">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe the wedding venue..."
                  className="w-full resize-none rounded-xl border border-[#E8E0D8] bg-[#FAF7F2] px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E8E0D8] bg-[#FAF7F2] p-4">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="h-4 w-4 accent-black"
                />
                <span className="text-sm font-medium">
                  Display as a featured venue
                </span>
              </label>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full border border-[#DED6CE] px-7 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#300412]"
                >
                  {editingId ? "Save Changes" : "Add Venue"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Venue Details Modal */}
      {selectedVenue && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-6 w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">

            <div className="relative h-64 bg-[#F0EBE5]">
              {selectedVenue.image && (
                <img
                  src={selectedVenue.image}
                  alt={selectedVenue.name}
                  className="h-full w-full object-cover"
                />
              )}

              <button
                onClick={() => setSelectedVenue(null)}
                className="absolute right-4 top-4 rounded-full bg-white p-2"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#958383]">
                  {selectedVenue.category}
                </p>

                <h2 className="mt-2 font-serif text-3xl">
                  {selectedVenue.name}
                </h2>

                <p className="mt-2 flex items-center gap-2 text-sm text-[#827575]">
                  <MapPin size={16} />
                  {selectedVenue.location}
                </p>
              </div>

              <p className="text-sm leading-7 text-[#766868]">
                {selectedVenue.description || "No description available."}
              </p>

              <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[#FAF7F2] p-4">
                <div>
                  <p className="text-xs text-[#958383]">Starting Price</p>
                  <p className="mt-1 font-semibold">
                    {formatPrice(selectedVenue.price)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#958383]">Capacity</p>
                  <p className="mt-1 font-semibold">
                    {selectedVenue.capacity || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-[#655858]">
                <p><strong>Phone:</strong> {selectedVenue.phone || "Not provided"}</p>
                <p><strong>Email:</strong> {selectedVenue.email || "Not provided"}</p>
                <p><strong>Address:</strong> {selectedVenue.address || "Not provided"}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedVenue(null);
                  openEditModal(selectedVenue);
                }}
                className="w-full rounded-full bg-black py-3 text-sm font-semibold text-white transition hover:bg-[#300412]"
              >
                Edit Venue Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

const FormField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  min,
}) => (
  <div>
    <label className="mb-2 block text-xs font-semibold text-[#655858]">
      {label}
    </label>

    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      min={min}
      className="w-full rounded-xl border border-[#E8E0D8] bg-[#FAF7F2] px-4 py-3 text-sm outline-none transition focus:border-black"
    />
  </div>
);

const GridIcon = () => (
  <Building2 size={20} className="text-black" />
);

export default AdminVenues;