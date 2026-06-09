import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/cards";
import { testimonials } from "@/features/home/data/testimonials";

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" style={{ position: "relative", background: "var(--bg-alt)", padding: "100px 0 80px", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 20% 30%, rgba(242,196,196,.35) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      ></div>
      <div className="mx-auto px-6" style={{ maxWidth: 1180, position: "relative" }}>
        <SectionHead headingId="testimonials-title" eyebrow="Kind Words · Lo Que Dicen">
          <span className="font-serif" style={{ fontStyle: "italic", fontSize: "clamp(34px,5vw,54px)", color: "var(--dark)" }}>
            What Our Clients Say
          </span>
        </SectionHead>

        {/* Trust aggregate bar */}
        <AnimateOnScroll
          className="asb-trust-stats"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            marginBottom: 44,
            border: "1px solid rgba(201,150,106,.2)",
            borderRadius: 16,
            background: "rgba(255,255,255,.5)",
            backdropFilter: "blur(8px)",
            overflow: "hidden",
          }}
        >
          {[
            { stat: "500+", label: "Happy Clients" },
            { stat: "4.9 ★", label: "Average Rating" },
            { stat: "100%", label: "Custom Made" },
          ].map((item, i) => (
            <div
              key={item.stat}
              style={{
                textAlign: "center",
                padding: "22px 16px",
                borderRight: i < 2 ? "1px solid rgba(201,150,106,.2)" : "none",
              }}
            >
              <p
                className="font-script"
                style={{ color: "var(--gold)", fontSize: "clamp(26px,3.5vw,36px)", margin: "0 0 4px", lineHeight: 1 }}
              >
                {item.stat}
              </p>
              <p
                className="asb-eyebrow"
                style={{ color: "var(--muted)", margin: 0 }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </AnimateOnScroll>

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
        <AnimateOnScroll
          className="flex flex-col items-center text-center"
          style={{ marginTop: 52, gap: 14 }}
        >
          <p
            className="font-serif"
            style={{ fontStyle: "italic", color: "var(--dark)", fontSize: "clamp(20px,2.8vw,26px)", margin: 0 }}
          >
            Ready to be the next celebration everyone remembers?
          </p>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: 12 }}>
            <a href="/contact" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
              <span className="asb-btn-shine" aria-hidden="true" />
              <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
            </a>
            <a href="#how-to-order" className="asb-btn asb-btn-outline" style={{ textDecoration: "none" }}>
              See How It Works
            </a>
          </div>
          <p className="font-sans" style={{ fontWeight: 300, color: "var(--muted)", fontSize: 12, margin: 0, letterSpacing: ".03em" }}>
            Usually responds within 2–3 hours · Mon–Sat 9am–7pm · Houston, TX
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
