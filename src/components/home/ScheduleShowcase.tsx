"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { ScheduleMobile } from "@/components/home/ScheduleMobile";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { HomeScheduleDay } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

const LOCATION_ICON_DESKTOP = "/images/home/schedule/location-desktop.svg";
const AUTO_ADVANCE_MS = 4500;

function ScheduleMeta({ day, isActive }: { day: HomeScheduleDay; isActive: boolean }) {
  const textTone = isActive ? "text-carbon-gray" : "text-steel-gray";

  return (
    <div className="flex flex-wrap items-center gap-x-sp-24 gap-y-sp-8">
      <span className="inline-flex items-center gap-sp-8">
        <Image
          src={LOCATION_ICON_DESKTOP}
          alt=""
          width={18}
          height={18}
          className="size-[18px] shrink-0"
          aria-hidden
        />
        <span className={`type-t3 whitespace-nowrap transition-colors duration-200 ${textTone}`}>
          {day.location}
        </span>
      </span>
      {day.sessions.map((session) => (
        <span key={session.time} className="inline-flex items-center gap-sp-8">
          <Icon name="clock" size={18} className={`transition-colors duration-200 ${textTone}`} />
          <span className={`type-t3 whitespace-nowrap transition-colors duration-200 ${textTone}`}>
            {session.time}
          </span>
        </span>
      ))}
    </div>
  );
}

function SessionTitles({ day, isActive }: { day: HomeScheduleDay; isActive: boolean }) {
  return (
    <span className="flex flex-wrap items-center gap-x-sp-16 gap-y-sp-8">
      {day.sessions.map((session, index) => (
        <span key={session.title} className="flex flex-wrap items-center gap-x-sp-16 gap-y-sp-8">
          <span className="type-h6 whitespace-nowrap text-jet-black lg:text-[24px] lg:leading-[1.4]">
            {session.title}
          </span>
          {index < day.sessions.length - 1 && (
            <span
              aria-hidden="true"
              className={`inline-block size-[8px] rounded-full transition-colors duration-200 ${
                isActive ? "bg-ice-white" : "bg-champion-blue"
              }`}
            />
          )}
        </span>
      ))}
    </span>
  );
}

export function ScheduleShowcase({
  header,
  days,
  buttonLabel,
}: {
  header: ReactNode;
  days: HomeScheduleDay[];
  buttonLabel: string;
}) {
  const initialIndex = Math.max(
    0,
    days.findIndex((day) => day.highlighted),
  );
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const shouldAnimateActiveRef = useRef(false);

  const count = days.length;

  const selectDay = (index: number) => {
    if (index === activeIndex) return;
    shouldAnimateActiveRef.current = true;
    setActiveIndex(index);
    setInteractionTick((t) => t + 1);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  // Track viewport visibility for auto-spotlight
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

  // Automated desktop row spotlight cycle every 4.5s (pauses on hover/focus/hidden tab, static under reduced motion)
  useEffect(() => {
    if (isPaused || !isInView || count <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let timerId: number | undefined;

    const scheduleNext = () => {
      window.clearTimeout(timerId);
      if (document.hidden || motionQuery.matches) return;
      timerId = window.setTimeout(() => {
        shouldAnimateActiveRef.current = true;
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

  // Consistent scroll-in entrance animation
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const labelEl = root.querySelector("[data-schedule-label]");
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

      const titleEl = root.querySelector("[data-schedule-title]");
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

      const descEl = root.querySelector("[data-schedule-desc]");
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
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const rows = root.querySelectorAll("[data-schedule-row]");
      if (rows.length) {
        gsap.from(rows, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
          stagger: 0.07,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // Subtle floating image reveal when active desktop row changes
  useEffect(() => {
    if (!shouldAnimateActiveRef.current) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const activePhoto = root.querySelector<HTMLElement>(
      `[data-schedule-photo="${activeIndex}"]`,
    );
    if (!activePhoto) return;

    const tween = gsap.fromTo(
      activePhoto,
      { y: 12, scale: 0.95, opacity: 0 },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );

    return () => {
      tween.kill();
    };
  }, [activeIndex]);

  return (
    <div
      ref={rootRef}
      className="flex flex-col gap-sp-32 rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:gap-sp-64 lg:rounded-[var(--radius-l)] lg:px-sp-48 lg:pb-sp-48 lg:pt-[40px]"
    >
      {header}

      {/* Desktop: interactive + auto-cycling spotlight row with floating court preview */}
      <div
        className="hidden flex-col lg:flex"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={handleBlur}
      >
        {days.map((day, index) => {
          const isActive = index === activeIndex;

          return (
            <article
              key={day.day}
              data-schedule-row=""
              onMouseEnter={() => selectDay(index)}
              onClick={() => selectDay(index)}
              className={`group relative flex cursor-pointer items-center gap-sp-40 rounded-[var(--radius-m)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "bg-champion-blue p-sp-24"
                  : "bg-transparent py-sp-24 first:pt-0 last:pb-0"
              }`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-sp-40">
                <span
                  className={`flex w-[112px] shrink-0 items-center justify-center rounded-[var(--radius-m)] px-sp-16 py-sp-8 type-t1 text-jet-black transition-colors duration-300 ${
                    isActive ? "bg-ice-white" : "bg-sky-blue"
                  }`}
                >
                  {day.day}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-sp-12">
                  <SessionTitles day={day} isActive={isActive} />
                  <ScheduleMeta day={day} isActive={isActive} />
                </div>
              </div>

              <Button
                href="/contact"
                variant="secondary"
                size="compact"
                className={`relative z-10 shrink-0 ${
                  isActive
                    ? "bg-ice-white! hover:bg-electric-orange!"
                    : "bg-champion-blue"
                }`}
              >
                {buttonLabel}
              </Button>

              <div
                data-schedule-photo={index}
                className={`pointer-events-none absolute right-[198px] top-[-41px] z-20 h-[200px] w-[320px] overflow-hidden rounded-[var(--radius-m)] transition-opacity duration-300 motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={day.imageSrc}
                  alt=""
                  fill
                  sizes="320px"
                  className="scale-[1.09] object-cover"
                  aria-hidden
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile (Figma 184:6922): paged 3 days at a time; tapping or auto-cycling highlights a day. */}
      <ScheduleMobile days={days} buttonLabel={buttonLabel} />
    </div>
  );
}
