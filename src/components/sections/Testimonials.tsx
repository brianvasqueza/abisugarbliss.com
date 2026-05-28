import SectionHead from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/Cards";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" style={{ position: "relative", background: "var(--bg-alt)", padding: "100px 0", overflow: "hidden" }}>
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
  );
}
