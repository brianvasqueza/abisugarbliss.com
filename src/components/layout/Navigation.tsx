"use client";

type NavigationProps = {
  links: readonly string[];
  onNavigate: (id: string) => void;
};

const navTarget = (label: string) => label.toLowerCase().replace(" ", "-");

export default function Navigation({ links, onNavigate }: NavigationProps) {
  return (
    <>
      <nav className="hidden md:flex items-center" style={{ gap: 34 }} aria-label="Primary navigation">
        {links.map((link) => (
          <button key={link} className="asb-navlink" onClick={() => onNavigate(navTarget(link))}>
            {link}
          </button>
        ))}
      </nav>
      <div className="hidden md:block">
        <button
          className="asb-btn asb-btn-outline"
          style={{ padding: "11px 26px", fontSize: 12 }}
          onClick={() => onNavigate("order")}
        >
          Order Now
        </button>
      </div>
    </>
  );
}
