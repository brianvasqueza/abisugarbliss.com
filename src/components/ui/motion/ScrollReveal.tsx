"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const revealTargets = () => Array.from(document.querySelectorAll<HTMLElement>(".animate-on-scroll"));
    let observer: IntersectionObserver | undefined;
    let frame = 0;

    const observe = () => {
      const targets = revealTargets();

      if (!("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("is-visible"));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
              const el = entry.target as HTMLElement;
              setTimeout(() => { el.style.willChange = "auto"; }, 800);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
      );

      targets.forEach((el) => {
        if (!el.classList.contains("is-visible")) observer?.observe(el);
      });
    };

    frame = window.requestAnimationFrame(observe);

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
