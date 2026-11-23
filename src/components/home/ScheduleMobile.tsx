"use client";

import gsap from "gsap";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type TouchEvent,
} from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { HomeScheduleDay } from "@/data/home";

const LOCATION_ICON_MOBILE = "/images/home/schedule/location-mobile.svg";
const PAGE_SIZE = 3;
const AUTO_ADVANCE_MS = 4500;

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

function MobileScheduleMeta({
  day,
  highlighted,
}: {
  day: HomeScheduleDay;
  highlighted: boolean;
}) {
  const textTone = highlighted ? "text-carbon-gray" : "text-steel-gray";

  return (
    <div className="flex flex-col items-start gap-sp-6">
      <span className="inline-flex items-center gap-sp-8">
        <Image
          src={LOCATION_ICON_MOBILE}
          alt=""
          width={12}
          height={12}
          className="size-[12px] shrink-0"
          aria-hidden
        />
        <span className={`type-t5 whitespace-nowrap ${textTone}`}>{day.location}</span>
      </span>
      {day.sessions.map((session) => (
        <span key={session.time} className="inline-flex items-center gap-sp-8">
          <Icon name="clock" size={12} className={textTone} />
          <span className={`type-t5 whitespace-nowrap ${textTone}`}>{session.time}</span>
        </span>
      ))}
    </div>
  );
}

function MobileSessionTitles({
  day,
  highlighted,
}: {
  day: HomeScheduleDay;
  highlighted: boolean;
}) {
  return (
    <span className="flex flex-col items-start gap-sp-4">
      {day.sessions.map((session) => (
        <span key={session.title} className="flex items-center gap-sp-8">
          <span
            aria-hidden="true"
            className={`inline-block size-[5px] shrink-0 rounded-full ${
              highlighted ? "bg-ice-white" : "bg-champion-blue"
            }`}
          />
          <span className="type-t2 whitespace-nowrap text-jet-black">{session.title}</span>
        </span>
      ))}
    </span>
  );
}

export function ScheduleMobile({
  days,
  buttonLabel,
}: {
  days: HomeScheduleDay[];
  buttonLabel: string;
}) {
  const initialDayIndex = Math.max(
    0,
    days.findIndex((day) => day.highlighted),
  );
  const [page, setPage] = useState(0);
  const [selectedDay, setSelectedDay] = useState(days[initialDayIndex]?.day ?? "");
  const [statusMessage, setStatusMessage] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const shouldAnimateMediaRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const totalPages = Math.max(1, Math.ceil(days.length / PAGE_SIZE));
  const startIndex = page * PAGE_SIZE;
  const visibleDays = days.slice(startIndex, startIndex + PAGE_SIZE);

  const goToPage = useCallback(
    (nextPage: number, announce = true) => {
      const normalized = ((nextPage % totalPages) + totalPages) % totalPages;
      shouldAnimateMediaRef.current = true;
      setPage(normalized);
      const pageDays = days.slice(normalized * PAGE_SIZE, (normalized + 1) * PAGE_SIZE);
      if (pageDays.length > 0 && !pageDays.some((d) => d.day === selectedDay)) {
        setSelectedDay(pageDays[0].day);
      }
      if (announce) {
        const rangeStart = normalized * PAGE_SIZE + 1;
        const rangeEnd = Math.min((normalized + 1) * PAGE_SIZE, days.length);
        setStatusMessage(`Showing schedule days ${rangeStart} to ${rangeEnd} of ${days.length}`);
        setInteractionTick((t) => t + 1);
      }
    },
    [days, selectedDay, totalPages],
  );

  const handleSelectDay = (dayName: string) => {
    if (dayName === selectedDay) return;
    shouldAnimateMediaRef.current = true;
    setSelectedDay(dayName);
    setInteractionTick((t) => t + 1);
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
      if (dx < 0) {
        goToPage(page + 1, true);
      } else {
        goToPage(page - 1, true);
      }
    }
  };

  // Track visibility for mobile auto-spotlight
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

  // Gentle auto-cycling highlight on mobile (cycles visible days, pauses on touch/focus/hidden tab, static under reduced motion)
  useEffect(() => {
    if (isPaused || !isInView || days.length <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let timerId: number | undefined;

    const scheduleNext = () => {
      window.clearTimeout(timerId);
      if (document.hidden || motionQuery.matches) return;
      timerId = window.setTimeout(() => {
        shouldAnimateMediaRef.current = true;
        setSelectedDay((currentDay) => {
          const curIdx = days.findIndex((d) => d.day === currentDay);
          const nextIdx = (curIdx + 1) % days.length;
          setPage(Math.floor(nextIdx / PAGE_SIZE));
          return days[nextIdx].day;
        });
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
  }, [days, isInView, isPaused, interactionTick]);

  // Smooth GSAP image reveal when mobile selected day changes
  useEffect(() => {
    if (!shouldAnimateMediaRef.current) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const imgEl = root.querySelector<HTMLElement>("[data-mobile-schedule-photo]");
    if (!imgEl) return;

    const tween = gsap.fromTo(
      imgEl,
      { y: 10, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.42,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );
    return () => {
      tween.kill();
    };
  }, [selectedDay, page]);

  return (
    <div
      ref={rootRef}
      onFocus={() => setIsPaused(true)}
      onBlur={handleBlur}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="flex flex-col gap-sp-24 lg:hidden"
    >
      {visibleDays.map((day) => {
        const isHighlighted = selectedDay === day.day;

        return (
          <article
            key={day.day}
            className={`relative flex flex-col gap-sp-16 transition-colors duration-300 ${
              isHighlighted ? "rounded-[var(--radius-m)] bg-champion-blue p-sp-16" : ""
            }`}
          >
            <button
              type="button"
              aria-pressed={isHighlighted}
              onClick={() => handleSelectDay(day.day)}
              className="flex w-full cursor-pointer touch-manipulation items-start justify-between gap-sp-8 rounded-[var(--radius-s)] text-left after:absolute after:inset-0 after:rounded-[var(--radius-m)] after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <span
                className={`type-t4 shrink-0 rounded-[var(--radius-s)] px-sp-12 py-sp-6 text-jet-black transition-colors duration-300 ${
                  isHighlighted ? "bg-ice-white" : "bg-sky-blue"
                }`}
              >
                {day.day}
              </span>
              <MobileSessionTitles day={day} highlighted={isHighlighted} />
            </button>

            {isHighlighted && (
              <div
                data-mobile-schedule-photo=""
                className="relative h-[130px] w-full overflow-hidden rounded-[var(--radius-m)]"
              >
                <Image
                  src={day.mobileImageSrc}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 310px, 0px"
                  className="object-cover"
                  aria-hidden
                />
              </div>
            )}

            <div className="flex items-end justify-between gap-sp-24">
              <MobileScheduleMeta day={day} highlighted={isHighlighted} />
              <Button
                href="/contact"
                variant="secondary"
                size="compact"
                className={`relative z-10 ${
                  isHighlighted
                    ? "bg-ice-white! hover:bg-electric-orange!"
                    : "bg-champion-blue"
                }`}
              >
                {buttonLabel}
              </Button>
            </div>
          </article>
        );
      })}

      <div className="mt-sp-8 flex justify-center">
        <div className="flex items-center gap-sp-8">
          <button
            type="button"
            aria-label="Previous schedule"
            onClick={() => goToPage(page - 1, true)}
            className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-champion-blue active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <ChevronSvg direction="left" />
          </button>
          <button
            type="button"
            aria-label="Next schedule"
            onClick={() => goToPage(page + 1, true)}
            className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-electric-orange active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            <ChevronSvg direction="right" />
          </button>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
