import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question:
      "Does a Wedding Plan combine providers into one contract?",
    answer:
      "No. Your Wedding Plan organizes your venue, organizer, and catering selections in one workspace while each provider booking retains its own confirmation, payment record, and cancellation policy.",
  },
  {
    question:
      "Can I bring an external caterer or decorator to a listed venue?",
    answer:
      "This depends on the individual venue's policies. Customers should check the venue details and confirm whether external catering or decoration services are permitted before booking.",
  },
  {
    question:
      "How do temporary venue date holds work?",
    answer:
      "Date availability and temporary holds depend on the venue's booking policy. Contact the venue or vendor to confirm availability, hold duration, and the requirements for securing your preferred date.",
  },
  {
    question:
      "Is Eternal Knot available in English and Malayalam?",
    answer:
      "Eternal Knot is designed to support English and Malayalam, making the wedding planning experience more accessible to customers using either language.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-[#FFF9F3] px-6 py-20 md:px-12 lg:px-20"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">

        {/* Left Side */}
        <div>

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#A77B3D]">
            FAQ
          </p>

          <h2 className="font-serif text-4xl font-semibold leading-tight text-[#35272A] md:text-5xl">
            Frequently Asked
            <span className="mt-1 block italic text-[#A77B3D]">
              Questions
            </span>
          </h2>

          {/* Wedding Image */}
          <div className="mt-8 overflow-hidden rounded-xl border border-[#D6AD62] bg-[#F9EAE5] p-2">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=90"
              alt="Beautiful wedding celebration"
              loading="lazy"
              className="h-64 w-full rounded-lg object-cover transition-transform duration-700 hover:scale-105 md:h-72"
            />
          </div>

        </div>

        {/* Right Side - FAQ Accordion */}
        <div className="border-t border-[#D8C9BE]">

          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="border-b border-[#D8C9BE]"
              >

                {/* Question */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >

                  <div className="flex items-start gap-3 md:gap-4">

                    <span className="shrink-0 font-semibold text-[#35272A]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-semibold leading-6 text-[#35272A] md:text-base">
                      {faq.question}
                    </span>

                  </div>

                  {/* Plus / Minus Button */}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-all duration-300 ${
                      isOpen
                        ? "bg-[#3B0718] text-[#E5C47F]"
                        : "bg-[#FFD477] text-[#3B0718]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={16} />
                    ) : (
                      <Plus size={16} />
                    )}
                  </span>

                </button>

                {/* Answer */}
                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">

                    <p className="pb-5 pr-10 text-sm leading-7 text-[#75666A]">
                      {faq.answer}
                    </p>

                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}