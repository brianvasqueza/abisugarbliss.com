import SectionHead from "@/components/ui/SectionHead";
import { TreatCard } from "@/components/ui/Cards";
import { serviceCards } from "@/data/services";

export default function Services() {
  return (
    <section id="treats" aria-labelledby="services-title" style={{ position: "relative", background: "var(--bg)", padding: "100px 0" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 25% 18%, rgba(242,196,196,.45) 0%, transparent 60%), radial-gradient(ellipse at 85% 75%, rgba(242,196,196,.3) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      ></div>
      <div className="mx-auto px-6" style={{ maxWidth: 1280, position: "relative" }}>
        <SectionHead headingId="services-title" eyebrow="Lo Que Hacemos · What We Make" sub="Every product is fully custom designed and themed for your occasion.">
          <span className="font-serif" style={{ fontSize: "clamp(38px,5.5vw,62px)", color: "var(--dark)" }}>
            Our Signature
          </span>{" "}
          <span className="font-script" style={{ fontSize: "clamp(46px,6.5vw,74px)", color: "var(--gold)" }}>
            Treats
          </span>
        </SectionHead>
        <div
          className="asb-bento"
          style={{ display: "grid", gridTemplateColumns: "repeat(12,1fr)", gridTemplateRows: "repeat(4, 200px)", gap: 12 }}
        >
          {serviceCards.map((c, i) => (
            <TreatCard
              key={c.key}
              imageId={c.img}
              name={c.name}
              gridArea={c.area}
              delay={`${i * 0.07}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
