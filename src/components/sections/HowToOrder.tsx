import SectionHead from "@/components/ui/SectionHead";
import { StepCard } from "@/components/ui/Cards";
import { orderSteps } from "@/data/services";

export default function HowToOrder() {
  return (
    <section aria-labelledby="how-to-order-title" style={{ position: "relative", background: "var(--bg)", padding: "100px 0" }}>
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
      </div>
    </section>
  );
}
