"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

type RevealTextProps = {
  children: ReactNode;
  className?: string;
  trigger?: "mount" | "scroll";
  delay?: number;
};

export function RevealText({
  children,
  className = "",
  trigger = "scroll",
  delay = 0.15,
}: RevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el, {
        y: 18,
        opacity: 0,
        filter: "blur(8px)",
        clipPath: "inset(0 0 100% 0)",
        duration: 1.15,
        delay,
        ease: "power3.out",
        force3D: true,
        clearProps: "transform,opacity,filter,clipPath",
        ...(trigger === "scroll"
          ? {
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          : {}),
      });
    });

    return () => mm.revert();
  }, [delay, trigger]);

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
