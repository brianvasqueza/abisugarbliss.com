import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import { StepCard } from "@/components/ui/cards";
import { orderSteps } from "@/features/home/data/content";

export default function HowToOrder() {
  return (
    <section id="how-to-order" aria-labelledby="how-to-order-title" style={{ position: "relative", background: "var(--bg)", padding: "100px 0 80px" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(242,196,196,.35) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      ></div>
      <div className="mx-auto px-6" style={{ maxWidth: 1100, position: "relative" }}>
        <SectionHead headingId="how-to-order-title" eyebrow="Cómo Ordenar · How To Order">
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
        <AnimateOnScroll className="flex flex-col items-center text-center" style={{ marginTop: 48, gap: 14 }}>
          <p className="font-sans" style={{ fontWeight: 300, color: "var(--muted)", fontSize: 14, margin: 0 }}>
            Step 1 is the only hard part. We handle everything after.
          </p>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: 12 }}>
            <a href="/contact#inquiry-form" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
              <span className="asb-btn-shine" aria-hidden="true" />
              <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
            </a>
            <a href="tel:+13463297493" className="asb-btn asb-btn-outline" style={{ textDecoration: "none" }}>
              Call or Text Us
            </a>
          </div>
          <p className="font-sans" style={{ fontWeight: 300, color: "var(--muted)", fontSize: 12, margin: 0, letterSpacing: ".03em" }}>
            ✓ Usually responds within 2–3 hours · Mon–Sat 9am–7pm · No commitment to inquire
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
