import React from "react";
import { MapPin, ArrowUpRight, Check, Sparkles } from "lucide-react";

import image1 from "../src/assets/image_2.png";
import image2 from "../src/assets/image_3.png";
import image3 from "../src/assets/image_4.png";
import image4 from "../src/assets/image_5.png";

const venues = [
  {
    image: image1,
    name: "The Grand Celebration",
    location: "Kochi, Kerala",
    tag: "Featured Venue",
  },
  {
    image: image2,
    name: "The Royal Garden",
    location: "Thrissur, Kerala",
    tag: "Elegant Gardens",
  },
  {
    image: image3,
    name: "Elegant Wedding Spaces",
    location: "Calicut, Kerala",
    tag: "Luxury Celebrations",
  },
  {
    image: image4,
    name: "Dream Wedding Destination",
    location: "Munnar, Kerala",
    tag: "Destination Weddings",
  },
];

const VenueShowcase = () => {
  const exploreVenues = () => {
    document.getElementById("vendors")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="venues"
      className="bg-[#FFF9F3] px-6 py-20 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
              <Sparkles size={15} />
              Find Your Perfect Setting
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#3B0718] md:text-5xl">
              Beautiful Places,
              <span className="block italic text-[#A77B3D]">
                Unforgettable Moments
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#75666A]">
            Discover extraordinary wedding destinations,
            from elegant indoor celebrations to beautiful
            outdoor spaces designed for your special day.
          </p>
        </div>

        {/* Featured Venue */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Featured Image */}
          <div className="group relative overflow-hidden rounded-2xl">
            <div className="h-[380px] overflow-hidden md:h-[530px]">
              <img
                src={venues[0].image}
                alt={venues[0].name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/85 via-transparent to-[#260510]/10" />

            <span className="absolute left-6 top-6 rounded-full border border-[#E5C47F]/60 bg-[#260510]/75 px-5 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#E5C47F] backdrop-blur-md">
              Featured Collection
            </span>

            <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#E5C47F]">
                {venues[0].tag}
              </p>

              <h3 className="font-serif text-3xl text-white md:text-4xl">
                {venues[0].name}
              </h3>

              <div className="mt-4 flex items-center gap-2 text-sm text-white/85">
                <MapPin size={16} className="text-[#E5C47F]" />
                {venues[0].location}
              </div>
            </div>
          </div>

          {/* Venue Information */}
          <div className="lg:pl-8">
            <p className="text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
              Your Dream Celebration
            </p>

            <h3 className="mt-5 font-serif text-3xl leading-tight text-[#3B0718] md:text-4xl">
              A Perfect Setting
              <span className="block italic text-[#A77B3D]">
                for Your Forever.
              </span>
            </h3>

            <p className="mt-6 text-sm leading-8 text-[#75666A]">
              Every love story deserves a beautiful setting.
              Explore our collection of wedding destinations
              featuring elegant interiors, breathtaking
              surroundings and spaces for every celebration.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Beautiful wedding destinations",
                "Detailed venue information",
                "Spaces for every celebration style",
                "Easy venue discovery",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F9EAE5] text-[#A77B3D]">
                    <Check size={15} />
                  </span>

                  <span className="text-sm text-[#35272A]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={exploreVenues}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#3B0718] px-8 py-4 text-xs font-semibold text-[#FFF9F3] transition-all duration-300 hover:bg-[#D6AD62] hover:text-[#260510]"
            >
              Explore All Venues
              <ArrowUpRight size={17} />
            </button>

            <div className="mt-10 h-px w-full bg-[#EADCCB]" />

            <p className="mt-5 font-serif text-lg italic text-[#7A263E]">
              Find the place where your forever begins.
            </p>
          </div>
        </div>

        {/* Venue Gallery */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A77B3D]">
                Explore More
              </p>

              <h3 className="mt-2 font-serif text-2xl text-[#3B0718] md:text-3xl">
                More Beautiful Destinations
              </h3>
            </div>

            <span className="hidden text-sm text-[#A77B3D] sm:block">
              03 Featured Spaces
            </span>
          </div>

          {/* Mobile: Horizontal Swipe | Tablet/Desktop: Grid */}
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
            {venues.slice(1).map((venue, index) => (
              <article
                key={index}
                className="group relative h-[280px] min-w-[85%] snap-start overflow-hidden rounded-xl sm:min-w-0"
              >
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#E5C47F]">
                    {venue.tag}
                  </p>

                  <h4 className="font-serif text-xl text-white md:text-2xl">
                    {venue.name}
                  </h4>

                  <div className="mt-2 flex items-center gap-2 text-xs text-white/80">
                    <MapPin size={14} className="text-[#E5C47F]" />
                    {venue.location}
                  </div>
                </div>

                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5C47F]/60 bg-[#260510]/60 text-[#E5C47F] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </div>
              </article>
            ))}
          </div>

          <p className="mt-2 text-center text-xs text-[#A77B3D] sm:hidden">
            ← Swipe to explore more →
          </p>
        </div>
      </div>
    </section>
  );
};

export default VenueShowcase;