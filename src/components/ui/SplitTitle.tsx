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
  stagger = 0.028,
}: SplitTitleProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const chars = el.querySelectorAll("[data-split-char]");
      if (!chars.length) return;

      gsap.from(chars, {
        yPercent: 115,
        opacity: 0,
        filter: "blur(5px)",
        duration: 0.85,
        delay,
        stagger,
        ease: "expo.out",
        force3D: true,
        clearProps: "transform,opacity,filter",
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
    <Tag ref={rootRef} className={className} aria-label={text}>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span
            aria-hidden="true"
            className="-mb-[0.12em] inline-block overflow-hidden whitespace-nowrap pb-[0.12em] align-top"
          >
            {Array.from(word).map((char, charIndex) => (
              <span
                key={`${wordIndex}-${charIndex}`}
                data-split-char=""
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
