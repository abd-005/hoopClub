"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeScheduleSection, type HomeScheduleDay } from "@/data/home";

const LOCATION_ICON_DESKTOP = "/images/home/schedule/location-desktop.svg";
const LOCATION_ICON_MOBILE = "/images/home/schedule/location-mobile.svg";

function ScheduleMeta({
  day,
  mobile = false,
}: {
  day: HomeScheduleDay;
  mobile?: boolean;
}) {
  const iconSize = mobile ? 12 : 18;

  return (
    <div className={`flex flex-wrap items-center ${mobile ? "gap-x-sp-8 gap-y-sp-6" : "gap-x-sp-24 gap-y-sp-8"}`}>
      <span className={`inline-flex items-center ${mobile ? "gap-sp-8" : "gap-sp-8"}`}>
        <Image
          src={mobile ? LOCATION_ICON_MOBILE : LOCATION_ICON_DESKTOP}
          alt=""
          width={iconSize}
          height={iconSize}
          className={`shrink-0 ${mobile ? "size-[12px]" : "size-[18px]"}`}
          aria-hidden
        />
        <span
          className={`whitespace-nowrap text-steel-gray ${mobile ? "type-t5" : "type-t1"} ${day.highlighted && !mobile ? "text-carbon-gray" : ""}`}
        >
          {day.location}
        </span>
      </span>
      {day.sessions.map((session) => (
        <span key={session.time} className="inline-flex items-center gap-sp-8">
          <Icon name="clock" size={iconSize} className={mobile ? "text-steel-gray" : "text-steel-gray"} />
          <span
            className={`whitespace-nowrap text-steel-gray ${mobile ? "type-t5" : "type-t1"} ${day.highlighted && !mobile ? "text-carbon-gray" : ""}`}
          >
            {session.time}
          </span>
        </span>
      ))}
    </div>
  );
}

function SessionTitles({ day, mobile = false }: { day: HomeScheduleDay; mobile?: boolean }) {
  if (mobile) {
    return (
      <span className="flex flex-col gap-sp-4">
        {day.sessions.map((session) => (
          <span key={session.title} className="type-t2 text-jet-black">
            {session.title}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="flex flex-wrap items-center gap-x-sp-16 gap-y-sp-8">
      {day.sessions.map((session, index) => (
        <span key={session.title} className="flex flex-wrap items-center gap-x-sp-16 gap-y-sp-8">
          <span className="type-h6 whitespace-nowrap text-jet-black lg:text-[24px] lg:leading-[1.4]">
            {session.title}
          </span>
          {index < day.sessions.length - 1 && (
            <span aria-hidden="true" className="inline-block size-[8px] rounded-full bg-champion-blue" />
          )}
        </span>
      ))}
    </span>
  );
}

function SlideButtons() {
  return (
    <div className="flex items-center gap-sp-8">
      <button
        type="button"
        aria-label="Previous schedule"
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <Icon name="chevron-left" size={12} />
      </button>
      <button
        type="button"
        aria-label="Next schedule"
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <Icon name="chevron-right" size={12} />
      </button>
    </div>
  );
}

export function Schedule() {
  const { label, title, description, buttonLabel, days } = homeScheduleSection;
  const [openDay, setOpenDay] = useState<string | null>("Tuesday");

  return (
    <Container>
      <Section id="schedule" className="py-sp-16 lg:pb-sp-48 lg:pt-sp-40">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[720px] text-steel-gray lg:text-[16px]">{description}</p>
          </div>

          {/* Desktop: hover reveals the image using CSS only. */}
          <div className="hidden flex-col lg:flex">
            {days.map((day) => (
              <article
                key={day.day}
                className={`group relative flex items-center gap-sp-40 rounded-[var(--radius-m)] p-sp-24 transition-colors ${
                  day.highlighted ? "bg-champion-blue" : "bg-transparent hover:bg-champion-blue"
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-sp-40">
                  <span
                    className={`flex w-[112px] shrink-0 items-center justify-center rounded-[var(--radius-m)] px-sp-16 py-sp-8 type-t1 text-jet-black ${
                      day.highlighted ? "bg-ice-white" : "bg-sky-blue group-hover:bg-ice-white"
                    }`}
                  >
                    {day.day}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-sp-12">
                    <SessionTitles day={day} />
                    <ScheduleMeta day={day} />
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="compact"
                  className={`shrink-0 ${day.highlighted ? "bg-ice-white!" : "bg-champion-blue"}`}
                >
                  {buttonLabel}
                </Button>

                <div
                  className={`pointer-events-none absolute left-[57%] top-[-41px] z-20 h-[200px] w-[320px] overflow-hidden rounded-[var(--radius-m)] transition-opacity duration-200 ${
                    day.highlighted
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <Image
                    src={day.imageSrc}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover"
                    aria-hidden
                  />
                </div>
              </article>
            ))}
          </div>

          {/* Mobile: tap a day to expand its image. */}
          <div className="flex flex-col gap-sp-24 lg:hidden">
            {days.map((day, index) => {
              const isOpen = openDay === day.day;
              const panelId = `schedule-panel-${index}`;

              return (
                <article
                  key={day.day}
                  className={`flex flex-col gap-sp-16 ${
                    day.highlighted
                      ? "rounded-[var(--radius-m)] bg-champion-blue p-sp-16"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenDay(isOpen ? null : day.day)}
                    className="flex w-full items-start justify-between gap-sp-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                  >
                    <span
                      className={`shrink-0 rounded-[var(--radius-s)] px-sp-12 py-sp-6 type-t5 text-jet-black ${
                        day.highlighted ? "bg-ice-white" : "bg-sky-blue"
                      }`}
                    >
                      {day.day}
                    </span>
                    <SessionTitles day={day} mobile />
                    <Icon
                      name={isOpen ? "chevron-up" : "chevron-down"}
                      size={12}
                      className="mt-sp-6 shrink-0 text-jet-black"
                    />
                  </button>

                  <div id={panelId} hidden={!isOpen} className="flex flex-col gap-sp-16">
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
                    <div className="flex items-end justify-between gap-sp-24">
                      <ScheduleMeta day={day} mobile />
                      <Button
                        variant="secondary"
                        size="compact"
                        className={day.highlighted ? "bg-ice-white!" : "bg-champion-blue"}
                      >
                        {buttonLabel}
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
            <div className="flex justify-center">
              <SlideButtons />
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
