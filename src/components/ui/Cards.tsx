import ImageTile from "@/components/ui/ImageTile";
import { Ornament } from "@/components/ui";
import type { ReactNode } from "react";

type TreatCardProps = {
  imageId: string;
  name: string;
  gridArea: string;
  delay: string;
};

export function TreatCard({ imageId, name, gridArea, delay }: TreatCardProps) {
  return (
    <article
      className="treat-card animate-on-scroll"
      style={{
        gridArea,
        borderRadius: 16,
        overflow: "hidden",
        position: "relative",
        transitionDelay: delay,
        minHeight: 0,
      }}
    >
      <ImageTile id={imageId} label={name} style={{ position: "absolute", inset: 0 }} />
      <div
        className="treat-shade"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background: "linear-gradient(to top, rgba(43,26,26,.78) 0%, rgba(43,26,26,.05) 55%, transparent 100%)",
          transition: "background .4s ease",
        }}
      ></div>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 3,
          fontSize: 9.5,
          letterSpacing: ".12em",
          textTransform: "uppercase",
          color: "#fff",
          background: "rgba(201,150,106,.92)",
          padding: "5px 11px",
          borderRadius: 30,
          fontWeight: 500,
        }}
      >
        ✦ Custom Designs
      </span>
      <div style={{ position: "absolute", left: 20, bottom: 18, zIndex: 3 }}>
        <h3
          className="font-serif"
          style={{ margin: 0, color: "#fff", fontSize: 22, lineHeight: 1.15, textShadow: "0 2px 12px rgba(0,0,0,.35)" }}
        >
          {name}
        </h3>
      </div>
    </article>
  );
}

type EventCardProps = {
  icon: string;
  name: string;
  description: string;
  delay: string;
};

export function EventCard({ icon, name, description, delay }: EventCardProps) {
  return (
    <article
      className="event-card animate-on-scroll"
      style={{
        background: "rgba(255,255,255,.05)",
        border: "1px solid rgba(201,150,106,.18)",
        backdropFilter: "blur(10px)",
        borderRadius: 18,
        padding: "30px 22px",
        transitionDelay: delay,
      }}
    >
      <div style={{ fontSize: 26, marginBottom: 14 }} aria-hidden="true">{icon}</div>
      <h3 className="font-serif" style={{ margin: "0 0 8px", color: "#fff", fontSize: 20 }}>
        {name}
      </h3>
      <p className="font-sans" style={{ fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.55)", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
        {description}
      </p>
    </article>
  );
}

type StepCardProps = {
  number: string;
  title: string;
  body: string;
  note?: string;
  delay: string;
};

export function StepCard({ number, title, body, note, delay }: StepCardProps) {
  return (
    <article
      className="animate-on-scroll"
      style={{
        position: "relative",
        background: "rgba(255,255,255,.65)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(201,150,106,.2)",
        borderRadius: 20,
        padding: "38px 30px 34px",
        overflow: "hidden",
        transitionDelay: delay,
        boxShadow: "0 8px 48px rgba(180,80,80,.07)",
      }}
    >
      <span className="font-serif" aria-hidden="true" style={{ position: "absolute", top: 6, right: 20, fontSize: 84, color: "var(--gold)", opacity: 0.22, lineHeight: 1, fontWeight: 600 }}>
        {number}
      </span>
      <h3 className="font-serif" style={{ position: "relative", margin: "0 0 14px", color: "var(--dark)", fontSize: 24 }}>
        {title}
      </h3>
      <p className="font-sans" style={{ position: "relative", fontWeight: 300, color: "var(--text)", fontSize: 15, lineHeight: 1.7, margin: 0 }}>
        {body}
      </p>
      {note && (
        <p className="font-sans" style={{ position: "relative", fontWeight: 300, fontStyle: "italic", color: "var(--muted)", fontSize: 12.5, marginTop: 12, marginBottom: 0 }}>
          {note}
        </p>
      )}
    </article>
  );
}

type TestimonialCardProps = {
  quote: string;
  name: string;
  event: string;
  delay: string;
};

export function TestimonialCard({ quote, name, event, delay }: TestimonialCardProps) {
  return (
    <article
      className="animate-on-scroll flex flex-col"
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
      <div style={{ color: "var(--gold)", fontSize: 15, letterSpacing: ".15em" }} aria-label="Five star review">★★★★★</div>
      <blockquote className="font-serif" style={{ fontStyle: "italic", fontSize: 18, color: "#3D2020", lineHeight: 1.8, margin: 0, flex: 1 }}>
        "{quote}"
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

type CtaCardProps = {
  icon: string;
  label: string;
  value: string;
  sub: string;
  href: string;
  gold?: boolean;
};

export function CtaCard({ icon, label, value, sub, href, gold }: CtaCardProps) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener"
      aria-label={`${label}: ${value}`}
      className="cta-card flex flex-col items-center text-center"
      style={{
        background: "rgba(255,255,255,.08)",
        border: "1px solid rgba(255,255,255,.18)",
        backdropFilter: "blur(14px)",
        borderRadius: 20,
        padding: "36px 24px",
        gap: 10,
        textDecoration: "none",
      }}
    >
      <span style={{ fontSize: 26 }} aria-hidden="true">{icon}</span>
      <span className="asb-eyebrow" style={{ color: "var(--gold-light)" }}>
        {label}
      </span>
      <span className="font-serif" style={{ color: gold ? "var(--gold-light)" : "#fff", fontSize: 22 }}>
        {value}
      </span>
      <span className="font-sans" style={{ fontWeight: 300, color: "rgba(255,255,255,.6)", fontSize: 12.5 }}>
        {sub}
      </span>
    </a>
  );
}

type FeatureListProps = {
  items: readonly string[];
};

export function FeatureList({ items }: FeatureListProps) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "4px 0 0", display: "flex", flexDirection: "column", gap: 11 }}>
      {items.map((item) => (
        <li key={item} className="font-sans" style={{ color: "var(--text)", fontSize: 15, display: "flex", gap: 12, alignItems: "baseline" }}>
          <span style={{ color: "var(--gold)" }} aria-hidden="true">✦</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

type PillListProps = {
  items: readonly string[];
  renderLabel?: (item: string) => ReactNode;
};

export function PillList({ items, renderLabel = (item) => `✦ ${item}` }: PillListProps) {
  return (
    <div className="flex flex-wrap items-center justify-center" style={{ gap: 14, marginTop: 8 }}>
      {items.map((item) => (
        <span
          key={item}
          style={{
            border: "1px solid rgba(201,150,106,.5)",
            color: "var(--gold-light)",
            borderRadius: 40,
            padding: "9px 20px",
            fontSize: 11,
            letterSpacing: ".14em",
            textTransform: "uppercase",
          }}
        >
          {renderLabel(item)}
        </span>
      ))}
    </div>
  );
}
