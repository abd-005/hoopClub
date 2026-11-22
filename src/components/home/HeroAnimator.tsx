"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export function HeroAnimator({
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
      const bg = root.querySelectorAll("[data-hero-bg]");
      const ball = root.querySelector("[data-hero-ball]");
      const heading = root.querySelector("[data-hero-heading]");
      const card = root.querySelector("[data-hero-card]");
      const copy = root.querySelector("[data-hero-copy]");
      const scrollHint = root.querySelector("[data-hero-scroll]");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (bg.length) {
        tl.from(
          bg,
          {
            scale: 1.04,
            opacity: 0.85,
            duration: 0.8,
            clearProps: "transform,opacity",
          },
          0,
        );
      }

      if (heading) {
        tl.from(
          heading,
          {
            y: 28,
            opacity: 0,
            duration: 0.8,
            clearProps: "transform,opacity",
          },
          0.08,
        );
      }

      if (ball) {
        tl.from(
          ball,
          {
            scale: 1.04,
            y: 28,
            opacity: 0,
            duration: 0.85,
            clearProps: "transform,opacity",
          },
          0.12,
        );

        gsap.to(ball, {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (card) {
        tl.from(
          card,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            clearProps: "transform,opacity",
          },
          0.22,
        );
      }

      if (copy) {
        tl.from(
          copy,
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
            clearProps: "transform,opacity",
          },
          0.28,
        );
      }

      if (scrollHint) {
        tl.from(
          scrollHint,
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            clearProps: "transform,opacity",
          },
          0.38,
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} data-section="hero" className={className}>
      {children}
    </div>
  );
}
