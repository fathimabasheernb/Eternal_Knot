import React, { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  Search,
  MapPin,
  Star,
  Heart,
  ArrowUpRight,
  ArrowLeft,
  SlidersHorizontal,
  X,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { categories } from "../src/data/WeddingData";
import { useVenues } from "../src/data/venueStorage";
import { useVendors } from "../src/data/vendorStorage";

const categoryMatches = {
  venues: ["venue"],
  decoration: ["decorator", "decoration"],
  catering: ["catering"],
  photography: ["photography"],
  makeup: ["makeup"],
  mehendi: ["mehendi"],
  "bridal-wear": ["bridal wear"],
  jewellery: ["jewellery", "jewelry"],
  entertainment: ["entertainment"],
  florists: ["florist"],
  "event-planners": ["event planner"],
  "wedding-gifts": ["wedding gift"],
};

const CategoryPage = () => {
  const { categoryId } = useParams();

  // Dynamically updated shared data
  const venues = useVenues();
  const vendors = useVendors();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");
  const [favorites, setFavorites] = useState([]);

  const category = categories.find(
    (item) => item.id === categoryId
  );

  const isVenueCategory = categoryId === "venues";

  // CATEGORY LISTINGS
  const categoryListings = useMemo(() => {
    if (isVenueCategory) {
      return (venues || []).map((item) => ({
        ...item,
        listingType: "venue",
      }));
    }

    const keywords = categoryMatches[categoryId] || [];

    return (vendors || [])
      .filter((vendor) => {
        const vendorCategory = (
          vendor.category || ""
        ).toLowerCase();

        return keywords.some((keyword) =>
          vendorCategory.includes(keyword)
        );
      })
      .map((item) => ({
        ...item,
        listingType: "vendor",
      }));
  }, [categoryId, isVenueCategory, venues, vendors]);

  // SEARCH, FILTER AND SORT
  const filteredListings = useMemo(() => {
    let result = [...categoryListings];

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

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

    if (selectedSubcategory !== "All") {
      result = result.filter((item) => {
        const searchableText = [
          item.category,
          item.name,
          ...(item.services || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(
          selectedSubcategory.toLowerCase()
        );
      });
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) =>
          Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    if (sortBy === "price-low") {
      result.sort(
        (a, b) =>
          Number(a.price || 0) - Number(b.price || 0)
      );
    }

    if (sortBy === "price-high") {
      result.sort(
        (a, b) =>
          Number(b.price || 0) - Number(a.price || 0)
      );
    }

    return result;
  }, [
    categoryListings,
    searchTerm,
    selectedSubcategory,
    sortBy,
  ]);

  // FAVORITES
  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // PRICE FORMAT
  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  // CATEGORY NOT FOUND
  if (!category) {
    return (
      <div className="min-h-screen bg-[#FFF8F6]">
        <Navbar />

        <div className="flex min-h-[65vh] flex-col items-center justify-center px-5 text-center">
          <h1 className="font-serif text-4xl text-[#300412]">
            Category Not Found
          </h1>

          <p className="mt-4 text-sm text-[#806C6D]">
            The category you're looking for doesn't exist.
          </p>

          <Link
            to="/explore"
            className="mt-7 rounded-full bg-[#300412] px-7 py-3 text-sm text-[#FFCD77]"
          >
            Back to Explore
          </Link>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F6] text-[#300412]">
      <Navbar />

      {/* CATEGORY HERO */}
      <section className="relative h-[420px] overflow-hidden md:h-[500px]">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#300412]/65" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8">
          <Link
            to="/explore"
            className="mb-10 flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FFCD77] transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to Explore
          </Link>

          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#FFCD77]">
            Eternal Knot Collections
          </span>

          <h1 className="mt-5 max-w-3xl font-serif text-4xl text-white sm:text-5xl md:text-7xl">
            {category.name}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            {category.description}
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-white/80">
            <Sparkles size={17} className="text-[#FFCD77]" />
            {categoryListings.length} professionals and services
          </div>
        </div>
      </section>

      {/* SUBCATEGORY SECTION */}
      {category.subcategories?.length > 0 && (
        <section className="px-5 pt-14 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                Explore More
              </span>

              <h2 className="mt-3 font-serif text-3xl">
                Browse by Style
              </h2>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4">
              <button
                onClick={() => setSelectedSubcategory("All")}
                className={`whitespace-nowrap rounded-full px-6 py-3 text-xs font-semibold transition ${
                  selectedSubcategory === "All"
                    ? "bg-[#300412] text-[#FFCD77]"
                    : "border border-[#E9DCDD] bg-white text-[#806C6D]"
                }`}
              >
                All
              </button>

              {category.subcategories.map((subcategory) => (
                <button
                  key={subcategory}
                  onClick={() =>
                    setSelectedSubcategory(subcategory)
                  }
                  className={`whitespace-nowrap rounded-full px-6 py-3 text-xs font-semibold transition ${
                    selectedSubcategory === subcategory
                      ? "bg-[#300412] text-[#FFCD77]"
                      : "border border-[#E9DCDD] bg-white text-[#806C6D] hover:border-[#A77B3D]"
                  }`}
                >
                  {subcategory}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LISTINGS */}
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A77B3D]">
                Find Your Perfect Match
              </span>

              <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
                Available {category.name}
              </h2>

              <p className="mt-3 text-sm text-[#806C6D]">
                Explore trusted professionals and their services.
              </p>
            </div>

            <div className="text-sm text-[#806C6D]">
              <span className="font-semibold text-[#300412]">
                {filteredListings.length}
              </span>{" "}
              results found
            </div>
          </div>

          {/* SEARCH AND SORT */}
          <div className="mb-10 flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A77B3D]"
              />

              <input
                type="text"
                placeholder={`Search ${category.name.toLowerCase()}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-full border border-[#E9DCDD] bg-white py-4 pl-14 pr-5 text-sm outline-none focus:border-[#A77B3D]"
              />
            </div>

            <div className="flex items-center gap-3 rounded-full border border-[#E9DCDD] bg-white px-5">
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

          {(searchTerm || selectedSubcategory !== "All") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedSubcategory("All");
              }}
              className="mb-7 flex items-center gap-2 text-xs font-semibold text-[#A77B3D]"
            >
              <X size={14} />
              Clear filters
            </button>
          )}

          {/* PROVIDER CARDS */}
          {filteredListings.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredListings.map((item) => (
                <article
                  key={`${item.listingType}-${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-[#F0E5E3] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.image || category.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#300412]/40 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#300412]">
                      {item.category || category.name}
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
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#A77B3D]">
                        <Star size={15} fill="currentColor" />

                        <span className="text-sm font-semibold">
                          {item.rating || "New"}
                        </span>
                      </div>

                      {item.reviews && (
                        <span className="text-xs text-[#806C6D]">
                          {item.reviews} reviews
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-xl transition group-hover:text-[#A77B3D]">
                      {item.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-sm text-[#806C6D]">
                      <MapPin
                        size={15}
                        className="text-[#A77B3D]"
                      />
                      {item.location}
                    </div>

                    {item.description && (
                      <p className="mt-4 line-clamp-2 text-sm leading-6 text-[#806C6D]">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-6 flex items-center justify-between border-t border-[#F0E5E3] pt-5">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#806C6D]">
                          Starting from
                        </span>

                        <p className="mt-1 font-serif text-lg font-semibold">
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
            <div className="rounded-2xl bg-white px-5 py-20 text-center">
              <Search
                size={35}
                className="mx-auto text-[#A77B3D]"
              />

              <h3 className="mt-5 font-serif text-2xl">
                No providers found
              </h3>

              <p className="mt-3 text-sm text-[#806C6D]">
                Try another search or select a different subcategory.
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedSubcategory("All");
                }}
                className="mt-6 rounded-full bg-[#300412] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#FFCD77]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#300412] px-6 py-16 text-center sm:px-12">
          <Sparkles
            size={28}
            className="mx-auto text-[#FFCD77]"
          />

          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl text-white sm:text-4xl">
            Make Every Wedding Detail Special
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
            Find the right people to turn your wedding vision into
            a beautiful celebration.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#300412] transition hover:bg-white"
          >
            Contact Us
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CategoryPage;