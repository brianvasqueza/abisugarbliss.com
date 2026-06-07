import type { ReactNode } from "react";

type PillListProps = {
  items: readonly string[];
  renderLabel?: (item: string) => ReactNode;
};

export default function PillList({ items, renderLabel = (item) => `✦ ${item}` }: PillListProps) {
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
