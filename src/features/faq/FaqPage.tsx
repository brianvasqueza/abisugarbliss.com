"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import AnimateOnScroll from "@/components/ui/Animation";
import SectionHead from "@/components/ui/SectionHead";
import { faqs } from "@/features/faq/data/faqs";

export default function FaqPage() {
  useScrollReveal();

  return (
    <div>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Questions & Answers"
          title="FAQ"
          sub="Everything you need to know — from how to order to what to expect when your treats arrive."
          script={false}
        />

        <section style={{ background: "var(--bg)", padding: "90px 0 100px", position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 20% 15%, rgba(242,196,196,.4) 0%, transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(242,196,196,.25) 0%, transparent 55%)",
              pointerEvents: "none",
            }}
          />
          <div className="mx-auto px-6" style={{ maxWidth: 1060, position: "relative" }}>
            <SectionHead eyebrow="Cómo Ordenar · Your Questions">
              <span
                className="font-serif"
                style={{ fontStyle: "italic", fontSize: "clamp(30px,4vw,46px)", color: "var(--dark)" }}
              >
                Common Questions
              </span>
            </SectionHead>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 20,
              }}
              className="asb-steps"
            >
              {faqs.map((item, i) => (
                <article
                  key={item.q}
                  className="animate-on-scroll flex flex-col"
                  style={{
                    background: "rgba(255,255,255,.65)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(201,150,106,.2)",
                    borderRadius: 20,
                    padding: "32px 28px",
                    gap: 12,
                    transitionDelay: `${(i % 4) * 0.08}s`,
                    boxShadow: "0 8px 48px rgba(180,80,80,.07)",
                  }}
                >
                  <h3
                    className="font-serif"
                    style={{ margin: 0, color: "var(--dark)", fontSize: 20, lineHeight: 1.3 }}
                  >
                    {item.q}
                  </h3>
                  <p
                    className="font-sans"
                    style={{
                      fontWeight: 300,
                      color: "var(--text)",
                      fontSize: 14.5,
                      lineHeight: 1.72,
                      margin: 0,
                    }}
                  >
                    {item.a}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Still have questions */}
        <section style={{ background: "var(--dark)", padding: "80px 0", position: "relative", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 50% 50%, rgba(201,150,106,.07) 0%, transparent 65%)",
            }}
          />
          <AnimateOnScroll
            className="mx-auto px-6 flex flex-col items-center text-center"
            style={{ maxWidth: 580, position: "relative", gap: 16 }}
          >
            <h2
              className="font-script"
              style={{ color: "var(--gold)", fontSize: "clamp(40px,6vw,60px)", margin: 0, lineHeight: 1 }}
            >
              Still Have Questions?
            </h2>
            <p
              className="font-serif"
              style={{
                fontStyle: "italic",
                color: "rgba(255,255,255,.72)",
                fontSize: 17,
                maxWidth: 420,
                margin: 0,
                lineHeight: 1.65,
              }}
            >
              Just reach out. We&apos;re real people and we love helping you figure out what&apos;s right for your occasion.
            </p>
            <div className="flex flex-wrap items-center justify-center" style={{ gap: 14, marginTop: 8 }}>
              <a
                href="/contact"
                className="asb-btn asb-btn-filled"
                style={{ textDecoration: "none" }}
              >
                <span className="asb-btn-shine" aria-hidden="true" />
                <span style={{ position: "relative", zIndex: 1 }}>Contact Us →</span>
              </a>
              <a
                href="/order"
                className="asb-btn asb-btn-light"
                style={{ textDecoration: "none" }}
              >
                How to Order
              </a>
            </div>
          </AnimateOnScroll>
        </section>
      </main>
      <Footer />
    </div>
  );
}
