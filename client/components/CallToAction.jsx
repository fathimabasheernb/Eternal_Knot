import { ArrowUpRight } from "lucide-react";

export default function CallToAction() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="contact"
      className="relative z-10 bg-[#FFF9F3] px-6 pt-20 md:px-12 lg:px-20"
    >
      <div className="relative mx-auto mb-[-64px] grid max-w-6xl items-center gap-10 overflow-hidden rounded-2xl border border-[#D6AD62] bg-gradient-to-r from-[#3B0718] via-[#35151D] to-[#101B10] p-7 shadow-2xl md:grid-cols-[1.15fr_0.85fr] md:p-12 lg:gap-14 lg:p-12">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#D6AD62]/10" />

        {/* Content */}
        <div className="relative z-10">

          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#E5C47F]">
            Get Started Today
          </p>

          <h2 className="font-serif text-4xl font-semibold leading-tight text-[#FFF9F3] md:text-5xl">
            Ready to Plan{" "}
            <span className="italic text-[#E5C47F]">
              Your Celebration?
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#D8C5C8]">
            Compare verified venues, request custom catering and
            decor quotations, and coordinate your entire wedding
            in one calm workspace.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row">

            <button
              type="button"
              onClick={() => scrollToSection("wedding-plan")}
              className="group flex items-center justify-center gap-3 rounded-full bg-[#E5C47F] px-6 py-3.5 text-sm font-semibold text-[#260510] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF0C9]"
            >
              Start Wedding Plan

              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("venues")}
              className="rounded-full border border-[#E5C47F]/70 px-6 py-3.5 text-sm font-semibold text-[#FFF9F3] transition-all duration-300 hover:bg-[#FFF9F3] hover:text-[#3B0718]"
            >
              Explore Venues
            </button>

          </div>
        </div>

        {/* Wedding Image */}
        <div className="relative z-10 h-64 overflow-hidden rounded-xl border-2 border-[#D6AD62] md:h-72 lg:h-80">

          <img
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90"
            alt="Beautiful wedding celebration setup"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260510]/20 to-transparent" />

        </div>

      </div>
    </section>
  );
}