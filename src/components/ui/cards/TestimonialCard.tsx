import { Ornament } from "@/components/ui";

type TestimonialCardProps = {
  quote: string;
  name: string;
  event: string;
  delay: string;
};

export default function TestimonialCard({ quote, name, event, delay }: TestimonialCardProps) {
  return (
    <article
      className="animate-on-scroll asb-card-lift flex flex-col"
      style={{
        background: "rgba(255,255,255,.65)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(201,150,106,.2)",
        borderRadius: 20,
        padding: 36,
        gap: 18,
        transitionDelay: delay,
        boxShadow: "0 8px 48px rgba(180,80,80,.07)",
      }}
    >
      <div style={{ color: "var(--gold)", fontSize: 15, letterSpacing: ".15em" }} aria-label="Five star review">
        ★★★★★
      </div>
      <blockquote className="font-serif" style={{ fontStyle: "italic", fontSize: 18, color: "#3D2020", lineHeight: 1.8, margin: 0, flex: 1 }}>
        &quot;{quote}&quot;
      </blockquote>
      <Ornament glyph="✦" width={70} />
      <div>
        <cite className="font-sans" style={{ display: "block", fontStyle: "normal", fontWeight: 500, color: "var(--dark)", margin: 0, fontSize: 15 }}>
          {name}
        </cite>
        <p className="font-sans" style={{ color: "var(--gold)", margin: "3px 0 0", fontSize: 12.5, letterSpacing: ".03em" }}>
          {event}
        </p>
      </div>
    </article>
  );
}
