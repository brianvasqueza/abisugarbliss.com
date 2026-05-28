"use client";

import type { ReactNode } from "react";
export { GoldButton } from "@/components/ui/Button";

type OrnamentProps = {
  glyph?: string;
  width?: number;
  light?: boolean;
  className?: string;
};

type EyebrowProps = {
  children: ReactNode;
  light?: boolean;
  className?: string;
};

export function Ornament({ glyph = "◆", width = 180, light = false, className = "" }: OrnamentProps) {
  const line = light ? "rgba(232,201,160,0.55)" : "rgba(201,150,106,0.55)";
  const glyphColor = light ? "#E8C9A0" : "#C9966A";

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      style={{ width, maxWidth: "100%" }}
    >
      <span
        style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${line})` }}
      ></span>
      <span style={{ color: glyphColor, fontSize: 13, letterSpacing: "0.1em" }} aria-hidden="true">{glyph}</span>
      <span
        style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${line})` }}
      ></span>
    </div>
  );
}

export function Eyebrow({ children, light = false, className = "" }: EyebrowProps) {
  return (
    <p className={`asb-eyebrow ${className}`} style={{ color: light ? "#E8C9A0" : "#C9966A" }}>
      {children}
    </p>
  );
}
