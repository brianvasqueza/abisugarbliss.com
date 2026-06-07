"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import ImageTile from "@/components/ui/ImageTile";
import AnimateOnScroll from "@/components/ui/Animation";
import { galleryImages } from "@/features/home/data/gallery";
import { IMG } from "@/data/images";
import type { GalleryImage } from "@/types/content";

const extraImages: readonly GalleryImage[] = [
  { id: IMG.oreosVariety,      label: "Oreos & Pretzels — Tray Display",  height: 290 },
  { id: IMG.strawberriesDark,  label: "Dark Chocolate Strawberries",       height: 270 },
] as const;

const allImages = [...galleryImages, ...extraImages] as const;

export default function GalleryPage() {
  useScrollReveal();

  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="@abisugarbliss · Real Orders · Real Clients"
          title="Sweet Moments"
          sub="Every photo here is a real order — designed for a real birthday, a real quinceañera, a real person who wanted something special."
        />

        <section style={{ background: "var(--bg)", padding: "80px 0 100px", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 15% 10%, rgba(242,196,196,.38) 0%, transparent 55%), radial-gradient(ellipse at 88% 80%, rgba(242,196,196,.25) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1200, position: "relative" }}>
            <AnimateOnScroll className="asb-masonry">
              {allImages.map((im, i) => (
                <ImageTile key={i} id={im.id} label={im.label} style={{ height: im.height }} />
              ))}
            </AnimateOnScroll>
            <AnimateOnScroll className="text-center" style={{ marginTop: 56 }}>
              <p
                className="font-serif"
                style={{
                  fontStyle: "italic",
                  color: "var(--muted)",
                  fontSize: 16,
                  marginBottom: 20,
                }}
              >
                There are hundreds more on Instagram — every one of them a real order.
              </p>
              <a
                href="https://instagram.com/abisugarbliss"
                target="_blank"
                rel="noopener"
                className="asb-btn asb-btn-outline"
                style={{ display: "inline-block", textDecoration: "none" }}
              >
                Follow @abisugarbliss ✦
              </a>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Instagram CTA strip */}
        <section style={{ background: "var(--dark)", padding: "72px 0", position: "relative", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 50%, rgba(201,150,106,.07) 0%, transparent 65%)",
            }}
          />
          <AnimateOnScroll
            className="mx-auto px-6 flex flex-col items-center text-center"
            style={{ maxWidth: 600, position: "relative", gap: 16 }}
          >
            <h2
              className="font-script"
              style={{ color: "var(--gold)", fontSize: "clamp(40px,6vw,60px)", margin: 0, lineHeight: 1 }}
            >
              Want Treats Like These?
            </h2>
            <p
              className="font-serif"
              style={{
                fontStyle: "italic",
                color: "rgba(255,255,255,.72)",
                fontSize: 17,
                maxWidth: 440,
                margin: 0,
                lineHeight: 1.65,
              }}
            >
              Everything you saw in the gallery was made from scratch for someone&apos;s celebration.
              Let&apos;s do the same for yours.
            </p>
            <div className="flex flex-wrap items-center justify-center" style={{ gap: 14, marginTop: 10 }}>
              <a
                href="/contact"
                className="asb-btn asb-btn-filled"
                style={{ textDecoration: "none" }}
              >
                <span className="asb-btn-shine" aria-hidden="true" />
                <span style={{ position: "relative", zIndex: 1 }}>Start Your Order →</span>
              </a>
              <a
                href="/order"
                className="asb-btn asb-btn-light"
                style={{ textDecoration: "none" }}
              >
                How It Works
              </a>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </div>
  );
}
