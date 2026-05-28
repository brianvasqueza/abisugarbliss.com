import { Eyebrow, Ornament } from "@/components/ui";
import type { ReactNode } from "react";

type SectionHeadProps = {
  eyebrow: string;
  light?: boolean;
  children: ReactNode;
  sub?: string;
  ornGlyph?: string;
  headingId?: string;
};

export default function SectionHead({ eyebrow, light, children, sub, ornGlyph = "✦", headingId }: SectionHeadProps) {
  return (
    <div
      className="animate-on-scroll flex flex-col items-center text-center"
      style={{ gap: 18, marginBottom: 54 }}
    >
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 id={headingId} style={{ margin: 0, lineHeight: 1.08 }}>{children}</h2>
      <Ornament glyph={ornGlyph} light={light} width={200} />
      {sub && (
        <p
          className="font-sans"
          style={{
            fontWeight: 300,
            color: light ? "rgba(255,255,255,.6)" : "var(--muted)",
            fontSize: 15,
            maxWidth: 560,
            margin: 0,
            lineHeight: 1.7,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
