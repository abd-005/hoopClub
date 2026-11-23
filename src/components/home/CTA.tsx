import Image from "next/image";
import { CtaForm } from "@/components/home/CtaForm";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeCtaSection } from "@/data/home";

type CTAProps = {
  backgroundSrc?: string;
  mobileBackgroundSrc?: string;
};

export function CTA({
  backgroundSrc = homeCtaSection.backgroundSrc,
  mobileBackgroundSrc = homeCtaSection.mobileBackgroundSrc,
}: CTAProps) {
  const { label, title, description, buttonLabel, fields } = homeCtaSection;

  const header = (
    <div className="flex flex-col gap-sp-12">
      <div data-cta-label="" className="flex">
        <Label>{label}</Label>
      </div>
      <h2 data-cta-title="" className="type-h2 text-jet-black">
        {title}
      </h2>
    </div>
  );

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="cta">
        <Section
          id="cta"
          className="relative isolate flex overflow-hidden rounded-[var(--radius-m)] bg-sky-blue py-sp-16 lg:min-h-[800px] lg:items-center lg:justify-center lg:rounded-[var(--radius-l)] lg:py-sp-48"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src={mobileBackgroundSrc}
              alt=""
              fill
              sizes="(max-width: 1023px) 374px, 0px"
              className="object-cover object-bottom lg:hidden"
              aria-hidden
            />
            <Image
              src={backgroundSrc}
              alt=""
              fill
              sizes="(min-width: 1024px) 1408px, 0px"
              className="hidden object-cover object-center lg:block"
              aria-hidden
            />
          </div>

          <CtaForm
            header={header}
            fields={fields}
            description={description}
            buttonLabel={buttonLabel}
          />
        </Section>
      </div>
    </Container>
  );
}
