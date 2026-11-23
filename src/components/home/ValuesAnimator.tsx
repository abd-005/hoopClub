"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export function ValuesAnimator({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = root.querySelectorAll("[data-value-card]");
      if (cards.length) {
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: root,
            start: "top 84%",
            once: true,
          },
        });
      }

      const wave = root.querySelector("[data-growth-wave]");
      if (wave) {
        gsap.from(wave, {
          clipPath: "inset(0 100% 0 0)",
          duration: 1.25,
          delay: 0.2,
          ease: "expo.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            once: true,
          },
        });
      }

      const statEl = root.querySelector<HTMLElement>("[data-growth-stat]");
      if (statEl) {
        const finalText = statEl.textContent?.trim() ?? "87%";
        const targetNum = parseInt(finalText, 10);
        if (!Number.isNaN(targetNum)) {
          const counter = { val: 0 };
          gsap.to(counter, {
            val: targetNum,
            duration: 1.25,
            delay: 0.15,
            ease: "expo.out",
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              once: true,
            },
            onUpdate: () => {
              statEl.textContent = `${Math.round(counter.val)}%`;
            },
            onComplete: () => {
              statEl.textContent = finalText;
            },
          });
        }
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
