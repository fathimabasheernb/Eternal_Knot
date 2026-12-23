import React, { useState } from "react";

import {
  ShieldCheck,
  CalendarCheck,
  FileText,
  LayoutDashboard,
  Utensils,
  Palette,
  Bell,
  CalendarDays,
  Wallet,
  Images,
  Scale,
  History,
  ArrowUpRight,
  Heart,
  Sparkles,
  Search,
  Handshake,
  Flower2,
  Camera,
  ChevronRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import heroImage from "../src/assets/decor2.png";
import storyImage from "../src/assets/cop.png";
import studioImage1 from "../src/assets/cop1.png";
import studioImage2 from "../src/assets/cop2.png";
import studioImage3 from "../src/assets/decor.png";

const About = () => {
  const [activeTab, setActiveTab] = useState("couples");

  const features = {
    couples: [
      {
        icon: CalendarCheck,
        title: "Live Availability",
        description:
          "Explore wedding venues by date, guest capacity and location. Find the perfect place for your celebration.",
      },
      {
        icon: FileText,
        title: "Transparent Quotations",
        description:
          "Compare venue, decoration, lighting and catering quotations with clear pricing and cost breakdowns.",
      },
      {
        icon: LayoutDashboard,
        title: "Unified Wedding Plan",
        description:
          "Manage venues, catering, decorations, photography and wedding schedules from one convenient dashboard.",
      },
      {
        icon: Utensils,
        title: "Personalised Menu Planning",
        description:
          "Discover catering services and explore traditional, vegetarian and customised wedding menu options.",
      },
      {
        icon: Palette,
        title: "Interactive Vision Board",
        description:
          "Collect inspirations, explore decoration ideas and bring your dream wedding aesthetic to life.",
      },
      {
        icon: Bell,
        title: "Smart Notifications",
        description:
          "Stay updated with booking confirmations, quotation updates and important wedding reminders.",
      },
    ],

    providers: [
      {
        icon: CalendarDays,
        title: "Booking Management",
        description:
          "Manage venue availability, customer enquiries and wedding bookings through one organised system.",
      },
      {
        icon: Wallet,
        title: "Revenue Tracking",
        description:
          "Monitor bookings, payments, advances and earnings with organised financial records.",
      },
      {
        icon: Images,
        title: "Portfolio Showcase",
        description:
          "Display your services, previous work, packages and photographs to potential customers.",
      },
    ],

    trust: [
      {
        icon: ShieldCheck,
        title: "Provider Verification",
        description:
          "Discover service providers through an organised marketplace with admin-managed verification.",
      },
      {
        icon: Scale,
        title: "Transparent Pricing",
        description:
          "Compare packages and quotations before making important wedding booking decisions.",
      },
      {
        icon: History,
        title: "Booking History",
        description:
          "Keep track of booking details, payment information and important updates in one place.",
      },
    ],
  };

  const journey = [
    {
      number: "01",
      icon: Search,
      title: "Discover",
      description:
        "Explore beautiful venues, talented vendors and services that match your wedding vision.",
    },
    {
      number: "02",
      icon: Heart,
      title: "Get Inspired",
      description:
        "Save your favourites, collect ideas and create a wedding vision that feels like you.",
    },
    {
      number: "03",
      icon: CalendarCheck,
      title: "Plan & Organise",
      description:
        "Compare quotations, manage bookings and organise every important detail.",
    },
    {
      number: "04",
      icon: Sparkles,
      title: "Celebrate",
      description:
        "Bring all your carefully planned details together for a beautiful celebration.",
    },
  ];

  const philosophy = [
    {
      image: studioImage1,
      number: "01",
      title: "Every Love Has a Story",
      description:
        "Every couple has a unique journey. We believe wedding planning should reflect their story, traditions and dreams.",
    },
    {
      image: studioImage2,
      number: "02",
      title: "Details Make the Difference",
      description:
        "From the venue to the smallest decoration, we believe every detail deserves thoughtful attention.",
    },
    {
      image: studioImage3,
      number: "03",
      title: "Together Is Better",
      description:
        "We bring couples and wedding professionals together to make planning more connected and convenient.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFF8F6] text-[#300412]">

      <Navbar />

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#300412] px-5 pb-20 pt-36 text-white lg:min-h-[790px]">

        <img
          src={heroImage}
          alt="Elegant wedding celebration"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#22000C]/95 via-[#300412]/75 to-[#300412]/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#300412]/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">

          <div className="max-w-3xl">

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#FFCD77]" />

              <p className="text-[10px] font-semibold uppercase tracking-[5px] text-[#FFCD77] sm:text-xs">
                The Story Behind Eternal Knot
              </p>
            </div>

            <h1 className="font-serif text-5xl leading-[1.12] sm:text-6xl lg:text-7xl xl:text-[86px]">
              More Than
              <span className="block italic text-[#FFCD77]">
                A Wedding.
              </span>
              <span className="block">A Lifetime</span>
              <span className="block">Of Memories.</span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-[#F3DDE0] sm:text-base">
              Every beautiful celebration begins with a story. At
              Eternal Knot, we bring your ideas, traditions and
              wedding dreams together in one thoughtfully connected
              platform.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">

              <a
                href="#our-story"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-7 py-4 text-sm font-semibold text-[#300412] transition duration-300 hover:bg-white"
              >
                Discover Our Story

                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="/contact"
                className="text-sm font-medium text-white transition hover:text-[#FFCD77]"
              >
                Get in Touch
              </a>

            </div>

            <div className="mt-16 flex items-center gap-4">

              <div className="h-px w-16 bg-[#FFCD77]/70" />

              <p className="font-serif text-sm italic text-[#E8C8C9]">
                Every detail. Every emotion. Every beginning.
              </p>

            </div>

          </div>

          {/* HERO IMAGE COLLAGE */}

          <div className="relative mx-auto hidden w-full max-w-[450px] lg:block">

            <div className="absolute -right-5 -top-5 h-full w-full border border-[#FFCD77]/50" />

            <div className="relative z-10 overflow-hidden bg-[#FFCD77] p-2">

              <img
                src={storyImage}
                alt="Wedding memories"
                className="h-[490px] w-full object-cover"
              />

            </div>

            <div className="absolute -bottom-12 -left-20 z-20 max-w-[270px] bg-[#FFF8F6] p-7 text-[#300412] shadow-2xl">

              <Sparkles
                size={23}
                className="mb-4 text-[#A77B3D]"
              />

              <p className="font-serif text-2xl italic leading-tight">
                Where beautiful beginnings become forever.
              </p>

              <div className="mt-5 h-px w-12 bg-[#A77B3D]" />

              <p className="mt-3 text-[9px] font-bold uppercase tracking-[3px] text-[#806C6D]">
                The Eternal Knot Philosophy
              </p>

            </div>

          </div>

        </div>

        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[9px] uppercase tracking-[3px] text-white/70 lg:flex">
          <span>Scroll to explore</span>
          <span className="h-px w-10 bg-[#FFCD77]" />
        </div>

      </section>

      {/* =========================================
          EDITORIAL INTRODUCTION
      ========================================= */}

      <section
        id="our-story"
        className="relative overflow-hidden bg-[#FFF8F6] px-5 py-24 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-20 text-center">

            <p className="mb-5 text-[10px] font-bold uppercase tracking-[5px] text-[#A77B3D]">
              A Little About Us
            </p>

            <h2 className="mx-auto max-w-5xl font-serif text-4xl leading-tight text-[#300412] sm:text-5xl lg:text-7xl">
              We Believe Every
              <span className="italic text-[#A77B3D]">
                {" "}Love Story
              </span>
              <br className="hidden sm:block" />
              Deserves a Beautiful Beginning.
            </h2>

            <div className="mx-auto mt-8 h-px w-20 bg-[#C89B4B]" />

          </div>

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* IMAGE COMPOSITION */}

            <div className="relative mx-auto w-full max-w-[530px] pb-16 pr-10">

              <div className="relative overflow-hidden">
                <img
                  src={storyImage}
                  alt="Wedding celebration"
                  className="h-[480px] w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-2 right-0 w-[48%] border-[7px] border-[#FFF8F6] shadow-xl">
                <img
                  src={studioImage2}
                  alt="Wedding details"
                  className="h-[220px] w-full object-cover"
                />
              </div>

              <div className="absolute -left-5 top-12 hidden h-24 w-24 items-center justify-center rounded-full border border-[#C89B4B] bg-[#FFF8F6] text-center md:flex">

                <div>
                  <Heart
                    size={21}
                    className="mx-auto text-[#A77B3D]"
                  />

                  <p className="mt-2 text-[8px] font-bold uppercase tracking-[2px] text-[#300412]">
                    Made with
                    <br />
                    Love
                  </p>
                </div>

              </div>

            </div>

            {/* STORY TEXT */}

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
                Our Story
              </p>

              <h3 className="mt-5 font-serif text-4xl leading-tight text-[#300412] sm:text-5xl">
                Bringing Every
                <span className="block italic text-[#A77B3D]">
                  Wedding Detail Together.
                </span>
              </h3>

              <p className="mt-8 text-sm leading-8 text-[#806C6D]">
                Planning a wedding is one of life's most beautiful
                experiences, but bringing every detail together can
                sometimes feel overwhelming.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#806C6D]">
                From finding the perfect venue to choosing decorations,
                arranging catering and discovering talented wedding
                professionals, there are countless decisions along
                the way.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#806C6D]">
                That's where Eternal Knot comes in. We created a
                connected wedding marketplace that brings couples,
                families and service providers together in one place.
              </p>

              <p className="mt-5 text-sm leading-8 text-[#806C6D]">
                Our purpose is simple: to make wedding planning more
                organised, more accessible and much more enjoyable,
                so couples can focus on what truly matters.
              </p>

              <div className="mt-10 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#300412] text-[#FFCD77]">
                  <Heart size={21} />
                </div>

                <div>
                  <p className="font-serif text-xl italic text-[#300412]">
                    With love, from Eternal Knot.
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-[3px] text-[#A77B3D]">
                    Every Detail, Beautifully Connected
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================
          PHILOSOPHY SECTION
          MOBILE: HORIZONTAL CARDS
          DESKTOP: 3 COLUMN GRID
      ========================================= */}

      <section className="bg-[#300412] px-5 py-24 text-white lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 grid items-end gap-8 lg:grid-cols-2">

            <div>

              <p className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#FFCD77]">
                What We Believe
              </p>

              <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                The Beauty Is
                <span className="block italic text-[#FFCD77]">
                  In Every Detail.
                </span>
              </h2>

            </div>

            <p className="max-w-lg text-sm leading-8 text-[#E8C8C9] lg:justify-self-end">
              A wedding is never just an event. It is a collection
              of meaningful moments, traditions, people and little
              details that come together to create something
              unforgettable.
            </p>

          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">

            {philosophy.map((item) => (

              <div
                key={item.number}
                className="group relative min-w-[85%] snap-center overflow-hidden sm:min-w-[65%] md:min-w-0"
              >

                <div className="relative h-[430px] overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#20000A] via-[#300412]/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-8">

                    <p className="mb-4 font-serif text-4xl italic text-[#FFCD77]">
                      {item.number}
                    </p>

                    <h3 className="font-serif text-2xl sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#F3DDE0]">
                      {item.description}
                    </p>

                    <div className="mt-6 h-px w-12 bg-[#FFCD77] transition-all duration-500 group-hover:w-24" />

                  </div>

                </div>

              </div>

            ))}

          </div>

          <p className="mt-2 text-center text-[9px] uppercase tracking-[3px] text-white/40 md:hidden">
            Swipe to explore
          </p>

        </div>

      </section>

      {/* =========================================
          MISSION & VISION
          MOBILE: HORIZONTAL CARDS
          DESKTOP: TWO COLUMN GRID
      ========================================= */}

      <section className="bg-[#F3E8E2] px-5 py-24 lg:py-32">

        <div className="mx-auto flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto pb-5 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0">

          {/* MISSION */}

          <div className="relative min-w-[85%] snap-center overflow-hidden bg-[#FFF8F6] p-7 sm:p-14 md:min-w-0">

            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#C89B4B]/30" />

            <div className="relative z-10">

              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#300412] text-[#FFCD77]">
                <Flower2 size={25} />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
                Our Mission
              </p>

              <h3 className="mt-5 font-serif text-3xl leading-tight text-[#300412] sm:text-5xl">
                Making Wedding Planning
                <span className="block italic text-[#A77B3D]">
                  Beautifully Simple.
                </span>
              </h3>

              <p className="mt-7 text-sm leading-8 text-[#806C6D]">
                Our mission is to simplify the wedding planning
                experience by connecting couples with venues,
                talented service providers and essential planning
                tools through one organised marketplace.
              </p>

            </div>

          </div>

          {/* VISION */}

          <div className="relative min-w-[85%] snap-center overflow-hidden bg-[#300412] p-7 text-white sm:p-14 md:min-w-0">

            <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full border border-[#FFCD77]/20" />

            <div className="relative z-10">

              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFCD77] text-[#300412]">
                <Sparkles size={25} />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[4px] text-[#FFCD77]">
                Our Vision
              </p>

              <h3 className="mt-5 font-serif text-3xl leading-tight sm:text-5xl">
                A World Where
                <span className="block italic text-[#FFCD77]">
                  Every Love Story Shines.
                </span>
              </h3>

              <p className="mt-7 text-sm leading-8 text-[#E8C8C9]">
                We envision a connected wedding ecosystem where
                planning becomes easier, opportunities become
                accessible and every couple can create a celebration
                that feels truly their own.
              </p>

            </div>

          </div>

        </div>

        <p className="mt-2 text-center text-[9px] uppercase tracking-[3px] text-[#A77B3D] md:hidden">
          Swipe to explore
        </p>

      </section>

      {/* =========================================
          WEDDING JOURNEY
          MOBILE: HORIZONTAL STEPS
          DESKTOP: FOUR COLUMN GRID
      ========================================= */}

      <section className="bg-[#FFF8F6] px-5 py-24 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-20 max-w-3xl text-center">

            <p className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
              Your Journey With Us
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#300412] sm:text-5xl lg:text-6xl">
              From First Idea
              <span className="block italic text-[#A77B3D]">
                To Forever.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-[#806C6D]">
              We make every step of your wedding planning journey
              easier with a simple, connected experience.
            </p>

          </div>

          <div className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 md:grid md:grid-cols-2 md:gap-12 md:overflow-visible md:pb-0 lg:grid-cols-4">

            <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-[#DCC8C3] lg:block" />

            {journey.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.number}
                  className="relative min-w-[78%] snap-center text-center sm:min-w-[55%] md:min-w-0"
                >

                  <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#C89B4B] bg-[#FFF8F6] text-[#300412] transition duration-300 hover:bg-[#300412] hover:text-[#FFCD77]">

                    <Icon size={25} />

                  </div>

                  <p className="mt-7 font-serif text-3xl italic text-[#C89B4B]">
                    {item.number}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl text-[#300412]">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#806C6D]">
                    {item.description}
                  </p>

                </div>

              );

            })}

          </div>

          <p className="mt-2 text-center text-[9px] uppercase tracking-[3px] text-[#A77B3D] md:hidden">
            Swipe to explore
          </p>

        </div>

      </section>

      {/* =========================================
          PLATFORM CAPABILITIES
          MOBILE: HORIZONTAL CARDS
          DESKTOP: THREE COLUMN GRID
      ========================================= */}

      <section
        id="platform-capabilities"
        className="bg-[#F3E8E2] px-5 py-24 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div>

              <p className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
                Designed Around You
              </p>

              <h2 className="font-serif text-4xl leading-tight text-[#300412] sm:text-5xl lg:text-6xl">
                One Platform.
                <span className="block italic text-[#A77B3D]">
                  Countless Possibilities.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-[#806C6D]">
                Thoughtfully designed tools to make wedding planning
                easier for couples, families and service providers.
              </p>

            </div>

            <div className="flex flex-wrap gap-2 rounded-full border border-[#DCC8C3] bg-white p-1.5">

              {[
                ["couples", "Couples"],
                ["providers", "Providers"],
                ["trust", "Trust & Safety"],
              ].map(([key, label]) => (

                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`rounded-full px-5 py-3 text-xs font-semibold transition duration-300 ${
                    activeTab === key
                      ? "bg-[#300412] text-[#FFCD77]"
                      : "text-[#806C6D] hover:bg-[#FFF0EB]"
                  }`}
                >
                  {label}
                </button>

              ))}

            </div>

          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-3">

            {features[activeTab].map((feature) => {

              const Icon = feature.icon;

              return (

                <div
                  key={feature.title}
                  className="group min-w-[85%] snap-center border border-[#E4D2CD] bg-[#FFF8F6] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C89B4B] hover:shadow-xl sm:min-w-[60%] md:min-w-0 md:p-8"
                >

                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[#300412] text-[#FFCD77] transition duration-300 group-hover:bg-[#FFCD77] group-hover:text-[#300412]">

                    <Icon size={24} />

                  </div>

                  <h3 className="font-serif text-2xl text-[#300412]">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#806C6D]">
                    {feature.description}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-[#A77B3D]">
                    Thoughtfully Designed
                    <ArrowUpRight size={14} />
                  </div>

                </div>

              );

            })}

          </div>

          <p className="mt-2 text-center text-[9px] uppercase tracking-[3px] text-[#A77B3D] md:hidden">
            Swipe to explore
          </p>

        </div>

      </section>

      {/* =========================================
          WHY ETERNAL KNOT
      ========================================= */}

      <section className="bg-[#FFF8F6] px-5 py-24 lg:py-32">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div className="relative">

            <img
              src={studioImage3}
              alt="Wedding details and decoration"
              className="h-[520px] w-full object-cover"
            />

            <div className="absolute -bottom-8 -right-4 max-w-[250px] bg-[#300412] p-7 text-white shadow-xl sm:-right-8">

              <Heart
                size={25}
                className="mb-4 text-[#FFCD77]"
              />

              <p className="font-serif text-2xl italic leading-tight">
                Your dream deserves thoughtful planning.
              </p>

            </div>

          </div>

          <div>

            <p className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
              Why Eternal Knot
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#300412] sm:text-5xl">
              Thoughtful Planning.
              <span className="block italic text-[#A77B3D]">
                Meaningful Celebrations.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#806C6D]">
              We believe planning your wedding should be just as
              memorable as the celebration itself. That's why
              Eternal Knot brings the essential parts of wedding
              planning together.
            </p>

            <div className="mt-10 space-y-7">

              {[
                {
                  icon: ShieldCheck,
                  title: "A More Connected Experience",
                  description:
                    "Explore venues and wedding services through one centralised marketplace.",
                },
                {
                  icon: FileText,
                  title: "Better Planning Decisions",
                  description:
                    "Compare services, packages and quotations before making decisions.",
                },
                {
                  icon: Handshake,
                  title: "Connecting People & Opportunities",
                  description:
                    "Create meaningful connections between couples and wedding professionals.",
                },
                {
                  icon: Camera,
                  title: "Inspiration at Every Step",
                  description:
                    "Discover ideas and organise the details that make your wedding special.",
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.title}
                    className="flex gap-5"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3E8E2] text-[#A77B3D]">
                      <Icon size={22} />
                    </div>

                    <div>

                      <h3 className="font-serif text-xl text-[#300412]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-[#806C6D]">
                        {item.description}
                      </p>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

        </div>

      </section>

      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="relative overflow-hidden bg-[#300412] px-5 py-28 text-center text-white lg:py-36">

        <img
          src={heroImage}
          alt="Beautiful wedding celebration"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-[#300412]/75" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#300412] via-transparent to-[#300412]/40" />

        <div className="relative z-10 mx-auto max-w-4xl">

          <div className="mb-7 flex items-center justify-center gap-3">

            <span className="h-px w-12 bg-[#FFCD77]" />

            <Sparkles
              size={17}
              className="text-[#FFCD77]"
            />

            <span className="h-px w-12 bg-[#FFCD77]" />

          </div>

          <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#FFCD77]">
            Your Story Begins Here
          </p>

          <h2 className="mt-7 font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Let's Create
            <span className="block italic text-[#FFCD77]">
              Something Beautiful.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#F3DDE0]">
            Your wedding is a celebration of everything that makes
            your love story special. Let Eternal Knot help you bring
            every beautiful detail together.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="/explore"
              className="inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-8 py-4 text-sm font-bold text-[#300412] transition hover:bg-white"
            >
              Explore Our Marketplace
              <ArrowUpRight size={17} />
            </a>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#FFCD77]/60 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#300412]"
            >
              Talk to Our Team
              <ChevronRight size={17} />
            </a>

          </div>

          <div className="mt-16">

            <p className="font-serif text-2xl italic text-[#FFCD77]">
              Eternal Knot
            </p>

            <p className="mt-2 text-[9px] uppercase tracking-[4px] text-[#F3DDE0]">
              Every Detail, Beautifully Connected
            </p>

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
};

export default About;