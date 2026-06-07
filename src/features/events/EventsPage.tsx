"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/Animation";
import SectionHead from "@/components/ui/SectionHead";
import { EventCard } from "@/components/ui/cards";
import { Ornament } from "@/components/ui";
import ImageTile from "@/components/ui/ImageTile";
import { eventServices } from "@/features/home/data/content";
import { IMG } from "@/data/images";

const whatToExpect = [
  {
    icon: "💬",
    title: "Tell Us Your Vision",
    body: "Text us your date, what you're looking for, and how many guests. A photo of your decor or a Pinterest inspo board is all we need to get started.",
  },
  {
    icon: "✦",
    title: "We Design It Custom",
    body: "We don't use templates. Your theme, your colors, and your vision drive the design — from the drizzle to the packaging.",
  },
  {
    icon: "🎉",
    title: "Wow Your Guests",
    body: "Every order is packaged and presented beautifully — ready to set on the table the moment it arrives. Your guests will be asking for the info all night.",
  },
] as const;

const showcaseImages = [
  { id: IMG.strawberries, label: "Custom strawberries for events", height: 300 },
  { id: IMG.cakePops, label: "Themed cake pops", height: 300 },
  { id: IMG.giftBox, label: "Luxury gift box", height: 300 },
] as const;

export default function EventsPage() {
  useScrollReveal();

  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Celebraciones · Every Occasion"
          title="Events & Catering"
          sub="From a quinceañera candy table to a birthday party pack — we make the treats that end up in everyone's photos."
        />

        {/* Event types — dark bg, same as homepage Portfolio */}
        <section
          id="events"
          style={{ background: "var(--dark)", padding: "90px 0", position: "relative", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 85% 15%, rgba(242,196,196,.07) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1200, position: "relative" }}>
            <SectionHead eyebrow="Celebraciones · Celebrations" light headingId="event-types-title">
              <span
                className="font-serif"
                style={{ fontStyle: "italic", color: "#fff", fontSize: "clamp(30px,4.5vw,50px)" }}
              >
                We Treat Every Occasion
              </span>
            </SectionHead>
            <div
              className="asb-events-grid"
              style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}
            >
              {eventServices.map((c, i) => (
                <EventCard
                  key={c.name}
                  icon={c.icon}
                  name={c.name}
                  description={c.description}
                  delay={`${i * 0.05}s`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* What to expect */}
        <section style={{ background: "var(--bg-alt)", padding: "100px 0", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 15% 50%, rgba(242,196,196,.3) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1100, position: "relative" }}>
            <SectionHead eyebrow="The Experience" headingId="expect-title">
              <span
                className="font-serif"
                style={{ fontStyle: "italic", fontSize: "clamp(30px,4.5vw,50px)", color: "var(--dark)" }}
              >
                What to Expect
              </span>
            </SectionHead>
            <div
              className="asb-steps"
              style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}
            >
              {whatToExpect.map((item, i) => (
                <article
                  key={item.title}
                  className="animate-on-scroll flex flex-col"
                  style={{
                    background: "rgba(255,255,255,.65)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(201,150,106,.2)",
                    borderRadius: 20,
                    padding: "38px 30px",
                    gap: 14,
                    transitionDelay: `${i * 0.1}s`,
                    boxShadow: "0 8px 48px rgba(180,80,80,.07)",
                  }}
                >
                  <span style={{ fontSize: 28 }} aria-hidden="true">{item.icon}</span>
                  <h3 className="font-serif" style={{ margin: 0, color: "var(--dark)", fontSize: 22 }}>
                    {item.title}
                  </h3>
                  <p
                    className="font-sans"
                    style={{ fontWeight: 300, color: "var(--text)", fontSize: 15, lineHeight: 1.7, margin: 0 }}
                  >
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Treat showcase */}
        <section style={{ background: "var(--bg)", padding: "90px 0", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 80% 20%, rgba(242,196,196,.3) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1100, position: "relative" }}>
            <AnimateOnScroll className="text-center flex flex-col items-center" style={{ gap: 10, marginBottom: 44 }}>
              <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>
                Made for Your Celebration
              </p>
              <h2
                className="font-script"
                style={{ color: "var(--gold)", fontSize: "clamp(42px,6vw,64px)", margin: 0, lineHeight: 1 }}
              >
                Event Treats We Love
              </h2>
              <Ornament glyph="✦" width={180} />
            </AnimateOnScroll>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {showcaseImages.map((im, i) => (
                <AnimateOnScroll key={im.id} style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div
                    className="asb-tile"
                    style={{ borderRadius: 18, overflow: "hidden", height: im.height, position: "relative" }}
                  >
                    <ImageTile
                      id={im.id}
                      label={im.label}
                      w={700}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: "var(--dark)", padding: "80px 0", position: "relative", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 50%, rgba(201,150,106,.07) 0%, transparent 65%)",
            }}
          />
          <AnimateOnScroll
            className="mx-auto px-6 flex flex-col items-center text-center"
            style={{ maxWidth: 600, position: "relative", gap: 16 }}
          >
            <h2
              className="font-script"
              style={{ color: "var(--gold)", fontSize: "clamp(42px,6vw,64px)", margin: 0, lineHeight: 1 }}
            >
              Plan Your Event
            </h2>
            <p
              className="font-serif"
              style={{
                fontStyle: "italic",
                color: "rgba(255,255,255,.72)",
                fontSize: 17,
                maxWidth: 460,
                margin: 0,
                lineHeight: 1.65,
              }}
            >
              Tell us your date and theme. Everything else — the design, the drizzle, the packaging — is on us.
            </p>
            <p
              className="font-sans"
              style={{ fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.4)", fontSize: 13, margin: 0 }}
            >
              50% deposit required to confirm your order.
            </p>
            <div className="flex flex-wrap items-center justify-center" style={{ gap: 14, marginTop: 8 }}>
              <a
                href="/contact"
                className="asb-btn asb-btn-filled"
                style={{ textDecoration: "none" }}
              >
                <span className="asb-btn-shine" aria-hidden="true" />
                <span style={{ position: "relative", zIndex: 1 }}>Contact Us →</span>
              </a>
              <a
                href="/order"
                className="asb-btn asb-btn-light"
                style={{ textDecoration: "none" }}
              >
                How to Order
              </a>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </div>
  );
}
