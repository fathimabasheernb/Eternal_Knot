import React, { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  ArrowUpRight,
  Heart,
  Sparkles,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// CONTACT PAGE ASSETS
import contactVideo from "../src/assets/coup.mp4";
import contactImage from "../src/assets/cop.png";
import faqImage from "../src/assets/cop1.png";
import ctaImage from "../src/assets/cop2.png";
import detailImage from "../src/assets/decor.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    tradition: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you for contacting Eternal Knot!");

    setFormData({
      name: "",
      tradition: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "General Enquiries",
      value: "hello@eternalknot.com",
      link: "mailto:hello@eternalknot.com",
      description: "For general questions and assistance.",
    },
    {
      icon: Phone,
      title: "Booking Support",
      value: "+91 98765 43210",
      link: "tel:+919876543210",
      description: "For venue and service enquiries.",
    },
    {
      icon: Clock,
      title: "Concierge Hours",
      value: "Monday – Saturday",
      link: null,
      description: "9:30 AM – 7:30 PM IST",
    },
    {
      icon: MapPin,
      title: "Our Location",
      value: "Kerala, India",
      link: null,
      description: "Connecting wedding celebrations across Kerala.",
    },
  ];

  const faqs = [
    {
      question: "How can I get started with Eternal Knot?",
      answer:
        "You can begin by exploring our wedding marketplace, discovering venues and service providers, and shortlisting the services that match your celebration.",
    },
    {
      question: "Can I enquire about multiple wedding services?",
      answer:
        "Yes. You can enquire about venues, catering, decoration, photography, event management and other wedding services.",
    },
    {
      question: "Do you support different wedding traditions?",
      answer:
        "Yes. Eternal Knot is designed to support different wedding traditions, cultural celebrations, interfaith weddings and multi-day events.",
    },
    {
      question: "Can I request customised catering and decoration?",
      answer:
        "Yes. You can discuss your preferred menu, decoration style, guest requirements and other custom arrangements with the relevant service providers.",
    },
    {
      question: "Can I compare different venues before booking?",
      answer:
        "Yes. You can explore venue information, compare available details and contact providers before making your booking decision.",
    },
    {
      question: "How can wedding professionals join the platform?",
      answer:
        "Wedding professionals can contact our team to enquire about registering their services and showcasing their portfolios on Eternal Knot.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFF8F6] text-[#300412]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden bg-[#300412] px-5 pb-24 pt-36 text-white sm:min-h-[720px] lg:min-h-[790px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={contactVideo} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[#180008]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#22000C]/95 via-[#300412]/75 to-[#300412]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#300412]/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#FFCD77]" />
              <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#FFCD77] sm:text-xs sm:tracking-[5px]">
                We'd Love to Hear From You
              </p>
            </div>

            <h1 className="font-serif text-5xl leading-[1.12] sm:text-6xl lg:text-7xl xl:text-[82px]">
              Every Beautiful
              <span className="block italic text-[#FFCD77]">
                Celebration
              </span>
              Begins With
              <span className="block">A Conversation.</span>
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-8 text-[#F3DDE0] sm:text-base">
              Whether you're searching for the perfect venue,
              exploring wedding services or simply looking for
              inspiration, we're here to help you bring every
              beautiful detail together.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#contact-form"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-7 py-4 text-sm font-semibold text-[#300412] transition duration-300 hover:bg-white"
              >
                Start a Conversation
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#contact-details"
                className="text-sm font-medium text-white transition hover:text-[#FFCD77]"
              >
                Explore Contact Details
              </a>
            </div>

            <div className="mt-16 flex items-center gap-4">
              <div className="h-px w-16 bg-[#FFCD77]/70" />
              <p className="font-serif text-sm italic text-[#E8C8C9]">
                Your dreams deserve a conversation.
              </p>
            </div>
          </div>

          {/* HERO SIDE CARD */}
          <div className="relative hidden lg:block">
            <div className="absolute -right-4 -top-4 h-full w-full border border-[#FFCD77]/50" />

            <div className="relative z-10 overflow-hidden bg-[#FFF8F6] p-2">
              <img
                src={contactImage}
                alt="Beautiful wedding celebration"
                className="h-[420px] w-full object-cover"
              />

              <div className="bg-[#300412] px-7 py-7">
                <p className="text-[9px] font-bold uppercase tracking-[4px] text-[#FFCD77]">
                  Eternal Knot Concierge
                </p>

                <h2 className="mt-3 font-serif text-3xl italic text-white">
                  Let's Make It Beautiful.
                </h2>

                <p className="mt-3 text-xs leading-6 text-[#E8C8C9]">
                  Every question matters. Every detail counts.
                  We're here to help.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-10 -left-12 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#C89B4B] bg-[#FFF8F6] shadow-xl">
              <div className="text-center">
                <Heart size={22} className="mx-auto text-[#A77B3D]" />
                <p className="mt-2 text-[8px] font-bold uppercase tracking-[2px] text-[#300412]">
                  Made With
                  <br />
                  Love
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INTRODUCTION */}
      <section className="bg-[#FFF8F6] px-5 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[5px] text-[#A77B3D]">
            Let's Connect
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#300412] sm:text-5xl lg:text-6xl">
            Your Wedding Journey
            <span className="block italic text-[#A77B3D]">
              Starts With Us.
            </span>
          </h2>

          <div className="mx-auto mt-8 h-px w-20 bg-[#C89B4B]" />

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#806C6D]">
            We believe planning a wedding should feel exciting,
            inspiring and effortless. Reach out to us with your
            questions, ideas or requirements. We'd love to hear
            what you're dreaming of.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section
        id="contact-details"
        className="bg-[#F3E8E2] px-5 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center sm:mb-14">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
              Reach Out Anytime
            </p>

            <h2 className="font-serif text-4xl text-[#300412] sm:text-5xl">
              We'd Love to Connect
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#806C6D]">
              Choose the easiest way to reach our team.
              We're happy to help with your wedding planning enquiries.
            </p>
          </div>

          {/* MOBILE: HORIZONTAL CARDS | DESKTOP: GRID */}
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group min-w-[82%] snap-center border border-[#E5D2CB] bg-[#FFF8F6] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C89B4B] hover:shadow-xl sm:min-w-[55%] md:min-w-0"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#300412] text-[#FFCD77] transition duration-300 group-hover:bg-[#FFCD77] group-hover:text-[#300412]">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-7 font-serif text-xl text-[#300412]">
                    {item.title}
                  </h3>

                  {item.link ? (
                    <a
                      href={item.link}
                      className="mt-3 block break-words text-sm font-semibold text-[#A77B3D] transition hover:text-[#300412]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-3 text-sm font-semibold text-[#A77B3D]">
                      {item.value}
                    </p>
                  )}

                  <p className="mt-3 text-xs leading-6 text-[#806C6D]">
                    {item.description}
                  </p>

                  <div className="mt-7 h-px w-10 bg-[#C89B4B] transition-all duration-500 group-hover:w-full" />
                </div>
              );
            })}
          </div>

          <p className="mt-1 text-center text-[9px] uppercase tracking-[3px] text-[#A77B3D] md:hidden">
            Swipe to explore
          </p>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        id="contact-form"
        className="bg-[#FFF8F6] px-5 py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
              Send Us a Message
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#300412] sm:text-5xl lg:text-6xl">
              Tell Us About
              <span className="block italic text-[#A77B3D]">
                Your Dream Wedding.
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#806C6D]">
              Every wedding is different, and we'd love to understand
              what makes yours special. Share your ideas, preferences
              and requirements with us.
            </p>

            <div className="relative mt-12">
              <img
                src={detailImage}
                alt="Wedding decoration details"
                className="h-[300px] w-full object-cover sm:h-[350px]"
              />

              <div className="absolute -bottom-6 right-0 bg-[#300412] p-5 text-white shadow-xl sm:-right-6 sm:p-7">
                <Sparkles
                  size={24}
                  className="mb-3 text-[#FFCD77]"
                />

                <p className="font-serif text-xl italic sm:text-2xl">
                  Every Detail Matters.
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#E8C8C9] sm:tracking-[3px]">
                  Your Story, Our Inspiration
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="border border-[#E8D5CF] bg-white p-6 shadow-xl sm:p-10 lg:p-12">
            <div className="mb-9">
              <p className="text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
                Contact Form
              </p>

              <h3 className="mt-4 font-serif text-3xl text-[#300412] sm:text-4xl">
                Book a Concierge Call
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#806C6D]">
                Fill in the details below and tell us how we can
                assist you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#5B4548]">
                  Full Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full border border-[#E5D7D2] bg-[#FFF9F6] px-4 py-3.5 text-sm text-[#300412] outline-none transition placeholder:text-[#B7A5A2] focus:border-[#C89B4B] focus:ring-1 focus:ring-[#C89B4B]"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#5B4548]">
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full border border-[#E5D7D2] bg-[#FFF9F6] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#B7A5A2] focus:border-[#C89B4B] focus:ring-1 focus:ring-[#C89B4B]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#5B4548]">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full border border-[#E5D7D2] bg-[#FFF9F6] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#B7A5A2] focus:border-[#C89B4B] focus:ring-1 focus:ring-[#C89B4B]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#5B4548]">
                  Wedding Tradition
                  <span className="text-red-500"> *</span>
                </label>

                <select
                  name="tradition"
                  value={formData.tradition}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#E5D7D2] bg-[#FFF9F6] px-4 py-3.5 text-sm text-[#806C6D] outline-none transition focus:border-[#C89B4B] focus:ring-1 focus:ring-[#C89B4B]"
                >
                  <option value="" disabled>
                    Select your wedding tradition
                  </option>
                  <option value="Hindu Wedding">Hindu Wedding</option>
                  <option value="Christian Wedding">Christian Wedding</option>
                  <option value="Muslim Wedding">Muslim Wedding</option>
                  <option value="Interfaith Wedding">Interfaith Wedding</option>
                  <option value="Other Tradition">Other Tradition</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#5B4548]">
                  Tell Us About Your Plans
                  <span className="text-red-500"> *</span>
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us about your wedding date, guest count, preferred venue, catering requirements or anything else..."
                  required
                  className="w-full resize-none border border-[#E5D7D2] bg-[#FFF9F6] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#B7A5A2] focus:border-[#C89B4B] focus:ring-1 focus:ring-[#C89B4B]"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 bg-[#300412] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#58152B]"
              >
                Send Your Enquiry
                <Send
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-[10px] leading-5 text-[#806C6D]">
                Your information will be handled responsibly and
                used only to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="border-t border-[#E8D5CF] bg-[#F3E8E2] px-5 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#A77B3D]">
              Frequently Asked Questions
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#300412] sm:text-5xl">
              A Few Things
              <span className="block italic text-[#A77B3D]">
                You Should Know.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#806C6D]">
              Have questions before getting started? We've gathered
              some helpful answers to make your wedding planning
              experience easier.
            </p>

            <div className="mt-10 overflow-hidden">
              <img
                src={faqImage}
                alt="Beautiful wedding photography"
                className="h-[280px] w-full object-cover sm:h-[320px]"
              />
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#300412] text-[#FFCD77]">
                <MessageCircle size={22} />
              </div>

              <div>
                <p className="font-serif text-xl text-[#300412]">
                  Still have questions?
                </p>

                <a
                  href="#contact-form"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#A77B3D] hover:text-[#300412]"
                >
                  Send us a message
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>

          <FAQList faqs={faqs} />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#300412] px-5 py-24 text-center text-white lg:py-36">
        <img
          src={ctaImage}
          alt="Romantic wedding celebration"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-[#300412]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#300412] via-transparent to-[#300412]/40" />

        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#FFCD77]" />
            <Heart size={18} className="text-[#FFCD77]" />
            <span className="h-px w-12 bg-[#FFCD77]" />
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[5px] text-[#FFCD77]">
            Your Story Starts Here
          </p>

          <h2 className="mt-7 font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Let's Make
            <span className="block italic text-[#FFCD77]">
              Something Beautiful.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#F3DDE0]">
            From the first idea to the final celebration, let us
            help you bring every little detail of your dream wedding
            together.
          </p>

          <a
            href="/explore"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#FFCD77] px-8 py-4 text-sm font-bold text-[#300412] transition hover:bg-white"
          >
            Explore Eternal Knot
            <ArrowUpRight size={17} />
          </a>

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

// FAQ ACCORDION COMPONENT
const FAQList = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="border border-[#E8D5CF] bg-[#FFF8F6]">
      {faqs.map((item, index) => (
        <div
          key={item.question}
          className="border-b border-[#E8D5CF] last:border-b-0"
        >
          <button
            type="button"
            onClick={() =>
              setOpenIndex(openIndex === index ? -1 : index)
            }
            aria-expanded={openIndex === index}
            className="flex w-full items-center justify-between gap-4 px-5 py-6 text-left transition hover:bg-[#FFF0EB] sm:gap-5 sm:px-8"
          >
            <span className="flex items-start gap-3 sm:gap-4">
              <span className="font-serif text-lg italic text-[#A77B3D]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-sm font-semibold leading-6 text-[#300412]">
                {item.question}
              </span>
            </span>

            <ChevronDown
              size={19}
              className={`shrink-0 text-[#A77B3D] transition duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`grid transition-all duration-300 ${
              openIndex === index
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-7 pl-14 text-sm leading-7 text-[#806C6D] sm:px-8 sm:pl-20">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Contact;