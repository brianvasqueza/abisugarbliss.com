import AnimateOnScroll from "@/components/ui/motion/AnimateOnScroll";
import { PillList } from "@/components/ui/lists";
import { aboutCallout } from "@/features/home/data/content";

export default function About() {
  return (
    <section aria-labelledby="about-title" style={{ position: "relative", background: "var(--dark)", padding: "92px 0", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 75% 25%, rgba(242,196,196,.12) 0%, transparent 55%), radial-gradient(ellipse at 15% 80%, rgba(242,196,196,.08) 0%, transparent 50%)",
        }}
      ></div>
      <AnimateOnScroll
        className="mx-auto px-6 text-center flex flex-col items-center"
        style={{ maxWidth: 720, position: "relative", gap: 22 }}
      >
        <span className="float-glow" style={{ color: "var(--gold)", fontSize: 30 }}>
          ✦
        </span>
        <h2 id="about-title" className="font-script" style={{ margin: 0, color: "var(--gold)", fontSize: "clamp(46px,7vw,72px)", lineHeight: 1 }}>
          {aboutCallout.title}
        </h2>
        <p
          className="font-serif"
          style={{
            fontStyle: "italic",
            color: "rgba(255,255,255,.82)",
            fontSize: "clamp(18px,2.4vw,21px)",
            maxWidth: 600,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          {aboutCallout.description}
        </p>
        <p className="font-sans" style={{ fontWeight: 300, fontStyle: "italic", color: "rgba(255,255,255,.5)", fontSize: 14, margin: 0 }}>
          {aboutCallout.spanishDescription}
        </p>
        <PillList items={aboutCallout.pills} />
      </AnimateOnScroll>
    </section>
  );
}
