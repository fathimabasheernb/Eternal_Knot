
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarDays,
  Building2,
  Users,
  UserRound,
  Grid2X2,
  Star,
  CreditCard,
  ChartNoAxesColumnIncreasing,
  Settings,
  LogOut,
  Heart,
  X,
  MessageSquare,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Bookings", path: "/admin/bookings", icon: CalendarDays },
  { label: "Venues", path: "/admin/venues", icon: Building2 },
  { label: "Vendors", path: "/admin/vendors", icon: Users },
  { label: "Enquiries", path: "/admin/enquiries", icon: MessageSquare },
  { label: "Customers", path: "/admin/customers", icon: UserRound },
  { label: "Categories", path: "/admin/categories", icon: Grid2X2 },
  { label: "Reviews", path: "/admin/reviews", icon: Star },
  { label: "Payments", path: "/admin/payments", icon: CreditCard },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: ChartNoAxesColumnIncreasing,
  },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

const AdminSidebar = ({ mobileOpen, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to logout?");
    if (!confirmed) return;

    navigate("/login");
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#300412] text-white transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="relative flex h-[130px] items-center justify-center border-b border-white/10 px-5">
          <button
            onClick={() => navigate("/admin")}
            className="text-center"
          >
            <div className="mb-2 flex justify-center text-[#FAF7F2]">
              <Heart size={32} strokeWidth={1.3} />
            </div>

            <h1 className="font-serif text-[25px] tracking-wide">
              ETERNAL KNOT
            </h1>

            <p className="mt-1 text-[10px] uppercase tracking-[4px] text-white/60">
              Admin Panel
            </p>
          </button>

          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
          {menuItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/admin"}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-r-full px-4 py-3.5 text-[14px] transition-all ${
                  isActive
                    ? "border-l-4 border-white bg-black text-white shadow-lg"
                    : "border-l-4 border-transparent text-white/80 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="px-5 pb-5">
          <div className="mb-5 rounded-2xl border border-white/30 px-4 py-5 text-center">
            <p className="font-serif text-sm text-[#FAF7F2]">
              Plan · Book · Celebrate
            </p>

            <Heart
              size={17}
              className="mx-auto mt-3 text-white/80"
            />
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 border-t border-white/10 px-3 pt-5 text-sm text-white/80 transition hover:text-white"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
