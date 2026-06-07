import { Eyebrow, Ornament } from "@/components/ui";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  sub?: string;
  script?: boolean;
};

export default function PageHero({ eyebrow, title, sub, script = true }: PageHeroProps) {
  return (
    <section
      style={{
        background: "var(--dark)",
        padding: "140px 0 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(242,196,196,.1) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(201,150,106,.06) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />
      <div
        className="mx-auto px-6 flex flex-col items-center text-center"
        style={{ maxWidth: 720, position: "relative", gap: 16 }}
      >
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1
          className={script ? "font-script" : "font-serif"}
          style={{
            color: "var(--gold)",
            fontSize: script ? "clamp(52px,8vw,84px)" : "clamp(38px,5.5vw,62px)",
            margin: 0,
            lineHeight: 1,
            fontStyle: script ? "normal" : "italic",
          }}
        >
          {title}
        </h1>
        <Ornament glyph="✦" light width={220} />
        {sub && (
          <p
            className="font-serif"
            style={{
              fontStyle: "italic",
              color: "rgba(255,255,255,.72)",
              fontSize: "clamp(16px,2.2vw,20px)",
              maxWidth: 560,
              margin: 0,
              lineHeight: 1.65,
            }}
          >
            {sub}
          </p>
        )}
      </div>
    </section>
  );
}
