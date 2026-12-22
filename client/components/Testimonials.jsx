import React from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ananya & Rahul",
    location: "Kochi, Kerala",
    review:
      "Eternal Knot made our wedding planning so much easier. We found our dream venue and amazing vendors in one place.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Meera & Arjun",
    location: "Thrissur, Kerala",
    review:
      "The platform helped us organize everything without the usual stress. We loved how easy it was to explore services.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Diya & Nikhil",
    location: "Calicut, Kerala",
    review:
      "From venue discovery to decoration ideas, everything felt simple and organized. A wonderful wedding planning experience!",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-[#F9EAE5] px-6 py-20 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[4px] text-[#A77B3D]">
              Love Stories & Experiences
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#3B0718] md:text-5xl">
              Trusted by Couples
              <span className="block italic text-[#A77B3D]">
                & Venues
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#75666A]">
              Every wedding tells a beautiful story. Discover
              what couples have to say about their experience
              with Eternal Knot.
            </p>
          </div>

          {/* Rating Overview */}
          <div className="flex shrink-0 items-center gap-5 rounded-2xl bg-[#3B0718] px-7 py-5 text-[#FFF9F3]">
            <div>
              <h3 className="font-serif text-4xl text-[#D6AD62]">
                5.0
              </h3>

              <div className="mt-2 flex gap-1 text-[#D6AD62]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    fill="currentColor"
                  />
                ))}
              </div>
            </div>

            <div className="h-12 w-px bg-[#D6AD62]/30" />

            <div>
              <p className="text-sm font-semibold">
                Excellent
              </p>

              <p className="mt-1 text-xs text-[#E8D5D9]/70">
                Couple Experiences
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={index}
              className="group relative min-h-[340px] min-w-[85%] snap-start overflow-hidden rounded-2xl bg-[#241718] md:min-w-0"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={`${item.name} wedding`}
                className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#241718] via-[#241718]/85 to-[#241718]/35" />

              {/* Content */}
              <div className="relative z-10 flex min-h-[340px] flex-col justify-between p-7">
                <div>
                  {/* Quote Icon */}
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#D6AD62]/40 bg-[#D6AD62]/10 text-[#D6AD62]">
                    <Quote size={21} />
                  </div>

                  {/* Stars */}
                  <div className="mb-5 flex gap-1 text-[#D6AD62]">
                    {Array.from(
                      { length: item.rating },
                      (_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill="currentColor"
                        />
                      )
                    )}
                  </div>

                  {/* Review */}
                  <p className="font-serif text-lg leading-8 text-[#FFF9F3]">
                    "{item.review}"
                  </p>
                </div>

                {/* Couple Details */}
                <div className="mt-8 border-t border-[#D6AD62]/25 pt-5">
                  <h3 className="font-serif text-xl text-[#D6AD62]">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-xs uppercase tracking-[2px] text-[#E8D5D9]/70">
                    {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-3 text-center text-xs text-[#A77B3D] md:hidden">
          ← Swipe to read more stories →
        </p>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <p className="font-serif text-xl italic text-[#7A263E] md:text-2xl">
            Every beautiful celebration begins with a story.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;