"use client";

import type { NavigationItem } from "@/types/content";

type MobileNavigationProps = {
  links: readonly NavigationItem[];
  open: boolean;
  onNavigate: (id: string) => void;
};

export default function MobileNavigation({ links, open, onNavigate }: MobileNavigationProps) {
  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <nav
      id="mobile-navigation"
      className={`mobile-drawer md:hidden ${open ? "open" : ""}`}
      style={{ background: "rgba(253,240,240,.97)", backdropFilter: "blur(16px)" }}
      aria-label="Mobile navigation"
    >
      <div className="flex flex-col items-center" style={{ gap: 22, padding: "26px 0 34px" }}>
        {links.map((link) => (
          <a
            key={link.targetId}
            className="asb-navlink"
            href={link.href ?? `/#${link.targetId}`}
            style={{ fontSize: 14 }}
            onClick={(event) => handleAnchorClick(event, link.targetId)}
          >
            {link.label}
          </a>
        ))}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, width: "100%" }}>
          <a
            href="tel:+13463297493"
            className="font-sans"
            style={{
              fontSize: 13,
              color: "var(--gold)",
              textDecoration: "none",
              letterSpacing: ".06em",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span aria-hidden="true">📞</span> (346) 329-7493
          </a>
          <a
            href="/contact"
            className="asb-btn asb-btn-filled"
            style={{ textDecoration: "none", display: "inline-block", fontSize: 12 }}
          >
            <span className="asb-btn-shine" aria-hidden="true" />
            <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
