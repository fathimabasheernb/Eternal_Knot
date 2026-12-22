import {
UserPlus,
Search,
CalendarCheck,
Heart,
ArrowRight,
} from "lucide-react";

const steps = [
{
number: "01",
icon: UserPlus,
title: "Create Your Account",
description:
"Sign up and create your personal account to begin your wedding planning journey.",
},
{
number: "02",
icon: Search,
title: "Explore Vendors",
description:
"Discover venues, event organizers and catering professionals that match your needs.",
},
{
number: "03",
icon: CalendarCheck,
title: "Plan & Book",
description:
"Create your wedding plan, manage your budget and book your preferred services.",
},
{
number: "04",
icon: Heart,
title: "Celebrate Your Day",
description:
"Enjoy your special day while everything comes together beautifully.",
},
];

export default function HowItWorks() {
return (
<section    id="how-it-works"    className="relative overflow-hidden bg-[#3B0718] px-6 py-24 md\:px-12 lg\:px-20"  >
<div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full border border-[#D6AD62]/10" />
<div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-[#D6AD62]/10" />

  <div className="relative z-10 mx-auto max-w-7xl">
    {/* Section Heading */}
    <div className="mb-20 text-center">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#E5C47F]">
        Your journey begins here
      </p>

      <h2 className="font-serif text-4xl font-semibold text-[#FFF9F3] md:text-5xl">
        A Beautiful Wedding,
        <span className="block italic text-[#D6AD62]">
          Made Simple
        </span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#E8D8D9]/80 md:text-base">
        Four simple steps to transform your wedding dreams into a
        beautiful celebration.
      </p>
    </div>

    {/* Steps */}
    <div className="relative grid gap-14 md:grid-cols-2 lg:grid-cols-4">
      {/* Connecting Line */}
      <div className="absolute left-[12%] right-[12%] top-10 hidden border-t border-dashed border-[#D6AD62]/50 lg:block" />

      {steps.map((step) => {
        const Icon = step.icon;

        return (
          <div
            key={step.number}
            className="group relative z-10 text-center"
          >
            {/* Step Icon */}
            <div className="relative mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#D6AD62] bg-[#FFF9F3] transition-all duration-500 group-hover:scale-110 group-hover:bg-[#D6AD62]">
              <Icon
                size={30}
                strokeWidth={1.5}
                className="text-[#3B0718] transition-colors duration-500"
              />

              <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D6AD62] bg-[#3B0718] font-serif text-xs text-[#E5C47F]">
                {step.number}
              </span>
            </div>

            {/* Step Content */}
            <h3 className="mb-4 font-serif text-xl font-semibold text-[#FFF9F3] transition-colors group-hover:text-[#E5C47F]">
              {step.title}
            </h3>

            <p className="mx-auto max-w-xs text-sm leading-7 text-[#E8D8D9]/75">
              {step.description}
            </p>

            {step.number !== "04" && (
              <ArrowRight
                size={18}
                className="mx-auto mt-6 text-[#D6AD62] lg:hidden"
              />
            )}
          </div>
        );
      })}
    </div>

    {/* Bottom Message */}
    <div className="mt-20 rounded-2xl border border-[#D6AD62]/30 bg-[#260510] px-8 py-10 text-center md:px-12">
      <p className="font-serif text-2xl italic text-[#FFF9F3] md:text-3xl">
        "Every beautiful love story deserves an equally beautiful beginning."
      </p>

      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#E5C47F]">
        Begin your journey with Eternal Knot
      </p>
    </div>
  </div>
</section>
);
}
