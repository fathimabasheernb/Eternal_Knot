import React, { useState } from "react";
import {
  Check,
  Sparkles,
  Crown,
  Gem,
  ArrowRight,
} from "lucide-react";

const packages = [
  {
    name: "Essential",
    icon: Sparkles,
    subtitle: "Beautiful beginnings",
    prices: {
      intimate: "₹1,50,000",
      grand: "₹3,00,000",
    },
    description:
      "Everything you need for a beautiful and memorable wedding celebration.",
    features: [
      "Basic venue assistance",
      "Standard catering options",
      "Essential wedding planning",
      "Basic decoration services",
      "Email support",
    ],
    featured: false,
  },
  {
    name: "Premium",
    icon: Crown,
    subtitle: "Celebrate in style",
    prices: {
      intimate: "₹3,50,000",
      grand: "₹7,00,000",
    },
    description:
      "A perfect balance of elegance, convenience and personalized wedding services.",
    features: [
      "Premium venue selection",
      "Customized catering services",
      "Complete wedding planning",
      "Elegant decoration services",
      "Photography coordination",
      "Priority customer support",
    ],
    featured: true,
  },
  {
    name: "Luxury",
    icon: Gem,
    subtitle: "The ultimate experience",
    prices: {
      intimate: "₹6,00,000",
      grand: "₹12,00,000",
    },
    description:
      "An extraordinary wedding experience with premium services and exclusive details.",
    features: [
      "Exclusive luxury venues",
      "Premium catering arrangements",
      "Dedicated wedding planner",
      "Luxury wedding decoration",
      "Professional photography",
      "Complete event coordination",
      "Dedicated priority support",
    ],
    featured: false,
  },
];

const PricingPackages = () => {
  const [guestType, setGuestType] = useState("intimate");

  const handleChoosePackage = (packageName) => {
    localStorage.setItem("selectedWeddingPackage", packageName);
    localStorage.setItem("selectedGuestType", guestType);

    document.getElementById("wedding-plan")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="pricing"
      className="bg-[#F9EAE5] px-6 py-20 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
            Thoughtfully Designed
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#3B0718] md:text-5xl">
            Wedding Packages
            <span className="block italic text-[#A77B3D]">
              Made for Your Dreams
            </span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#75666A]">
            Choose a wedding package that matches your
            celebration style, preferences and budget.
          </p>
        </div>

        {/* Guest Selector */}
        <div className="mb-12 flex flex-col items-center gap-5">
          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#3B0718]">
            Select Your Guest Count
          </p>

          <div className="flex rounded-full border border-[#DCC8C0] bg-[#FFF9F3] p-1.5">
            <button
              onClick={() => setGuestType("intimate")}
              className={`rounded-full px-6 py-3 text-xs font-semibold transition-all duration-300 sm:px-8 ${
                guestType === "intimate"
                  ? "bg-[#3B0718] text-[#FFF9F3] shadow-md"
                  : "text-[#75666A] hover:text-[#3B0718]"
              }`}
            >
              150 Guests
            </button>

            <button
              onClick={() => setGuestType("grand")}
              className={`rounded-full px-6 py-3 text-xs font-semibold transition-all duration-300 sm:px-8 ${
                guestType === "grand"
                  ? "bg-[#3B0718] text-[#FFF9F3] shadow-md"
                  : "text-[#75666A] hover:text-[#3B0718]"
              }`}
            >
              400 Guests
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-1 pb-5 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {packages.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.name}
                className={`group relative flex min-w-[85%] snap-start flex-col overflow-hidden rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl sm:p-9 lg:min-w-0 ${
                  item.featured
                    ? "border-[#A77B3D] bg-[#3B0718] text-[#FFF9F3] shadow-xl"
                    : "border-[#EAD7D0] bg-[#FFF9F3] text-[#3B0718]"
                }`}
              >
                {/* Popular Badge */}
                {item.featured && (
                  <div className="absolute right-0 top-0 rounded-bl-xl bg-[#D6AD62] px-5 py-2 text-[10px] font-bold uppercase tracking-[2px] text-[#3B0718]">
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`mb-7 flex h-14 w-14 items-center justify-center rounded-full ${
                    item.featured
                      ? "bg-[#D6AD62]/15 text-[#D6AD62]"
                      : "bg-[#F9EAE5] text-[#A77B3D]"
                  }`}
                >
                  <Icon size={27} strokeWidth={1.5} />
                </div>

                {/* Package Details */}
                <p
                  className={`text-xs font-semibold uppercase tracking-[3px] ${
                    item.featured
                      ? "text-[#D6AD62]"
                      : "text-[#A77B3D]"
                  }`}
                >
                  {item.subtitle}
                </p>

                <h3 className="mt-3 font-serif text-3xl">
                  {item.name}
                </h3>

                <p
                  className={`mt-4 min-h-[60px] text-sm leading-7 ${
                    item.featured
                      ? "text-[#E8D5D9]/75"
                      : "text-[#75666A]"
                  }`}
                >
                  {item.description}
                </p>

                {/* Price */}
                <div className="my-8 border-y border-current/10 py-7">
                  <p
                    className={`mb-2 text-xs uppercase tracking-[2px] ${
                      item.featured
                        ? "text-[#D6AD62]"
                        : "text-[#A77B3D]"
                    }`}
                  >
                    Estimated Package Price
                  </p>

                  <h4 className="font-serif text-4xl">
                    {item.prices[guestType]}
                  </h4>

                  <p
                    className={`mt-2 text-xs ${
                      item.featured
                        ? "text-[#E8D5D9]/60"
                        : "text-[#75666A]"
                    }`}
                  >
                    For {guestType === "intimate" ? "150" : "400"} guests
                  </p>
                </div>

                {/* Features */}
                <div className="flex-1">
                  <p className="mb-5 text-xs font-bold uppercase tracking-[2px]">
                    Package Includes
                  </p>

                  <ul className="space-y-4">
                    {item.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            item.featured
                              ? "bg-[#D6AD62]/20 text-[#D6AD62]"
                              : "bg-[#F9EAE5] text-[#A77B3D]"
                          }`}
                        >
                          <Check size={12} strokeWidth={2.5} />
                        </span>

                        <span
                          className={
                            item.featured
                              ? "text-[#E8D5D9]/85"
                              : "text-[#75666A]"
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Choose Package */}
                <button
                  onClick={() => handleChoosePackage(item.name)}
                  className={`mt-10 flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-xs font-semibold transition-all duration-300 ${
                    item.featured
                      ? "bg-[#D6AD62] text-[#3B0718] hover:bg-[#FFF9F3]"
                      : "bg-[#3B0718] text-[#FFF9F3] hover:bg-[#D6AD62] hover:text-[#3B0718]"
                  }`}
                >
                  Choose Package
                  <ArrowRight size={16} />
                </button>
              </article>
            );
          })}
        </div>

        {/* Swipe Hint */}
        <p className="mt-3 text-center text-xs text-[#A77B3D] lg:hidden">
          ← Swipe to explore packages →
        </p>

        {/* Bottom Note */}
        <p className="mt-10 text-center text-xs leading-6 text-[#75666A]">
          Package prices are estimates and may vary depending on
          your selected services and requirements.
        </p>
      </div>
    </section>
  );
};

export default PricingPackages;