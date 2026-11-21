import Link from "next/link";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { otherProgramsSection } from "@/data/program-details";
import { programCards, type ProgramCardData } from "@/data/programs";

const rookieCoaches = [
  { src: "/images/program-details/other-programs/coach-rookie-1.png", alt: "Coach" },
  { src: "/images/program-details/other-programs/coach-rookie-2.png", alt: "Coach" },
  { src: "/images/program-details/other-programs/coach-rookie-3.png", alt: "Coach" },
];

const shootingCoaches = [
  { src: "/images/program-details/other-programs/coach-shooting-1.png", alt: "Coach" },
  { src: "/images/program-details/other-programs/coach-shooting-2.png", alt: "Coach" },
  { src: "/images/program-details/other-programs/coach-rookie-1.png", alt: "Coach" },
];

/* Exact image fills from Figma Other Programs 115:1722. Cards without an
   export in that frame keep the images from the Programs page. */
const detailCardOverrides: Record<string, Partial<ProgramCardData>> = {
  "rookie-hoopers": {
    imageSrc: "/images/program-details/other-programs/card-rookie.png",
    mobileImageSrc: "/images/program-details/other-programs/card-rookie.png",
    coaches: rookieCoaches,
  },
  "shooting-skills-lab": {
    hoverImageSrc: "/images/program-details/other-programs/card-shooting-hover.png",
    hoverTitle: "Shooting & Skills Lab",
    hoverDescription:
      "Specialized training focusing on shooting mechanics, ball control, offensive skills, and scoring techniques.",
    coaches: shootingCoaches,
  },
  "junior-skills": {
    imageSrc: "/images/program-details/other-programs/card-junior.png",
    mobileImageSrc: "/images/program-details/other-programs/card-junior.png",
    coaches: rookieCoaches,
  },
};

export function OtherPrograms({ currentSlug }: { currentSlug: string }) {
  const cards = programCards
    .filter((program) => program.slug !== currentSlug)
    .slice(0, 3)
    .map((program) => ({ ...program, ...detailCardOverrides[program.slug] }));

  return (
    <Container>
      <Section id="other-programs" className="py-sp-16 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 rounded-[var(--radius-m)] bg-ice-white lg:gap-sp-48 lg:rounded-[var(--radius-l)]">
          <div className="flex flex-col items-start gap-sp-16 lg:flex-row lg:items-end lg:justify-between lg:gap-sp-48">
            <div className="flex min-w-0 flex-col gap-sp-12">
              <Label>{otherProgramsSection.label}</Label>
              <h2 className="type-h2 max-w-[720px] text-jet-black">{otherProgramsSection.title}</h2>
            </div>
            <div className="flex w-full flex-col gap-sp-24 lg:w-[420px] lg:shrink-0">
              <p className="type-t3 text-steel-gray lg:text-[16px]">{otherProgramsSection.description}</p>
              <Link
                href={otherProgramsSection.buttonHref}
                className="inline-flex w-fit items-center gap-sp-12 rounded-[var(--radius-xl)] bg-champion-blue py-sp-8 pl-sp-24 pr-sp-8 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
              >
                <span className="type-t2 whitespace-nowrap">{otherProgramsSection.buttonLabel}</span>
                <span className="inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-8">
                  <Icon name="arrow-up-right" size={16} />
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-sp-24 lg:grid-cols-3 lg:gap-sp-24">
            {cards.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </Section>
    </Container>
  );
}
