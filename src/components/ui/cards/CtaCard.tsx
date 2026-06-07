type CtaCardProps = {
  icon: string;
  label: string;
  value: string;
  sub: string;
  href: string;
  gold?: boolean;
};

export default function CtaCard({ icon, label, value, sub, href, gold }: CtaCardProps) {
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
      <span style={{ fontSize: 26 }} aria-hidden="true">
        {icon}
      </span>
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
