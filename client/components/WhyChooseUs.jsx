import React from "react";
import {
  ShieldCheck,
  CalendarCheck,
  BadgeIndianRupee,
  Sparkles,
  ArrowUpRight,
  Check,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Verified Professionals",
    description:
      "Connect with trusted wedding vendors, experienced event organizers and professional caterers.",
  },
  {
    icon: CalendarCheck,
    title: "Effortless Planning",
    description:
      "Organize your wedding details, bookings and important arrangements in one place.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    description:
      "Compare packages, explore service costs and make informed decisions within your budget.",
  },
  {
    icon: Sparkles,
    title: "Personalized Experience",
    description:
      "Discover beautiful wedding services that match your preferences and celebration style.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-eternal-knot"
      className="scroll-mt-24 bg-[#FFF9F3] px-6 py-20 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="min-w-0">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
            The Eternal Knot Experience
          </p>

          <h2 className="max-w-xl font-serif text-4xl leading-tight text-[#3B0718] md:text-5xl">
            Everything Your
            <span className="block italic text-[#A77B3D]">
              Wedding Needs
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#786B68] md:text-base">
            From finding the perfect venue to organizing every little
            detail, Eternal Knot brings everything together to make
            your wedding journey beautiful and effortless.
          </p>

          {/* FEATURE CARDS */}
          <div
            className="
              mt-9 flex gap-4 overflow-x-auto pb-5
              snap-x snap-mandatory scrollbar-hide
              sm:grid sm:grid-cols-2 sm:overflow-visible
            "
          >
            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <div
                  key={index}
                  className="
                    group min-w-[82%] snap-start
                    rounded-xl border border-[#EADCCB]
                    bg-white p-5
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[#D6AD62]
                    hover:shadow-lg
                    sm:min-w-0
                  "
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#F9EAE5] text-[#A77B3D] transition-colors duration-300 group-hover:bg-[#3B0718] group-hover:text-[#E5C47F]">
                    <Icon size={21} />
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-[#3B0718]">
                    {reason.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#857873]">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* MOBILE SWIPE INDICATOR */}
          <p className="mt-1 text-center text-[10px] uppercase tracking-[2px] text-[#A77B3D] sm:hidden">
            ← Swipe to explore more →
          </p>

        </div>

        {/* RIGHT FEATURED IMAGE */}
        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">

          <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border border-[#D6AD62]/50 md:-right-5 md:-top-5" />

          <div className="group relative overflow-hidden rounded-2xl bg-[#3B0718] shadow-xl">

            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=90"
              alt="Elegant outdoor wedding venue with beautiful floral decorations"
              className="h-[420px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/90 via-[#260510]/10 to-transparent" />

            {/* IMAGE CONTENT */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-9">

              <span className="inline-block rounded-full border border-[#E5C47F]/50 bg-[#3B0718]/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#E5C47F] backdrop-blur-md">
                Discover Your Perfect Venue
              </span>

              <h3 className="mt-5 max-w-sm font-serif text-3xl leading-tight text-white md:text-4xl">
                A Beautiful Beginning
                <span className="block italic text-[#E5C47F]">
                  Starts Here.
                </span>
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-white/80">
                Explore stunning wedding spaces and create
                unforgettable memories with Eternal Knot.
              </p>

              <button
                onClick={() =>
                  document.getElementById("venues")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#D6AD62] px-6 py-3 text-xs font-semibold text-[#3B0718] transition-all duration-300 hover:bg-[#EBD29D]"
              >
                Explore Venues
                <ArrowUpRight size={16} />
              </button>

            </div>

            {/* DECORATIVE BADGE */}
            <div className="absolute right-5 top-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#E5C47F]/60 bg-[#3B0718]/75 text-[#E5C47F] backdrop-blur-md">
              <Check size={23} />
            </div>

          </div>
        </div>

      </div>

      {/* BOTTOM STATEMENT */}
      <div className="mt-20 text-center">
        <p className="font-serif text-xl italic text-[#7A263E] md:text-2xl">
          Every little detail, thoughtfully brought together.
        </p>

        <span className="mt-3 block text-xl text-[#D6AD62]">
          ✧
        </span>
      </div>

    </section>
  );
};

export default WhyChooseUs;