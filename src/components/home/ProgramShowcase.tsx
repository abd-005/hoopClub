"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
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
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 4000;

export type ProgramSlide = {
  id: string;
  title: string;
  age: string;
  description: string;
  rating: string;
  ratingLabel: string;
  href: string;
  image: string;
  mobileImage?: string;
  initialSlotFit?: "cover" | "fill";
};

type ProgramShowcaseProps = {
  header: ReactNode;
  slides: ProgramSlide[];
  cta: { label: string; href: string };
};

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

function SlideButtons({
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
        aria-label="Previous program"
        onClick={onPrev}
        className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-champion-blue active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none lg:size-[40px]"
      >
        <ChevronSvg direction="left" />
      </button>
      <button
        type="button"
        aria-label="Next program"
        onClick={onNext}
        className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-electric-orange active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none lg:size-[40px]"
      >
        <ChevronSvg direction="right" />
      </button>
    </div>
  );
}

export function ProgramShowcase({ header, slides, cta }: ProgramShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef<1 | -1>(1);
  const shouldAnimateSlideRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = slides.length;
  const active = slides[activeIndex];

  // Cyclic 5-slot mapping so activeIndex === 0 matches Figma layout verbatim:
  // [leftTop: idx 3, leftBottom: idx 4, center: idx 0, rightTop: idx 1, rightBottom: idx 2]
  const leftTopIndex = (activeIndex + count - 2) % count;
  const leftBottomIndex = (activeIndex + count - 1) % count;
  const rightTopIndex = (activeIndex + 1) % count;
  const rightBottomIndex = (activeIndex + 2) % count;

  const leftTop = slides[leftTopIndex];
  const leftBottom = slides[leftBottomIndex];
  const rightTop = slides[rightTopIndex];
  const rightBottom = slides[rightBottomIndex];

  const selectIndex = useCallback(
    (nextIndex: number, dir: 1 | -1, announce = true) => {
      const normalized = ((nextIndex % count) + count) % count;
      directionRef.current = dir;
      shouldAnimateSlideRef.current = true;
      setActiveIndex((current) => {
        if (normalized === current) return current;
        return normalized;
      });
      if (announce) {
        setStatusMessage(`Program ${normalized + 1} of ${count}: ${slides[normalized].title}`);
        setInteractionTick((t) => t + 1);
      }
    },
    [count, slides],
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

  // Track viewport visibility so auto-advance runs while the section is on screen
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

  // Automated marquee-style slide rotation every few seconds (respects reduced motion, hover, focus, tab visibility)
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

  // Scroll-in entrance animation (skipped under prefers-reduced-motion)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const labelEl = root.querySelector("[data-program-header-item]");
      if (labelEl) {
        gsap.from(labelEl, {
          y: 14,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: root,
            start: "top 86%",
            once: true,
          },
        });
      }

      const titleEl = root.querySelector("[data-program-title]");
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
          scrollTrigger: {
            trigger: root,
            start: "top 86%",
            once: true,
          },
        });
      }

      const descEl = root.querySelector("[data-program-desc]");
      if (descEl) {
        gsap.from(descEl, {
          y: 16,
          opacity: 0,
          filter: "blur(6px)",
          clipPath: "inset(0 0 100% 0)",
          duration: 1.0,
          delay: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity,filter,clipPath",
          scrollTrigger: {
            trigger: root,
            start: "top 86%",
            once: true,
          },
        });
      }

      const revealItems = root.querySelectorAll("[data-program-reveal]");
      if (revealItems.length) {
        gsap.from(revealItems, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          delay: 0.12,
          stagger: 0.07,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: root,
            start: "top 82%",
            once: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // Directional slide transition when programs advance (auto or manual)
  useEffect(() => {
    if (!shouldAnimateSlideRef.current) return;
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dir = directionRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-program-stage]",
        { x: dir * 32, scale: 0.97, opacity: 0.35 },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
      gsap.fromTo(
        "[data-program-side]",
        { x: dir * 24, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
      gsap.fromTo(
        "[data-program-meta]",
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

  const isInitial = activeIndex === 0;
  const fitClass = (slide: ProgramSlide, initialOverride?: "cover" | "fill") => {
    if (isInitial && initialOverride) {
      return initialOverride === "fill" ? "object-fill" : "object-cover";
    }
    return slide.initialSlotFit === "fill" && isInitial ? "object-fill" : "object-cover object-top";
  };

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Training programs showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="flex flex-col gap-sp-32 overflow-hidden rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:gap-sp-64 lg:rounded-[var(--radius-l)] lg:px-sp-48 lg:pb-sp-48 lg:pt-[40px]"
    >
      {header}

      {/* Mobile */}
      <div
        className="flex flex-col gap-sp-16 lg:hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Link
          href={active.href}
          aria-label={`View ${active.title} details`}
          data-program-reveal=""
          data-program-stage=""
          className="group relative block h-[340px] w-full overflow-hidden rounded-[var(--radius-m)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
        >
          <Image
            src={active.mobileImage ?? active.image}
            alt={active.title}
            fill
            sizes="(max-width: 1023px) 342px, 0px"
            className={`${isInitial ? "object-fill" : "object-cover object-top"} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
          />
        </Link>

        <div data-program-reveal="" className="flex flex-col gap-sp-8">
          <h3 data-program-meta="" className="type-h5 text-jet-black">
            {active.title}
          </h3>
          <div data-program-meta="" className="flex items-center gap-sp-12">
            <Icon name="users" size={16} />
            <p className="type-t3 text-jet-black">{active.age}</p>
          </div>
          <p data-program-meta="" className="type-t3 text-carbon-gray">
            {active.description}
          </p>
        </div>

        <div data-program-reveal="" className="mt-sp-16 flex items-center justify-between">
          <Button variant="secondary" href={cta.href}>
            {cta.label}
          </Button>
          <SlideButtons onPrev={handlePrev} onNext={handleNext} />
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden gap-sp-24 lg:flex">
        {/* Left column */}
        <div className="flex flex-1 flex-col justify-between gap-sp-24">
          <div className="flex gap-sp-24">
            <button
              type="button"
              onClick={() => selectIndex(leftTopIndex, -1)}
              aria-label={`Select ${leftTop.title}`}
              data-program-reveal=""
              data-program-side=""
              className="group relative h-[260px] flex-1 cursor-pointer overflow-hidden rounded-[var(--radius-l)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <Image
                src={leftTop.image}
                alt={leftTop.title}
                fill
                sizes="20vw"
                className={`${fitClass(leftTop, "cover")} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
            </button>

            <button
              type="button"
              onClick={() => selectIndex(leftBottomIndex, -1)}
              aria-label={`Select ${leftBottom.title}`}
              data-program-reveal=""
              data-program-side=""
              className="group relative h-[260px] flex-1 cursor-pointer overflow-hidden rounded-[var(--radius-l)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <Image
                src={leftBottom.image}
                alt={leftBottom.title}
                fill
                sizes="20vw"
                className={`${fitClass(leftBottom, "fill")} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
            </button>
          </div>

          <div data-program-reveal="" className="flex flex-col gap-sp-24">
            <div data-program-meta="" className="flex flex-col gap-sp-4">
              <div className="flex items-center gap-sp-12">
                <Icon name="star" size={24} className="text-electric-orange" />
                <p className="type-h5 text-jet-black">{active.rating}</p>
              </div>
              <p className="type-t3 text-carbon-gray">{active.ratingLabel}</p>
            </div>

            <div className="flex items-center justify-between gap-sp-16">
              <Button variant="secondary" href={cta.href}>
                {cta.label}
              </Button>
              <SlideButtons onPrev={handlePrev} onNext={handleNext} />
            </div>
          </div>
        </div>

        {/* Center featured photo */}
        <Link
          href={active.href}
          aria-label={`View ${active.title} details`}
          data-program-reveal=""
          data-program-stage=""
          className="group relative h-[460px] flex-1 overflow-hidden rounded-[var(--radius-l)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
        >
          <Image
            src={active.image}
            alt={active.title}
            fill
            sizes="33vw"
            className={`${fitClass(active, "fill")} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
          />
        </Link>

        {/* Right column */}
        <div className="flex flex-1 flex-col justify-between gap-sp-24">
          <div data-program-reveal="" className="flex flex-col gap-sp-12">
            <h3 data-program-meta="" className="type-h5 text-jet-black">
              {active.title}
            </h3>
            <div data-program-meta="" className="flex items-center gap-sp-12">
              <Icon name="users" size={20} />
              <p className="type-t3 text-jet-black">{active.age}</p>
            </div>
            <p data-program-meta="" className="type-t3 text-carbon-gray">
              {active.description}
            </p>
          </div>

          <div className="flex gap-sp-24">
            <button
              type="button"
              onClick={() => selectIndex(rightTopIndex, 1)}
              aria-label={`Select ${rightTop.title}`}
              data-program-reveal=""
              data-program-side=""
              className="group relative h-[260px] flex-1 cursor-pointer overflow-hidden rounded-[var(--radius-l)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <Image
                src={rightTop.image}
                alt={rightTop.title}
                fill
                sizes="20vw"
                className={`${fitClass(rightTop, "fill")} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
            </button>

            <button
              type="button"
              onClick={() => selectIndex(rightBottomIndex, 1)}
              aria-label={`Select ${rightBottom.title}`}
              data-program-reveal=""
              data-program-side=""
              className="group relative h-[260px] flex-1 cursor-pointer overflow-hidden rounded-[var(--radius-l)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <Image
                src={rightBottom.image}
                alt={rightBottom.title}
                fill
                sizes="20vw"
                className={`${fitClass(rightBottom, "cover")} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
