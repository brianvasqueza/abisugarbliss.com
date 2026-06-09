import type { ServicePageDef } from "@/types/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import ImageTile from "@/components/ui/ImageTile";
import { Eyebrow, Ornament } from "@/components/ui";
import { FeatureList } from "@/components/ui/lists";
import { EventCard, StepCard, TestimonialCard } from "@/components/ui/cards";
import { eventServices, orderSteps } from "@/features/home/data/content";
import { testimonials } from "@/features/home/data/testimonials";

type ServicePageProps = {
  service: ServicePageDef;
};

export default function ServicePage({ service }: ServicePageProps) {
  return (
    <div>
      <Header />
      <main id="main-content">
        {/* Hero */}
        <PageHero
          eyebrow={service.heroEyebrow}
          title={service.heroTitle}
          sub={service.heroSub}
        />

        {/* Product showcase — image left, copy right */}
        <section
          style={{ position: "relative", background: "var(--bg)", padding: "100px 0", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 80% 20%, rgba(242,196,196,.4) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div
            className="mx-auto px-6 grid items-center asb-gift-grid"
            style={{ maxWidth: 1180, position: "relative", gap: 60, gridTemplateColumns: "1fr 1fr" }}
          >
            <AnimateOnScroll
              style={{
                borderRadius: 12,
                overflow: "hidden",
                border: "2px solid rgba(201,150,106,.3)",
                aspectRatio: "4/5",
                position: "relative",
              }}
            >
              <ImageTile
                id={service.heroImage}
                label={service.name}
                w={900}
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ width: "100%", height: "100%" }}
              />
            </AnimateOnScroll>
            <AnimateOnScroll className="flex flex-col" style={{ gap: 20 }}>
              <Eyebrow>Lo Que Hacemos · What We Make</Eyebrow>
              <h2 style={{ margin: 0, lineHeight: 1.05 }}>
                <span
                  className="font-script"
                  style={{ fontSize: "clamp(36px,5.5vw,62px)", color: "var(--gold)" }}
                >
                  {service.tagline}
                </span>
              </h2>
              <Ornament glyph="✦" width={160} />
              <p
                className="font-sans"
                style={{ fontWeight: 300, color: "var(--text)", fontSize: 16, lineHeight: 1.75, margin: 0 }}
              >
                {service.description}
              </p>
              {service.spanishNote && (
                <p
                  className="font-sans"
                  style={{ fontWeight: 300, fontStyle: "italic", color: "var(--muted)", fontSize: 14, margin: 0 }}
                >
                  {service.spanishNote}
                </p>
              )}
              <FeatureList items={service.features} />
              <div style={{ marginTop: 10 }}>
                <a href="/contact" className="asb-btn asb-btn-filled" style={{ textDecoration: "none", display: "inline-block" }}>
                  <span className="asb-btn-shine" aria-hidden="true" />
                  <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
                </a>
              </div>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Occasions we serve — dark */}
        <section
          style={{ position: "relative", background: "var(--dark)", padding: "90px 0", overflow: "hidden" }}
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
            <SectionHead eyebrow="Celebraciones · Celebrations" light headingId={`${service.slug}-occasions`}>
              <span className="font-serif" style={{ fontStyle: "italic", color: "#fff", fontSize: "clamp(30px,4.5vw,50px)" }}>
                Perfect for Every Occasion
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

        {/* How to order — bg */}
        <section
          style={{ position: "relative", background: "var(--bg)", padding: "100px 0 80px" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 0%, rgba(242,196,196,.35) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1100, position: "relative" }}>
            <SectionHead eyebrow="Cómo Ordenar · How To Order" headingId={`${service.slug}-steps`}>
              <span className="font-serif" style={{ fontSize: "clamp(36px,5vw,56px)", color: "var(--dark)" }}>
                3 Simple Steps
              </span>
            </SectionHead>
            <div className="asb-steps" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {orderSteps.map((s, i) => (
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
            <AnimateOnScroll className="flex flex-col items-center text-center" style={{ marginTop: 48, gap: 12 }}>
              <p className="font-sans" style={{ fontWeight: 300, color: "var(--muted)", fontSize: 14, margin: 0 }}>
                Step 1 is the only hard part. We handle everything after.
              </p>
              <div className="flex flex-wrap items-center justify-center" style={{ gap: 12 }}>
                <a href="tel:+13463297493" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
                  <span className="asb-btn-shine" aria-hidden="true" />
                  <span style={{ position: "relative", zIndex: 1 }}>Call or Text Us →</span>
                </a>
                <a
                  href="https://instagram.com/abisugarbliss"
                  target="_blank"
                  rel="noopener"
                  className="asb-btn asb-btn-outline"
                  style={{ textDecoration: "none" }}
                >
                  DM on Instagram
                </a>
              </div>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Testimonials — bg-alt */}
        <section
          aria-label="Client testimonials"
          style={{ position: "relative", background: "var(--bg-alt)", padding: "100px 0", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 20% 30%, rgba(242,196,196,.35) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1180, position: "relative" }}>
            <SectionHead eyebrow="Kind Words · Lo Que Dicen" headingId={`${service.slug}-reviews`}>
              <span className="font-serif" style={{ fontStyle: "italic", fontSize: "clamp(34px,5vw,54px)", color: "var(--dark)" }}>
                What Our Clients Say
              </span>
            </SectionHead>
            <div className="asb-testi" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
              {testimonials.map((c, i) => (
                <TestimonialCard
                  key={c.name}
                  quote={c.quote}
                  name={c.name}
                  event={c.event}
                  delay={`${i * 0.1}s`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Mini CTA — dark */}
        <section
          style={{ position: "relative", background: "var(--dark)", padding: "80px 0", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 50%, rgba(201,150,106,.07) 0%, transparent 65%)",
            }}
          />
          <AnimateOnScroll
            className="mx-auto px-6 flex flex-col items-center text-center"
            style={{ maxWidth: 600, position: "relative", gap: 18 }}
          >
            <h2
              className="font-script"
              style={{ color: "var(--gold)", fontSize: "clamp(42px,6vw,64px)", margin: 0, lineHeight: 1 }}
            >
              Ready to Order?
            </h2>
            <p
              className="font-serif"
              style={{ fontStyle: "italic", color: "rgba(255,255,255,.72)", fontSize: 17, maxWidth: 460, margin: 0, lineHeight: 1.65 }}
            >
              Tell us your vision — we handle everything from design to final drizzle.
            </p>
            <p
              className="font-sans"
              style={{ fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.4)", fontSize: 13, margin: 0 }}
            >
              50% deposit required. Usually responds within 2–3 hours · Mon–Sat 9am–7pm.
            </p>
            <div className="flex flex-wrap items-center justify-center" style={{ gap: 14, marginTop: 8 }}>
              <a href="/contact" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
                <span className="asb-btn-shine" aria-hidden="true" />
                <span style={{ position: "relative", zIndex: 1 }}>Contact Us →</span>
              </a>
              <a href="/order" className="asb-btn asb-btn-light" style={{ textDecoration: "none" }}>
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
