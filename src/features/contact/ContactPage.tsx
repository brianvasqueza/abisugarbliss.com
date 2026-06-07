"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/Animation";
import { CtaCard } from "@/components/ui/cards";
import { Ornament } from "@/components/ui";
import { orderCtaContent } from "@/features/home/data/content";

const infoItems = [
  { label: "Hours", value: "Monday – Saturday", sub: "9am – 7pm" },
  { label: "Location", value: "Houston, TX", sub: "& Surrounding Areas" },
  { label: "Pickup", value: "Available", sub: "By appointment" },
  { label: "Delivery", value: "Available", sub: "Additional fee applies" },
] as const;

export default function ContactPage() {
  useScrollReveal();

  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Houston, TX · Mon–Sat 9am–7pm"
          title="Let's Connect"
          sub="DM us on Instagram, call or text, or fill out the order form. We typically respond within a few hours."
        />

        {/* Contact cards — dark bg so CtaCard renders correctly */}
        <section
          id="contact"
          style={{ background: "var(--dark)", padding: "80px 0 90px", position: "relative", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 30% 20%, rgba(242,196,196,.08) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(201,150,106,.05) 0%, transparent 50%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1080, position: "relative" }}>
            <div
              className="asb-cta-grid animate-on-scroll"
              style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}
            >
              {orderCtaContent.cards.map((c) => (
                <CtaCard
                  key={c.label}
                  icon={c.icon}
                  label={c.label}
                  value={c.value}
                  sub={c.sub}
                  href={c.href}
                  gold={c.gold}
                />
              ))}
            </div>
            <AnimateOnScroll className="text-center" style={{ marginTop: 36 }}>
              <p
                className="font-sans"
                style={{ color: "rgba(255,255,255,.4)", fontSize: 12, letterSpacing: ".03em" }}
              >
                {orderCtaContent.footerNote}
              </p>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Hours + service area */}
        <section style={{ background: "var(--bg)", padding: "90px 0", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 75% 30%, rgba(242,196,196,.38) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div
            className="asb-split-grid mx-auto px-6"
            style={{
              maxWidth: 960,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 32,
            }}
          >
            {/* Hours + details */}
            <AnimateOnScroll className="flex flex-col" style={{ gap: 28 }}>
              <div>
                <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: "0 0 18px" }}>
                  Hours &amp; Service Info
                </p>
                <h2
                  className="font-serif"
                  style={{
                    fontStyle: "italic",
                    color: "var(--dark)",
                    fontSize: "clamp(28px,4vw,42px)",
                    margin: "0 0 12px",
                  }}
                >
                  When &amp; Where We Serve
                </h2>
                <Ornament glyph="✦" width={140} />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 18,
                }}
              >
                {infoItems.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      background: "rgba(255,255,255,.7)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(201,150,106,.2)",
                      borderRadius: 16,
                      padding: "22px 20px",
                    }}
                  >
                    <p className="asb-eyebrow" style={{ color: "var(--muted)", margin: "0 0 6px" }}>
                      {item.label}
                    </p>
                    <p
                      className="font-serif"
                      style={{ color: "var(--dark)", fontSize: 20, margin: "0 0 3px", fontWeight: 600 }}
                    >
                      {item.value}
                    </p>
                    <p className="font-sans" style={{ color: "var(--muted)", fontSize: 13, margin: 0, fontWeight: 300 }}>
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            {/* FAQ teaser */}
            <AnimateOnScroll
              className="flex flex-col justify-center"
              style={{
                background: "rgba(255,255,255,.65)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(201,150,106,.2)",
                borderRadius: 20,
                padding: "42px 36px",
                gap: 18,
                boxShadow: "0 8px 48px rgba(180,80,80,.07)",
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: 28 }} aria-hidden="true">?</span>
              <h3
                className="font-serif"
                style={{ fontStyle: "italic", color: "var(--dark)", fontSize: 28, margin: 0 }}
              >
                Have Questions?
              </h3>
              <p
                className="font-sans"
                style={{ fontWeight: 300, color: "var(--text)", fontSize: 15, lineHeight: 1.7, margin: 0 }}
              >
                Browse our FAQ for answers about ordering, deposits, delivery, lead times, and
                customization — most questions are answered there before you even need to reach out.
              </p>
              <a
                href="/faq"
                className="asb-btn asb-btn-outline"
                style={{ display: "inline-block", textDecoration: "none", alignSelf: "flex-start" }}
              >
                Read the FAQ →
              </a>
            </AnimateOnScroll>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
