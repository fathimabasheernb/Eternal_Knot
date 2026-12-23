import React, { useState } from "react";
import {
  Heart,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Explore", href: "/explore"},
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 z-[100] w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-7xl">
        <nav className="relative rounded-2xl border border-[#EADFD9] bg-[#FFFDF8]/95 px-4 shadow-lg shadow-[#3B0718]/5 backdrop-blur-xl sm:px-6">

          <div className="flex h-[68px] items-center justify-between">

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex shrink-0 items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B0718] text-[#D6AD62]">
                <Heart size={20} />
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold tracking-wide text-[#3B0718] sm:text-2xl">
                  Eternal Knot
                </h2>

                <p className="text-[8px] uppercase tracking-[2px] text-[#A77B3D] sm:text-[9px]">
                  Weddings & Celebrations
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center gap-9 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-[#A77B3D] ${
                    location.pathname === link.href
                      ? "text-[#A77B3D]"
                      : "text-[#5B4548]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* AUTH BUTTONS */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link
                to="/login"
                className="rounded-full border border-[#3B0718] px-5 py-2.5 text-xs font-semibold text-[#3B0718] transition hover:bg-[#F9EAE5]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="flex items-center gap-2 rounded-full bg-[#3B0718] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#260510]"
              >
                Register
                <ArrowUpRight size={15} />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EADFD9] text-[#3B0718] transition hover:bg-[#F9EAE5] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>

          {/* MOBILE DROPDOWN */}
          {menuOpen && (
            <div className="border-t border-[#EADFD9] py-4 lg:hidden">
              <div className="flex flex-col gap-1">

                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={closeMenu}
                    className="rounded-lg px-4 py-3 text-sm font-medium text-[#5B4548] transition hover:bg-[#F9EAE5] hover:text-[#3B0718]"
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-full border border-[#3B0718] px-4 py-3 text-center text-sm font-semibold text-[#3B0718]"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-1 rounded-full bg-[#3B0718] px-4 py-3 text-sm font-semibold text-white"
                  >
                    Register
                    <ArrowUpRight size={15} />
                  </Link>
                </div>

              </div>
            </div>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Navbar;