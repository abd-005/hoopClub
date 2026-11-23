import { PartnersMarquee } from "@/components/home/PartnersMarquee";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { partnerLogos } from "@/data/home";

export function Partners() {
  const logos = partnerLogos[0];

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="partners">
        <Section id="partners" className="lg:pb-sp-12">
          <div className="flex flex-col items-center gap-sp-32 lg:gap-sp-48">
            <Reveal y={16} className="flex">
              <Label>TRUSTED PARTNERS</Label>
            </Reveal>
            <PartnersMarquee
              desktopSrc={logos.src}
              mobileSrc={logos.mobileSrc ?? logos.src}
              alt={logos.name}
            />
          </div>
        </Section>
      </div>
    </Container>
  );
}
