import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import { Ornament } from "@/components/ui";
import { TestimonialCard } from "@/components/ui/cards";
import { PillList } from "@/components/ui/lists";
import ImageTile from "@/components/ui/ImageTile";
import { testimonials } from "@/features/home/data/testimonials";
import { IMG } from "@/data/images";

const values = [
  {
    icon: "✦",
    title: "100% Custom",
    body: "No two orders look alike. Every treat is built from scratch for your event — your colors, your theme, your style. What you describe is what shows up on the table.",
  },
  {
    icon: "♡",
    title: "Handmade with Care",
    body: "Every dip, every drizzle, every detail — done by hand. There's no shortcut to something that looks this intentional.",
  },
  {
    icon: "📍",
    title: "Houston Local",
    body: "Born and based here. We serve the communities we call home — from Katy to Pearland, Sugar Land to the East End.",
  },
] as const;

const treatTypes = [
  "Chocolate Strawberries",
  "Dipped Pretzels",
  "Cake Pops",
  "Candy Apples",
  "Chocolate Oreos",
  "Rice Krispies",
  "Custom Gift Boxes",
  "Party Packs",
] as const;

export default function AboutPage() {
  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Houston, TX · Made With Love"
          title="Our Story"
          sub="Every order is made by hand, themed to your celebration, and packaged with the care it deserves."
        />

        {/* Brand story */}
        <section style={{ background: "var(--bg)", padding: "100px 0", position: "relative" }}>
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
            <AnimateOnScroll>
              <div
                className="asb-tile"
                style={{ borderRadius: 24, overflow: "hidden", height: 480, position: "relative" }}
              >
                <ImageTile
                  id={IMG.strawberries}
                  label="Custom chocolate-covered strawberries on a display platter — AbiSugarBliss Houston TX"
                  w={900}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll className="flex flex-col" style={{ gap: 24 }}>
              <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>
                AbiSugarBliss · Houston, TX
              </p>
              <h2
                className="font-script"
                style={{ color: "var(--gold)", fontSize: "clamp(38px,6vw,60px)", margin: 0, lineHeight: 1 }}
              >
                Born From a Love of Celebration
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
                At AbiSugarBliss, every order starts with a conversation. You tell us what
                you&apos;re celebrating — the colors, the theme, the people — and we get to work on
                something that feels like it was always going to be there.
              </p>
              <p
                className="font-sans"
                style={{ fontWeight: 300, color: "var(--text)", fontSize: 15, lineHeight: 1.75, margin: 0 }}
              >
                We believe the treats on your table should look intentional — built for that moment,
                that person, that room. From the chocolate drizzle to the ribbon on the box, every
                detail gets thought through. No two orders look the same, because no two
                celebrations should.
              </p>
              <p
                className="font-sans"
                style={{
                  fontWeight: 300,
                  fontStyle: "italic",
                  color: "var(--muted)",
                  fontSize: 14,
                  margin: 0,
                }}
              >
                Cada dulce cuenta una historia. · Every treat tells a story.
              </p>
            </AnimateOnScroll>
          </div>
        </section>

        {/* What makes us different */}
        <section style={{ background: "var(--bg-alt)", padding: "100px 0", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 20% 60%, rgba(242,196,196,.3) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1100, position: "relative" }}>
            <SectionHead eyebrow="Why AbiSugarBliss" headingId="values-title">
              <span className="font-serif" style={{ fontStyle: "italic", fontSize: "clamp(32px,4.5vw,50px)", color: "var(--dark)" }}>
                What Makes Us Different
              </span>
            </SectionHead>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 22,
              }}
              className="asb-steps"
            >
              {values.map((v, i) => (
                <article
                  key={v.title}
                  className="animate-on-scroll flex flex-col"
                  style={{
                    background: "rgba(255,255,255,.65)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(201,150,106,.2)",
                    borderRadius: 20,
                    padding: "38px 30px",
                    gap: 16,
                    transitionDelay: `${i * 0.1}s`,
                    boxShadow: "0 8px 48px rgba(180,80,80,.07)",
                  }}
                >
                  <span
                    className="font-serif"
                    style={{ color: "var(--gold)", fontSize: 28, lineHeight: 1 }}
                    aria-hidden="true"
                  >
                    {v.icon}
                  </span>
                  <h3 className="font-serif" style={{ margin: 0, color: "var(--dark)", fontSize: 22 }}>
                    {v.title}
                  </h3>
                  <p
                    className="font-sans"
                    style={{ fontWeight: 300, color: "var(--text)", fontSize: 15, lineHeight: 1.7, margin: 0 }}
                  >
                    {v.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Our treats */}
        <section style={{ background: "var(--dark)", padding: "92px 0", overflow: "hidden", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 70% 30%, rgba(242,196,196,.1) 0%, transparent 55%)",
            }}
          />
          <AnimateOnScroll
            className="mx-auto px-6 flex flex-col items-center text-center"
            style={{ maxWidth: 760, position: "relative", gap: 20 }}
          >
            <span className="float-glow" style={{ color: "var(--gold)", fontSize: 28 }}>✦</span>
            <h2
              className="font-script"
              style={{ color: "var(--gold)", fontSize: "clamp(42px,6vw,66px)", margin: 0, lineHeight: 1 }}
            >
              Our Signature Treats
            </h2>
            <Ornament glyph="✦" light width={200} />
            <p
              className="font-serif"
              style={{
                fontStyle: "italic",
                color: "rgba(255,255,255,.75)",
                fontSize: "clamp(16px,2vw,19px)",
                maxWidth: 540,
                margin: 0,
                lineHeight: 1.65,
              }}
            >
              Mix strawberries, cake pops, pretzels, Oreos, and more into a treat selection that
              was built for your event — and no one else&apos;s.
            </p>
            <PillList items={treatTypes as unknown as string[]} />
            <div style={{ marginTop: 16 }}>
              <a
                href="/order"
                className="asb-btn asb-btn-light"
                style={{ display: "inline-block", textDecoration: "none" }}
              >
                Start Your Order →
              </a>
            </div>
          </AnimateOnScroll>
        </section>

        {/* Testimonials */}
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
            <SectionHead eyebrow="Kind Words · Lo Que Dicen">
              <span
                className="font-serif"
                style={{ fontStyle: "italic", fontSize: "clamp(34px,5vw,54px)", color: "var(--dark)" }}
              >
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

        {/* CTA */}
        <section style={{ background: "var(--dark)", padding: "80px 0", position: "relative", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 50%, rgba(201,150,106,.08) 0%, transparent 65%)",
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
              style={{ fontStyle: "italic", color: "rgba(255,255,255,.72)", fontSize: 18, margin: 0, lineHeight: 1.6 }}
            >
              Tell us your theme and let&apos;s start designing. Your celebration deserves something made just for it.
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
