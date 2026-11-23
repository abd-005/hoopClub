"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Fragment, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type HeadingTag = "h1" | "h2" | "h3" | "p";

type SplitTitleProps = {
  text: string;
  as?: HeadingTag;
  className?: string;
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
};

export function SplitTitle({
  text,
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
  stagger = 0.065,
}: SplitTitleProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = el.querySelectorAll("[data-split-word]");
      if (!words.length) return;

      gsap.from(words, {
        yPercent: 115,
        rotateZ: 2.5,
        opacity: 0,
        duration: 1.05,
        delay,
        stagger,
        ease: "expo.out",
        force3D: true,
        transformOrigin: "0% 100%",
        clearProps: "transform,opacity",
        ...(trigger === "scroll"
          ? {
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          : {}),
      });
    });

    return () => mm.revert();
  }, [delay, stagger, trigger]);

  const words = text.split(" ");

  return (
    <Tag ref={rootRef} className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
            <span data-split-word="" className="inline-block will-change-transform">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
