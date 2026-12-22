import { useState } from "react";
import { MapPin, ArrowUpRight, Star } from "lucide-react";

import venueImage from "../src/assets/image_12.png";
import eventImage from "../src/assets/image_13.png";
import cateringImage from "../src/assets/image_1.png";

const vendors = [
  {
    id: 1,
    name: "The Grand Palace",
    category: "Venue",
    location: "Kochi, Kerala",
    rating: "4.9",
    price: "₹1,50,000 onwards",
    image: venueImage,
    description: "An elegant space for unforgettable celebrations.",
  },
  {
    id: 2,
    name: "Blissful Events",
    category: "Event",
    location: "Thrissur, Kerala",
    rating: "4.8",
    price: "₹75,000 onwards",
    image: eventImage,
    description: "Beautifully planned weddings and special moments.",
  },
  {
    id: 3,
    name: "The Royal Feast",
    category: "Catering",
    location: "Calicut, Kerala",
    rating: "4.9",
    price: "₹850 / person",
    image: cateringImage,
    description: "Delightful menus crafted for your celebration.",
  },
];

const categories = ["All", "Venue", "Event", "Catering"];

export default function VendorDirectory() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVendors =
    activeCategory === "All"
      ? vendors
      : vendors.filter((vendor) => vendor.category === activeCategory);

  return (
    <section
      id="vendors"
      className="bg-[#FFF9F3] px-6 py-20 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
              Our Wedding Professionals
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#3B0718] md:text-5xl">
              Browse Curated
              <span className="block italic text-[#A77B3D]">
                Wedding Providers
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#75666A]">
              Meet experienced wedding professionals who bring
              creativity, quality and dedication to every celebration.
              Discover the right partners for your special day.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "border-[#3B0718] bg-[#3B0718] text-[#FFF9F3]"
                    : "border-[#DCCABC] bg-white text-[#6F5558] hover:border-[#D6AD62] hover:text-[#3B0718]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        {/* Vendor Cards */}
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">

          {filteredVendors.map((vendor) => (
            <article
              key={vendor.id}
              className="group min-w-[85%] snap-start overflow-hidden rounded-2xl border border-[#EADCCB] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#D6AD62] hover:shadow-[0_18px_40px_rgba(59,7,24,0.12)] md:min-w-0"
            >

              {/* Vendor Image */}
              <div className="relative h-60 overflow-hidden">

                <img
                  src={vendor.image}
                  alt={vendor.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/45 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full bg-[#FFF9F3] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#3B0718]">
                  {vendor.category}
                </span>

                <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-[#260510]/90 px-3 py-2 text-xs font-semibold text-[#E5C47F] backdrop-blur-sm">
                  <Star size={13} fill="currentColor" />
                  {vendor.rating}
                </div>

              </div>

              {/* Vendor Details */}
              <div className="p-6">

                <div className="flex items-start justify-between gap-3">

                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#3B0718] transition-colors group-hover:text-[#8B2945]">
                      {vendor.name}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-xs text-[#857873]">
                      <MapPin size={14} className="text-[#A77B3D]" />
                      {vendor.location}
                    </div>
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="mt-1 shrink-0 text-[#A77B3D] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                </div>

                <p className="mt-4 min-h-[48px] text-sm leading-6 text-[#75666A]">
                  {vendor.description}
                </p>

                {/* Price and Button */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EADCCB] pt-5">

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#A18B81]">
                      Starting From
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#3B0718]">
                      {vendor.price}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      alert(`Details for ${vendor.name} coming soon!`)
                    }
                    className="rounded-full bg-[#3B0718] px-5 py-3 text-[11px] font-semibold text-[#FFF9F3] transition-all duration-300 hover:bg-[#D6AD62] hover:text-[#3B0718]"
                  >
                    View Details
                  </button>

                </div>

              </div>

            </article>
          ))}

        </div>

        <p className="mt-2 text-center text-[10px] uppercase tracking-[2px] text-[#A77B3D] md:hidden">
          ← Swipe to explore more →
        </p>

        {/* Bottom Message */}
        <div className="mt-12 text-center">
          <p className="font-serif text-lg italic text-[#7A263E] md:text-xl">
            The right people make every celebration unforgettable.
          </p>

          <span className="mt-3 block text-xl text-[#D6AD62]">
            ✧
          </span>
        </div>

      </div>
    </section>
  );
}