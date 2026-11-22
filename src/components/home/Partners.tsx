import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { partnerLogos } from "@/data/home";

export function Partners() {
  const logos = partnerLogos[0];

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="partners">
        <Section id="partners" className="lg:pb-sp-12">
        <div className="flex flex-col items-center gap-sp-32 lg:gap-sp-48">
          <Label>TRUSTED PARTNERS</Label>
          <div className="relative h-[20px] w-full overflow-hidden lg:h-[32px]">
            <Image
              src={logos.mobileSrc ?? logos.src}
              alt={logos.name}
              fill
              sizes="100vw"
              className="object-cover object-center lg:hidden"
            />
            <Image
              src={logos.src}
              alt={logos.name}
              fill
              sizes="1312px"
              className="hidden object-contain object-center lg:block"
            />
          </div>
        </div>
        </Section>
      </div>
    </Container>
  );
}
