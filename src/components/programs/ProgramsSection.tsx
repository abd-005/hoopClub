import { ProgramCard } from "@/components/cards/ProgramCard";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { programCards, programsPage } from "@/data/programs";

/* Figma Programs section 109:3981 — six program cards in a 3 × 2 desktop grid. */
export function ProgramsSection() {
  const { section } = programsPage;

  return (
    <Container>
      <Section className="py-sp-0">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{section.label}</Label>
            <h2 className="type-h2 text-jet-black">{section.title}</h2>
            <p className="type-t3 max-w-[760px] text-steel-gray">{section.description}</p>
          </div>

          <div className="grid grid-cols-1 gap-x-sp-24 gap-y-sp-32 lg:grid-cols-3 lg:gap-y-sp-40">
            {programCards.map((program) => (
              <ProgramCard key={program.id} program={program} className="min-w-0" />
            ))}
          </div>
        </div>
      </Section>
    </Container>
  );
}
