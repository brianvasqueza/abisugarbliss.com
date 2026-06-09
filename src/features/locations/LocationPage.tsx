import type { LocationPageDef } from "@/types/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import ImageTile from "@/components/ui/ImageTile";
import { Eyebrow, Ornament } from "@/components/ui";
import { PillList } from "@/components/ui/lists";
import { EventCard, StepCard, TestimonialCard } from "@/components/ui/cards";
import { orderSteps } from "@/features/home/data/content";
import { testimonials } from "@/features/home/data/testimonials";
import { IMG } from "@/data/images";

const treatOfferings = [
  {
    icon: "🍓",
    name: "Chocolate Strawberries",
    description: "Hand-dipped in rich chocolate and decorated to match your colors and theme.",
  },
  {
    icon: "🍭",
    name: "Cake Pops",
    description: "Moist cake centers dipped in custom chocolate with themed decorations.",
  },
  {
    icon: "🥨",
    name: "Dipped Pretzels",
    description: "Salty-sweet pretzel sticks and rounds dipped and drizzled to order.",
  },
  {
    icon: "🍪",
    name: "Chocolate Oreos",
    description: "Double-stuffed Oreos hand-dipped in chocolate with custom designs.",
  },
  {
    icon: "🎁",
    name: "Gift Boxes & Party Packs",
    description: "Curated treat selections packaged beautifully for gifting and events.",
  },
  {
    icon: "🎂",
    name: "Dessert Tables",
    description: "Full themed treat table sets for quinceañeras, weddings, and larger events.",
  },
] as const;

type LocationPageProps = {
  location: LocationPageDef;
};

export default function LocationPage({ location }: LocationPageProps) {
  return (
    <div>
      <Header />
      <main id="main-content">
        {/* Hero */}
        <PageHero
          eyebrow={`Custom Dessert Treats · ${location.display}`}
          title={`Custom Treats in ${location.city}, TX`}
          sub={location.heroSub}
          script={false}
        />

        {/* Intro — text left, image right */}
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
            className="mx-auto px-6"
            style={{
              maxWidth: 1100,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 64,
              alignItems: "center",
            }}
          >
            <AnimateOnScroll className="flex flex-col" style={{ gap: 22 }}>
              <Eyebrow>AbiSugarBliss · {location.display}</Eyebrow>
              <h2
                className="font-script"
                style={{ color: "var(--gold)", fontSize: "clamp(38px,5.5vw,60px)", margin: 0, lineHeight: 1 }}
              >
                {location.tagline}
              </h2>
              <Ornament glyph="✦" width={160} />
              <p
                className="font-serif"
                style={{
                  fontStyle: "italic",
                  color: "var(--text)",
                  fontSize: "clamp(17px,2vw,20px)",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {location.description}
              </p>
              {location.spanishNote && (
                <p
                  className="font-sans"
                  style={{ fontWeight: 300, fontStyle: "italic", color: "var(--muted)", fontSize: 14, margin: 0 }}
                >
                  {location.spanishNote}
                </p>
              )}
              <div>
                <p className="asb-eyebrow" style={{ color: "var(--muted)", margin: "0 0 14px" }}>
                  Areas we serve
                </p>
                <PillList items={location.neighborhoods as unknown as string[]} />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll>
              <div
                className="asb-tile"
                style={{ borderRadius: 24, overflow: "hidden", height: 480, position: "relative" }}
              >
                <ImageTile
                  id={IMG.strawberries}
                  label={`Custom chocolate strawberries and handcrafted treats — AbiSugarBliss ${location.city}, TX`}
                  w={900}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            </AnimateOnScroll>
          </div>
        </section>

        {/* What we make — dark */}
        <section
          style={{ position: "relative", background: "var(--dark)", padding: "90px 0", overflow: "hidden" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 70% 30%, rgba(242,196,196,.07) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1200, position: "relative" }}>
            <SectionHead eyebrow="Lo Que Hacemos · What We Make" light headingId={`${location.slug}-treats`}>
              <span className="font-serif" style={{ fontStyle: "italic", color: "#fff", fontSize: "clamp(30px,4.5vw,50px)" }}>
                Our Signature Treats
              </span>
            </SectionHead>
            <div
              className="asb-steps"
              style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}
            >
              {treatOfferings.map((t, i) => (
                <EventCard
                  key={t.name}
                  icon={t.icon}
                  name={t.name}
                  description={t.description}
                  delay={`${i * 0.06}s`}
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
            <SectionHead eyebrow="Cómo Ordenar · How To Order" headingId={`${location.slug}-steps`}>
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
                {location.deliveryNote}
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
            <SectionHead eyebrow="Kind Words · Lo Que Dicen" headingId={`${location.slug}-reviews`}>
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
            style={{ maxWidth: 620, position: "relative", gap: 18 }}
          >
            <h2
              className="font-script"
              style={{ color: "var(--gold)", fontSize: "clamp(42px,6vw,64px)", margin: 0, lineHeight: 1 }}
            >
              Order in {location.city}
            </h2>
            <p
              className="font-serif"
              style={{ fontStyle: "italic", color: "rgba(255,255,255,.72)", fontSize: 17, maxWidth: 480, margin: 0, lineHeight: 1.65 }}
            >
              Tell us your theme and we&apos;ll handle everything — from design to delivery in {location.city}, TX.
            </p>
            <p
              className="font-sans"
              style={{ fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.4)", fontSize: 13, margin: 0 }}
            >
              50% deposit required · Usually responds within 2–3 hours · Mon–Sat 9am–7pm.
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
