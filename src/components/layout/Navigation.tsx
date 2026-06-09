"use client";

import type { NavigationItem } from "@/types/content";

type NavigationProps = {
  links: readonly NavigationItem[];
  onNavigate: (id: string) => void;
};

export default function Navigation({ links, onNavigate }: NavigationProps) {
  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <>
      <nav className="hidden md:flex items-center" style={{ gap: 34 }} aria-label="Primary navigation">
        {links.map((link) => (
          <a
            key={link.targetId}
            className="asb-navlink"
            href={link.href ?? `/#${link.targetId}`}
            onClick={(event) => handleAnchorClick(event, link.targetId)}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <div className="hidden md:block">
        <a
          href="/contact#inquiry-form"
          className="asb-btn asb-btn-filled"
          style={{ padding: "11px 26px", fontSize: 12, textDecoration: "none", display: "inline-block" }}
        >
          <span className="asb-btn-shine" aria-hidden="true" />
          <span style={{ position: "relative", zIndex: 1 }}>Start Order →</span>
        </a>
      </div>
    </>
  );
}
