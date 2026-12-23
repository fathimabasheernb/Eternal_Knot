import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  Users,
  Store,
  Wallet,
  TrendingUp,
  ChartNoAxesColumnIncreasing,
  CalendarCheck,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  ClipboardList,
  Heart,
} from "lucide-react";

import { venues, vendors } from "../../data/WeddingData";

const STORAGE_KEY = "eternalKnotBookings";

const readBookings = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

// Normalize booking status from both existing properties.
const getStatus = (booking) => {
  const status = (
    booking.status ||
    booking.bookingStatus ||
    "Pending"
  ).toLowerCase();

  if (status.includes("cancel")) return "Cancelled";
  if (status.includes("reject")) return "Rejected";
  if (status.includes("confirm") || status.includes("approv")) {
    return "Confirmed";
  }

  return "Pending";
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Not specified";

  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getBookingImage = (booking) => {
  if (booking.itemImage) return booking.itemImage;

  const item = booking.itemType === "vendor"
    ? vendors.find((v) => String(v.id) === String(booking.itemId))
    : venues.find((v) => String(v.id) === String(booking.itemId));

  return item?.image || "";
};

const getBookingName = (booking) => {
  return (
    booking.itemName ||
    booking.venueName ||
    booking.vendorName ||
    "Wedding Service"
  );
};

const getMoney = (amount) => {
  return Number(amount) || 0;
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const StatCard = ({ title, value, growth, icon: Icon, bars }) => (
  <div className="group rounded-2xl border border-[#EAE5DF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div className="flex items-center justify-between">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
        <Icon size={22} />
      </div>

      {growth && (
        <span className="flex items-center gap-1 text-xs font-semibold text-green-700">
          <TrendingUp size={14} />
          {growth}
        </span>
      )}
    </div>

    <div className="mt-5 flex items-end justify-between gap-2">
      <div>
        <h3 className="font-serif text-3xl text-[#171717]">
          {value}
        </h3>
        <p className="mt-1 text-xs text-[#777]">{title}</p>
      </div>

      <div className="flex h-12 items-end gap-[3px]">
        {bars.map((height, index) => (
          <span
            key={index}
            className="w-[5px] rounded-t-full bg-[#300412]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  </div>
);

const BookingAnalytics = ({ bookings }) => {
  const monthlyData = useMemo(() => {
    const now = new Date();

    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        now.getFullYear(),
        now.getMonth() - (5 - index),
        1
      );

      const monthBookings = bookings.filter((booking) => {
        if (!booking.createdAt) return false;

        const created = new Date(booking.createdAt);

        return (
          created.getMonth() === date.getMonth() &&
          created.getFullYear() === date.getFullYear()
        );
      });

      return {
        month: date.toLocaleDateString("en-IN", {
          month: "short",
        }),
        confirmed: monthBookings.filter(
          (booking) => getStatus(booking) === "Confirmed"
        ).length,
        pending: monthBookings.filter(
          (booking) => getStatus(booking) === "Pending"
        ).length,
      };
    });
  }, [bookings]);

  const maxValue = Math.max(
    1,
    ...monthlyData.flatMap((item) => [
      item.confirmed,
      item.pending,
    ])
  );

  return (
    <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5 shadow-sm">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ChartNoAxesColumnIncreasing size={21} />
          <h2 className="font-serif text-xl font-semibold">
            Booking Analytics
          </h2>
        </div>

        <span className="rounded-xl border border-[#EAE5DF] px-3 py-2 text-xs">
          Last 6 Months
        </span>
      </div>

      <div className="flex h-[210px]">
        <div className="flex flex-col justify-between pb-5 pr-3 text-[11px] text-[#777]">
          <span>{maxValue}</span>
          <span>{Math.round(maxValue * 0.75)}</span>
          <span>{Math.round(maxValue * 0.5)}</span>
          <span>{Math.round(maxValue * 0.25)}</span>
          <span>0</span>
        </div>

        <div className="relative flex flex-1 items-end justify-around border-b border-l border-[#EAE5DF]">
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((line) => (
              <div
                key={line}
                className="w-full border-t border-[#F0EAE4]"
              />
            ))}
          </div>

          {monthlyData.map((item) => (
            <div
              key={item.month}
              className="relative z-10 flex h-full flex-col items-center justify-end"
            >
              <div className="flex h-[180px] items-end gap-1">
                <div
                  className="w-4 rounded-t-sm bg-black sm:w-6"
                  style={{
                    height: `${(item.confirmed / maxValue) * 100}%`,
                  }}
                  title={`${item.confirmed} confirmed`}
                />

                <div
                  className="w-4 rounded-t-sm bg-[#9A5366] sm:w-6"
                  style={{
                    height: `${(item.pending / maxValue) * 100}%`,
                  }}
                  title={`${item.pending} pending`}
                />
              </div>

              <span className="absolute -bottom-6 text-[11px] text-[#555]">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-center gap-6 text-xs text-[#555]">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-black" />
          Confirmed
        </span>

        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9A5366]" />
          Pending
        </span>
      </div>
    </div>
  );
};

const BookingStatus = ({ bookings }) => {
  const counts = {
    confirmed: bookings.filter(
      (b) => getStatus(b) === "Confirmed"
    ).length,

    pending: bookings.filter(
      (b) => getStatus(b) === "Pending"
    ).length,

    cancelled: bookings.filter(
      (b) => getStatus(b) === "Cancelled"
    ).length,

    rejected: bookings.filter(
      (b) => getStatus(b) === "Rejected"
    ).length,
  };

  const total = bookings.length;

  const confirmedPercent = total
    ? (counts.confirmed / total) * 100
    : 0;

  const pendingPercent = total
    ? (counts.pending / total) * 100
    : 0;

  const cancelledPercent = total
    ? (counts.cancelled / total) * 100
    : 0;

  const rejectedPercent = total
    ? (counts.rejected / total) * 100
    : 0;

  const firstEnd = confirmedPercent;
  const secondEnd = firstEnd + pendingPercent;
  const thirdEnd = secondEnd + cancelledPercent;

  return (
    <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5 shadow-sm">
      <div className="mb-7 flex items-center gap-3">
        <ClipboardList size={21} />
        <h2 className="font-serif text-xl font-semibold">
          Booking Status
        </h2>
      </div>

      <div className="flex flex-col items-center justify-center gap-7 sm:flex-row">
        <div
          className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
          style={{
            background: total
              ? `conic-gradient(
                  #000000 0% ${firstEnd}%,
                  #963C56 ${firstEnd}% ${secondEnd}%,
                  #E9BFC7 ${secondEnd}% ${thirdEnd}%,
                  #A3A3A3 ${thirdEnd}% 100%
                )`
              : "#EAE5DF",
          }}
        >
          <div className="flex h-[98px] w-[98px] flex-col items-center justify-center rounded-full bg-white">
            <span className="font-serif text-3xl font-bold">
              {total}
            </span>
            <span className="text-xs text-[#777]">Total</span>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: "Confirmed", count: counts.confirmed, color: "#000000" },
            { label: "Pending", count: counts.pending, color: "#963C56" },
            { label: "Cancelled", count: counts.cancelled, color: "#E9BFC7" },
            { label: "Rejected", count: counts.rejected, color: "#A3A3A3" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-5 text-xs"
            >
              <span className="flex items-center gap-2 text-[#555]">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>

              <span className="font-semibold">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const RecentBookings = ({ bookings }) => {
  const recent = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#EAE5DF] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#F0EAE4] px-5 py-5">
        <div className="flex items-center gap-3">
          <CalendarDays size={21} />
          <h2 className="font-serif text-xl font-semibold">
            Recent Bookings
          </h2>
        </div>

        <Link
          to="/admin/bookings"
          className="flex items-center gap-1 text-xs font-medium hover:underline"
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>

      {recent.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-[#F0EAE4] text-[11px] text-[#777]">
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Service</th>
                <th className="px-4 py-3 font-medium">Event Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {recent.map((booking, index) => {
                const status = getStatus(booking);
                const image = getBookingImage(booking);

                return (
                  <tr
                    key={booking.id || index}
                    className="border-b border-[#F5F0EB] last:border-0"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {image ? (
                          <img
                            src={image}
                            alt=""
                            className="h-9 w-9 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EAE5] text-xs">
                            {booking.name?.charAt(0) || "C"}
                          </div>
                        )}

                        <span className="whitespace-nowrap text-xs font-medium">
                          {booking.name || "Customer"}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-xs">
                      {getBookingName(booking)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-xs">
                      {formatDate(booking.eventDate)}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-medium ${
                          status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : status === "Cancelled" || status === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-5 py-3 text-right">
                      <Link
                        to="/admin/bookings"
                        className="inline-flex rounded-full bg-black px-5 py-2 text-[10px] text-white transition hover:bg-[#300412]"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="px-5 py-12 text-center">
          <CalendarDays className="mx-auto mb-3 text-[#A77B3D]" size={30} />
          <p className="font-serif text-lg">No bookings yet</p>
          <p className="mt-2 text-xs text-[#777]">
            Customer bookings will appear here.
          </p>
        </div>
      )}
    </div>
  );
};

const UpcomingEvents = ({ bookings }) => {
  const upcoming = bookings
    .filter((booking) => {
      const date = new Date(booking.eventDate);

      return (
        !Number.isNaN(date.getTime()) &&
        date >= new Date(new Date().setHours(0, 0, 0, 0)) &&
        getStatus(booking) !== "Cancelled" &&
        getStatus(booking) !== "Rejected"
      );
    })
    .sort(
      (a, b) =>
        new Date(a.eventDate) - new Date(b.eventDate)
    )
    .slice(0, 5);

  return (
    <div className="rounded-2xl border border-[#EAE5DF] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CalendarCheck size={21} />
          <h2 className="font-serif text-xl font-semibold">
            Upcoming Events
          </h2>
        </div>

        <Link
          to="/admin/bookings"
          className="text-xs font-medium hover:underline"
        >
          View All →
        </Link>
      </div>

      {upcoming.length ? (
        <div className="divide-y divide-[#F0EAE4]">
          {upcoming.map((booking, index) => {
            const image = getBookingImage(booking);
            const status = getStatus(booking);

            return (
              <div
                key={booking.id || index}
                className="flex items-center gap-3 py-3"
              >
                {image ? (
                  <img
                    src={image}
                    alt=""
                    className="h-[58px] w-[72px] shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-[58px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-[#F2EAE5]">
                    <Heart size={20} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold">
                    {formatDate(booking.eventDate)}
                  </p>

                  <p className="mt-1 truncate text-xs">
                    {booking.name || "Customer"}
                  </p>

                  <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-[#777]">
                    <MapPin size={11} />
                    {booking.location || "Location not specified"}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] ${
                    status === "Confirmed"
                      ? "bg-green-100 text-green-800"
                      : "bg-orange-100 text-orange-800"
                  }`}
                >
                  {status}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-12 text-center">
          <CalendarCheck className="mx-auto mb-3 text-[#A77B3D]" size={30} />
          <p className="font-serif text-lg">No upcoming events</p>
          <p className="mt-2 text-xs text-[#777]">
            Upcoming customer events will appear here.
          </p>
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const [bookings, setBookings] = useState(readBookings);

  useEffect(() => {
    const refreshBookings = () => {
      setBookings(readBookings());
    };

    window.addEventListener("storage", refreshBookings);
    window.addEventListener("eternalKnotBookingsUpdated", refreshBookings);

    return () => {
      window.removeEventListener("storage", refreshBookings);
      window.removeEventListener("eternalKnotBookingsUpdated", refreshBookings);
    };
  }, []);

  const customerCount = new Set(
    bookings
      .map((booking) => booking.email?.trim().toLowerCase())
      .filter(Boolean)
  ).size;

  const bookingValue = bookings.reduce(
    (total, booking) => total + getMoney(booking.packagePrice),
    0
  );

  const statistics = [
    {
      title: "Total Bookings",
      value: bookings.length,
      growth: null,
      icon: CalendarDays,
      bars: [25, 35, 30, 48, 43, 65, 58, 82],
    },
    {
      title: "Customers",
      value: customerCount,
      growth: null,
      icon: Users,
      bars: [30, 42, 35, 55, 48, 70, 65, 85],
    },
    {
      title: "Listed Vendors",
      value: vendors.length,
      growth: null,
      icon: Store,
      bars: [20, 38, 32, 50, 45, 68, 60, 80],
    },
    {
      title: "Estimated Booking Value",
      value: formatCurrency(bookingValue),
      growth: null,
      icon: Wallet,
      bars: [18, 30, 27, 45, 40, 60, 70, 90],
    },
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">

      {/* Welcome Banner */}
      <section
        className="relative flex min-h-[205px] items-center overflow-hidden rounded-2xl bg-[#18080D] bg-cover bg-center px-7 py-9 text-white sm:px-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,0.88), rgba(0,0,0,0.25)), url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&auto=format&fit=crop&q=85')",
        }}
      >
        <div className="relative z-10 max-w-xl">
          <p className="mb-2 font-serif text-xl text-[#F5E9DF]">
            Welcome back,
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl">
            Admin
          </h1>

          <p className="mt-3 text-sm text-white/80">
            Here's what's happening with your platform today.
          </p>

          <div className="mt-5 h-[2px] w-16 bg-white" />
        </div>

        <div className="absolute bottom-7 right-8 hidden max-w-[220px] text-right sm:block">
          <p className="font-serif text-xl italic leading-8 text-white">
            "Turning dreams into forever..."
          </p>
          <Heart className="ml-auto mt-2" size={20} />
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      {/* Marketplace Summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Listed Venues", value: venues.length },
          { label: "Service Categories", value: vendors.length ? "12" : 0 },
          { label: "Wedding Vendors", value: vendors.length },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-[#EAE5DF] bg-white px-5 py-4"
          >
            <p className="font-serif text-2xl">{item.value}</p>
            <p className="mt-1 text-xs text-[#777]">{item.label}</p>
          </div>
        ))}
      </section>

      {/* Analytics */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-[1.5fr_1fr]">
        <BookingAnalytics bookings={bookings} />
        <BookingStatus bookings={bookings} />
      </section>

      {/* Feature Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-[#300412] p-6 text-white">
        <div className="grid items-center gap-5 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[3px] text-white/60">
              Eternal Knot
            </p>

            <h2 className="mt-3 font-serif text-3xl">
              Every Detail,
              <br />
              Beautifully Connected.
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
              Manage your wedding marketplace, connect with
              customers and make every celebration unforgettable.
            </p>

            <Link
              to="/admin/reports"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/70 px-5 py-2.5 text-xs transition hover:bg-white hover:text-[#300412]"
            >
              View Reports <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="relative h-44 overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&auto=format&fit=crop&q=85"
              alt="Elegant wedding reception"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Recent Bookings and Events */}
      <section className="grid grid-cols-1 gap-4 2xl:grid-cols-[1.5fr_1fr]">
        <RecentBookings bookings={bookings} />
        <UpcomingEvents bookings={bookings} />
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 py-3 text-[11px] text-[#888]">
        <span>© 2026 Eternal Knot Admin Panel</span>

        <span className="flex items-center gap-1">
          Made with <Heart size={12} className="text-[#300412]" />
          for beautiful celebrations
        </span>
      </footer>
    </div>
  );
};

export default AdminDashboard;