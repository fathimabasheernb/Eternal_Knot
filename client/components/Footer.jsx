import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const solutions = [
    { name: "Browse Venues", id: "venues" },
    { name: "Event Organizers", id: "vendors" },
    { name: "Catering Menus", id: "features" },
  ];

  const platform = [
    { name: "Wedding Plan", id: "wedding-plan" },
    { name: "How It Works", id: "how-it-works" },
    { name: "FAQs", id: "faq" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative z-0 -mt-px bg-[#241718] text-[#FFF9F3]">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-36 md:px-12 lg:px-20">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_0.7fr_0.7fr] lg:gap-20">

          {/* Brand */}
          <div>

            <h2 className="mb-4 font-serif text-3xl font-semibold text-[#E5C47F]">
              Eternal Knot
            </h2>

            <p className="max-w-sm text-sm leading-7 text-[#D9C8C4]">
              Centralized Wedding Marketplace & Management System
              connecting couples with verified venues, event
              organizers, and catering providers.
            </p>

          </div>

          {/* Solutions */}
          <div>

            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C47F]">
              Solutions
            </h3>

            <ul className="space-y-3">
              {solutions.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm text-[#D9C8C4] transition-colors duration-300 hover:text-[#E5C47F]"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

          </div>

          {/* Platform */}
          <div>

            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C47F]">
              Platform
            </h3>

            <ul className="space-y-3">
              {platform.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm text-[#D9C8C4] transition-colors duration-300 hover:text-[#E5C47F]"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>

          </div>

        </div>

        {/* Bottom Divider */}
        <div className="mt-10 border-t border-[#704653]/40 pt-7">

          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">

            <p className="text-center text-xs text-[#D9C8C4]">
              © {currentYear} Eternal Knot Wedding Marketplace.
              All rights reserved.
            </p>

            <p className="flex items-center gap-2 text-xs text-[#E5C47F]">
              <span className="tracking-wider">English</span>
              <span>•</span>
              <span>മലയാളം</span>
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;