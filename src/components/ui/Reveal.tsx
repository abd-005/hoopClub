"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerSelector?: string;
  stagger?: number;
  y?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  staggerSelector,
  stagger = 0.1,
  y = 24,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = staggerSelector ? el.querySelectorAll(staggerSelector) : el;
      const list = staggerSelector ? Array.from(targets as NodeListOf<Element>) : [el];
      if (list.length === 0) return;

      gsap.from(list, {
        y,
        opacity: 0,
        duration: 0.95,
        delay,
        stagger: staggerSelector ? stagger : 0,
        ease: "expo.out",
        force3D: true,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [delay, stagger, staggerSelector, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
