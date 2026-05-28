"use client";

type MobileNavigationProps = {
  links: readonly string[];
  open: boolean;
  onNavigate: (id: string) => void;
};

const navTarget = (label: string) => label.toLowerCase().replace(" ", "-");

export default function MobileNavigation({ links, open, onNavigate }: MobileNavigationProps) {
  return (
    <nav
      id="mobile-navigation"
      className={`mobile-drawer md:hidden ${open ? "open" : ""}`}
      style={{ background: "rgba(253,240,240,.97)", backdropFilter: "blur(16px)" }}
      aria-label="Mobile navigation"
    >
      <div className="flex flex-col items-center" style={{ gap: 22, padding: "26px 0 34px" }}>
        {links.map((link) => (
          <button
            key={link}
            className="asb-navlink"
            style={{ fontSize: 14 }}
            onClick={() => onNavigate(navTarget(link))}
          >
            {link}
          </button>
        ))}
        <button className="asb-btn asb-btn-outline" onClick={() => onNavigate("order")}>
          Order Now
        </button>
      </div>
    </nav>
  );
}
