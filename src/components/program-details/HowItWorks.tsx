import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { howItWorksSection } from "@/data/program-details";

export function HowItWorks() {
  const { label, title, imageSrc, mobileImageSrc, steps } = howItWorksSection;

  return (
    <Container>
      <Section id="program-approach" className="py-sp-16 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 rounded-[var(--radius-m)] bg-sky-blue p-sp-16 lg:flex-row lg:items-center lg:gap-sp-48 lg:rounded-[var(--radius-l)] lg:p-sp-48">
          <div className="relative h-[260px] min-w-0 shrink-0 overflow-hidden rounded-[var(--radius-m)] lg:h-[560px] lg:flex-1 lg:rounded-[var(--radius-l)]">
            <Image
              src={mobileImageSrc}
              alt=""
              fill
              sizes="(max-width: 1023px) 342px, 0px"
              className="object-cover object-bottom lg:hidden"
              aria-hidden
            />
            <Image
              src={imageSrc}
              alt=""
              fill
              sizes="(min-width: 1024px) 608px, 0px"
              className="hidden object-cover object-bottom lg:block"
              aria-hidden
            />
          </div>

          <div className="flex min-w-0 flex-col gap-sp-32 lg:flex-1 lg:gap-sp-48">
            <div className="flex flex-col gap-sp-12">
              <Label>{label}</Label>
              <h2 className="type-h2 text-jet-black">{title}</h2>
            </div>

            <ol className="relative flex flex-col gap-sp-24">
              <span
                aria-hidden="true"
                className="absolute bottom-sp-24 left-[19px] top-sp-24 hidden w-px bg-ice-white lg:block"
              />
              {steps.map((step) => (
                <li key={step.number} className="relative flex min-w-0 items-start gap-sp-24">
                  <span className="relative z-10 inline-flex size-[40px] shrink-0 items-center justify-center rounded-[32px] bg-champion-blue type-t2 text-jet-black lg:text-[16px]">
                    {step.number}
                  </span>
                  <div className="flex min-w-0 flex-col gap-sp-8 pt-sp-4">
                    <h3 className="type-h6 text-jet-black lg:text-[20px]">{step.title}</h3>
                    <p className="type-t3 break-words text-steel-gray lg:text-[16px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>
    </Container>
  );
}
