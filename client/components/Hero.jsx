import React from "react";
import Navbar from "./Navbar";
import heroImage from "../src/assets/image_1.png";
const Hero = ({ language, setLanguage }) => {

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const statistics = [
    {
      number: "500+",
      label: "Verified Vendors",
    },
    {
      number: "1,200+",
      label: "Happy Couples",
    },
    {
      number: "350+",
      label: "Wedding Venues",
    },
    {
      number: "98%",
      label: "Satisfaction",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[760px] lg:min-h-[850px] overflow-hidden bg-[#260510] text-white"
    >

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
         }}
      />
      {/* Dark Burgundy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#260510]/90 via-[#3B0718]/75 to-[#260510]/95" />

      {/* Decorative Glow */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-[#D6AD62]/10 blur-[120px] rounded-full" />

      <div className="relative z-20">
        <Navbar/>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 md:pt-36 pb-40 text-center">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-8">

          <span className="w-10 h-px bg-[#D6AD62]" />

          <p className="text-[#D6AD62] text-xs md:text-sm uppercase tracking-[5px]">
            The Art of Wedding Planning
          </p>

          <span className="w-10 h-px bg-[#D6AD62]" />

        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[1.12] tracking-tight max-w-5xl mx-auto">

          Plan Smarter,

          <span className="block italic text-[#E5C47F] mt-2">
            Celebrate Every Moment
          </span>

        </h1>

        {/* Description */}
        <p className="max-w-2xl mx-auto mt-8 text-[#F2E5DC]/85 text-sm md:text-lg leading-8">

          Discover exceptional wedding venues, trusted event
          professionals and beautiful catering experiences.
          Bring every detail of your dream wedding together
          with Eternal Knot.

        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-10">

          <button
            onClick={() => scrollTo("wedding-plan")}
            className="group bg-[#D6AD62] text-[#3B0718] px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#EBD29D] transition duration-300 shadow-lg"
          >
            Start Your Wedding Plan

            <span className="ml-3 group-hover:translate-x-1 inline-block transition">
              →
            </span>

          </button>

          <button
            onClick={() => scrollTo("vendors")}
            className="border border-[#D6AD62]/70 text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-[#D6AD62] hover:text-[#3B0718] transition duration-300"
          >
            Explore Our Vendors ↗
          </button>

        </div>

        {/* Small Decorative Text */}
        <div className="mt-14 flex justify-center items-center gap-3 text-[#D6AD62]/80">

          <span className="text-xl">✧</span>

          <span className="text-[10px] md:text-xs tracking-[4px] uppercase">
            Every Detail, Beautifully Connected
          </span>

          <span className="text-xl">✧</span>

        </div>

      </div>

      {/* Floating Statistics Card */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-20 w-[90%] max-w-5xl">

        <div className="grid grid-cols-2 md:grid-cols-4 bg-[#FFF9F3] rounded-2xl shadow-2xl border border-[#D6AD62]/30 py-6 md:py-8 px-4">

          {statistics.map((stat, index) => (
            <div
              key={index}
              className={`text-center px-3 ${
                index !== 3
                  ? "md:border-r border-[#E8D8C7]"
                  : ""
              }`}
            >

              <h3 className="font-serif text-2xl md:text-4xl text-[#3B0718]">
                {stat.number}
              </h3>

              <p className="text-[#85736C] text-xs md:text-sm mt-2">
                {stat.label}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Hero;