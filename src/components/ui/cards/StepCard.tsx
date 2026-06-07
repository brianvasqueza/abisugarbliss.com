type StepCardProps = {
  number: string;
  title: string;
  body: string;
  note?: string;
  delay: string;
};

export default function StepCard({ number, title, body, note, delay }: StepCardProps) {
  return (
    <article
      className="animate-on-scroll asb-card-lift"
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
