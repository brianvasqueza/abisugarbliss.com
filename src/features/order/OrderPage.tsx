"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/Animation";
import SectionHead from "@/components/ui/SectionHead";
import { StepCard, CtaCard } from "@/components/ui/cards";
import { Ornament } from "@/components/ui";
import { orderCtaContent } from "@/features/home/data/content";

const steps = [
  {
    number: "01",
    title: "Tell Us Your Vision",
    body: "Message us on Instagram (@abisugarbliss) or text (346) 329-7493. Tell us your event date, the treats you want, how many, and your theme or color inspo. Photos from Pinterest are always a great starting point.",
    note: "Contáctanos por DM o teléfono con los detalles de tu evento.",
  },
  {
    number: "02",
    title: "Lock In Your Date",
    body: "Once we've confirmed the details, we'll send payment instructions. A 50% non-refundable deposit reserves your date and starts your order. No payment, no reservation.",
    note: "El 50% del depósito es requerido para confirmar tu orden.",
  },
  {
    number: "03",
    title: "Pick Up or Delivery",
    body: "Your treats will be ready on the agreed date, packaged beautifully and ready to go. Arrange pickup locally or add Houston-area delivery for a small additional fee.",
    note: undefined,
  },
] as const;

const messageItems = [
  "Your event date",
  "Treat type (strawberries, cake pops, pretzels, etc.)",
  "Quantity — even a rough estimate helps",
  "Theme, colors, or an inspo photo — Pinterest works great",
  "Pickup or delivery preference",
] as const;

const timelineItems = [
  {
    label: "Regular Orders",
    value: "2+ weeks",
    sub: "Before your event date",
  },
  {
    label: "Peak Seasons",
    value: "3–4 weeks",
    sub: "Valentine's, Mother's Day, Christmas, quinceañera season",
  },
  {
    label: "Large Events",
    value: "4+ weeks",
    sub: "Quinceañeras, weddings, large party packs",
  },
] as const;

export default function OrderPage() {
  useScrollReveal();

  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Cómo Ordenar · How To Order"
          title="Order Your Treats"
          sub="Three steps. Fully custom treats. A celebration worth remembering."
        />

        {/* 3-step process */}
        <section style={{ background: "var(--bg)", padding: "100px 0", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 0%, rgba(242,196,196,.35) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1100, position: "relative" }}>
            <SectionHead eyebrow="Cómo Ordenar · How To Order" headingId="steps-title">
              <span className="font-serif" style={{ fontSize: "clamp(32px,4.5vw,50px)", color: "var(--dark)" }}>
                3 Simple Steps
              </span>
            </SectionHead>
            <div
              className="asb-steps"
              style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}
            >
              {steps.map((s, i) => (
                <StepCard
                  key={s.number}
                  number={s.number}
                  title={s.title}
                  body={s.body}
                  note={s.note}
                  delay={`${i * 0.1}s`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* What to include + timeline */}
        <section style={{ background: "var(--bg-alt)", padding: "90px 0", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 80% 30%, rgba(242,196,196,.3) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div
            className="asb-split-grid mx-auto px-6"
            style={{
              maxWidth: 1100,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 36,
              alignItems: "start",
            }}
          >
            {/* What to include */}
            <AnimateOnScroll
              className="flex flex-col"
              style={{
                background: "rgba(255,255,255,.65)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(201,150,106,.2)",
                borderRadius: 20,
                padding: "42px 36px",
                gap: 20,
                boxShadow: "0 8px 48px rgba(180,80,80,.07)",
              }}
            >
              <div className="flex flex-col" style={{ gap: 10 }}>
                <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>
                  First Message
                </p>
                <h2
                  className="font-serif"
                  style={{ fontStyle: "italic", color: "var(--dark)", fontSize: "clamp(22px,3vw,32px)", margin: 0 }}
                >
                  What to Include
                </h2>
                <Ornament glyph="✦" width={120} />
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                {messageItems.map((item) => (
                  <li key={item} className="flex items-start" style={{ gap: 12 }}>
                    <span
                      style={{ color: "var(--gold)", fontSize: 12, marginTop: 3, flexShrink: 0 }}
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                    <span
                      className="font-sans"
                      style={{ fontWeight: 300, color: "var(--text)", fontSize: 15, lineHeight: 1.6 }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p
                className="font-sans"
                style={{
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "var(--muted)",
                  fontSize: 13,
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                The more you share up front, the faster we can confirm and get started.
              </p>
            </AnimateOnScroll>

            {/* Timeline guide */}
            <AnimateOnScroll className="flex flex-col" style={{ gap: 20, transitionDelay: ".1s" }}>
              <div className="flex flex-col" style={{ gap: 10 }}>
                <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>
                  Order Ahead
                </p>
                <h2
                  className="font-serif"
                  style={{ fontStyle: "italic", color: "var(--dark)", fontSize: "clamp(22px,3vw,32px)", margin: 0 }}
                >
                  Timeline Guide
                </h2>
                <Ornament glyph="✦" width={120} />
              </div>
              {timelineItems.map((item, i) => (
                <div
                  key={item.label}
                  style={{
                    background: "rgba(255,255,255,.65)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(201,150,106,.2)",
                    borderRadius: 16,
                    padding: "24px 26px",
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    boxShadow: "0 4px 24px rgba(180,80,80,.05)",
                  }}
                >
                  <span
                    className="font-serif"
                    style={{
                      color: "var(--gold)",
                      fontSize: 34,
                      lineHeight: 1,
                      fontWeight: 600,
                      flexShrink: 0,
                      opacity: 0.8 - i * 0.15,
                    }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="asb-eyebrow" style={{ color: "var(--muted)", margin: "0 0 3px" }}>
                      {item.label}
                    </p>
                    <p
                      className="font-serif"
                      style={{ color: "var(--dark)", fontSize: 20, fontWeight: 600, margin: "0 0 2px" }}
                    >
                      {item.value}
                    </p>
                    <p className="font-sans" style={{ color: "var(--muted)", fontSize: 13, margin: 0, fontWeight: 300 }}>
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </AnimateOnScroll>
          </div>
        </section>

        {/* Contact CTA section */}
        <section
          id="order"
          style={{ background: "var(--dark)", padding: "90px 0", position: "relative", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 30% 20%, rgba(242,196,196,.07) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6 text-center flex flex-col items-center" style={{ maxWidth: 1080, position: "relative", gap: 14 }}>
            <AnimateOnScroll>
              <span style={{ fontSize: 36 }}>🍓</span>
            </AnimateOnScroll>
            <h2
              className="font-script animate-on-scroll"
              style={{
                color: "#fff",
                fontSize: "clamp(48px,8vw,76px)",
                margin: 0,
                lineHeight: 1,
                textShadow: "0 2px 24px rgba(201,150,106,.35)",
              }}
            >
              Ready to Order?
            </h2>
            <p
              className="font-serif animate-on-scroll"
              style={{ fontStyle: "italic", color: "rgba(255,255,255,.75)", fontSize: "clamp(15px,2vw,18px)", margin: 0, maxWidth: 480 }}
            >
              Reach out and let&apos;s create something beautiful for your next celebration.
            </p>
            <AnimateOnScroll style={{ marginBottom: 8 }}>
              <Ornament glyph="◆" light width={200} />
            </AnimateOnScroll>
            <div
              className="asb-cta-grid animate-on-scroll"
              style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, width: "100%", marginTop: 10 }}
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
            <p
              className="font-sans animate-on-scroll"
              style={{ fontWeight: 300, color: "rgba(255,255,255,.4)", fontSize: 12, marginTop: 20, letterSpacing: ".03em" }}
            >
              {orderCtaContent.footerNote}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
