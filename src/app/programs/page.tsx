import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export default function ProgramsPage() {
  return (
    <main className="flex-1 bg-jet-black pt-sp-64 text-ice-white lg:pt-[136px]">
      <Container>
        <Section className="min-h-[60vh]">
          <h1 className="type-h1">Programs</h1>
        </Section>
      </Container>
    </main>
  );
}
