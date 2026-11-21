import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import {
  programScheduleSection,
  type ProgramScheduleDay,
} from "@/data/program-details";

type ScheduleCardProps = {
  day: ProgramScheduleDay & { highlighted?: boolean };
  mobile?: boolean;
  className?: string;
};

function SlideButtons({ mobile = false }: { mobile?: boolean }) {
  const size = mobile ? 32 : 40;
  return (
    <div className="flex items-center gap-sp-8" aria-label="Schedule slides">
      <button
        type="button"
        aria-label="Previous schedule"
        className="inline-flex shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
        style={{ width: size, height: size }}
      >
        <Icon name="chevron-left" size={mobile ? 12 : 16} />
      </button>
      <button
        type="button"
        aria-label="Next schedule"
        className="inline-flex shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
        style={{ width: size, height: size }}
      >
        <Icon name="chevron-right" size={mobile ? 12 : 16} />
      </button>
    </div>
  );
}

function ScheduleCard({ day, mobile = false, className = "" }: ScheduleCardProps) {
  const highlighted = Boolean(day.highlighted);

  return (
    <article
      className={`min-w-0 overflow-hidden rounded-[var(--radius-m)] p-sp-16 lg:rounded-[var(--radius-l)] lg:p-sp-24 ${
        highlighted ? "bg-champion-blue" : "bg-sky-blue"
      } ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-sp-8">
        <span
          className={`inline-flex min-w-0 items-center justify-center rounded-[var(--radius-s)] bg-ice-white px-sp-12 py-sp-6 text-jet-black lg:w-[112px] lg:rounded-[var(--radius-m)] lg:px-sp-16 lg:py-sp-8 ${
            mobile ? "type-t4 w-[100px]" : "hidden lg:inline-flex type-t1"
          }`}
        >
          <span className="truncate">{day.day}</span>
        </span>
        <span className={`shrink-0 text-jet-black ${mobile ? "type-t4" : "type-h6 lg:text-[20px]"}`}>
          {day.number}
        </span>
      </div>

      <div className={`flex items-stretch gap-sp-12 lg:gap-sp-16 ${mobile ? "mt-sp-16" : "mt-sp-24"}`}>
        <div
          className={`relative shrink-0 overflow-hidden rounded-[var(--radius-s)] bg-ice-white lg:rounded-[var(--radius-m)] ${
            mobile ? "h-[140px] w-[100px]" : "h-[190px] w-[112px]"
          }`}
        >
          <Image
            src={mobile ? day.mobileImageSrc : day.imageSrc}
            alt=""
            fill
            sizes={mobile ? "100px" : "112px"}
            className="object-cover object-left"
            aria-hidden
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-sp-8 lg:gap-sp-16">
          <div className="flex min-w-0 flex-col gap-sp-4">
            <p className={`text-steel-gray ${mobile ? "type-t5" : "type-t3 lg:text-[14px]"}`}>Time</p>
            <p className={`break-words text-jet-black ${mobile ? "type-t4" : "type-t4 lg:text-[16px]"}`}>
              {day.time}
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-sp-4">
            <p className={`text-steel-gray ${mobile ? "type-t5" : "type-t3 lg:text-[14px]"}`}>Location</p>
            <p className={`break-words text-jet-black ${mobile ? "type-t4" : "type-t4 lg:text-[16px]"}`}>
              {day.location}
            </p>
          </div>
          <div className="flex min-w-0 flex-col gap-sp-4">
            <p className={`text-steel-gray ${mobile ? "type-t5" : "type-t3 lg:text-[14px]"}`}>Group</p>
            <div className="flex flex-wrap items-center gap-x-sp-8 gap-y-sp-4 lg:gap-x-sp-12">
              {day.groups.map((group, index) => (
                <span key={`${day.day}-${group}-${index}`} className="flex items-center gap-sp-8 lg:gap-sp-12">
                  {index > 0 && (
                    <span aria-hidden="true" className="inline-block size-[4px] rounded-full bg-ice-white lg:size-[6px]" />
                  )}
                  <span className={`whitespace-nowrap text-jet-black ${mobile ? "type-t5" : "type-t4 lg:text-[16px]"}`}>
                    {group}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProgramSchedule() {
  const { label, title, description, days } = programScheduleSection;

  return (
    <Container>
      <Section id="program-schedule" className="py-sp-16 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[720px] text-steel-gray lg:text-[16px]">{description}</p>
          </div>

          <div className="hidden grid-cols-3 items-start gap-sp-24 lg:grid">
            {days.map((day, index) => (
              <div key={day.day} className="min-w-0">
                <ScheduleCard
                  day={day}
                  className={index === 1 ? "-mt-sp-48 lg:-mt-[88px]" : "mt-[88px]"}
                />
                {index === 1 && (
                  <div className="mt-sp-48 flex justify-center">
                    <SlideButtons />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-sp-24 lg:hidden">
            <ScheduleCard day={days[0]} mobile />
            <div className="flex justify-center">
              <SlideButtons mobile />
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
