"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeEventsSection, type HomeEvent } from "@/data/home";

function EventDetails({ event, mobile = false }: { event: HomeEvent; mobile?: boolean }) {
  if (!event.description) return null;

  return (
    <div className="flex w-full flex-col gap-sp-12">
      <p
        className={`${
          mobile ? "type-t4 text-carbon-gray" : "type-t1 text-carbon-gray"
        }`}
      >
        {event.description}
      </p>
      <div
        className={`grid grid-cols-2 gap-sp-16 ${
          mobile ? "gap-y-sp-12" : "gap-y-sp-16"
        }`}
      >
        <div className="flex min-w-0 flex-col gap-sp-4">
          <span className={`${mobile ? "type-t4" : "type-t2"} text-jet-black`}>Date</span>
          <span className={`${mobile ? "type-t4" : "type-t1"} text-carbon-gray`}>
            {event.date}
          </span>
          <span className={`${mobile ? "type-t4" : "type-t1"} text-carbon-gray`}>
            {event.time}
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-sp-4">
          <span className={`${mobile ? "type-t4" : "type-t2"} text-jet-black`}>Location</span>
          <span className={`${mobile ? "type-t4" : "type-t1"} text-carbon-gray`}>
            {event.location}
          </span>
        </div>
      </div>
    </div>
  );
}

function DesktopEvent({ event }: { event: HomeEvent }) {
  if (event.expanded) {
    return (
      <article className="group flex flex-col gap-sp-24 rounded-[var(--radius-m)] bg-ice-white p-sp-24">
        <div className="flex items-center justify-between gap-sp-16">
          <h3 className="type-h5 text-jet-black lg:text-[22px] xl:text-[24px]">{event.title}</h3>
          <span className="inline-flex size-[32px] shrink-0 items-center justify-center rounded-[var(--radius-l)] bg-champion-blue">
            <Icon name="arrow-up-right" size={16} />
          </span>
        </div>
        <div className="flex min-w-0 items-stretch gap-sp-24">
          {event.imageSrc && (
            <div className="relative h-[160px] w-[220px] shrink-0 overflow-hidden rounded-[var(--radius-m)]">
              <Image
                src={event.imageSrc}
                alt=""
                fill
                sizes="220px"
                className="object-cover"
                aria-hidden
              />
            </div>
          )}
          <div className="flex min-w-0 flex-1 items-center">
            <EventDetails event={event} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex items-center justify-between gap-sp-16 rounded-[var(--radius-m)] bg-ice-white p-sp-24 transition-colors hover:bg-sky-blue">
      <h3 className="type-h5 text-jet-black lg:text-[22px] xl:text-[24px]">{event.title}</h3>
      <Icon name="arrow-up-right" size={24} className="shrink-0" />
    </article>
  );
}

function MobileEvent({
  event,
  index,
  open,
  onToggle,
}: {
  event: HomeEvent;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `event-panel-${index}`;

  return (
    <article className="rounded-[var(--radius-m)] bg-ice-white">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-sp-16 p-sp-16 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <span className="type-h6 text-jet-black lg:text-[20px]">{event.title}</span>
        {event.imageSrc ? (
          <span className="inline-flex size-[24px] shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue">
            <Icon name={open ? "chevron-up" : "chevron-down"} size={12} />
          </span>
        ) : (
          <Icon name="arrow-up-right" size={20} className="shrink-0" />
        )}
      </button>
      <div id={panelId} hidden={!open} className="flex flex-col gap-sp-16 px-sp-16 pb-sp-16">
        {event.mobileImageSrc && (
          <div className="relative h-[150px] w-full overflow-hidden rounded-[var(--radius-m)]">
            <Image
              src={event.mobileImageSrc}
              alt=""
              fill
              sizes="(max-width: 1023px) 310px, 0px"
              className="object-cover"
              aria-hidden
            />
          </div>
        )}
        <EventDetails event={event} mobile />
      </div>
    </article>
  );
}

export function Events() {
  const { label, title, description, buttonLabel, featuredImageSrc, featuredMobileImageSrc, events } =
    homeEventsSection;
  const initiallyOpen = events.find((event) => event.expanded)?.title ?? null;
  const [openEvent, setOpenEvent] = useState<string | null>(initiallyOpen);

  return (
    <Container>
      <div data-section="events">
        <Section
          id="events"
          className="bg-sky-blue py-sp-32 lg:bg-ice-white lg:py-sp-48"
        >
        <div className="flex flex-col gap-sp-32 lg:flex-row lg:items-center lg:gap-sp-48">
          <div className="flex flex-col gap-sp-32 lg:w-[420px] lg:shrink-0 lg:justify-between xl:w-[600px]">
            <div className="flex flex-col gap-sp-12">
              <Label>{label}</Label>
              <h2 className="type-h2 text-jet-black lg:text-[40px] xl:text-[52px]">
                {title}
              </h2>
            </div>

            <div className="flex flex-col gap-sp-16 lg:w-full xl:w-[550px]">
              <div className="flex items-end gap-sp-16 lg:gap-sp-40">
                <div className="relative h-[100px] min-w-0 flex-1 overflow-hidden rounded-[var(--radius-m)] lg:h-[220px]">
                  <Image
                    src={featuredMobileImageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 200px, 0px"
                    className="object-cover object-bottom lg:hidden"
                    aria-hidden
                  />
                  <Image
                    src={featuredImageSrc}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, 0px"
                    className="hidden object-cover object-bottom lg:block"
                    aria-hidden
                  />
                </div>
                <Button variant="secondary" href="/contact" className="shrink-0">
                  {buttonLabel}
                </Button>
              </div>
              <p className="type-t3 text-carbon-gray lg:text-[16px]">{description}</p>
            </div>
          </div>

          <div className="hidden min-w-0 flex-1 flex-col gap-sp-12 pt-sp-24 lg:flex">
            {events.map((event) => (
              <DesktopEvent key={event.title} event={event} />
            ))}
          </div>

          <div className="flex flex-col gap-sp-12 lg:hidden">
            {events.map((event, index) => (
              <MobileEvent
                key={event.title}
                event={event}
                index={index}
                open={openEvent === event.title}
                onToggle={() => setOpenEvent(openEvent === event.title ? null : event.title)}
              />
            ))}
          </div>
        </div>
        </Section>
      </div>
    </Container>
  );
}
