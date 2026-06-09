import About from "@/features/home/components/About";
import CTA from "@/features/home/components/CTA";
import FaqTeaser from "@/features/home/components/FaqTeaser";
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
  return (
    <div>
      <Header />
      <main id="main-content">
        {/* Awareness */}
        <Hero />
        <Marquee />
        {/* Trust */}
        <About />
        {/* Portfolio */}
        <Portfolio />
        {/* Services */}
        <Services />
        <GiftBoxes />
        {/* Visual Proof */}
        <Gallery />
        {/* Testimonials */}
        <Testimonials />
        {/* Process */}
        <HowToOrder />
        {/* FAQ */}
        <FaqTeaser />
        {/* CTA */}
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
