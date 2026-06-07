"use client";

import { Ornament } from "@/components/ui";
import { footerLinks, socialLinks } from "@/data/navigation";

const socialHrefs: Record<(typeof socialLinks)[number], string> = {
  Instagram: "https://instagram.com/abisugarbliss",
  Facebook: "https://facebook.com/abisugarbliss",
  TikTok: "https://tiktok.com/@abisugarbliss",
};

export default function Footer() {
  return (
    <footer aria-labelledby="footer-title" style={{ position: "relative", background: "var(--dark)", padding: "70px 0 36px", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 8% 0%, rgba(242,196,196,.06) 0%, transparent 45%)" }}></div>
      <div className="mx-auto px-6 flex flex-col items-center text-center" style={{ maxWidth: 900, position: "relative", gap: 16 }}>
        <h2 id="footer-title" className="font-script" style={{ margin: 0, color: "var(--gold)", fontSize: 54, lineHeight: 1 }}>
          AbiSugarBliss
        </h2>
        <p className="font-serif" style={{ fontStyle: "italic", color: "rgba(255,255,255,.45)", fontSize: 17, margin: 0 }}>
          Pure Bliss in Every Bite
        </p>
        <p className="font-sans" style={{ fontWeight: 300, color: "rgba(255,255,255,.3)", fontSize: 13, margin: 0 }}>
          Pura felicidad en cada bocado
        </p>
        <div className="flex items-center justify-center" style={{ gap: 14, marginTop: 6 }}>
          {socialLinks.map((s) => (
            <a
              key={s}
              href={socialHrefs[s]}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle flex items-center justify-center"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: "1px solid var(--gold)",
                color: "var(--gold)",
                fontSize: 10,
                letterSpacing: ".05em",
                textDecoration: "none",
              }}
              title={s}
              aria-label={s}
            >
              {s.slice(0, 2)}
            </a>
          ))}
        </div>
        <div style={{ margin: "12px 0" }}>
          <Ornament glyph="✦" light width={220} />
        </div>
        <nav className="flex flex-wrap items-center justify-center" style={{ gap: 26 }} aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.targetId}
              href={"href" in link ? link.href : `/#${link.targetId}`}
              className="font-sans"
              style={{
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: ".1em",
                color: "rgba(255,255,255,.45)",
                textDecoration: "none",
                transition: "color .3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,.45)")}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="font-sans" style={{ color: "rgba(255,255,255,.25)", fontSize: 11, marginTop: 22 }}>
          © 2025 AbiSugarBliss · Houston, TX · All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
