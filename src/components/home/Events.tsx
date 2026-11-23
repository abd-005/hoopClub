"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeEventsSection, type HomeEvent } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 5000;

type EnrichedEvent = {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  imageSrc: string;
  mobileImageSrc: string;
};

const FALLBACK_DETAILS: Record<string, Omit<EnrichedEvent, "title">> = {
  "City Sports Center": {
    description:
      "Open court tryouts and skills evaluation welcoming rising youth athletes across the city.",
    date: "Saturday, June 22, 2030",
    time: "10:00 AM",
    location: "City Sports Center Arena",
    imageSrc: "/images/home/facilities/indoor.webp",
    mobileImageSrc: "/images/home/facilities/indoor.webp",
  },
  "Elite Skills Training Camp": {
    description:
      "Intensive two-day camp focused on ball handling, shooting mechanics, and defensive footwork.",
    date: "Saturday, August 3, 2030",
    time: "08:30 AM",
    location: "HoopClub Training Center",
    imageSrc: "/images/home/facilities/outdoor-default.png",
    mobileImageSrc: "/images/home/facilities/outdoor-default.png",
  },
  "City League Showcase Match": {
    description:
      "Competitive showcase exhibition featuring HoopClub senior squads against top regional clubs.",
    date: "Sunday, August 25, 2030",
    time: "05:00 PM",
    location: "Central City Arena",
    imageSrc: "/images/home/schedule/schedule-hover-desktop.png",
    mobileImageSrc: "/images/home/schedule/schedule-hover-mobile.png",
  },
};

function PlusMinusIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <span className="inline-flex size-[24px] shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-colors duration-200 lg:size-[32px]">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-[12px] lg:size-[14px]">
          <path d="M3.5 8H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex size-[24px] shrink-0 items-center justify-center text-jet-black transition-transform duration-200 group-hover:scale-110 lg:size-[32px]">
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-[16px] lg:size-[18px]">
        <path
          d="M8 3V13M3 8H13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function EventDetails({ event, mobile = false }: { event: EnrichedEvent; mobile?: boolean }) {
  return (
    <div className="flex w-full flex-col gap-sp-12 lg:gap-sp-16">
      <p className={mobile ? "type-t4 text-carbon-gray" : "type-t3 text-carbon-gray"}>
        {event.description}
      </p>
      <div className="grid grid-cols-2 gap-x-sp-16 gap-y-sp-8">
        <div className="flex min-w-0 flex-col gap-sp-4">
          <span className={`${mobile ? "type-t4" : "type-t2"} text-jet-black`}>Date</span>
          <span className={`${mobile ? "type-t4" : "type-t3"} text-carbon-gray`}>
            {event.date}
          </span>
          <span className={`${mobile ? "type-t4" : "type-t3"} text-carbon-gray`}>
            {event.time}
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-sp-4">
          <span className={`${mobile ? "type-t4" : "type-t2"} text-jet-black`}>Location</span>
          <span className={`${mobile ? "type-t4" : "type-t3"} text-carbon-gray`}>
            {event.location}
          </span>
        </div>
      </div>
    </div>
  );
}

function enrichEvent(event: HomeEvent): EnrichedEvent {
  const fallback = FALLBACK_DETAILS[event.title];
  return {
    title: event.title,
    description: event.description ?? fallback?.description ?? "",
    date: event.date ?? fallback?.date ?? "",
    time: event.time ?? fallback?.time ?? "",
    location: event.location ?? fallback?.location ?? "",
    imageSrc: event.imageSrc ?? fallback?.imageSrc ?? "/images/home/events/hover-desktop.png",
    mobileImageSrc:
      event.mobileImageSrc ?? fallback?.mobileImageSrc ?? "/images/home/events/hover-mobile.png",
  };
}

export function Events() {
  const { label, title, description, buttonLabel, featuredImageSrc, featuredMobileImageSrc, events } =
    homeEventsSection;

  const enrichedEvents = events.map(enrichEvent);
  const initialIndex = Math.max(
    0,
    events.findIndex((event) => event.expanded),
  );

  const [openIndex, setOpenIndex] = useState<number>(initialIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const shouldAnimatePanelRef = useRef(false);

  const count = enrichedEvents.length;

  const handleToggle = (index: number) => {
    shouldAnimatePanelRef.current = true;
    setOpenIndex(index);
    setInteractionTick((t) => t + 1);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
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

  // Auto-cycle expanded event every 5s when visible (pauses on hover/focus/hidden tab, static under reduced motion)
  useEffect(() => {
    if (isPaused || !isInView || count <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let timerId: number | undefined;

    const scheduleNext = () => {
      window.clearTimeout(timerId);
      if (document.hidden || motionQuery.matches) return;
      timerId = window.setTimeout(() => {
        shouldAnimatePanelRef.current = true;
        setOpenIndex((current) => (current + 1) % count);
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
      const labelEl = root.querySelector("[data-events-label]");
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

      const titleEl = root.querySelector("[data-events-title]");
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

      const descEl = root.querySelector("[data-events-desc]");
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
          scrollTrigger: { trigger: root, start: "top 84%", once: true },
        });
      }

      const items = root.querySelectorAll("[data-events-reveal]");
      if (items.length) {
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          delay: 0.1,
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

  // Smooth panel content reveal when active event changes
  useEffect(() => {
    if (!shouldAnimatePanelRef.current) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const panels = root.querySelectorAll<HTMLElement>("[data-event-panel-open]");
    if (!panels.length) return;

    const tween = gsap.fromTo(
      panels,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );

    return () => {
      tween.kill();
    };
  }, [openIndex]);

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div
        ref={rootRef}
        data-section="events"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={handleBlur}
      >
        <Section id="events" className="bg-transparent">
          {/* Mobile order: header -> accordion -> featured media + CTA + description.
              Desktop: 2-column grid (left: header top + media/CTA bottom, right: accordion spanning rows). */}
          <div className="grid grid-cols-1 gap-sp-32 lg:grid-cols-[minmax(0,550px)_minmax(0,1fr)] lg:gap-x-sp-48 lg:gap-y-sp-32 xl:grid-cols-[600px_1fr]">
            {/* Header */}
            <div className="flex flex-col gap-sp-12 lg:col-start-1 lg:row-start-1">
              <div data-events-label="" className="flex">
                <Label>{label}</Label>
              </div>
              <h2
                data-events-title=""
                className="type-h2 text-jet-black lg:text-[44px] xl:text-[52px]"
              >
                {title}
              </h2>
            </div>

            {/* Accordion list (desktop & mobile unified) */}
            <div className="flex min-w-0 flex-col gap-sp-12 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-sp-24">
              {enrichedEvents.map((event, index) => {
                const isOpen = openIndex === index;
                const panelId = `event-panel-${index}`;

                return (
                  <article
                    key={event.title}
                    data-events-reveal=""
                    className="rounded-[var(--radius-m)] bg-ice-white transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(34,34,34,0.06)]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(index)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-sp-16 p-sp-16 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:p-sp-24"
                    >
                      <span className="type-h6 text-jet-black lg:text-[22px] lg:leading-[1.4] xl:text-[24px]">
                        {event.title}
                      </span>
                      <PlusMinusIcon open={isOpen} />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        data-event-panel-open=""
                        className="flex flex-col gap-sp-16 px-sp-16 pb-sp-16 lg:flex-row lg:items-stretch lg:gap-sp-24 lg:px-sp-24 lg:pb-sp-24"
                      >
                        <div className="relative h-[150px] w-full shrink-0 overflow-hidden rounded-[var(--radius-m)] lg:h-[160px] lg:w-[220px]">
                          <Image
                            src={event.mobileImageSrc}
                            alt={event.title}
                            fill
                            sizes="(max-width: 1023px) 310px, 0px"
                            className="object-cover lg:hidden"
                          />
                          <Image
                            src={event.imageSrc}
                            alt={event.title}
                            fill
                            sizes="(min-width: 1024px) 220px, 0px"
                            className="hidden object-cover lg:block"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 items-center">
                          <div className="w-full lg:hidden">
                            <EventDetails event={event} mobile />
                          </div>
                          <div className="hidden w-full lg:block">
                            <EventDetails event={event} />
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Bottom featured photo + CTA + description */}
            <div
              data-events-reveal=""
              className="flex flex-col gap-sp-16 lg:col-start-1 lg:row-start-2 lg:self-end lg:w-full xl:w-[550px]"
            >
              <div className="flex items-end gap-sp-16 lg:gap-sp-40">
                <div className="group relative h-[100px] min-w-0 flex-1 overflow-hidden rounded-[var(--radius-m)] lg:h-[220px]">
                  <Image
                    src={featuredMobileImageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 200px, 0px"
                    className="object-cover object-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:hidden"
                    aria-hidden
                  />
                  <Image
                    src={featuredImageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, 0px"
                    className="hidden object-cover object-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:block"
                    aria-hidden
                  />
                </div>
                <Button variant="secondary" href="/contact" className="shrink-0">
                  {buttonLabel}
                </Button>
              </div>
              <p data-events-desc="" className="type-t3 text-carbon-gray lg:text-[16px]">
                {description}
              </p>
            </div>
          </div>
        </Section>
      </div>
    </Container>
  );
}
