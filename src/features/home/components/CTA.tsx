import ImageTile from "@/components/ui/ImageTile";
import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import { CtaCard } from "@/components/ui/cards";
import { Ornament } from "@/components/ui";
import { IMG } from "@/data/images";
import { orderCtaContent } from "@/features/home/data/content";

export default function CTA() {
  return (
    <section id="order" aria-labelledby="order-title" style={{ position: "relative", padding: "110px 0", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <ImageTile id={IMG.flatlay} label={orderCtaContent.imageLabel} w={1700} sizes="100vw" style={{ width: "100%", height: "100%" }} />
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "rgba(43,26,26,.74)" }}></div>
      <div className="mx-auto px-6 text-center flex flex-col items-center" style={{ maxWidth: 1080, position: "relative", zIndex: 2, gap: 18 }}>
        <span className="float-glow animate-on-scroll" style={{ fontSize: 40 }}>
          {orderCtaContent.icon}
        </span>
        <h2
          id="order-title"
          className="font-script animate-on-scroll"
          style={{
            margin: 0,
            color: "#fff",
            fontSize: "clamp(54px,9vw,84px)",
            lineHeight: 1,
            textShadow: "0 2px 24px rgba(201,150,106,.4)",
          }}
        >
          {orderCtaContent.title}
        </h2>
        <p className="font-serif animate-on-scroll" style={{ fontStyle: "italic", color: "rgba(255,255,255,.82)", fontSize: "clamp(17px,2.4vw,20px)", margin: 0, maxWidth: 560 }}>
          {orderCtaContent.subtitle}
        </p>
        <p className="font-sans animate-on-scroll" style={{ fontWeight: 300, color: "rgba(255,255,255,.5)", fontSize: 14, margin: 0 }}>
          {orderCtaContent.spanishSubtitle}
        </p>
        <AnimateOnScroll>
          <Ornament glyph="◆" light width={200} />
        </AnimateOnScroll>
        <div className="asb-cta-grid animate-on-scroll" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginTop: 18, width: "100%" }}>
          {orderCtaContent.cards.map((c) => (
            <CtaCard
              key={c.label}
              icon={c.icon}
              label={c.label}
              value={c.value}
              sub={c.sub}
              href={c.href}
              gold={c.gold}
            />
          ))}
        </div>
        <p className="font-sans animate-on-scroll" style={{ fontWeight: 300, color: "rgba(255,255,255,.45)", fontSize: 12, marginTop: 26, letterSpacing: ".03em" }}>
          {orderCtaContent.footerNote}
        </p>
      </div>
    </section>
  );
}
