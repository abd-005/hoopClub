import { CoachCard } from "@/components/cards/CoachCard";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { aboutCoaches } from "@/data/about";

function SlideButtons() {
  return (
    <div className="flex items-center justify-center gap-sp-12">
      <button
        type="button"
        aria-label="Previous coaches"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-ice-white text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
      >
        <Icon name="chevron-left" size={16} />
      </button>
      <button
        type="button"
        aria-label="Next coaches"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
      >
        <Icon name="chevron-right" size={16} />
      </button>
    </div>
  );
}

/* Figma Coaches (6) 98:3141 — four portraits are exposed in the frame, with the
   outer two dropped 80px and the slide controls centred beneath the middle pair. */
export function Coaches() {
  const { label, title, description, items } = aboutCoaches;

  return (
    <Container>
      <Section className="py-sp-0">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[1000px] text-steel-gray">{description}</p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 gap-sp-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-sp-24">
              {items.map((coach, index) => (
                <CoachCard
                  key={coach.name}
                  coach={coach}
                  className={index === 0 || index === items.length - 1 ? "lg:mt-[80px]" : ""}
                />
              ))}
            </div>

            <div className="mt-sp-16 flex justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
              <SlideButtons />
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
