"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

function FacilitySlideButtons({
  light,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  light?: boolean;
  canPrev: boolean;
  canNext: boolean;
  onPrev: (focusTarget: HTMLButtonElement | null) => void;
  onNext: (focusTarget: HTMLButtonElement | null) => void;
}) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="flex items-center gap-sp-8 lg:gap-sp-12">
      <button
        ref={prevRef}
        type="button"
        aria-label="Previous"
        disabled={!canPrev}
        onClick={() => onPrev(document.activeElement === prevRef.current ? nextRef.current : null)}
        className={`inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:size-[40px] ${
          light ? "bg-ice-white text-jet-black" : "bg-sky-blue text-jet-black"
        }`}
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
        aria-label="Next"
        disabled={!canNext}
        onClick={() => onNext(document.activeElement === nextRef.current ? prevRef.current : null)}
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
  );
}

export function FacilitiesSlider({
  mobileSlides,
  desktopSlides,
  slideTitles,
  previews,
  description,
}: {
  mobileSlides: ReactNode[];
  desktopSlides: ReactNode[];
  slideTitles: string[];
  previews: ReactNode;
  description: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const pendingFocusRef = useRef<HTMLButtonElement | null>(null);

  const count = slideTitles.length;
  const canPrev = activeIndex > 0;
  const canNext = activeIndex < count - 1;

  useEffect(() => {
    if (pendingFocusRef.current) {
      pendingFocusRef.current.focus();
      pendingFocusRef.current = null;
    }
  }, [activeIndex]);

  const stepTo = (nextIndex: number, fallbackFocus: HTMLButtonElement | null) => {
    const clamped = Math.max(0, Math.min(count - 1, nextIndex));
    if (clamped === activeIndex) return;

    if ((clamped === 0 || clamped === count - 1) && fallbackFocus) {
      pendingFocusRef.current = fallbackFocus;
    }

    setActiveIndex(clamped);
    setStatusMessage(`Facility ${clamped + 1} of ${count}: ${slideTitles[clamped]}`);
  };

  return (
    <>
      <div className="flex flex-col lg:hidden">
        {mobileSlides[activeIndex]}
        <div className="mt-sp-32 flex justify-center">
          <FacilitySlideButtons
            light
            canPrev={canPrev}
            canNext={canNext}
            onPrev={(target) => stepTo(activeIndex - 1, target)}
            onNext={(target) => stepTo(activeIndex + 1, target)}
          />
        </div>
      </div>

      <div className="hidden gap-sp-24 lg:flex">
        {desktopSlides[activeIndex]}

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-sp-24">
          {previews}
          <div className="flex items-end justify-between gap-sp-16 pb-[4px]">
            <p className="type-t3 w-[310px] text-carbon-gray">{description}</p>
            <FacilitySlideButtons
              light
              canPrev={canPrev}
              canNext={canNext}
              onPrev={(target) => stepTo(activeIndex - 1, target)}
              onNext={(target) => stepTo(activeIndex + 1, target)}
            />
          </div>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </>
  );
}
