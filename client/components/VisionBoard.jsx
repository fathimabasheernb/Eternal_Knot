import { useState } from "react";
import {
  Sparkles,
  ArrowUpRight,
  Check,
  Shuffle,
  Heart,
} from "lucide-react";

const aestheticOptions = {
  ceremony: [
    "Backwater Sunset",
    "Heritage Sanctuary",
    "Lantern Courtyard",
  ],

  decor: [
    "Ivory Arch & Brass",
    "Silk Canopy & Palm",
    "Burnished Gold & Candles",
  ],

  dining: [
    "Royal Heritage Feast",
    "Plated Gala Banquet",
    "Halal & Coastal Grill",
  ],
};

const aestheticImages = {
  "Backwater Sunset": {
    main: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
    second:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85",
    third:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=85",
    title: "Backwater Sunset × Ivory Arch & Brass",
    badge: "Golden Hour Luxury",
    location: "Vembanad Waterfront Estate",
    colors: ["#D6AD62", "#F8D88B", "#F3E3E8", "#103A2B"],
    palette: "White Orchids · Solid Brass · Fresh Jasmine · Teakwood",
  },

  "Heritage Sanctuary": {
    main: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=90",
    second:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=85",
    third:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=85",
    title: "Heritage Sanctuary × Royal Floral Elegance",
    badge: "Heritage Romance",
    location: "The Royal Heritage Estate",
    colors: ["#A77B3D", "#E5C47F", "#F9EAE5", "#3B0718"],
    palette: "Traditional Florals · Antique Gold · Ivory · Rose",
  },

  "Lantern Courtyard": {
    main: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
    second:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=700&q=85",
    third:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=85",
    title: "Lantern Courtyard × Romantic Evening",
    badge: "Evening Romance",
    location: "The Lantern Garden Venue",
    colors: ["#3B0718", "#D6AD62", "#F9EAE5", "#281B20"],
    palette: "Warm Lanterns · Deep Burgundy · Gold · Soft Florals",
  },
};

const getRandomOption = (options) => {
  return options[Math.floor(Math.random() * options.length)];
};

export default function VisionBoard() {
  const [selections, setSelections] = useState({
    ceremony: "Backwater Sunset",
    decor: "Ivory Arch & Brass",
    dining: "Royal Heritage Feast",
  });

  const [isSaved, setIsSaved] = useState(false);

  const currentAesthetic =
    aestheticImages[selections.ceremony];

  const updateSelection = (category, value) => {
    setSelections((previous) => ({
      ...previous,
      [category]: value,
    }));

    setIsSaved(false);
  };

  const shuffleAesthetic = () => {
    setSelections({
      ceremony: getRandomOption(aestheticOptions.ceremony),
      decor: getRandomOption(aestheticOptions.decor),
      dining: getRandomOption(aestheticOptions.dining),
    });

    setIsSaved(false);
  };

  const saveBoard = () => {
    localStorage.setItem(
      "eternalKnotVisionBoard",
      JSON.stringify(selections)
    );

    setIsSaved(true);

    document.getElementById("wedding-plan")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const renderOptions = (category, title, number) => (
    <div className="mb-7">

      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#80652E]">
        {number} · {title}
      </p>

      <div className="flex flex-wrap gap-2">

        {aestheticOptions[category].map((option) => {
          const isSelected = selections[category] === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => updateSelection(category, option)}
              aria-pressed={isSelected}
              className={`rounded-full border px-4 py-2.5 text-xs transition-all duration-300 ${
                isSelected
                  ? "border-[#3B0718] bg-[#3B0718] text-[#FFF9F3] shadow-sm"
                  : "border-[#DCCBC3] bg-[#FFF9F3] text-[#514044] hover:border-[#A77B3D] hover:bg-[#F9EAE5]"
              }`}
            >
              {option}
            </button>
          );
        })}

      </div>
    </div>
  );

  return (
    <section
      id="vision-board"
      className="bg-[#F9EAE5] px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#80652E]">
              Mood & Aesthetic Studio · Interactive
            </p>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#35272A] md:text-4xl lg:text-5xl">
              Curate Your Wedding{" "}
              <span className="italic text-[#A77B3D]">
                Vision Board
              </span>
            </h2>
          </div>

          {/* Header Actions */}
          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={shuffleAesthetic}
              className="flex items-center justify-center gap-2 rounded-full border border-[#D8C9BE] bg-white px-5 py-3 text-xs font-semibold text-[#35272A] transition-all duration-300 hover:-translate-y-1 hover:border-[#A77B3D]"
            >
              <Sparkles size={16} className="text-[#A77B3D]" />
              Shuffle Aesthetic
            </button>

            <button
              type="button"
              onClick={saveBoard}
              className="flex items-center justify-center gap-2 rounded-full bg-[#3B0718] px-5 py-3 text-xs font-semibold text-[#FFF9F3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#260510]"
            >
              {isSaved ? (
                <>
                  <Check size={16} />
                  Board Saved
                </>
              ) : (
                <>
                  Save Board to Plan
                  <ArrowUpRight size={16} />
                </>
              )}
            </button>

          </div>
        </div>

        {/* Main Layout */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT - Selection Panel */}
          <div className="flex flex-col rounded-2xl border border-[#DCCBC3] bg-white p-6 shadow-sm md:p-7">

            {renderOptions(
              "ceremony",
              "Ceremony Setting",
              "01"
            )}

            {renderOptions(
              "decor",
              "Floral & Decor Palette",
              "02"
            )}

            {renderOptions(
              "dining",
              "Dining & Traditions",
              "03"
            )}

            {/* Matched Summary */}
            <div className="mt-auto rounded-xl border border-[#DCCBC3] bg-[#FFF2ED] p-4">

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#80652E]">
                  <Heart
                    size={12}
                    className="mr-1 inline"
                  />
                  Your Matched Wedding Vision
                </p>

                <span className="text-[10px] font-semibold text-[#3B0718]">
                  03 Selections
                </span>

              </div>

              <p className="font-serif text-lg font-semibold text-[#3B0718]">
                {selections.ceremony}
              </p>

              <p className="mt-2 text-xs leading-6 text-[#75666A]">
                {selections.decor} · {selections.dining}
              </p>

              <div className="mt-4 flex items-center gap-2 border-t border-[#DCCBC3] pt-3 text-[10px] text-[#80652E]">
                <Check size={13} />
                Your aesthetic selections are ready.
              </div>

            </div>
          </div>

          {/* RIGHT - Vision Board Preview */}
          <div className="flex flex-col rounded-2xl border-2 border-[#D6AD62] bg-[#260510] p-5 text-[#FFF9F3] shadow-xl md:p-6">

            {/* Preview Header */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

              <div>
                <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-[#D8C5C8]">
                  Vision Board · #VB-2026
                </p>

                <h3 className="font-serif text-xl font-semibold text-[#FFF9F3] md:text-2xl">
                  {selections.ceremony} × {selections.decor}
                </h3>
              </div>

              <span className="rounded-full bg-[#FFD477] px-4 py-2 text-[10px] font-semibold tracking-wider text-[#3B0718]">
                {currentAesthetic.badge}
              </span>

            </div>

            {/* Image Gallery */}
            <div className="grid flex-1 grid-cols-2 gap-3">

              {/* Main Image */}
              <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-[#D6AD62]/50 md:min-h-[340px]">

                <img
                  src={currentAesthetic.main}
                  alt="Wedding ceremony setting"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#260510] via-[#260510]/70 to-transparent p-3 pt-10">

                  <p className="text-[10px] font-medium tracking-wider text-white md:text-xs">
                    Setting · {currentAesthetic.location}
                  </p>

                </div>
              </div>

              {/* Smaller Images */}
              <div className="grid grid-rows-2 gap-3">

                <div className="relative min-h-[130px] overflow-hidden rounded-xl border border-[#D6AD62]/50">

                  <img
                    src={currentAesthetic.second}
                    alt="Wedding floral and decoration inspiration"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-[#260510]/75 px-3 py-2">

                    <p className="text-[10px] tracking-wider text-[#FFF9F3]">
                      {selections.decor}
                    </p>

                  </div>
                </div>

                <div className="relative min-h-[130px] overflow-hidden rounded-xl border border-[#D6AD62]/50">

                  <img
                    src={currentAesthetic.third}
                    alt="Wedding dining and traditions inspiration"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-[#260510]/75 px-3 py-2">

                    <p className="text-[10px] tracking-wider text-[#E5C47F]">
                      {selections.dining}
                    </p>

                  </div>
                </div>

              </div>
            </div>

            {/* Colour Palette */}
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#D6AD62]/30 pt-4">

              <div className="flex items-center gap-2">
                {currentAesthetic.colors.map((color, index) => (
                  <span
                    key={index}
                    className="h-6 w-6 rounded-full border border-[#D6AD62]/70"
                    style={{ backgroundColor: color }}
                    aria-label={`Palette colour ${index + 1}`}
                  />
                ))}
              </div>

              <p className="text-[9px] leading-5 tracking-wider text-[#D8C5C8] md:text-[10px]">
                {currentAesthetic.palette}
              </p>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}