import React, { useState } from "react";
import {
  Heart,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Venues", href: "#why-eternal-knot" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Wedding Plan", href: "#wedding-plan" },
    { name: "FAQ", href: "#faq" },
  ];

  const handleNavigation = (href) => {
    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 z-[100] w-full px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-7xl">

        <nav className="relative rounded-2xl border border-[#EADFD9] bg-[#FFFDF8]/95 px-4 shadow-lg shadow-[#3B0718]/5 backdrop-blur-xl sm:px-6">

          <div className="flex h-[68px] items-center justify-between">

            {/* LOGO */}
            <a
              href="/"
              className="flex shrink-0 items-center gap-2.5"
              onClick={() => setMenuOpen(false)}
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
            </a>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center gap-7 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavigation(link.href)}
                  className="text-xs font-medium text-[#5B4548] transition-colors duration-300 hover:text-[#A77B3D]"
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* DESKTOP CTA */}
            <button
              onClick={() => handleNavigation("#wedding-plan")}
              className="hidden items-center gap-2 rounded-full bg-[#3B0718] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#260510] lg:flex"
            >
              Start Planning
              <ArrowUpRight size={15} />
            </button>

            {/* MOBILE / TABLET MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EADFD9] text-[#3B0718] transition hover:bg-[#F9EAE5] lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>

          {/* MOBILE / TABLET DROPDOWN */}
          {menuOpen && (
            <div className="border-t border-[#EADFD9] py-4 lg:hidden">

              <div className="flex flex-col gap-1">

                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavigation(link.href)}
                    className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#5B4548] transition hover:bg-[#F9EAE5] hover:text-[#3B0718]"
                  >
                    {link.name}
                  </button>
                ))}

                <button
                  onClick={() => handleNavigation("#wedding-plan")}
                  className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#3B0718] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#260510]"
                >
                  Start Planning
                  <ArrowUpRight size={17} />
                </button>

              </div>
            </div>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Navbar;