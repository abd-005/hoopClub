import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";

type PageHeroProps = {
  title: string;
  label: string;
  description: string;
  imageSrc: string;
  mobileImageSrc?: string;
  className?: string;
  sectionClassName?: string;
};

/* Figma Top Section 109:3668 (Programs), 98:3137 (About) and 115:1744
   (Program Details). The shared site Header is absolute and overlays this card,
   so the card sits at the top of the page with no page-level offset. */
export function PageHero({
  title,
  label,
  description,
  imageSrc,
  mobileImageSrc,
  className = "",
  sectionClassName = "",
}: PageHeroProps) {
  return (
    <Container>
      <div
        className={`relative isolate overflow-hidden rounded-[var(--radius-m)] bg-champion-blue lg:rounded-[var(--radius-l)] ${className}`.trim()}
      >
        {mobileImageSrc && (
          <Image
            src={mobileImageSrc}
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 0px"
            className="object-cover object-bottom lg:hidden"
            aria-hidden
          />
        )}
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="(max-width: 1023px) 0px, 1408px"
          className={`object-cover object-bottom ${mobileImageSrc ? "hidden lg:block" : ""}`}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-50% to-black/40" />

        <Section
          className={`relative z-10 flex min-h-[340px] flex-col pb-sp-16 pt-[68px] lg:h-[650px] lg:min-h-0 lg:pb-sp-48 lg:pt-[144px] ${sectionClassName}`.trim()}
        >
          <h1 className="type-h1 whitespace-pre-line text-ice-white lg:hidden">{title}</h1>

          <div className="mt-auto hidden w-full items-end justify-between gap-sp-48 lg:flex">
            <h1 className="type-h1 max-w-[668px] whitespace-pre-line text-ice-white">{title}</h1>
            <div className="flex w-[420px] shrink-0 flex-col gap-sp-16 pb-sp-8">
              <Label className="text-ice-white">{label}</Label>
              <p className="type-t1 text-ice-white">{description}</p>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-sp-8 lg:hidden">
            <Label className="text-ice-white">{label}</Label>
            <p className="type-t3 text-ice-white">{description}</p>
          </div>
        </Section>
      </div>
    </Container>
  );
}
