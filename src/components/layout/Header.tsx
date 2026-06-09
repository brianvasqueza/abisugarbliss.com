"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileNavigation from "@/components/layout/MobileNavigation";
import Navigation from "@/components/layout/Navigation";
import { navigationLinks } from "@/data/navigation";
import { scrollToSection } from "@/lib/navigation";
import { seasonalPromo } from "@/features/home/data/seasonal";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    if (pathname === "/") {
      scrollToSection(id);
    } else {
      window.location.href = `/#${id}`;
    }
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
      {!scrolled && seasonalPromo.active && (
        <div
          style={{
            background: "var(--dark)",
            borderBottom: "1px solid rgba(201,150,106,.18)",
            padding: "9px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: 14 }} aria-hidden="true">{seasonalPromo.icon}</span>
          <span
            className="font-sans"
            style={{ fontSize: 11, color: "rgba(255,255,255,.72)", letterSpacing: ".1em", textTransform: "uppercase" }}
          >
            {seasonalPromo.message}
          </span>
          {seasonalPromo.cta && (
            <>
              <span style={{ color: "rgba(201,150,106,.45)", fontSize: 11 }}>·</span>
              <a
                href={`/#${seasonalPromo.cta.id}`}
                className="asb-navlink"
                style={{ color: "var(--gold-light)", fontSize: 11, letterSpacing: ".1em" }}
                onClick={(event) => {
                  event.preventDefault();
                  go(seasonalPromo.cta!.id);
                }}
              >
                {seasonalPromo.cta.label}
              </a>
            </>
          )}
        </div>
      )}
      <div className="mx-auto px-6 flex items-center justify-between" style={{ maxWidth: 1280 }}>
        {pathname === "/" ? (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-script"
            aria-label="AbiSugarBliss home"
            style={{ fontSize: 30, color: "var(--gold)", background: "none", border: "none", cursor: "pointer", lineHeight: 1 }}
          >
            AbiSugarBliss
          </button>
        ) : (
          <Link
            href="/"
            className="font-script"
            style={{ fontSize: 30, color: "var(--gold)", textDecoration: "none", lineHeight: 1 }}
          >
            AbiSugarBliss
          </Link>
        )}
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
