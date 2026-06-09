import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import { faqs } from "@/features/faq/data/faqs";

const featured = [faqs[1], faqs[2], faqs[4], faqs[6]];

export default function FaqTeaser() {
  return (
    <section
      aria-labelledby="faq-teaser-title"
      style={{ position: "relative", background: "var(--bg-alt)", padding: "100px 0", overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 80% 20%, rgba(242,196,196,.35) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />
      <div className="mx-auto px-6" style={{ maxWidth: 1080, position: "relative" }}>
        <SectionHead headingId="faq-teaser-title" eyebrow="Preguntas · Common Questions">
          <span className="font-serif" style={{ fontStyle: "italic", fontSize: "clamp(34px,5vw,52px)", color: "var(--dark)" }}>
            Before You Reach Out
          </span>
        </SectionHead>
        <div
          className="asb-split-grid"
          style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 18 }}
        >
          {featured.map((faq, i) => (
            <AnimateOnScroll
              key={faq.q}
              className="asb-card-lift flex flex-col"
              style={{
                background: "rgba(255,255,255,.65)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(201,150,106,.2)",
                borderRadius: 20,
                padding: "28px 26px",
                gap: 12,
                boxShadow: "0 8px 48px rgba(180,80,80,.07)",
                transitionDelay: `${i * 0.07}s`,
              }}
            >
              <span style={{ color: "var(--gold)", fontSize: 10 }} aria-hidden="true">✦</span>
              <p
                className="font-sans"
                style={{ fontWeight: 500, color: "var(--dark)", fontSize: 15, margin: 0, lineHeight: 1.5 }}
              >
                {faq.q}
              </p>
              <p
                className="font-sans"
                style={{ fontWeight: 300, color: "var(--text)", fontSize: 14, margin: 0, lineHeight: 1.75 }}
              >
                {faq.a}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
        <AnimateOnScroll
          className="flex flex-col items-center text-center"
          style={{ marginTop: 44, gap: 14 }}
        >
          <p
            className="font-serif"
            style={{ fontStyle: "italic", color: "var(--dark)", fontSize: "clamp(18px,2.4vw,22px)", margin: 0 }}
          >
            Still have questions — or ready to go?
          </p>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: 12 }}>
            <a
              href="/contact#inquiry-form"
              className="asb-btn asb-btn-filled"
              style={{ textDecoration: "none" }}
            >
              <span className="asb-btn-shine" aria-hidden="true" />
              <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
            </a>
            <a href="/faq" className="asb-btn asb-btn-outline" style={{ textDecoration: "none" }}>
              Read All FAQs
            </a>
          </div>
          <p className="font-sans" style={{ fontWeight: 300, color: "var(--muted)", fontSize: 12, margin: 0, letterSpacing: ".03em" }}>
            ✓ Usually responds within 2–3 hours · No commitment to inquire
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
