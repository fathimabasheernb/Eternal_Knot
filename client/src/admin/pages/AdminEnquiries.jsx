
import React, { useEffect, useMemo, useState } from "react";

import {
  Search,
  Eye,
  Trash2,
  Mail,
  Phone,
  CalendarDays,
  MessageSquare,
  X,
  RefreshCw,
  CheckCircle2,
  Clock,
  Filter,
} from "lucide-react";

const STORAGE_KEY = "eternalKnotEnquiries";

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700",
  Contacted: "bg-blue-50 text-blue-700",
  Completed: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-700",
};

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const loadEnquiries = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setEnquiries(Array.isArray(saved) ? saved : []);
    } catch (error) {
      console.error("Error loading enquiries:", error);
      setEnquiries([]);
    }
  };

  useEffect(() => {
    loadEnquiries();

    const handleUpdate = () => loadEnquiries();

    window.addEventListener(
      "eternalKnotEnquiriesUpdated",
      handleUpdate
    );

    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener(
        "eternalKnotEnquiriesUpdated",
        handleUpdate
      );

      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const saveEnquiries = (updated) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );

      setEnquiries(updated);

      window.dispatchEvent(
        new Event("eternalKnotEnquiriesUpdated")
      );
    } catch (error) {
      console.error("Error saving enquiries:", error);
      alert("Unable to save changes.");
    }
  };

  const updateStatus = (id, status) => {
    const updated = enquiries.map((item) =>
      item.id === id
        ? { ...item, status }
        : item
    );

    saveEnquiries(updated);

    if (selectedEnquiry?.id === id) {
      setSelectedEnquiry((previous) => ({
        ...previous,
        status,
      }));
    }
  };

  const deleteEnquiry = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    const updated = enquiries.filter(
      (item) => item.id !== id
    );

    saveEnquiries(updated);

    if (selectedEnquiry?.id === id) {
      setSelectedEnquiry(null);
    }
  };

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch = [
        item.name,
        item.email,
        item.phone,
        item.vendorName,
        item.message,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        (item.status || "Pending") === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, searchTerm, statusFilter]);

  const counts = {
    total: enquiries.length,
    pending: enquiries.filter(
      (item) => (item.status || "Pending") === "Pending"
    ).length,
    contacted: enquiries.filter(
      (item) => item.status === "Contacted"
    ).length,
    completed: enquiries.filter(
      (item) => item.status === "Completed"
    ).length,
    rejected: enquiries.filter(
      (item) => item.status === "Rejected"
    ).length,
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return "Not specified";
    }

    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "Not available";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return "Not available";
    }

    return parsed.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] p-5 md:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#806C6D]">
            Customer Management
          </p>

          <h1 className="mt-3 font-serif text-3xl text-[#300412] md:text-4xl">
            Customer Enquiries
          </h1>

          <p className="mt-3 text-sm text-[#806C6D]">
            Manage customer enquiries and follow up with wedding professionals.
          </p>
        </div>

        <button
          onClick={loadEnquiries}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#300412] px-5 py-3 text-sm font-semibold text-white transition hover:bg-black"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* STATISTICS */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {[
          {
            label: "Total Enquiries",
            value: counts.total,
            icon: MessageSquare,
          },
          {
            label: "Pending",
            value: counts.pending,
            icon: Clock,
          },
          {
            label: "Contacted",
            value: counts.contacted,
            icon: Phone,
          },
          {
            label: "Completed",
            value: counts.completed,
            icon: CheckCircle2,
          },
          {
            label: "Rejected",
            value: counts.rejected,
            icon: X,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#EEE5E0] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#806C6D]">
                  {stat.label}
                </span>

                <div className="rounded-xl bg-[#F5EFEB] p-3">
                  <Icon size={18} className="text-[#300412]" />
                </div>
              </div>

              <h2 className="mt-5 font-serif text-3xl font-semibold text-[#300412]">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* SEARCH AND FILTER */}
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#EEE5E0] bg-white p-5 md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#806C6D]"
          />

          <input
            type="text"
            placeholder="Search customer, email or vendor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-[#EAE2DE] py-3 pl-12 pr-4 text-sm outline-none focus:border-[#300412]"
          />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#EAE2DE] px-4">
          <Filter size={17} className="text-[#806C6D]" />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent py-3 text-sm outline-none"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Contacted">Contacted</option>
            <option value="Completed">Completed</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* ENQUIRY TABLE */}
      <div className="overflow-hidden rounded-2xl border border-[#EEE5E0] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#EEE5E0] p-5">
          <div>
            <h2 className="font-serif text-xl text-[#300412]">
              All Enquiries
            </h2>

            <p className="mt-1 text-xs text-[#806C6D]">
              {filteredEnquiries.length} enquiries found
            </p>
          </div>
        </div>

        {filteredEnquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#FAF7F2]">
                <tr className="text-[11px] uppercase tracking-wider text-[#806C6D]">
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Vendor</th>
                  <th className="px-6 py-4">Wedding Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EAE6]">
                {filteredEnquiries.map((item) => (
                  <tr
                    key={item.id}
                    className="transition hover:bg-[#FAF7F2]/70"
                  >
                    <td className="px-6 py-5">
                      <p className="font-semibold text-[#300412]">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-[#806C6D]">
                        {item.email}
                      </p>

                      <p className="mt-1 text-xs text-[#806C6D]">
                        {item.phone}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <p className="text-sm font-medium text-[#300412]">
                        {item.vendorName || "Not specified"}
                      </p>

                      <p className="mt-1 text-xs text-[#806C6D]">
                        {item.selectedPackage || "No package"}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-sm text-[#806C6D]">
                      {formatDate(item.eventDate)}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-2 text-[10px] font-bold ${statusStyles[item.status || "Pending"] || statusStyles.Pending}`}
                      >
                        {item.status || "Pending"}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedEnquiry(item)}
                          title="View enquiry"
                          className="rounded-lg bg-[#F3EFEB] p-2.5 text-[#300412] transition hover:bg-[#300412] hover:text-white"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          onClick={() => deleteEnquiry(item.id)}
                          title="Delete enquiry"
                          className="rounded-lg bg-red-50 p-2.5 text-red-600 transition hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-20 text-center">
            <MessageSquare
              size={40}
              className="mx-auto text-[#C8B9B2]"
            />

            <h3 className="mt-5 font-serif text-2xl text-[#300412]">
              No Enquiries Found
            </h3>

            <p className="mt-3 text-sm text-[#806C6D]">
              Customer enquiries will appear here when submitted.
            </p>
          </div>
        )}
      </div>

      {/* ENQUIRY DETAILS MODAL */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-[#EEE5E0] p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#806C6D]">
                  Enquiry Details
                </p>

                <h2 className="mt-2 font-serif text-2xl text-[#300412]">
                  {selectedEnquiry.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-full bg-[#F5EFEB] p-3 text-[#300412] hover:bg-[#300412] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 p-6">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#806C6D]">
                    Customer Name
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#300412]">
                    {selectedEnquiry.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#806C6D]">
                    Vendor
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#300412]">
                    {selectedEnquiry.vendorName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#806C6D]">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="mt-2 flex items-center gap-2 break-all text-sm font-semibold text-[#300412] hover:underline"
                  >
                    <Mail size={15} />
                    {selectedEnquiry.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-[#806C6D]">
                    Phone Number
                  </p>
                  <a
                    href={`tel:${selectedEnquiry.phone}`}
                    className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#300412] hover:underline"
                  >
                    <Phone size={15} />
                    {selectedEnquiry.phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-[#806C6D]">
                    Wedding Date
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#300412]">
                    <CalendarDays size={15} />
                    {formatDate(selectedEnquiry.eventDate)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#806C6D]">
                    Selected Package
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#300412]">
                    {selectedEnquiry.selectedPackage || "Not selected"}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF7F2] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#806C6D]">
                  Customer Requirements
                </p>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#300412]">
                  {selectedEnquiry.message || "No additional message provided."}
                </p>
              </div>

              <div>
                <p className="text-xs text-[#806C6D]">
                  Submitted On
                </p>

                <p className="mt-2 text-sm font-medium text-[#300412]">
                  {formatDateTime(selectedEnquiry.createdAt)}
                </p>
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#806C6D]">
                  Update Enquiry Status
                </label>

                <select
                  value={selectedEnquiry.status || "Pending"}
                  onChange={(e) =>
                    updateStatus(
                      selectedEnquiry.id,
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-[#EAE2DE] bg-white px-4 py-3 text-sm outline-none focus:border-[#300412]"
                >
                  <option value="Pending">Pending</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Completed">Completed</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

            </div>

            <div className="flex justify-end border-t border-[#EEE5E0] p-6">
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-full bg-[#300412] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-black"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
