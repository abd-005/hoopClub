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

  return (
    <Container>
      <div data-section="cta">
        <Section
          id="cta"
          className="relative isolate overflow-hidden rounded-[var(--radius-m)] bg-sky-blue py-sp-16 lg:rounded-[var(--radius-l)] lg:py-sp-48"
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
            className="hidden object-cover object-bottom lg:block"
            aria-hidden
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[1000px] flex-col gap-sp-32 rounded-[var(--radius-m)] bg-ice-white p-sp-12 lg:gap-sp-48 lg:rounded-[var(--radius-l)] lg:p-sp-40">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
          </div>

          <CtaForm fields={fields} description={description} buttonLabel={buttonLabel} />
        </div>
        </Section>
      </div>
    </Container>
  );
}
