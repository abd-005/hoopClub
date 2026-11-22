"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

export function ScrollDownButton({ compact = false }: { compact?: boolean }) {
  const prefersReduced = useReducedMotion();

  const handleClick = () => {
    const target =
      document.getElementById("partners") ??
      document.querySelector('[data-section="partners"]');
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={prefersReduced ? undefined : { y: 3 }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group inline-flex cursor-pointer items-center rounded-[var(--radius-xl)] text-ice-white transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black ${
        compact ? "gap-sp-6" : "gap-sp-8"
      }`}
    >
      <span className={`${compact ? "type-t3" : "type-h6"} whitespace-nowrap`}>
        Scroll Down
      </span>
      <span className="inline-flex transition-transform duration-200 group-hover:translate-y-[2px]">
        <Icon name="mouse" size={compact ? 16 : 22} />
      </span>
    </motion.button>
  );
}
