import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import { Ornament } from "@/components/ui";
import InquiryForm from "@/features/contact/InquiryForm";

const quickContact = [
  {
    icon: "📞",
    label: "Call or Text",
    value: "(346) 329-7493",
    sub: "Mon–Sat · 9am–7pm · Houston, TX",
    href: "tel:+13463297493",
  },
  {
    icon: "📩",
    label: "Instagram DM",
    value: "@abisugarbliss",
    sub: "We reply fast · Respondemos rápido ✦",
    href: "https://instagram.com/abisugarbliss",
  },
] as const;

const infoItems = [
  { label: "Hours", value: "Monday – Saturday", sub: "9am – 7pm" },
  { label: "Location", value: "Houston, TX", sub: "& Surrounding Areas" },
  { label: "Pickup", value: "Available", sub: "By appointment" },
  { label: "Delivery", value: "Available", sub: "Additional fee applies" },
] as const;

const trustStats = [
  { stat: "500+", label: "Happy Clients" },
  { stat: "4.9 ★", label: "Average Rating" },
  { stat: "2–3 hrs", label: "Typical Reply Time" },
] as const;

export default function ContactPage() {
  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Houston, TX · Mon–Sat 9am–7pm"
          title="Let's Connect"
          sub="DM us on Instagram, call or text, or fill out the form below. We typically respond within a few hours."
        />

        {/* Trust stats strip */}
        <section style={{ background: "var(--dark)", padding: "40px 0", borderBottom: "1px solid rgba(201,150,106,.1)" }}>
          <div
            className="mx-auto px-6 asb-trust-stats"
            style={{
              maxWidth: 800,
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 0,
            }}
          >
            {trustStats.map((item, i) => (
              <div
                key={item.stat}
                style={{
                  textAlign: "center",
                  padding: "18px 24px",
                  borderRight: i < trustStats.length - 1 ? "1px solid rgba(201,150,106,.2)" : "none",
                }}
              >
                <p
                  className="font-script"
                  style={{ color: "var(--gold)", fontSize: "clamp(28px,4vw,38px)", margin: "0 0 4px", lineHeight: 1 }}
                >
                  {item.stat}
                </p>
                <p
                  className="font-sans"
                  style={{ fontSize: 11, color: "rgba(255,255,255,.55)", letterSpacing: ".15em", textTransform: "uppercase", margin: 0 }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick contact options */}
        <section
          style={{ background: "var(--dark)", padding: "60px 0 70px", position: "relative", overflow: "hidden" }}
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
          <div className="mx-auto px-6" style={{ maxWidth: 800, position: "relative" }}>
            <p
              className="asb-eyebrow"
              style={{ color: "rgba(255,255,255,.45)", margin: "0 0 24px", textAlign: "center" }}
            >
              Prefer a quick message?
            </p>
            <div
              className="asb-cta-grid animate-on-scroll"
              style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}
            >
              {quickContact.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener" : undefined}
                  className="cta-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    background: "rgba(255,255,255,.06)",
                    border: "1px solid rgba(201,150,106,.25)",
                    borderRadius: 16,
                    padding: "28px 26px",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ fontSize: 26 }}>{c.icon}</span>
                  <p className="asb-eyebrow" style={{ color: "rgba(255,255,255,.45)", margin: 0 }}>
                    {c.label}
                  </p>
                  <p
                    className="font-sans"
                    style={{ color: "#fff", fontWeight: 500, fontSize: 17, margin: 0, lineHeight: 1.3 }}
                  >
                    {c.value}
                  </p>
                  <p
                    className="font-sans"
                    style={{ color: "rgba(255,255,255,.45)", fontSize: 12, margin: 0, fontWeight: 300 }}
                  >
                    {c.sub}
                  </p>
                </a>
              ))}
            </div>

            <div style={{ textAlign: "center", marginTop: 36 }}>
              <p
                className="font-sans"
                style={{ color: "rgba(255,255,255,.35)", fontSize: 12, letterSpacing: ".03em", margin: 0 }}
              >
                50% deposit required to confirm your date · Full balance due before pickup or delivery · Serving Houston & surrounding areas
              </p>
            </div>
          </div>
        </section>

        {/* Inquiry form */}
        <section
          id="inquiry-form"
          style={{ background: "var(--bg)", padding: "90px 0 100px", position: "relative" }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 20% 15%, rgba(242,196,196,.4) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(242,196,196,.25) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div
            className="mx-auto px-6"
            style={{
              maxWidth: 800,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            <AnimateOnScroll className="text-center flex flex-col items-center" style={{ gap: 10 }}>
              <p className="asb-eyebrow" style={{ color: "var(--gold)", margin: 0 }}>
                Order Inquiry Form
              </p>
              <h2
                className="font-script"
                style={{ color: "var(--dark)", fontSize: "clamp(36px,6vw,58px)", margin: 0, lineHeight: 1 }}
              >
                Tell Us What You&apos;re Celebrating
              </h2>
              <Ornament glyph="✦" width={160} />
              <p
                className="font-sans"
                style={{ fontWeight: 300, color: "var(--muted)", fontSize: 15, lineHeight: 1.7, margin: 0, maxWidth: 480 }}
              >
                Share a few details and we&apos;ll reach out within 2–3 hours to talk through
                the design, timeline, and pricing. No commitment required.
              </p>
            </AnimateOnScroll>
            <AnimateOnScroll style={{ transitionDelay: ".1s" }}>
              <InquiryForm />
            </AnimateOnScroll>
          </div>
        </section>

        {/* Hours + service area */}
        <section style={{ background: "var(--bg-alt)", padding: "90px 0", position: "relative" }}>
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
