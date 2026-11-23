"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeTestimonialsSection } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 5000;

function ChevronSvg({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-[12px]">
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

function HighlightPill({
  label,
  icon,
}: {
  label: string;
  icon: "user" | "handshake" | "statuette" | "prize";
}) {
  return (
    <span className="inline-flex min-w-0 flex-1 items-center justify-center gap-sp-6 rounded-[var(--radius-xl)] bg-ice-white/[0.12] px-sp-8 py-sp-6 text-[11px] font-medium text-ice-white ring-1 ring-inset ring-ice-white/40 backdrop-blur-md lg:gap-sp-8 lg:px-sp-12 lg:py-sp-8 lg:text-[14px]">
      <span className="inline-flex shrink-0 lg:hidden">
        <Icon name={icon} size={12} />
      </span>
      <span className="hidden shrink-0 lg:inline-flex">
        <Icon name={icon} size={16} />
      </span>
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}

export function Testimonials() {
  const {
    label,
    title,
    imageSrc,
    logoSrc,
    imageLabel,
    established,
    highlights,
    satisfaction,
    rating,
    ratingLabel,
    testimonials,
  } = homeTestimonialsSection;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const shouldAnimateQuoteRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = testimonials.length;
  const active = testimonials[activeIndex];

  const selectIndex = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % count) + count) % count;
      shouldAnimateQuoteRef.current = true;
      setActiveIndex(normalized);
      setInteractionTick((t) => t + 1);
    },
    [count],
  );

  const showPrevious = () => selectIndex(activeIndex - 1);
  const showNext = () => selectIndex(activeIndex + 1);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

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
      if (dx < 0) showNext();
      else showPrevious();
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle testimonials every 5s when visible (pauses on hover/focus/touch/hidden tab, static under reduced motion)
  useEffect(() => {
    if (isPaused || !isInView || count <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let timerId: number | undefined;

    const scheduleNext = () => {
      window.clearTimeout(timerId);
      if (document.hidden || motionQuery.matches) return;
      timerId = window.setTimeout(() => {
        shouldAnimateQuoteRef.current = true;
        setActiveIndex((current) => (current + 1) % count);
        scheduleNext();
      }, AUTO_ADVANCE_MS);
    };

    const onVisibilityChange = () => {
      if (document.hidden) window.clearTimeout(timerId);
      else scheduleNext();
    };

    const onMotionChange = () => {
      if (motionQuery.matches) window.clearTimeout(timerId);
      else scheduleNext();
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

  // Consistent GSAP scroll-in entrance animation
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const labelEl = root.querySelector("[data-testimonials-label]");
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

      const titleEl = root.querySelector("[data-testimonials-title]");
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

      const blocks = root.querySelectorAll("[data-testimonials-reveal]");
      if (blocks.length) {
        gsap.from(blocks, {
          y: 24,
          opacity: 0,
          duration: 0.9,
          delay: 0.12,
          stagger: 0.1,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // Smooth quote transition when testimonial changes
  useEffect(() => {
    if (!shouldAnimateQuoteRef.current) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const quoteEl = root.querySelector("[data-testimonial-quote]");
    if (!quoteEl) return;

    const tween = gsap.fromTo(
      quoteEl,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.48, ease: "power3.out", clearProps: "transform,opacity" },
    );

    return () => {
      tween.kill();
    };
  }, [activeIndex]);

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div
        ref={rootRef}
        data-section="testimonials"
        role="region"
        aria-roledescription="carousel"
        aria-label="Athlete testimonials"
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={handleBlur}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Section id="testimonials" className="bg-transparent">
          <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
            <div className="flex flex-col gap-sp-12">
              <div data-testimonials-label="" className="flex">
                <Label>{label}</Label>
              </div>
              <h2 data-testimonials-title="" className="type-h2 max-w-[900px] text-jet-black">
                {title}
              </h2>
            </div>

            <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-stretch lg:gap-sp-48">
              <div
                data-testimonials-reveal=""
                className="group relative flex h-[320px] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 lg:h-[444px] lg:w-[444px] lg:shrink-0 lg:rounded-[var(--radius-l)] lg:p-sp-24"
              >
                <Image
                  src={imageSrc}
                  alt="HoopClub basketball camp"
                  fill
                  sizes="(max-width: 1023px) 342px, 444px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/35"
                />

                <div className="relative flex w-full items-center gap-sp-24 text-[14px] font-medium text-ice-white lg:text-[16px]">
                  <span className="min-w-0 flex-1">{imageLabel}</span>
                  <Image
                    src={logoSrc}
                    alt=""
                    aria-hidden
                    width={16}
                    height={16}
                    unoptimized
                    className="h-[13px] w-[14px] shrink-0 lg:size-[16px]"
                  />
                  <span className="min-w-0 flex-1 text-right">{established}</span>
                </div>

                <div className="relative flex w-full flex-col gap-sp-8">
                  <div className="flex w-full items-center gap-sp-8">
                    <HighlightPill {...highlights[0]} />
                    <HighlightPill {...highlights[1]} />
                  </div>
                  <div className="flex w-full items-center gap-sp-8">
                    <HighlightPill {...highlights[2]} />
                    <HighlightPill label={satisfaction} icon="prize" />
                  </div>
                </div>
              </div>

              <div
                data-testimonials-reveal=""
                className="flex min-w-0 flex-1 flex-col gap-sp-16 lg:justify-between lg:gap-sp-24"
              >
                <div className="flex items-start justify-between gap-sp-16">
                  <div className="flex min-w-0 items-center gap-sp-16 lg:gap-sp-24">
                    <span className="type-h2 text-jet-black">{rating}</span>
                    <div className="flex min-w-0 flex-col gap-sp-4 lg:gap-sp-6">
                      <div className="flex items-center gap-sp-6 text-electric-orange">
                        {Array.from({ length: 5 }, (_, index) => (
                          <span key={`m-${index}`} className="inline-flex lg:hidden">
                            <Icon name="star" size={16} />
                          </span>
                        ))}
                        {Array.from({ length: 5 }, (_, index) => (
                          <span key={`d-${index}`} className="hidden lg:inline-flex">
                            <Icon name="star" size={20} />
                          </span>
                        ))}
                      </div>
                      <span className="whitespace-nowrap text-[12px] text-carbon-gray lg:text-[16px]">
                        {ratingLabel}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-champion-blue">
                    <span className="inline-flex lg:hidden">
                      <Icon name="quote" size={32} />
                    </span>
                    <span className="hidden lg:inline-flex">
                      <Icon name="quote" size={60} />
                    </span>
                  </div>
                </div>

                <blockquote
                  data-testimonial-quote=""
                  className="type-t1 text-jet-black lg:text-[32px] lg:leading-[1.4]"
                  aria-live="polite"
                >
                  {active.quote}
                </blockquote>

                <div className="hidden gap-sp-12 lg:grid lg:grid-cols-3 lg:gap-0">
                  {testimonials.map((testimonial, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={testimonial.name}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => selectIndex(index)}
                        className={`group flex cursor-pointer items-center gap-sp-16 border-t-2 border-dashed pt-sp-24 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black ${
                          isActive
                            ? "border-champion-blue"
                            : "border-jet-black/15 hover:border-champion-blue/60"
                        } ${index === 1 ? "lg:px-sp-12" : ""} ${
                          index === 2 ? "lg:pl-sp-12" : ""
                        }`}
                      >
                        <Image
                          src={testimonial.imageSrc}
                          alt=""
                          aria-hidden
                          width={60}
                          height={60}
                          className={`size-[60px] shrink-0 rounded-[var(--radius-s)] object-cover transition-all duration-300 ${
                            isActive
                              ? "grayscale-0"
                              : "grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100"
                          }`}
                        />
                        <span className="flex min-w-0 flex-col gap-sp-6">
                          <span className="type-h6 text-jet-black">{testimonial.name}</span>
                          <span className="type-t3 text-carbon-gray">{testimonial.role}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-sp-16 border-t border-dashed border-champion-blue pt-sp-16 lg:hidden">
                  <Image
                    src={active.imageSrc}
                    alt=""
                    aria-hidden
                    width={50}
                    height={50}
                    className="size-[50px] shrink-0 rounded-[var(--radius-s)] object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col gap-sp-4">
                    <span className="type-h6 text-jet-black">{active.name}</span>
                    <span className="text-[12px] text-carbon-gray">{active.role}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-sp-8">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={showPrevious}
                      className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-ice-white text-jet-black transition-[background-color,transform] duration-200 hover:bg-champion-blue active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                    >
                      <ChevronSvg direction="left" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={showNext}
                      className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[background-color,transform] duration-200 hover:bg-electric-orange active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                    >
                      <ChevronSvg direction="right" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </Container>
  );
}
