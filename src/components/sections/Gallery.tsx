import ImageTile from "@/components/ui/ImageTile";
import AnimateOnScroll from "@/components/ui/Animation";
import SectionHead from "@/components/ui/SectionHead";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" style={{ position: "relative", background: "var(--bg)", padding: "100px 0" }}>
      <div className="mx-auto px-6" style={{ maxWidth: 1180, position: "relative" }}>
        <SectionHead headingId="gallery-title" eyebrow="@abisugarbliss">
          <span className="font-script" style={{ fontSize: "clamp(48px,7vw,68px)", color: "var(--gold)" }}>
            Sweet Moments
          </span>
        </SectionHead>
        <AnimateOnScroll className="asb-masonry">
          {galleryImages.map((im, i) => (
            <ImageTile key={i} id={im.id} label={im.label} style={{ height: im.height }} />
          ))}
        </AnimateOnScroll>
        <AnimateOnScroll className="text-center" style={{ marginTop: 40 }}>
          <a
            href="https://instagram.com/abisugarbliss"
            target="_blank"
            rel="noopener"
            className="font-sans"
            style={{ color: "var(--gold)", fontWeight: 500, fontSize: 15, letterSpacing: ".04em", textDecoration: "none" }}
          >
            Follow us on Instagram for new drops ✦ @abisugarbliss
          </a>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
