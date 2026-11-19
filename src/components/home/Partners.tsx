import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { partnerLogos } from "@/data/home";

export function Partners() {
  const logos = partnerLogos[0];

  return (
    <Container>
      <Section id="partners" className="py-sp-24 lg:py-sp-48">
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
    </Container>
  );
}
