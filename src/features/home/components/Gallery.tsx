import ImageTile from "@/components/ui/ImageTile";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import SectionHead from "@/components/ui/SectionHead";
import { galleryImages } from "@/features/home/data/gallery";

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" style={{ position: "relative", background: "var(--bg)", padding: "100px 0" }}>
      <div className="mx-auto px-6" style={{ maxWidth: 1180, position: "relative" }}>
        <SectionHead
          headingId="gallery-title"
          eyebrow="@abisugarbliss · Real Orders · Real Clients"
          sub="Every treat you see was custom-made for a Houston celebration."
        >
          <span className="font-script" style={{ fontSize: "clamp(48px,7vw,68px)", color: "var(--gold)" }}>
            Sweet Moments
          </span>
        </SectionHead>
        <AnimateOnScroll className="asb-masonry">
          {galleryImages.map((im, i) => (
            <ImageTile key={i} id={im.id} label={im.label} style={{ height: im.height }} />
          ))}
        </AnimateOnScroll>
        <AnimateOnScroll className="flex flex-col items-center text-center" style={{ marginTop: 44, gap: 14 }}>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: 12 }}>
            <a href="/contact" className="asb-btn asb-btn-filled" style={{ textDecoration: "none" }}>
              <span className="asb-btn-shine" aria-hidden="true" />
              <span style={{ position: "relative", zIndex: 1 }}>Order Yours →</span>
            </a>
            <a href="/gallery" className="asb-btn asb-btn-outline" style={{ textDecoration: "none" }}>
              See Full Gallery
            </a>
          </div>
          <a
            href="https://instagram.com/abisugarbliss"
            target="_blank"
            rel="noopener"
            className="font-sans"
            style={{ color: "var(--muted)", fontSize: 13, letterSpacing: ".04em", textDecoration: "none" }}
          >
            Hundreds more on Instagram · @abisugarbliss ✦
          </a>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
