import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
} from "lucide-react";

import AdminSidebar from "../componets/AdminSidebar";

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#171717]">
      <AdminSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-[#EAE5DF] bg-[#FAF7F2]/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">

          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 hover:bg-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div className="relative w-full max-w-[540px]">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-black"
              />

              <input
                type="search"
                placeholder="Search bookings, users, or venues..."
                className="w-full rounded-full border border-[#E5DCD3] bg-white/60 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-black"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-6">
            <button
              className="relative rounded-full p-2 transition hover:bg-white"
              aria-label="Notifications"
            >
              <Bell size={21} />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#300412] text-[9px] text-white">
                3
              </span>
            </button>

            <button className="flex items-center gap-2">
              <img
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=faces"
                alt="Admin profile"
                className="h-10 w-10 rounded-full object-cover"
              />

              <span className="hidden text-sm font-medium sm:block">
                Admin
              </span>

              <ChevronDown size={15} className="hidden sm:block" />
            </button>
          </div>
        </header>

        <main className="min-h-[calc(100vh-76px)] p-4 sm:p-6 lg:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;