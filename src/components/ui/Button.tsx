"use client";

import type { MouseEventHandler, ReactNode } from "react";

type GoldButtonProps = {
  children: ReactNode;
  filled?: boolean;
  light?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
};

export function GoldButton({ children, filled = false, light = false, onClick, className = "" }: GoldButtonProps) {
  const variant = filled ? "asb-btn-filled" : light ? "asb-btn-light" : "asb-btn-outline";

  return (
    <button onClick={onClick} className={`asb-btn ${variant} ${className}`}>
      {filled && <span className="asb-btn-shine" aria-hidden="true"></span>}
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </button>
  );
}
