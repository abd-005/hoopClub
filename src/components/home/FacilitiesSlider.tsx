"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import { FacilityCard, type FacilityCardData } from "@/components/cards/FacilityCard";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 4500;

function ChevronSvg({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-[12px] lg:size-[16px]"
    >
      <path
        d={direction === "left" ? "M10.5 13L5.5 8L10.5 3" : "M5.5 3L10.5 8L5.5 13"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FacilitySlideButtons({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center gap-sp-8 lg:gap-sp-12">
      <button
        type="button"
        aria-label="Previous facility"
        onClick={onPrev}
        className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-ice-white text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-champion-blue active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none lg:size-[40px]"
      >
        <ChevronSvg direction="left" />
      </button>
      <button
        type="button"
        aria-label="Next facility"
        onClick={onNext}
        className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-electric-orange active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none lg:size-[40px]"
      >
        <ChevronSvg direction="right" />
      </button>
    </div>
  );
}

type PreviewBinding = {
  facility: FacilityCardData;
  targetSlideIndex: number;
};

export function FacilitiesSlider({
  header,
  detailFacilities,
  previewBindings,
  description,
}: {
  header: ReactNode;
  detailFacilities: FacilityCardData[];
  previewBindings: PreviewBinding[];
  description: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef<1 | -1>(1);
  const shouldAnimateSlideRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = detailFacilities.length;
  const activeFacility = detailFacilities[activeIndex];

  const selectIndex = useCallback(
    (nextIndex: number, dir: 1 | -1, announce = true) => {
      const normalized = ((nextIndex % count) + count) % count;
      directionRef.current = dir;
      shouldAnimateSlideRef.current = true;
      setActiveIndex((current) => (normalized === current ? current : normalized));
      if (announce) {
        setStatusMessage(
          `Facility ${normalized + 1} of ${count}: ${detailFacilities[normalized].title}`,
        );
        setInteractionTick((t) => t + 1);
      }
    },
    [count, detailFacilities],
  );

  const handlePrev = () => selectIndex(activeIndex - 1, -1, true);
  const handleNext = () => selectIndex(activeIndex + 1, 1, true);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const handleFocus = () => setIsPaused(true);
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    setIsPaused(false);
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Track visibility so auto-carousel runs only when on screen
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.25 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Automated slide rotation every 4.5s (pauses on hover/focus/touch/hidden tab, static under reduced motion)
  useEffect(() => {
    if (isPaused || !isInView || count <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let timerId: number | undefined;

    const scheduleNext = () => {
      window.clearTimeout(timerId);
      if (document.hidden || motionQuery.matches) return;
      timerId = window.setTimeout(() => {
        directionRef.current = 1;
        shouldAnimateSlideRef.current = true;
        setActiveIndex((current) => (current + 1) % count);
        scheduleNext();
      }, AUTO_ADVANCE_MS);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timerId);
      } else {
        scheduleNext();
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        window.clearTimeout(timerId);
      } else {
        scheduleNext();
      }
    };

    scheduleNext();
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [count, isInView, isPaused, interactionTick]);

  // Scroll-in entrance animation (consistent with Hero / Values / Program)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const labelEl = root.querySelector("[data-facilities-label]");
      if (labelEl) {
        gsap.from(labelEl, {
          y: 14,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const titleEl = root.querySelector("[data-facilities-title]");
      if (titleEl) {
        gsap.from(titleEl, {
          y: 22,
          opacity: 0,
          filter: "blur(6px)",
          clipPath: "inset(0 0 100% 0)",
          duration: 0.95,
          delay: 0.06,
          ease: "expo.out",
          clearProps: "transform,opacity,filter,clipPath",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const descEl = root.querySelector("[data-facilities-desc]");
      if (descEl) {
        gsap.from(descEl, {
          y: 16,
          opacity: 0,
          filter: "blur(6px)",
          clipPath: "inset(0 0 100% 0)",
          duration: 1.0,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity,filter,clipPath",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }

      const cards = root.querySelectorAll("[data-facility-reveal]");
      if (cards.length) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          delay: 0.1,
          stagger: 0.09,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // Directional transition on slide change (auto or manual)
  useEffect(() => {
    if (!shouldAnimateSlideRef.current) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dir = directionRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-facility-media]",
        { x: dir * 24, scale: 0.97, opacity: 0.35 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
      gsap.fromTo(
        "[data-facility-meta]",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }, root);

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Training facilities showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="flex flex-col gap-sp-32 lg:gap-sp-48"
    >
      {header}

      {/* Mobile */}
      <div
        className="flex flex-col lg:hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div data-facility-reveal="">
          <FacilityCard facility={activeFacility} variant="detail" />
        </div>
        <div data-facility-reveal="" className="mt-sp-32 flex justify-center">
          <FacilitySlideButtons onPrev={handlePrev} onNext={handleNext} />
        </div>
      </div>

      {/* Desktop: exact 50/50 2-column grid (644px detail card + 24px gap + 644px right column) */}
      <div className="hidden gap-sp-24 lg:grid lg:grid-cols-2">
        <div data-facility-reveal="" className="min-w-0">
          <FacilityCard facility={activeFacility} variant="detail" />
        </div>

        <div className="flex min-w-0 flex-col justify-between gap-sp-24">
          <div className="grid grid-cols-2 gap-sp-24">
            {previewBindings.map(({ facility, targetSlideIndex }) => (
              <div key={facility.label} data-facility-reveal="" className="min-w-0">
                <FacilityCard
                  facility={facility}
                  variant="preview"
                  onSelect={() =>
                    selectIndex(
                      targetSlideIndex,
                      targetSlideIndex >= activeIndex ? 1 : -1,
                      true,
                    )
                  }
                />
              </div>
            ))}
          </div>

          <div className="flex items-end justify-between gap-sp-16 pb-[4px]">
            <p data-facilities-desc="" className="type-t3 w-[310px] text-carbon-gray">
              {description}
            </p>
            <FacilitySlideButtons onPrev={handlePrev} onNext={handleNext} />
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
