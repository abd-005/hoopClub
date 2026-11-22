"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { HomeScheduleDay } from "@/data/home";

const LOCATION_ICON_MOBILE = "/images/home/schedule/location-mobile.svg";
const PAGE_SIZE = 3;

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
  const initialHighlighted = days.find((day) => day.highlighted)?.day ?? days[0]?.day ?? "";
  const [page, setPage] = useState(0);
  const [selectedDay, setSelectedDay] = useState(initialHighlighted);
  const [statusMessage, setStatusMessage] = useState("");

  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<"prev" | "next" | null>(null);

  const totalPages = Math.max(1, Math.ceil(days.length / PAGE_SIZE));
  const startIndex = page * PAGE_SIZE;
  const visibleDays = days.slice(startIndex, startIndex + PAGE_SIZE);
  const isFirstPage = page === 0;
  const isLastPage = page >= totalPages - 1;

  useEffect(() => {
    if (pendingFocusRef.current === "prev") {
      prevRef.current?.focus();
      pendingFocusRef.current = null;
    } else if (pendingFocusRef.current === "next") {
      nextRef.current?.focus();
      pendingFocusRef.current = null;
    }
  }, [page]);

  const goToPage = (nextPage: number, source: "prev" | "next") => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextPage));
    if (clamped === page) return;

    if (source === "prev" && clamped === 0 && document.activeElement === prevRef.current) {
      pendingFocusRef.current = "next";
    } else if (
      source === "next" &&
      clamped === totalPages - 1 &&
      document.activeElement === nextRef.current
    ) {
      pendingFocusRef.current = "prev";
    }

    setPage(clamped);
    const rangeStart = clamped * PAGE_SIZE + 1;
    const rangeEnd = Math.min((clamped + 1) * PAGE_SIZE, days.length);
    setStatusMessage(`Showing schedule days ${rangeStart} to ${rangeEnd} of ${days.length}`);
  };

  return (
    <div className="flex flex-col gap-sp-24 lg:hidden">
      {visibleDays.map((day) => {
        const isHighlighted = selectedDay === day.day;

        return (
          <article
            key={day.day}
            className={`relative flex flex-col gap-sp-16 ${
              isHighlighted ? "rounded-[var(--radius-m)] bg-champion-blue p-sp-16" : ""
            }`}
          >
            <button
              type="button"
              aria-pressed={isHighlighted}
              onClick={() => setSelectedDay(day.day)}
              className="flex w-full cursor-pointer touch-manipulation items-start justify-between gap-sp-8 rounded-[var(--radius-s)] text-left after:absolute after:inset-0 after:rounded-[var(--radius-m)] after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <span
                className={`type-t4 shrink-0 rounded-[var(--radius-s)] px-sp-12 py-sp-6 text-jet-black ${
                  isHighlighted ? "bg-ice-white" : "bg-sky-blue"
                }`}
              >
                {day.day}
              </span>
              <MobileSessionTitles day={day} highlighted={isHighlighted} />
            </button>

            {isHighlighted && (
              <div className="relative h-[130px] w-full overflow-hidden rounded-[var(--radius-m)]">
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
                className={`relative z-10 ${isHighlighted ? "bg-ice-white!" : "bg-champion-blue"}`}
              >
                {buttonLabel}
              </Button>
            </div>
          </article>
        );
      })}

      <div className="flex justify-center">
        <div className="flex items-center gap-sp-8">
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous schedule"
            disabled={isFirstPage}
            onClick={() => goToPage(page - 1, "prev")}
            className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon name="chevron-left" size={12} />
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next schedule"
            disabled={isLastPage}
            onClick={() => goToPage(page + 1, "next")}
            className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon name="chevron-right" size={12} />
          </button>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
