"use client";

import ImageTile from "@/components/ui/ImageTile";
import { GoldButton, Ornament } from "@/components/ui";
import { IMG } from "@/data/images";

export default function Hero() {
  const items = [
    {
      d: ".05s",
      el: (
        <span className="pulse-orn" style={{ display: "inline-block", color: "var(--gold-light)", fontSize: 22 }} aria-hidden="true">
          ✦
        </span>
      ),
    },
    {
      d: ".17s",
      el: (
        <p className="asb-eyebrow asb-hero-eyebrow" style={{ color: "var(--gold-light)", letterSpacing: ".22em" }}>
          Houston, TX&nbsp;&nbsp;·&nbsp;&nbsp;Custom Handcrafted Treats
        </p>
      ),
    },
    {
      d: ".3s",
      lcp: true,
      el: (
        <h1
          id="hero-title"
          className="font-script asb-hero-title"
          style={{
            color: "#fff",
            fontSize: "clamp(64px,12vw,120px)",
            lineHeight: 1,
            textShadow: "0 2px 28px rgba(201,150,106,.55)",
            margin: 0,
          }}
        >
          AbiSugarBliss
        </h1>
      ),
    },
    { d: ".44s", el: <Ornament glyph="◆" light width={220} /> },
    {
      d: ".56s",
      el: (
        <p
          className="font-serif"
          style={{
            fontStyle: "italic",
            color: "rgba(255,255,255,.92)",
            fontSize: "clamp(22px,3vw,30px)",
            margin: 0,
          }}
        >
          Pure Bliss in Every Bite
        </p>
      ),
    },
    {
      d: ".68s",
      el: (
        <p
          className="font-sans asb-hero-copy"
          style={{
            fontWeight: 300,
            color: "rgba(255,255,255,.78)",
            fontSize: 16,
            maxWidth: 520,
            lineHeight: 1.7,
            margin: 0,
          }}
        >
          Every order is made by hand, themed to your celebration, and ready exactly when you need it — from a single strawberry bouquet to a full dessert table.
        </p>
      ),
    },
    {
      d: ".84s",
      el: (
        <div className="flex flex-wrap items-center justify-center asb-hero-actions" style={{ gap: 16, marginTop: 6 }}>
          <a href="/contact#inquiry-form" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
            <span className="asb-btn-shine" aria-hidden="true" />
            <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
          </a>
          <GoldButton light onClick={() => document.getElementById("treats")?.scrollIntoView({ behavior: "smooth" })}>
            See Our Treats
          </GoldButton>
        </div>
      ),
    },
    {
      d: ".97s",
      el: (
        <div className="flex flex-wrap items-center justify-center" style={{ gap: 10 }}>
          {(["500+ Orders", "5★ Rated", "Houston, TX"] as const).map((label) => (
            <span
              key={label}
              className="font-sans"
              style={{
                fontSize: 11,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,.6)",
                border: "1px solid rgba(255,255,255,.22)",
                borderRadius: 40,
                padding: "6px 16px",
              }}
            >
              {label}
            </span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <header aria-labelledby="hero-title" style={{ position: "relative", height: "100vh", minHeight: 640, overflow: "hidden" }}>
      <div className="hero-zoom" style={{ position: "absolute", inset: 0 }}>
        <ImageTile
          id={IMG.hero}
          label="Custom chocolate-covered strawberries with roses — AbiSugarBliss Houston TX"
          className="asb-lcp-tile"
          w={1700}
          position="center"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(160deg, rgba(43,26,26,.52) 0%, rgba(43,26,26,.18) 55%, #FDF0F0 100%)",
        }}
      ></div>
      <div style={{ position: "relative", zIndex: 2, height: "100%" }} className="asb-hero-content flex flex-col items-center justify-center text-center px-6">
        <div className="flex flex-col items-center" style={{ gap: 20 }}>
          {items.map((it, i) => (
            <div key={i} className={`fade-up ${it.lcp ? "asb-lcp-content" : ""}`.trim()} style={{ animationDelay: it.d }}>
              {it.el}
            </div>
          ))}
        </div>
        <button
          onClick={() => document.getElementById("treats")?.scrollIntoView({ behavior: "smooth" })}
          className="bounce-down fade-up"
          style={{
            position: "absolute",
            bottom: 30,
            color: "rgba(255,255,255,.8)",
            fontSize: 30,
            background: "none",
            border: "none",
            cursor: "pointer",
            animationDelay: "1.1s",
            lineHeight: 1,
          }}
          aria-label="Scroll"
        >
          ⌄
        </button>
      </div>
    </header>
  );
}
