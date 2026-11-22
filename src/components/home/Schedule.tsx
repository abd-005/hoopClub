import Image from "next/image";
import { ScheduleMobile } from "@/components/home/ScheduleMobile";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { homeScheduleSection, type HomeScheduleDay } from "@/data/home";

const LOCATION_ICON_DESKTOP = "/images/home/schedule/location-desktop.svg";

function ScheduleMeta({ day }: { day: HomeScheduleDay }) {
  const textTone = day.highlighted
    ? "text-carbon-gray"
    : "text-steel-gray group-hover:text-carbon-gray";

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
        <span className={`type-t3 whitespace-nowrap ${textTone}`}>{day.location}</span>
      </span>
      {day.sessions.map((session) => (
        <span key={session.time} className="inline-flex items-center gap-sp-8">
          <Icon name="clock" size={18} className={textTone} />
          <span className={`type-t3 whitespace-nowrap ${textTone}`}>{session.time}</span>
        </span>
      ))}
    </div>
  );
}

function SessionTitles({ day }: { day: HomeScheduleDay }) {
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
              className={`inline-block size-[8px] rounded-full ${
                day.highlighted ? "bg-ice-white" : "bg-champion-blue group-hover:bg-ice-white"
              }`}
            />
          )}
        </span>
      ))}
    </span>
  );
}

export function Schedule() {
  const { label, title, description, buttonLabel, days } = homeScheduleSection;

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <section id="schedule" data-section="schedule">
        {/* Figma 135:1972 / 184:6584: full-width white card; desktop px48 pt40 pb48, mobile p16. */}
        <div className="flex flex-col gap-sp-32 rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:gap-sp-64 lg:rounded-[var(--radius-l)] lg:px-sp-48 lg:pb-sp-48 lg:pt-[40px]">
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
                className={`group relative flex items-center gap-sp-40 rounded-[var(--radius-m)] transition-colors ${
                  day.highlighted
                    ? "bg-champion-blue p-sp-24"
                    : "bg-transparent py-sp-24 first:pt-0 last:pb-0 hover:bg-champion-blue hover:shadow-[-24px_0_0_var(--color-champion-blue),24px_0_0_var(--color-champion-blue)]"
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
                  href="/contact"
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

          {/* Mobile (Figma 184:6922): paged 3 days at a time; tapping a day highlights it. */}
          <ScheduleMobile days={days} buttonLabel={buttonLabel} />
        </div>
      </section>
    </Container>
  );
}
