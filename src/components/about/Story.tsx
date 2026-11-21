import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { aboutStory } from "@/data/about";
import type { HomeStat } from "@/data/about";

function Stat({ stat, className = "" }: { stat: HomeStat; className?: string }) {
  return (
    <div className={`flex flex-col gap-sp-4 ${className}`.trim()}>
      <p className="type-h2 text-jet-black">{stat.value}</p>
      <p className="type-t3 text-steel-gray">{stat.label}</p>
    </div>
  );
}

/* Figma Story 98:3138 — white card inset 16px on the sky-blue page. */
export function Story() {
  const { label, paragraph, stats, description, buttonLabel, buttonHref, sideImageSrc, mainImageSrc } =
    aboutStory;

  return (
    <Container>
      <div className="rounded-[var(--radius-l)] bg-ice-white">
        <Section className="py-sp-32 lg:py-sp-48">
          <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
            <div className="flex flex-col gap-sp-24">
              <Label>{label}</Label>
              <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-start lg:justify-between">
                <p className="type-h4 text-jet-black lg:max-w-[868px] lg:text-[32px]">{paragraph}</p>
                <div className="flex gap-sp-24 lg:shrink-0 lg:gap-sp-40">
                  {stats.slice(0, 2).map((stat) => (
                    <Stat key={stat.label} stat={stat} className="flex-1 lg:flex-none" />
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-sp-24 lg:grid-cols-[1fr_422px] lg:items-stretch">
              <div className="flex flex-col justify-between gap-sp-24">
                <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-center">
                  <div className="flex flex-row gap-sp-24 lg:flex-1 lg:flex-col lg:gap-sp-40">
                    {stats.slice(2).map((stat) => (
                      <Stat key={stat.label} stat={stat} className="flex-1 lg:flex-none" />
                    ))}
                  </div>
                  <div className="relative h-[240px] w-full overflow-hidden rounded-[var(--radius-l)] lg:h-[216px] lg:flex-1">
                    <Image
                      src={sideImageSrc}
                      alt=""
                      fill
                      sizes="(max-width: 1023px) 100vw, 400px"
                      className="object-cover object-bottom"
                      aria-hidden
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-sp-24 lg:gap-sp-32">
                  <p className="type-t3 text-steel-gray lg:text-[18px]">{description}</p>
                  <Link
                    href={buttonHref}
                    className="inline-flex w-fit items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue px-sp-24 py-sp-12 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
                  >
                    <span className="type-t2 whitespace-nowrap">{buttonLabel}</span>
                  </Link>
                </div>
              </div>

              <div className="relative h-[420px] w-full overflow-hidden rounded-[var(--radius-l)] lg:h-[480px]">
                <Image
                  src={mainImageSrc}
                  alt="HoopClub athletes training"
                  fill
                  sizes="(max-width: 1023px) 100vw, 422px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Section>
      </div>
    </Container>
  );
}
