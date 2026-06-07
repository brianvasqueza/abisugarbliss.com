"use client";

import SectionHead from "@/components/ui/SectionHead";
import { EventCard } from "@/components/ui/cards";
import { GoldButton } from "@/components/ui";
import { eventServices } from "@/features/home/data/content";

export default function Portfolio() {
  return (
    <section id="events" aria-labelledby="portfolio-title" style={{ position: "relative", background: "var(--dark)", padding: "100px 0", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 85% 15%, rgba(242,196,196,.07) 0%, transparent 55%)" }}></div>
      <div className="mx-auto px-6" style={{ maxWidth: 1200, position: "relative" }}>
        <SectionHead headingId="portfolio-title" eyebrow="Celebraciones · Celebrations" light>
          <span className="font-serif" style={{ fontStyle: "italic", color: "#fff", fontSize: "clamp(34px,5vw,54px)" }}>
            We Treat Every Occasion
          </span>
        </SectionHead>
        <div className="asb-events-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {eventServices.map((c, i) => (
            <EventCard
              key={c.name}
              icon={c.icon}
              name={c.name}
              description={c.description}
              delay={`${i * 0.05}s`}
            />
          ))}
        </div>
        <div className="animate-on-scroll flex justify-center" style={{ marginTop: 48 }}>
          <GoldButton light onClick={() => document.getElementById("order")?.scrollIntoView({ behavior: "smooth" })}>
            Plan Your Event
          </GoldButton>
        </div>
      </div>
    </section>
  );
}
