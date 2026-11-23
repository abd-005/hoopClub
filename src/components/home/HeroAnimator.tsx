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
      const ballParallax = root.querySelector("[data-hero-ball]");
      const ballInner = root.querySelector("[data-hero-ball-inner]");
      const heading = root.querySelector("[data-hero-heading]");
      const card = root.querySelector("[data-hero-card]");
      const copy = root.querySelector("[data-hero-copy]");
      const scrollHint = root.querySelector("[data-hero-scroll]");

      const tl = gsap.timeline({ defaults: { ease: "expo.out", force3D: true } });

      if (bg.length) {
        tl.from(
          bg,
          {
            scale: 1.05,
            opacity: 0.85,
            duration: 1.4,
            clearProps: "transform,opacity",
          },
          0,
        );
      }

      if (heading) {
        tl.from(
          heading,
          {
            y: 32,
            opacity: 0,
            duration: 1.25,
            clearProps: "transform,opacity",
          },
          0.12,
        );
      }

      if (ballInner) {
        tl.from(
          ballInner,
          {
            scale: 1.05,
            y: 36,
            opacity: 0,
            duration: 1.35,
            clearProps: "transform,opacity",
          },
          0.18,
        );
      }

      // Separate outer container for scroll parallax so scrollY=0 ALWAYS keeps exact y:0 initial state.
      if (ballParallax) {
        gsap.fromTo(
          ballParallax,
          { y: 0 },
          {
            y: -28,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 1.1,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (card) {
        tl.from(
          card,
          {
            y: 24,
            opacity: 0,
            duration: 1.05,
            clearProps: "transform,opacity",
          },
          0.32,
        );
      }

      if (copy) {
        tl.from(
          copy,
          {
            y: 24,
            opacity: 0,
            duration: 1.05,
            clearProps: "transform,opacity",
          },
          0.4,
        );
      }

      if (scrollHint) {
        tl.from(
          scrollHint,
          {
            y: 14,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform,opacity",
          },
          0.55,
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
