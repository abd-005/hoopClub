import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeFacilitiesSection } from "@/data/home";

function SlideButtons({ light }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-sp-8 lg:gap-sp-12">
      <button
        type="button"
        aria-label="Previous"
        className={`inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 lg:size-[40px] ${
          light ? "bg-ice-white text-jet-black" : "bg-sky-blue text-jet-black"
        }`}
      >
        <Icon name="chevron-left" size={12} className="lg:hidden" />
        <Icon name="chevron-left" size={16} className="hidden lg:block" />
      </button>
      <button
        type="button"
        aria-label="Next"
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 lg:size-[40px]"
      >
        <Icon name="chevron-right" size={12} className="lg:hidden" />
        <Icon name="chevron-right" size={16} className="hidden lg:block" />
      </button>
    </div>
  );
}

export function Facilities() {
  const { label, title, description, featured, previews } = homeFacilitiesSection;

  return (
    <Container>
      <Section id="facilities" className="bg-sky-blue py-sp-32 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
          </div>

          {/* Mobile */}
          <div className="flex flex-col items-center gap-sp-32 lg:hidden">
            <article className="flex w-full flex-col gap-sp-16 rounded-[var(--radius-m)] bg-ice-white p-sp-16">
              <div className="flex flex-col gap-sp-12">
                <div className="flex items-center gap-sp-16">
                  <span className="inline-flex size-[28px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue">
                    <Icon name="basketball-court" size={16} />
                  </span>
                  <h3 className="type-h6 text-jet-black">{featured.title}</h3>
                </div>
                <p className="type-t3 text-carbon-gray">{featured.description}</p>
              </div>
              <div className="relative h-[240px] w-full overflow-hidden rounded-[var(--radius-m)]">
                <Image
                  src={featured.mobileImageSrc ?? featured.imageSrc}
                  alt={featured.title}
                  fill
                  sizes="100vw"
                  className="object-cover object-bottom"
                />
              </div>
              <ul className="flex flex-col gap-sp-8">
                {featured.points.map((point) => (
                  <li key={point} className="flex items-start gap-sp-16">
                    <span className="mt-[2px] inline-flex size-[16px] shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue">
                      <Icon name="checked" size={8} className="text-jet-black" />
                    </span>
                    <span className="type-t3 text-jet-black">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
            <SlideButtons light />
          </div>

          {/* Desktop */}
          <div className="hidden gap-sp-24 lg:flex">
            <article className="flex h-[400px] flex-1 items-center gap-sp-24 overflow-hidden rounded-[var(--radius-l)] bg-ice-white p-sp-24">
              <div className="relative h-full flex-1 overflow-hidden rounded-[var(--radius-m)]">
                <Image
                  src={featured.imageSrc}
                  alt={featured.title}
                  fill
                  sizes="20vw"
                  className="object-cover object-bottom"
                />
              </div>
              <div className="flex h-full flex-1 flex-col justify-between">
                <div className="flex flex-col gap-sp-16">
                  <span className="inline-flex size-[36px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue">
                    <Icon name="basketball-court" size={20} />
                  </span>
                  <div className="flex flex-col gap-sp-8">
                    <h3 className="type-h6 text-jet-black">{featured.title}</h3>
                    <p className="type-t1 text-carbon-gray">{featured.description}</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-sp-8">
                  {featured.points.map((point) => (
                    <li key={point} className="flex items-center gap-sp-16">
                      <span className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue">
                        <Icon name="checked" size={10} className="text-jet-black" />
                      </span>
                      <span className="type-t1 text-jet-black">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="flex flex-1 flex-col justify-between gap-sp-24">
              <div className="flex gap-sp-24">
                {previews.map((item) => (
                  <div
                    key={item.name}
                    className="relative h-[260px] flex-1 overflow-hidden rounded-[var(--radius-l)]"
                  >
                    <Image
                      src={item.imageSrc}
                      alt={item.name}
                      fill
                      sizes="15vw"
                      className="object-cover object-bottom"
                    />
                    <span className="absolute left-sp-16 top-sp-16 inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-black/20 px-sp-16 py-[4px] text-[14px] font-medium leading-[1.5] text-ice-white backdrop-blur-[2px]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex items-end justify-between gap-sp-16 pb-[4px]">
                <p className="type-t1 w-[310px] text-carbon-gray">{description}</p>
                <SlideButtons light />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
