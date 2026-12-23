import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  MapPin,
  Star,
  Heart,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
  X,
  ChevronRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import heroVideo from "../src/assets/ven.mp4";
import ctaImage from "../src/assets/ven5.png";

import { categories } from "../src/data/WeddingData";
import { useVenues } from "../src/data/venueStorage";
import { useVendors } from "../src/data/vendorStorage";

const categoryRoutes = {
  Venues: "venues",
  Decoration: "decoration",
  Catering: "catering",
  Photography: "photography",
  Makeup: "makeup",
  Mehendi: "mehendi",
  "Bridal Wear": "bridal-wear",
  Jewellery: "jewellery",
  Entertainment: "entertainment",
  Florists: "florists",
  "Event Planners": "event-planners",
  "Wedding Gifts": "wedding-gifts",
};

const categoryKeywords = {
  decoration: ["decorator", "decoration"],
  catering: ["catering"],
  photography: ["photography", "photographer"],
  makeup: ["makeup", "beauty"],
  mehendi: ["mehendi", "henna"],
  "bridal-wear": ["bridal wear", "bridal-wear"],
  jewellery: ["jewellery", "jewelry"],
  entertainment: ["entertainment", "music", "dj"],
  florists: ["florist", "florists", "flower"],
  "event-planners": ["event planner", "event-planners"],
  "wedding-gifts": ["wedding gift", "wedding-gifts", "gift"],
};

const Explore = () => {
  const navigate = useNavigate();

  // Admin-managed data
  const venues = useVenues();
  const vendors = useVendors();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [favorites, setFavorites] = useState([]);

  const openCategory = (categoryName) => {
    const categoryId = categoryRoutes[categoryName];

    if (categoryId) {
      navigate(`/category/${categoryId}`);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Combine admin-managed venues and vendors
  const allListings = useMemo(() => {
    const venueListings = (venues || []).map((venue) => ({
      ...venue,
      listingType: "venue",
    }));

    const vendorListings = (vendors || []).map((vendor) => ({
      ...vendor,
      listingType: "vendor",
    }));

    return [...venueListings, ...vendorListings];
  }, [venues, vendors]);

  // Search, category filtering and sorting
  const filteredListings = useMemo(() => {
    let result = [...allListings];

    if (selectedCategory !== "All") {
      const categoryId = categoryRoutes[selectedCategory];

      if (categoryId === "venues") {
        result = result.filter(
          (item) => item.listingType === "venue"
        );
      } else {
        const keywords = categoryKeywords[categoryId] || [];

        result = result.filter((item) => {
          if (item.listingType !== "vendor") return false;

          const itemCategory = (item.category || "")
            .toLowerCase()
            .replace(/[-_]/g, " ");

          return keywords.some((keyword) =>
            itemCategory.includes(keyword)
          );
        });
      }
    }

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();

      result = result.filter((item) => {
        const searchableText = [
          item.name,
          item.location,
          item.category,
          item.description,
          ...(item.services || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(search);
      });
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    } else if (sortBy === "price-low") {
      result.sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    } else if (sortBy === "price-high") {
      result.sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    }

    return result;
  }, [allListings, selectedCategory, searchTerm, sortBy]);

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-[#FFF8F6] text-[#300412]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-[540px] overflow-hidden md:h-[650px]">
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#20000D]/65" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 text-center sm:px-8">
          <span className="mb-5 text-xs font-semibold uppercase tracking-[0.4em] text-[#FFCD77]">
            Discover Your Perfect Wedding
          </span>

          <h1 className="mx-auto max-w-4xl font-serif text-4xl leading-tight text-white sm:text-5xl md:text-7xl">
            Everything You Need
            <br />
            <span className="italic text-[#FFCD77]">
              For Your Forever
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Explore beautiful venues and trusted wedding professionals
            to bring your dream celebration to life.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("explore-listings")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mx-auto mt-9 inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#300412] transition hover:bg-white"
          >
            Explore Collections
            <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
              Find What You Need
            </span>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl">
              Explore Wedding Categories
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#806C6D]">
              From breathtaking venues to the smallest finishing
              touches, discover everything in one place.
            </p>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-6 md:grid md:grid-cols-4 md:overflow-visible lg:grid-cols-6">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => openCategory(category.name)}
                className="group min-w-[190px] overflow-hidden rounded-2xl bg-white text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:min-w-0"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#300412]/70 to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-serif text-lg text-white">
                      {category.name}
                    </span>

                    <span className="rounded-full bg-[#FFCD77] p-2 text-[#300412]">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LISTINGS SECTION */}
      <section
        id="explore-listings"
        className="bg-white px-5 py-20 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
              Discover Professionals
            </span>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl">
              Find Your Wedding Partners
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#806C6D]">
              Browse venues and talented wedding professionals for
              every part of your celebration.
            </p>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A77B3D]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, location or service..."
                className="w-full rounded-full border border-[#E9DCDD] bg-[#FFF8F6] py-4 pl-14 pr-5 text-sm outline-none transition focus:border-[#A77B3D]"
              />
            </div>

            <div className="flex items-center gap-3 rounded-full border border-[#E9DCDD] bg-[#FFF8F6] px-5">
              <SlidersHorizontal
                size={17}
                className="text-[#A77B3D]"
              />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-transparent py-4 text-sm outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex gap-3 overflow-x-auto pb-3">
            {["All", ...Object.keys(categoryRoutes)].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap rounded-full px-6 py-3 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "bg-[#300412] text-[#FFCD77]"
                    : "border border-[#E9DCDD] bg-[#FFF8F6] text-[#806C6D] hover:border-[#A77B3D]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-7 flex items-center justify-between">
            <p className="text-sm text-[#806C6D]">
              Showing{" "}
              <span className="font-semibold text-[#300412]">
                {filteredListings.length}
              </span>{" "}
              results
            </p>

            {(searchTerm || selectedCategory !== "All") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="flex items-center gap-2 text-xs font-semibold text-[#A77B3D]"
              >
                <X size={14} />
                Clear filters
              </button>
            )}
          </div>

          {/* LISTING CARDS */}
          {filteredListings.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((item) => (
                <article
                  key={`${item.listingType}-${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-[#F0E5E3] bg-[#FFFDFC] transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#F5F1ED] text-sm text-[#806C6D]">
                        Image unavailable
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#300412]/50 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#300412]">
                      {item.category || "Wedding Venue"}
                    </span>

                    <button
                      onClick={() => toggleFavorite(item.id)}
                      aria-label="Toggle favorite"
                      className="absolute right-4 top-4 rounded-full bg-white p-3 text-[#300412] shadow-md transition hover:bg-[#FFCD77]"
                    >
                      <Heart
                        size={17}
                        fill={
                          favorites.includes(item.id)
                            ? "#A00035"
                            : "none"
                        }
                        className={
                          favorites.includes(item.id)
                            ? "text-[#A00035]"
                            : ""
                        }
                      />
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1 text-[#A77B3D]">
                        <Star size={15} fill="currentColor" />

                        <span className="text-sm font-semibold">
                          {item.rating || "New"}
                        </span>
                      </div>

                      {item.reviews > 0 && (
                        <span className="text-xs text-[#806C6D]">
                          {item.reviews} reviews
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-xl transition group-hover:text-[#A77B3D]">
                      {item.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-sm text-[#806C6D]">
                      <MapPin size={15} className="text-[#A77B3D]" />
                      {item.location || "Kerala"}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#F0E5E3] pt-5">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                          Starting from
                        </span>

                        <p className="mt-1 font-serif text-lg font-semibold text-[#300412]">
                          ₹{formatPrice(item.price)}
                        </p>
                      </div>

                      <Link
                        to={
                          item.listingType === "venue"
                            ? `/venue/${item.id}`
                            : `/vendor/${item.id}`
                        }
                        className="flex items-center gap-2 rounded-full bg-[#300412] px-5 py-3 text-xs font-semibold text-[#FFCD77] transition hover:bg-[#A77B3D] hover:text-white"
                      >
                        View Details
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#FFF8F6] px-5 py-20 text-center">
              <Search
                size={35}
                className="mx-auto text-[#A77B3D]"
              />

              <h3 className="mt-5 font-serif text-2xl">
                No results found
              </h3>

              <p className="mt-3 text-sm text-[#806C6D]">
                Try another search or choose a different category.
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="mt-6 rounded-full bg-[#300412] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#FFCD77]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 py-20 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl">
          <img
            src={ctaImage}
            alt="Wedding celebration"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-[#300412]/75" />

          <div className="relative z-10 px-6 py-20 text-center sm:px-12 md:py-28">
            <Sparkles
              size={30}
              className="mx-auto text-[#FFCD77]"
            />

            <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl">
              Your Dream Wedding Begins With One Beautiful Choice
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
              Let Eternal Knot bring all your wedding essentials
              together in one place.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#300412] transition hover:bg-white"
            >
              Get In Touch
              <ChevronRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Explore;