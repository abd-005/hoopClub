"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export function FooterAnimator({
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
      const cols = root.querySelectorAll("[data-footer-reveal]");
      if (cols.length) {
        gsap.from(cols, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 88%", once: true },
        });
      }

      const wordmark = root.querySelector("[data-footer-wordmark]");
      if (wordmark) {
        gsap.from(wordmark, {
          y: 26,
          opacity: 0,
          duration: 1.0,
          delay: 0.14,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        });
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
