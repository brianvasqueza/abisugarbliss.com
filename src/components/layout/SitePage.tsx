"use client";

import { useScrollReveal } from "@/lib/useScrollReveal";
import About from "@/components/sections/About";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import Gallery from "@/components/sections/Gallery";
import GiftBoxes from "@/components/sections/GiftBoxes";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import HowToOrder from "@/components/sections/HowToOrder";
import Marquee from "@/components/sections/Marquee";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";

export default function SitePage() {
  useScrollReveal();

  return (
    <div>
      <Header />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Services />
        <About />
        <GiftBoxes />
        <Portfolio />
        <HowToOrder />
        <Gallery />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
