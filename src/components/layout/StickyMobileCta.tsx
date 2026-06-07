"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const HIDE_ON = ["/contact", "/order"];

export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDE_ON.includes(pathname)) return null;

  return (
    <div
      className="sticky-mobile-cta"
      aria-hidden={!visible}
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        display: "none",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        padding: "12px 20px",
        background: "rgba(43,26,26,.97)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(201,150,106,.22)",
        transform: visible ? "translateY(0)" : "translateY(100%)",
        transition: "transform .35s ease",
      }}
    >
      <a
        href="tel:+13463297493"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          textDecoration: "none",
          flex: "0 0 auto",
        }}
        aria-label="Call (346) 329-7493"
      >
        <span
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            border: "1.5px solid rgba(201,150,106,.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          📞
        </span>
        <span
          className="font-sans"
          style={{ fontSize: 12, color: "rgba(255,255,255,.75)", letterSpacing: ".04em" }}
        >
          (346) 329-7493
        </span>
      </a>
      <a
        href="/contact"
        className="asb-btn asb-btn-filled"
        style={{ textDecoration: "none", flex: 1, textAlign: "center", fontSize: 11, padding: "13px 20px" }}
      >
        <span className="asb-btn-shine" aria-hidden="true" />
        <span style={{ position: "relative", zIndex: 1 }}>Order Now →</span>
      </a>
    </div>
  );
}
