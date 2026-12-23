import React, { useEffect, useMemo, useState } from "react";

import {
  Search,
  CalendarDays,
  Users,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Filter,
  Package,
  ChevronDown,
  X,
  ClipboardList,
} from "lucide-react";

const STORAGE_KEY = "eternalKnotBookings";

const readBookings = () => {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const getStatus = (booking) => {
  const status = String(
    booking.status || booking.bookingStatus || "Pending"
  ).toLowerCase();

  if (status.includes("cancel")) return "Cancelled";
  if (status.includes("reject")) return "Rejected";

  if (
    status.includes("confirm") ||
    status.includes("approv")
  ) {
    return "Confirmed";
  }

  return "Pending";
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Not specified";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const getServiceName = (booking) =>
  booking.itemName ||
  booking.venueName ||
  booking.vendorName ||
  booking.nameOfItem ||
  "Wedding Service";

const getReference = (booking, index) =>
  booking.id || `EK-${String(index + 1).padStart(4, "0")}`;

const statusStyles = {
  Pending: "bg-orange-100 text-orange-800",
  Confirmed: "bg-green-100 text-green-800",
  Rejected: "bg-red-100 text-red-700",
  Cancelled: "bg-gray-100 text-gray-700",
};

const AdminBookings = () => {
  const [bookings, setBookings] = useState(readBookings);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const refreshBookings = () => {
    const latestBookings = readBookings();

    setBookings(latestBookings);

    setSelectedBooking((current) => {
      if (!current) return null;

      return (
        latestBookings.find(
          (booking) =>
            String(booking.id) === String(current.id)
        ) || null
      );
    });
  };

  useEffect(() => {
    window.addEventListener("storage", refreshBookings);

    window.addEventListener(
      "eternalKnotBookingsUpdated",
      refreshBookings
    );

    return () => {
      window.removeEventListener("storage", refreshBookings);

      window.removeEventListener(
        "eternalKnotBookingsUpdated",
        refreshBookings
      );
    };
  }, []);

  // UPDATE BOOKING STATUS
  const updateBookingStatus = (bookingId, newStatus) => {
    const confirmed = window.confirm(
      `Are you sure you want to mark this booking as ${newStatus.toLowerCase()}?`
    );

    if (!confirmed) return;

    const latestBookings = readBookings();

    const updated = latestBookings.map((booking) => {
      if (String(booking.id) !== String(bookingId)) {
        return booking;
      }

      return {
        ...booking,
        status: newStatus,
        bookingStatus: newStatus,
        updatedAt: new Date().toISOString(),
      };
    });

    const bookingFound = updated.some(
      (booking, index) =>
        String(booking.id) === String(bookingId) &&
        booking !== latestBookings[index]
    );

    if (!bookingFound) {
      alert(
        "Unable to update this booking. Please check its booking ID."
      );
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updated)
    );

    setBookings(updated);

    const updatedBooking = updated.find(
      (booking) =>
        String(booking.id) === String(bookingId)
    );

    setSelectedBooking(updatedBooking || null);

    window.dispatchEvent(
      new Event("eternalKnotBookingsUpdated")
    );

    alert(`Booking ${newStatus.toLowerCase()} successfully!`);
  };

  const filteredBookings = useMemo(() => {
    return bookings
      .map((booking, index) => ({
        ...booking,
        _reference: getReference(booking, index),
        _status: getStatus(booking),
      }))
      .filter((booking) => {
        const query = search.toLowerCase();

        const matchesSearch = [
          booking.name,
          booking.email,
          booking.phone,
          getServiceName(booking),
          booking._reference,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        );

        const matchesFilter =
          activeFilter === "All" ||
          booking._status === activeFilter;

        return matchesSearch && matchesFilter;
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
  }, [bookings, search, activeFilter]);

  const counts = {
    total: bookings.length,

    pending: bookings.filter(
      (booking) => getStatus(booking) === "Pending"
    ).length,

    confirmed: bookings.filter(
      (booking) => getStatus(booking) === "Confirmed"
    ).length,

    rejected: bookings.filter(
      (booking) => getStatus(booking) === "Rejected"
    ).length,
  };

  const filters = [
    "All",
    "Pending",
    "Confirmed",
    "Rejected",
    "Cancelled",
  ];

  const closeModal = () => setSelectedBooking(null);

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">

      {/* PAGE HEADING */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] uppercase tracking-[3px] text-[#806C6D]">
            Eternal Knot / Management
          </p>

          <h1 className="font-serif text-3xl sm:text-4xl">
            Booking Management
          </h1>

          <p className="mt-2 text-sm text-[#777]">
            Manage and review customer wedding booking requests.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-[#300412] px-5 py-3 text-xs text-white">
          <ClipboardList size={16} />
          {bookings.length} Total Bookings
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[
          {
            title: "Total Bookings",
            value: counts.total,
            icon: CalendarDays,
          },
          {
            title: "Pending Requests",
            value: counts.pending,
            icon: Clock,
          },
          {
            title: "Confirmed",
            value: counts.confirmed,
            icon: CheckCircle2,
          },
          {
            title: "Rejected",
            value: counts.rejected,
            icon: XCircle,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#EAE5DF] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#777]">
                  {item.title}
                </p>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#300412] text-white">
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-4 font-serif text-3xl">
                {item.value}
              </h2>
            </div>
          );
        })}
      </section>

      {/* BOOKING TABLE */}
      <section className="overflow-hidden rounded-2xl border border-[#EAE5DF] bg-white shadow-sm">

        <div className="space-y-5 border-b border-[#F0EAE4] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl">
                All Customer Bookings
              </h2>

              <p className="mt-1 text-xs text-[#777]">
                Review and manage all booking requests.
              </p>
            </div>

            <div className="relative w-full sm:max-w-[320px]">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777]"
              />

              <input
                type="search"
                placeholder="Search customer, service or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-[#EAE5DF] bg-[#FAF7F2] py-3 pl-11 pr-4 text-xs outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={16} className="mr-1 text-[#777]" />

            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-[11px] transition ${
                  activeFilter === filter
                    ? "bg-[#300412] text-white"
                    : "border border-[#EAE5DF] bg-white text-[#555] hover:border-black"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredBookings.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-[#FAF7F2] text-[10px] uppercase tracking-wider text-[#777]">
                  <th className="px-5 py-4 font-medium">Booking ID</th>
                  <th className="px-4 py-4 font-medium">Customer</th>
                  <th className="px-4 py-4 font-medium">Service</th>
                  <th className="px-4 py-4 font-medium">Event Date</th>
                  <th className="px-4 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredBookings.map((booking) => (
                  <tr
                    key={booking._reference}
                    className="border-b border-[#F0EAE4] transition hover:bg-[#FAF7F2]/60"
                  >
                    <td className="px-5 py-4">
                      <span className="text-xs font-semibold">
                        {booking._reference}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-semibold">
                        {booking.name || "Customer"}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777]">
                        {booking.email || "No email"}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-xs font-medium">
                        {getServiceName(booking)}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777]">
                        {booking.packageName || booking.type || "Service"}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="whitespace-nowrap text-xs">
                        {formatDate(booking.eventDate)}
                      </p>

                      <p className="mt-1 text-[10px] text-[#777]">
                        {booking.guestCount
                          ? `${booking.guestCount} guests`
                          : "Guest count not specified"}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-medium ${statusStyles[booking._status]}`}
                      >
                        {booking._status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => {
                          const latest = readBookings().find(
                            (item) =>
                              String(item.id) === String(booking.id)
                          );

                          setSelectedBooking(latest || booking);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-[10px] text-white transition hover:bg-[#300412]"
                      >
                        <Eye size={13} />
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <CalendarDays
              size={38}
              className="mx-auto mb-4 text-[#806C6D]"
            />

            <h3 className="font-serif text-xl">
              No bookings found
            </h3>

            <p className="mt-2 text-xs text-[#777]">
              {bookings.length
                ? "Try changing your search or filter."
                : "Customer booking requests will appear here."}
            </p>
          </div>
        )}

        <div className="border-t border-[#F0EAE4] px-5 py-4 text-xs text-[#777]">
          Showing {filteredBookings.length} of {bookings.length} bookings
        </div>
      </section>

      {/* DETAILS MODAL */}
      {selectedBooking && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-[650px] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#300412] px-6 py-5 text-white">
              <div>
                <p className="text-[10px] uppercase tracking-[3px] text-white/60">
                  Booking Details
                </p>

                <h2 className="mt-1 font-serif text-2xl">
                  {selectedBooking.id || "Booking"}
                </h2>
              </div>

              <button
                onClick={closeModal}
                className="rounded-full p-2 hover:bg-white/10"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-6 p-6">

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#777]">
                    Current Status
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-4 py-2 text-xs font-medium ${statusStyles[getStatus(selectedBooking)]}`}
                  >
                    {getStatus(selectedBooking)}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-wider text-[#777]">
                    Service
                  </p>

                  <p className="mt-2 text-sm font-semibold">
                    {getServiceName(selectedBooking)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-xl bg-[#FAF7F2] p-5 sm:grid-cols-2">

                {[
                  {
                    icon: Users,
                    label: "Customer",
                    value: selectedBooking.name,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: selectedBooking.email,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: selectedBooking.phone,
                  },
                  {
                    icon: CalendarDays,
                    label: "Event Date",
                    value: formatDate(selectedBooking.eventDate),
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: selectedBooking.location,
                  },
                  {
                    icon: Users,
                    label: "Guest Count",
                    value: selectedBooking.guestCount,
                  },
                  {
                    icon: Package,
                    label: "Selected Package",
                    value: selectedBooking.packageName,
                  },
                  {
                    icon: ChevronDown,
                    label: "Package Price",
                    value: selectedBooking.packagePrice
                      ? `₹${Number(selectedBooking.packagePrice).toLocaleString("en-IN")}`
                      : "Not specified",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label} className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                        <Icon size={16} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] text-[#777]">
                          {item.label}
                        </p>

                        <p className="mt-1 break-words text-xs font-medium">
                          {item.value || "Not specified"}
                        </p>
                      </div>
                    </div>
                  );
                })}

              </div>

              {selectedBooking.message && (
                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-wider text-[#777]">
                    Customer Message
                  </p>

                  <p className="rounded-xl border border-[#EAE5DF] bg-white p-4 text-xs leading-6 text-[#555]">
                    {selectedBooking.message}
                  </p>
                </div>
              )}

              {getStatus(selectedBooking) === "Pending" ? (
                <div className="flex flex-wrap gap-3 border-t border-[#EAE5DF] pt-5">

                  <button
                    onClick={() =>
                      updateBookingStatus(
                        selectedBooking.id,
                        "Confirmed"
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-xs text-white transition hover:bg-[#300412]"
                  >
                    <CheckCircle2 size={16} />
                    Approve Booking
                  </button>

                  <button
                    onClick={() =>
                      updateBookingStatus(
                        selectedBooking.id,
                        "Rejected"
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 px-5 py-3 text-xs text-red-700 transition hover:bg-red-50"
                  >
                    <XCircle size={16} />
                    Reject Booking
                  </button>

                </div>
              ) : getStatus(selectedBooking) === "Confirmed" ? (
                <div className="border-t border-[#EAE5DF] pt-5">
                  <button
                    onClick={() =>
                      updateBookingStatus(
                        selectedBooking.id,
                        "Cancelled"
                      )
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-red-200 px-5 py-3 text-xs text-red-700 transition hover:bg-red-50"
                  >
                    <XCircle size={16} />
                    Cancel Booking
                  </button>
                </div>
              ) : (
                <div className="border-t border-[#EAE5DF] pt-5 text-center text-xs text-[#777]">
                  This booking has already been processed.
                </div>
              )}

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminBookings;