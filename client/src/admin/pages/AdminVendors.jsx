import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  X,
  Star,
  MapPin,
  Phone,
  Mail,
  Users,
  Store,
  Eye,
  CheckCircle2,
  Sparkles,
  Filter,
  Image as ImageIcon,
} from "lucide-react";

import { vendors as initialVendors, categories } from "../../data/WeddingData";

const STORAGE_KEY = "eternalKnotVendors";

const emptyVendor = {
  name: "",
  category: "",
  location: "",
  rating: 0,
  reviews: 0,
  price: "",
  featured: false,
  image: "",
  description: "",
  phone: "",
  email: "",
  services: [],
  packages: [],
};

const AdminVendors = () => {
  const [vendors, setVendors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [viewingVendor, setViewingVendor] = useState(null);
  const [formData, setFormData] = useState(emptyVendor);
  const [serviceInput, setServiceInput] = useState("");
  const [packageInput, setPackageInput] = useState({
    name: "",
    price: "",
    description: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved !== null) {
      try {
        setVendors(JSON.parse(saved));
      } catch (error) {
        console.error("Error loading vendors:", error);
        setVendors(initialVendors);
      }
    } else {
      setVendors(initialVendors);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialVendors));
    }
  }, []);

  const saveVendors = (updatedVendors) => {
    setVendors(updatedVendors);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedVendors));
    window.dispatchEvent(new Event("eternalKnotVendorsUpdated"));
  };

  const categoryOptions = useMemo(() => {
    const vendorCategories = (categories || [])
      .filter((category) => category.id !== "venues")
      .map((category) => category.name);

    return ["All", ...new Set(vendorCategories)];
  }, []);

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const matchesSearch =
        vendor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vendor.category?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        vendor.category?.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [vendors, searchTerm, selectedCategory]);

  const openAddModal = () => {
    setEditingVendor(null);
    setFormData(emptyVendor);
    setServiceInput("");
    setPackageInput({ name: "", price: "", description: "" });
    setModalOpen(true);
  };

  const openEditModal = (vendor) => {
    setEditingVendor(vendor);
    setFormData({
      ...emptyVendor,
      ...vendor,
      services: Array.isArray(vendor.services) ? vendor.services : [],
      packages: Array.isArray(vendor.packages) ? vendor.packages : [],
    });
    setServiceInput("");
    setPackageInput({ name: "", price: "", description: "" });
    setModalOpen(true);
  };

  const updateField = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const addService = () => {
    const value = serviceInput.trim();

    if (!value) return;

    setFormData((previous) => ({
      ...previous,
      services: [...(previous.services || []), value],
    }));

    setServiceInput("");
  };

  const removeService = (index) => {
    setFormData((previous) => ({
      ...previous,
      services: previous.services.filter((_, i) => i !== index),
    }));
  };

  const addPackage = () => {
    if (!packageInput.name.trim() || !packageInput.price) {
      alert("Please enter the package name and price.");
      return;
    }

    setFormData((previous) => ({
      ...previous,
      packages: [
        ...(previous.packages || []),
        {
          id: `PKG-${Date.now()}`,
          name: packageInput.name.trim(),
          price: Number(packageInput.price),
          description: packageInput.description.trim(),
        },
      ],
    }));

    setPackageInput({ name: "", price: "", description: "" });
  };

  const removePackage = (index) => {
    setFormData((previous) => ({
      ...previous,
      packages: previous.packages.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.category || !formData.location.trim()) {
      alert("Please complete the vendor name, category and location.");
      return;
    }

    const vendorData = {
      ...formData,
      id: editingVendor?.id || `vendor-${Date.now()}`,
      name: formData.name.trim(),
      location: formData.location.trim(),
      price: Number(formData.price) || 0,
      rating: Number(formData.rating) || 0,
      reviews: Number(formData.reviews) || 0,
      featured: Boolean(formData.featured),
      services: formData.services || [],
      packages: formData.packages || [],
    };

    let updatedVendors;

    if (editingVendor) {
      updatedVendors = vendors.map((vendor) =>
        String(vendor.id) === String(editingVendor.id)
          ? vendorData
          : vendor
      );
    } else {
      updatedVendors = [vendorData, ...vendors];
    }

    saveVendors(updatedVendors);
    setModalOpen(false);
    setEditingVendor(null);
    setFormData(emptyVendor);

    alert(editingVendor ? "Vendor updated successfully!" : "Vendor added successfully!");
  };

  const deleteVendor = (vendor) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${vendor.name}?`
    );

    if (!confirmed) return;

    const updatedVendors = vendors.filter(
      (item) => String(item.id) !== String(vendor.id)
    );

    saveVendors(updatedVendors);
  };

  const toggleFeatured = (vendor) => {
    const updatedVendors = vendors.map((item) =>
      String(item.id) === String(vendor.id)
        ? { ...item, featured: !item.featured }
        : item
    );

    saveVendors(updatedVendors);
  };

  const openViewModal = (vendor) => {
    setViewingVendor(vendor);
    setViewModalOpen(true);
  };

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  const stats = [
    {
      label: "Total Vendors",
      value: vendors.length,
      icon: Store,
    },
    {
      label: "Featured Vendors",
      value: vendors.filter((vendor) => vendor.featured).length,
      icon: Star,
    },
    {
      label: "Categories",
      value: new Set(vendors.map((vendor) => vendor.category)).size,
      icon: Sparkles,
    },
    {
      label: "Vendor Reviews",
      value: vendors.reduce(
        (total, vendor) => total + Number(vendor.reviews || 0),
        0
      ),
      icon: Users,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-4 sm:p-6 lg:p-8">
      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#806C6D]">
            Marketplace Management
          </p>
          <h1 className="font-serif text-3xl text-[#300412] sm:text-4xl">
            Vendors Management
          </h1>
          <p className="mt-2 text-sm text-[#806C6D]">
            Manage wedding professionals and their services.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#300412]"
        >
          <Plus size={18} />
          Add New Vendor
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="border border-[#E9E1DC] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#806C6D]">{stat.label}</p>
                  <h2 className="mt-2 text-3xl font-semibold text-[#300412]">
                    {stat.value.toLocaleString("en-IN")}
                  </h2>
                </div>
                <div className="flex h-12 w-12 items-center justify-center bg-[#F3EEEA] text-black">
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SEARCH AND FILTER */}
      <div className="mb-6 flex flex-col gap-4 border border-[#E9E1DC] bg-white p-4 md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search vendor name, location or category..."
            className="w-full border border-[#E9E1DC] py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="relative md:w-64">
          <Filter
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full appearance-none border border-[#E9E1DC] bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-black"
          >
            {categoryOptions.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* VENDOR GRID */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-serif text-xl text-[#300412]">
          All Vendors
        </h2>
        <p className="text-sm text-[#806C6D]">
          {filteredVendors.length} results
        </p>
      </div>

      {filteredVendors.length === 0 ? (
        <div className="border border-[#E9E1DC] bg-white px-5 py-16 text-center">
          <Store size={42} className="mx-auto mb-4 text-gray-300" />
          <h3 className="font-serif text-xl text-[#300412]">
            No vendors found
          </h3>
          <p className="mt-2 text-sm text-[#806C6D]">
            Try another search or add a new vendor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {filteredVendors.map((vendor) => (
            <div
              key={vendor.id}
              className="overflow-hidden border border-[#E9E1DC] bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-52 bg-[#F3EEEA]">
                {vendor.image ? (
                  <img
                    src={vendor.image}
                    alt={vendor.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gray-400">
                    <ImageIcon size={40} />
                  </div>
                )}

                {vendor.featured && (
                  <span className="absolute left-4 top-4 flex items-center gap-1 bg-black px-3 py-1.5 text-xs font-semibold text-white">
                    <Star size={13} fill="currentColor" />
                    Featured
                  </span>
                )}

                <span className="absolute bottom-4 right-4 bg-white px-3 py-1.5 text-xs font-semibold text-[#300412]">
                  {vendor.category || "Vendor"}
                </span>
              </div>

              <div className="p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl text-[#300412]">
                      {vendor.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-[#806C6D]">
                      <MapPin size={14} />
                      {vendor.location || "Location not provided"}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-sm font-semibold text-[#300412]">
                    <Star size={15} fill="#300412" />
                    {Number(vendor.rating || 0).toFixed(1)}
                  </div>
                </div>

                <div className="mb-5 flex items-center justify-between border-y border-[#EEE7E2] py-3">
                  <div>
                    <p className="text-xs text-[#806C6D]">Starting Price</p>
                    <p className="mt-1 font-semibold text-[#300412]">
                      {formatPrice(vendor.price)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#806C6D]">Reviews</p>
                    <p className="mt-1 font-semibold text-[#300412]">
                      {vendor.reviews || 0}
                    </p>
                  </div>
                </div>

                <div className="mb-5 flex flex-wrap gap-2">
                  {(vendor.services || []).slice(0, 3).map((service, index) => (
                    <span
                      key={`${service}-${index}`}
                      className="bg-[#F5F1ED] px-3 py-1.5 text-xs text-[#806C6D]"
                    >
                      {service}
                    </span>
                  ))}

                  {vendor.services?.length > 3 && (
                    <span className="px-2 py-1.5 text-xs text-[#806C6D]">
                      +{vendor.services.length - 3} more
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => openViewModal(vendor)}
                    title="View details"
                    className="flex items-center justify-center border border-[#E9E1DC] py-2.5 text-[#300412] transition hover:bg-[#F5F1ED]"
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    onClick={() => toggleFeatured(vendor)}
                    title={vendor.featured ? "Remove featured" : "Mark featured"}
                    className={`flex items-center justify-center border border-[#E9E1DC] py-2.5 transition ${
                      vendor.featured
                        ? "bg-black text-white"
                        : "text-[#300412] hover:bg-[#F5F1ED]"
                    }`}
                  >
                    <Star size={17} />
                  </button>

                  <button
                    onClick={() => openEditModal(vendor)}
                    title="Edit vendor"
                    className="flex items-center justify-center border border-[#E9E1DC] py-2.5 text-[#300412] transition hover:bg-[#F5F1ED]"
                  >
                    <Edit3 size={17} />
                  </button>

                  <button
                    onClick={() => deleteVendor(vendor)}
                    title="Delete vendor"
                    className="flex items-center justify-center border border-[#E9E1DC] py-2.5 text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-6">
          <div className="my-auto max-h-[94vh] w-full max-w-3xl overflow-y-auto bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E9E1DC] bg-white px-5 py-5 sm:px-7">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#806C6D]">
                  Vendor Details
                </p>
                <h2 className="mt-1 font-serif text-2xl text-[#300412]">
                  {editingVendor ? "Edit Vendor" : "Add New Vendor"}
                </h2>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField label="Vendor Name *">
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="admin-input"
                    placeholder="Enter vendor name"
                  />
                </FormField>

                <FormField label="Category *">
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => updateField("category", e.target.value)}
                    className="admin-input"
                  >
                    <option value="">Select category</option>
                    {categoryOptions
                      .filter((item) => item !== "All")
                      .map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                  </select>
                </FormField>

                <FormField label="Location *">
                  <input
                    required
                    value={formData.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    className="admin-input"
                    placeholder="Thrissur, Kerala"
                  />
                </FormField>

                <FormField label="Starting Price (₹)">
                  <input
                    type="number"
                    min="0"
                    value={formData.price}
                    onChange={(e) => updateField("price", e.target.value)}
                    className="admin-input"
                    placeholder="25000"
                  />
                </FormField>

                <FormField label="Phone Number">
                  <input
                    value={formData.phone || ""}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="admin-input"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </FormField>

                <FormField label="Email Address">
                  <input
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="admin-input"
                    placeholder="vendor@example.com"
                  />
                </FormField>

                <FormField label="Rating">
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formData.rating}
                    onChange={(e) => updateField("rating", e.target.value)}
                    className="admin-input"
                  />
                </FormField>

                <FormField label="Number of Reviews">
                  <input
                    type="number"
                    min="0"
                    value={formData.reviews}
                    onChange={(e) => updateField("reviews", e.target.value)}
                    className="admin-input"
                  />
                </FormField>
              </div>

              <FormField label="Image URL">
                <input
                  value={formData.image || ""}
                  onChange={(e) => updateField("image", e.target.value)}
                  className="admin-input"
                  placeholder="https://example.com/vendor-image.jpg"
                />
              </FormField>

              {formData.image && (
                <div className="h-40 overflow-hidden border border-[#E9E1DC] bg-[#F5F1ED]">
                  <img
                    src={formData.image}
                    alt="Vendor preview"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}

              <FormField label="Description">
                <textarea
                  rows="4"
                  value={formData.description || ""}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="admin-input resize-none"
                  placeholder="Write about this vendor and their services..."
                />
              </FormField>

              {/* SERVICES */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#300412]">
                  Services Offered
                </label>

                <div className="flex gap-2">
                  <input
                    value={serviceInput}
                    onChange={(e) => setServiceInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addService();
                      }
                    }}
                    className="admin-input"
                    placeholder="Enter a service"
                  />
                  <button
                    type="button"
                    onClick={addService}
                    className="bg-black px-5 text-white hover:bg-[#300412]"
                  >
                    <Plus size={19} />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(formData.services || []).map((service, index) => (
                    <span
                      key={`${service}-${index}`}
                      className="flex items-center gap-2 bg-[#F3EEEA] px-3 py-2 text-sm text-[#300412]"
                    >
                      {service}
                      <button
                        type="button"
                        onClick={() => removeService(index)}
                        className="text-red-500"
                      >
                        <X size={14} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* PACKAGES */}
              <div className="border-t border-[#E9E1DC] pt-5">
                <h3 className="mb-4 font-serif text-xl text-[#300412]">
                  Vendor Packages
                </h3>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <input
                    value={packageInput.name}
                    onChange={(e) =>
                      setPackageInput({ ...packageInput, name: e.target.value })
                    }
                    className="admin-input"
                    placeholder="Package name"
                  />

                  <input
                    type="number"
                    min="0"
                    value={packageInput.price}
                    onChange={(e) =>
                      setPackageInput({ ...packageInput, price: e.target.value })
                    }
                    className="admin-input"
                    placeholder="Price (₹)"
                  />

                  <input
                    value={packageInput.description}
                    onChange={(e) =>
                      setPackageInput({
                        ...packageInput,
                        description: e.target.value,
                      })
                    }
                    className="admin-input"
                    placeholder="Short description"
                  />
                </div>

                <button
                  type="button"
                  onClick={addPackage}
                  className="mt-3 flex items-center gap-2 border border-black px-4 py-2 text-sm font-semibold text-black hover:bg-black hover:text-white"
                >
                  <Plus size={16} />
                  Add Package
                </button>

                <div className="mt-4 space-y-3">
                  {(formData.packages || []).map((item, index) => (
                    <div
                      key={item.id || index}
                      className="flex items-start justify-between gap-3 border border-[#E9E1DC] p-4"
                    >
                      <div>
                        <p className="font-semibold text-[#300412]">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-[#806C6D]">
                          {item.description}
                        </p>
                        <p className="mt-2 text-sm font-semibold text-black">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removePackage(index)}
                        className="p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* FEATURED */}
              <label className="flex cursor-pointer items-center gap-3 border border-[#E9E1DC] p-4">
                <input
                  type="checkbox"
                  checked={Boolean(formData.featured)}
                  onChange={(e) => updateField("featured", e.target.checked)}
                  className="h-4 w-4 accent-black"
                />
                <div>
                  <p className="text-sm font-semibold text-[#300412]">
                    Feature this vendor
                  </p>
                  <p className="mt-1 text-xs text-[#806C6D]">
                    Mark this vendor as a featured marketplace provider.
                  </p>
                </div>
              </label>

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9E1DC] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border border-[#E9E1DC] px-6 py-3 text-sm font-semibold text-[#300412] hover:bg-[#F5F1ED]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-black px-7 py-3 text-sm font-semibold text-white hover:bg-[#300412]"
                >
                  {editingVendor ? "Save Changes" : "Add Vendor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DETAILS MODAL */}
      {viewModalOpen && viewingVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E9E1DC] p-5">
              <h2 className="font-serif text-2xl text-[#300412]">
                Vendor Details
              </h2>
              <button
                onClick={() => setViewModalOpen(false)}
                className="p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={22} />
              </button>
            </div>

            {viewingVendor.image && (
              <img
                src={viewingVendor.image}
                alt={viewingVendor.name}
                className="h-64 w-full object-cover"
              />
            )}

            <div className="space-y-5 p-6">
              <div>
                <h3 className="font-serif text-2xl text-[#300412]">
                  {viewingVendor.name}
                </h3>
                <p className="mt-2 text-sm text-[#806C6D]">
                  {viewingVendor.category} · {viewingVendor.location}
                </p>
              </div>

              <p className="text-sm leading-7 text-[#806C6D]">
                {viewingVendor.description || "No description available."}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailItem
                  icon={<Phone size={17} />}
                  label="Phone"
                  value={viewingVendor.phone || "Not provided"}
                />
                <DetailItem
                  icon={<Mail size={17} />}
                  label="Email"
                  value={viewingVendor.email || "Not provided"}
                />
                <DetailItem
                  icon={<Star size={17} />}
                  label="Rating"
                  value={`${viewingVendor.rating || 0} / 5`}
                />
                <DetailItem
                  icon={<CheckCircle2 size={17} />}
                  label="Starting Price"
                  value={formatPrice(viewingVendor.price)}
                />
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-[#300412]">
                  Services
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(viewingVendor.services || []).length ? (
                    viewingVendor.services.map((service, index) => (
                      <span
                        key={`${service}-${index}`}
                        className="bg-[#F3EEEA] px-3 py-2 text-sm text-[#300412]"
                      >
                        {service}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-[#806C6D]">No services listed.</p>
                  )}
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-[#300412]">
                  Packages
                </h4>
                {(viewingVendor.packages || []).length ? (
                  <div className="space-y-3">
                    {viewingVendor.packages.map((item, index) => (
                      <div
                        key={item.id || index}
                        className="border border-[#E9E1DC] p-4"
                      >
                        <div className="flex justify-between gap-3">
                          <p className="font-semibold text-[#300412]">
                            {item.name}
                          </p>
                          <p className="font-semibold text-black">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                        <p className="mt-2 text-sm text-[#806C6D]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#806C6D]">No packages listed.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .admin-input {
          width: 100%;
          border: 1px solid #E9E1DC;
          background: white;
          padding: 12px 14px;
          font-size: 14px;
          color: #300412;
          outline: none;
          transition: border-color 0.2s;
        }

        .admin-input:focus {
          border-color: #000000;
        }

        .admin-input::placeholder {
          color: #A69A96;
        }
      `}</style>
    </div>
  );
};

const FormField = ({ label, children }) => (
  <div>
    <label className="mb-2 block text-sm font-semibold text-[#300412]">
      {label}
    </label>
    {children}
  </div>
);

const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 border border-[#E9E1DC] p-4">
    <div className="text-[#300412]">{icon}</div>
    <div>
      <p className="text-xs text-[#806C6D]">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-[#300412]">
        {value}
      </p>
    </div>
  </div>
);

export default AdminVendors;