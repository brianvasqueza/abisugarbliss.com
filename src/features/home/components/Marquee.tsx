export default function Marquee() {
  const text =
    "✦  Chocolate Strawberries  ·  Dipped Pretzels  ·  Cake Pops  ·  Candy Apples  ·  Rice Krispies  ·  Chocolate Oreos  ·  Custom Gift Boxes  ·  Party Packs  ·  Houston, TX  ·  Delivery Available  ";
  const item = (
    <span
      style={{
        fontFamily: "'DM Sans',sans-serif",
        textTransform: "uppercase",
        letterSpacing: ".15em",
        fontSize: 12,
        color: "#fff",
        paddingRight: 0,
      }}
    >
      {text}
    </span>
  );

  return (
    <aside aria-label="Featured AbiSugarBliss treats" style={{ background: "var(--gold)", overflow: "hidden", padding: "14px 0" }}>
      <div className="marquee-track">
        {item}
        {item}
      </div>
    </aside>
  );
}
