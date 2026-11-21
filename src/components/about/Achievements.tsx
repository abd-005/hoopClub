import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { aboutAchievements } from "@/data/about";

function Header() {
  const { label, title, description } = aboutAchievements;
  return (
    <div className="flex flex-col gap-sp-12">
      <Label>{label}</Label>
      <h2 className="type-h2 text-jet-black">{title}</h2>
      <p className="type-t3 max-w-[520px] text-steel-gray">{description}</p>
    </div>
  );
}

function Years() {
  const { years, activeYear } = aboutAchievements;
  return (
    <div className="grid grid-cols-6 gap-sp-6 lg:flex lg:gap-sp-12">
      {years.map((year) => (
        <span
          key={year}
          className={`flex items-center justify-center rounded-[var(--radius-m)] px-sp-6 py-sp-8 type-t2 text-jet-black lg:flex-1 lg:px-sp-24 ${
            year === activeYear ? "bg-champion-blue" : "bg-sky-blue"
          }`}
        >
          {year}
        </span>
      ))}
    </div>
  );
}

function AchievementText() {
  const { achievement } = aboutAchievements;
  return (
    <div className="flex flex-col gap-sp-12">
      <p className="type-h5 text-jet-black lg:text-[24px]">{achievement.title}</p>
      <p className="type-t3 text-steel-gray">{achievement.description}</p>
    </div>
  );
}

function SlideButtons() {
  return (
    <div className="flex items-center gap-sp-12">
      <button
        type="button"
        aria-label="Previous achievement"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
      >
        <Icon name="chevron-left" size={16} />
      </button>
      <button
        type="button"
        aria-label="Next achievement"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
      >
        <Icon name="chevron-right" size={16} />
      </button>
    </div>
  );
}

/* Figma Achievements 85:178 (listed as "Programs" in the page outline). */
export function Achievements() {
  const { mainImageSrc, sideImageSrc } = aboutAchievements;

  return (
    <Container>
      <div className="rounded-[var(--radius-l)] bg-ice-white">
        <Section className="py-sp-32 lg:py-sp-48">
        {/* Mobile: header, imagery, years, copy, controls */}
        <div className="flex flex-col gap-sp-24 lg:hidden">
          <Header />
          <div className="relative h-[320px] w-full overflow-hidden rounded-[var(--radius-l)]">
            <Image src={mainImageSrc} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
          </div>
          <div className="relative h-[200px] w-full overflow-hidden rounded-[var(--radius-m)]">
            <Image src={sideImageSrc} alt="" fill sizes="100vw" className="object-cover" aria-hidden />
          </div>
          <Years />
          <AchievementText />
          <SlideButtons />
        </div>

        {/* Desktop: copy + years on the left, imagery and controls on the right */}
        <div className="hidden gap-sp-24 lg:grid lg:grid-cols-[550px_1fr]">
          <div className="flex flex-col justify-between gap-sp-24 lg:h-[520px]">
            <Header />
            <div className="flex flex-col gap-sp-24">
              <Years />
              <AchievementText />
            </div>
          </div>

          <div className="flex items-end gap-sp-24 lg:h-[520px]">
            <div className="relative h-full flex-1 overflow-hidden rounded-[var(--radius-l)]">
              <Image
                src={mainImageSrc}
                alt="HoopClub championship game"
                fill
                sizes="(min-width: 1024px) 50vw, 0px"
                className="object-cover object-bottom"
              />
            </div>
            <div className="flex w-[230px] shrink-0 flex-col items-end gap-sp-24">
              <SlideButtons />
              <div className="relative h-[230px] w-full overflow-hidden rounded-[var(--radius-m)]">
                <Image
                  src={sideImageSrc}
                  alt=""
                  fill
                  sizes="230px"
                  className="object-cover object-bottom"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </div>
        </Section>
      </div>
    </Container>
  );
}
