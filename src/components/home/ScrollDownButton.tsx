"use client";

import { MotionConfig, motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { SlidingText } from "@/components/ui/SlidingText";

export function ScrollDownButton({ compact = false }: { compact?: boolean }) {
  const handleClick = () => {
    const target =
      document.getElementById("partners") ??
      document.querySelector('[data-section="partners"]');
    if (!target) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={handleClick}
        className="group inline-flex cursor-pointer items-center rounded-[var(--radius-xl)] text-ice-white transition-[opacity,border-radius] duration-300 hover:rounded-[8px] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`inline-flex items-center ${compact ? "gap-sp-6" : "gap-sp-8"}`}
        >
          <SlidingText
            text="Scroll Down"
            direction="down"
            className={`${compact ? "type-t3" : "type-h6"} whitespace-nowrap`}
          />
          <span className="inline-flex">
            <Icon name="mouse" size={compact ? 16 : 22} />
          </span>
        </motion.span>
      </button>
    </MotionConfig>
  );
}
