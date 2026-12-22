import React, { useState } from "react";

import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Features from "../components/Features";
import VendorDirectory from "../components/VendorDirectory";
import VenueShowcase from "../components/VenueShowcase";
import HowItWorks from "../components/HowItWorks";
import PricingPackages from "../components/PricingPackages";
import Testimonials from "../components/Testimonials";
import VisionBoard from "../components/VisionBoard";
import FAQ from "../components/FAQ";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

const Home = () => {
const [language, setLanguage] = useState("en");

return (
<>
\<Hero      language={language}      setLanguage={setLanguage}    />

  <main>
    <WhyChooseUs />

    <Features />

    <VendorDirectory />

    <VenueShowcase />

    <HowItWorks />

    <PricingPackages />

    <Testimonials />

    <VisionBoard />

    <FAQ />

    <CallToAction />
  </main>

  <Footer />
</>

);
};

export default Home;
