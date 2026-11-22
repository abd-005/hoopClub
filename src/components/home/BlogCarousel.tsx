"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

function getSlidePositions(track: HTMLDivElement): number[] {
  return Array.from(track.children).map((child) => (child as HTMLElement).offsetLeft);
}

function findNearestIndex(positions: number[], scrollLeft: number): number {
  let nearest = 0;
  let minDistance = Infinity;
  for (let i = 0; i < positions.length; i += 1) {
    const distance = Math.abs(positions[i] - scrollLeft);
    if (distance < minDistance) {
      minDistance = distance;
      nearest = i;
    }
  }
  return nearest;
}

export function BlogCarousel({
  children,
  cta,
  slideCount,
}: {
  children: ReactNode;
  cta: ReactNode;
  slideCount: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const pendingIndexRef = useRef<number | null>(null);
  const settledIndexRef = useRef(0);
  const pendingFocusRef = useRef<"prev" | "next" | null>(null);

  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let settleTimeout: number | undefined;
    let rafId: number | undefined;

    const syncButtons = () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 1) {
        setCanScrollPrev(false);
        setCanScrollNext(false);
        return false;
      }
      setCanScrollPrev(track.scrollLeft > 1);
      setCanScrollNext(track.scrollLeft < maxScroll - 1);
      return true;
    };

    const handleSettled = () => {
      pendingIndexRef.current = null;
      const isScrollable = syncButtons();
      if (!isScrollable) return;

      const positions = getSlidePositions(track);
      const nearest = findNearestIndex(positions, track.scrollLeft);
      if (nearest !== settledIndexRef.current) {
        settledIndexRef.current = nearest;
        setStatusMessage(`Article ${nearest + 1} of ${slideCount}`);
      }
    };

    const supportsScrollEnd = "onscrollend" in window;

    const onScroll = () => {
      if (rafId === undefined) {
        rafId = window.requestAnimationFrame(() => {
          rafId = undefined;
          syncButtons();
        });
      }
      if (!supportsScrollEnd) {
        window.clearTimeout(settleTimeout);
        settleTimeout = window.setTimeout(handleSettled, 120);
      }
    };

    syncButtons();

    track.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettled, { passive: true });
    }

    const resizeObserver = new ResizeObserver(() => {
      pendingIndexRef.current = null;
      syncButtons();
    });
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettled);
      }
      resizeObserver.disconnect();
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimeout);
    };
  }, [slideCount]);

  useEffect(() => {
    if (pendingFocusRef.current === "next" && !canScrollNext && canScrollPrev) {
      prevRef.current?.focus();
      pendingFocusRef.current = null;
    } else if (pendingFocusRef.current === "prev" && !canScrollPrev && canScrollNext) {
      nextRef.current?.focus();
      pendingFocusRef.current = null;
    } else if (canScrollPrev && canScrollNext) {
      pendingFocusRef.current = null;
    }
  }, [canScrollPrev, canScrollNext]);

  const scrollByCard = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const positions = getSlidePositions(track);
    if (positions.length === 0) return;

    const currentIndex =
      pendingIndexRef.current !== null
        ? pendingIndexRef.current
        : findNearestIndex(positions, track.scrollLeft);
    const targetIndex = Math.max(0, Math.min(positions.length - 1, currentIndex + direction));
    if (targetIndex === currentIndex) return;

    if (direction === 1 && targetIndex === positions.length - 1 && document.activeElement === nextRef.current) {
      pendingFocusRef.current = "next";
    } else if (direction === -1 && targetIndex === 0 && document.activeElement === prevRef.current) {
      pendingFocusRef.current = "prev";
    } else {
      pendingFocusRef.current = null;
    }

    pendingIndexRef.current = targetIndex;
    const delta = positions[targetIndex] - track.scrollLeft;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    track.scrollBy({
      left: delta,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const isScrollable = canScrollPrev || canScrollNext;

  return (
    <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
      <div
        ref={trackRef}
        tabIndex={isScrollable ? 0 : undefined}
        role={isScrollable ? "region" : undefined}
        aria-label={isScrollable ? "Articles" : undefined}
        className="flex w-full min-w-0 snap-x snap-mandatory gap-sp-24 overflow-x-auto overscroll-x-contain touch-manipulation [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:grid lg:grid-cols-3 lg:snap-none lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <div className="flex items-center justify-between gap-sp-16">
        <div className="flex items-center gap-sp-8 lg:gap-sp-12">
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous article"
            disabled={!canScrollPrev}
            onClick={() => scrollByCard(-1)}
            className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:size-[40px]"
          >
            <span className="inline-flex lg:hidden">
              <Icon name="chevron-left" size={12} />
            </span>
            <span className="hidden lg:inline-flex">
              <Icon name="chevron-left" size={16} />
            </span>
          </button>
          <button
            ref={nextRef}
            type="button"
            aria-label="Next article"
            disabled={!canScrollNext}
            onClick={() => scrollByCard(1)}
            className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:size-[40px]"
          >
            <span className="inline-flex lg:hidden">
              <Icon name="chevron-right" size={12} />
            </span>
            <span className="hidden lg:inline-flex">
              <Icon name="chevron-right" size={16} />
            </span>
          </button>
        </div>
        {cta}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
