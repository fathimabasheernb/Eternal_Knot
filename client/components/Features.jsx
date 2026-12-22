import {
  Building2,
  CalendarHeart,
  Utensils,
  Wallet,
  ClipboardCheck,
  Gift,
  ArrowUpRight,
} from "lucide-react";

import venueImage from "../src/assets/image_6.png";
import eventImage from "../src/assets/image_7.png";
import cateringImage from "../src/assets/image_8.png";
import budgetImage from "../src/assets/image_9.png";
import plannerImage from "../src/assets/image_10.png";
import giftsImage from "../src/assets/image_11.png";

const features = [
  {
    number: "01",
    title: "Venue Booking",
    description: "Discover beautiful venues for your special celebration.",
    icon: Building2,
    image: venueImage,
  },
  {
    number: "02",
    title: "Event Management",
    description: "Create unforgettable moments with professional event services.",
    icon: CalendarHeart,
    image: eventImage,
  },
  {
    number: "03",
    title: "Catering Services",
    description: "Explore delicious menus and customized catering packages.",
    icon: Utensils,
    image: cateringImage,
  },
  {
    number: "04",
    title: "Budget Management",
    description: "Organize expenses and keep your wedding budget under control.",
    icon: Wallet,
    image: budgetImage,
  },
  {
    number: "05",
    title: "Wedding Planner",
    description: "Manage your wedding checklist and preparation progress.",
    icon: ClipboardCheck,
    image: plannerImage,
  },
  {
    number: "06",
    title: "Custom Creations",
    description: "Discover personalized invitations, gifts and bouquets.",
    icon: Gift,
    image: giftsImage,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[#F9EAE5] px-6 py-20 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 grid items-end gap-6 md:grid-cols-2">

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
              Everything in One Place
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#3B0718] md:text-5xl">
              All-in-One Solution
              <span className="block italic text-[#A77B3D]">
                for Modern Weddings
              </span>
            </h2>
          </div>

          <div className="md:pb-2 md:pl-10">
            <p className="text-sm leading-7 text-[#75666A] md:text-base">
              From choosing your dream venue to arranging catering,
              managing expenses and creating personalized gifts,
              discover everything you need for a beautiful wedding
              celebration in one place.
            </p>
          </div>

        </div>

        {/* Feature Cards */}
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group min-w-[85%] snap-start overflow-hidden rounded-xl border border-[#EADCCB] bg-[#FFF9F3] shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(59,7,24,0.12)] sm:min-w-0"
              >

                {/* Image */}
                <div className="relative h-48 overflow-hidden md:h-52">

                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#260510]/55 to-transparent" />

                  <span className="absolute left-4 top-4 rounded-md bg-[#FFF9F3] px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#3B0718]">
                    {feature.number}
                  </span>

                  <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5C47F] bg-[#D6AD62] text-[#3B0718] shadow-md transition-transform duration-300 group-hover:scale-110">
                    <Icon size={19} strokeWidth={1.8} />
                  </div>

                </div>

                {/* Card Content */}
                <div className="p-5 md:p-6">

                  <div className="flex items-center justify-between gap-3">

                    <h3 className="font-serif text-xl font-semibold text-[#3B0718]">
                      {feature.title}
                    </h3>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#A77B3D] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />

                  </div>

                  <p className="mt-3 min-h-[48px] text-xs leading-6 text-[#75666A] md:text-sm">
                    {feature.description}
                  </p>

                  <div className="mt-5 h-px w-full bg-[#EADCCB]" />

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#A77B3D]">
                      Explore Service
                    </span>

                    <span className="h-2 w-2 rounded-full bg-[#D6AD62]" />

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        <p className="mt-2 text-center text-[10px] uppercase tracking-[2px] text-[#A77B3D] sm:hidden">
          ← Swipe to explore more →
        </p>

      </div>
    </section>
  );
}