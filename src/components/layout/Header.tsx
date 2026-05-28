"use client";

import { useEffect, useState } from "react";
import MobileNavigation from "@/components/layout/MobileNavigation";
import Navigation from "@/components/layout/Navigation";
import { navigationLinks } from "@/data/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" });
  };

  return (
    <header
      className={`asb-nav ${scrolled ? "scrolled" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: scrolled ? "14px 0" : "22px 0",
      }}
    >
      <div className="mx-auto px-6 flex items-center justify-between" style={{ maxWidth: 1280 }}>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-script"
          style={{
            fontSize: 30,
            color: "var(--gold)",
            background: "none",
            border: "none",
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          AbiSugarBliss
        </button>
        <Navigation links={navigationLinks} onNavigate={go} />
        <button
          className="md:hidden"
          onClick={() => setOpen((value) => !value)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            padding: 6,
          }}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: 24, height: 2, background: "var(--gold)", borderRadius: 2 }}></span>
          ))}
        </button>
      </div>
      <MobileNavigation links={navigationLinks} open={open} onNavigate={go} />
    </header>
  );
}
