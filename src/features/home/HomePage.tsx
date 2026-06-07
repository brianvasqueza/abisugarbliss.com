"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import About from "@/features/home/components/About";
import CTA from "@/features/home/components/CTA";
import Footer from "@/components/layout/Footer";
import Gallery from "@/features/home/components/Gallery";
import GiftBoxes from "@/features/home/components/GiftBoxes";
import Header from "@/components/layout/Header";
import Hero from "@/features/home/components/Hero";
import HowToOrder from "@/features/home/components/HowToOrder";
import Marquee from "@/features/home/components/Marquee";
import Portfolio from "@/features/home/components/Portfolio";
import Services from "@/features/home/components/Services";
import Testimonials from "@/features/home/components/Testimonials";

export default function HomePage() {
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
        <Testimonials />
        <HowToOrder />
        <Gallery />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
