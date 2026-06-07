type FeatureListProps = {
  items: readonly string[];
};

export default function FeatureList({ items }: FeatureListProps) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: "4px 0 0", display: "flex", flexDirection: "column", gap: 11 }}>
      {items.map((item) => (
        <li key={item} className="font-sans" style={{ color: "var(--text)", fontSize: 15, display: "flex", gap: 12, alignItems: "baseline" }}>
          <span style={{ color: "var(--gold)" }} aria-hidden="true">
            ✦
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
