type EventCardProps = {
  icon: string;
  name: string;
  description: string;
  delay: string;
};

export default function EventCard({ icon, name, description, delay }: EventCardProps) {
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
      <div style={{ fontSize: 26, marginBottom: 14 }} aria-hidden="true">
        {icon}
      </div>
      <h3 className="font-serif" style={{ margin: "0 0 8px", color: "#fff", fontSize: 20 }}>
        {name}
      </h3>
      <p className="font-sans" style={{ fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.55)", fontSize: 13, margin: 0, lineHeight: 1.6 }}>
        {description}
      </p>
    </article>
  );
}
