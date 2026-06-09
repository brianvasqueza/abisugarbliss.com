"use client";

import ImageTile from "@/components/ui/ImageTile";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import { FeatureList } from "@/components/ui/lists";
import { Eyebrow, GoldButton } from "@/components/ui";
import { IMG } from "@/data/images";
import { giftBoxContent } from "@/features/home/data/content";

export default function GiftBoxes() {
  return (
    <section id="gift-boxes" aria-labelledby="gift-boxes-title" style={{ position: "relative", background: "var(--bg-alt)", padding: "100px 0", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 80% 30%, rgba(242,196,196,.4) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      ></div>
      <div
        className="mx-auto px-6 grid items-center asb-gift-grid"
        style={{ maxWidth: 1180, position: "relative", gap: 60, gridTemplateColumns: "1fr 1fr" }}
      >
        <AnimateOnScroll
          className="asb-gift-img"
          style={{ borderRadius: 12, overflow: "hidden", border: "2px solid rgba(201,150,106,.3)", aspectRatio: "4/5" }}
        >
          <ImageTile id={IMG.giftBoxPackaged} label={giftBoxContent.imageLabel} sizes="(max-width: 768px) 100vw, 50vw" style={{ width: "100%", height: "100%" }} />
        </AnimateOnScroll>
        <AnimateOnScroll className="flex flex-col" style={{ gap: 20 }}>
          <Eyebrow>{giftBoxContent.eyebrow}</Eyebrow>
          <h2 id="gift-boxes-title" style={{ margin: 0, lineHeight: 1.05 }}>
            <span className="font-serif" style={{ fontSize: "clamp(34px,4.5vw,50px)", color: "var(--dark)" }}>
              {giftBoxContent.titleLineOne}
            </span>
            <br />
            <span className="font-script" style={{ fontSize: "clamp(40px,5.5vw,58px)", color: "var(--gold)" }}>
              {giftBoxContent.titleLineTwo}
            </span>
          </h2>
          <p className="font-sans" style={{ fontWeight: 300, color: "var(--text)", fontSize: 16, lineHeight: 1.75, margin: 0 }}>
            {giftBoxContent.description}
          </p>
          <p className="font-sans" style={{ fontWeight: 300, fontStyle: "italic", color: "var(--muted)", fontSize: 14, margin: 0 }}>
            {giftBoxContent.spanishDescription}
          </p>
          <FeatureList items={giftBoxContent.features} />
          <div style={{ marginTop: 10 }}>
            <GoldButton onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}>{giftBoxContent.buttonText}</GoldButton>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
