import { FacilityCard, type FacilityCardData } from "@/components/cards/FacilityCard";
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

  const detailFacility: FacilityCardData = {
    label: featured.label,
    title: featured.title,
    description: featured.description,
    imageSrc: featured.imageSrc,
    detailImageSrc: featured.imageSrc,
    mobileImageSrc: featured.mobileImageSrc,
    iconSrc: featured.iconSrc,
    points: featured.points,
  };

  const previewFacilities: FacilityCardData[] = previews.map((preview) => ({
    label: preview.name,
    title: preview.title,
    description: preview.description,
    imageSrc: preview.imageSrc,
    points: [],
  }));

  return (
    <Container>
      <Section id="facilities" className="bg-sky-blue py-sp-32 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
          </div>

          <div className="flex flex-col lg:hidden">
            <FacilityCard facility={detailFacility} variant="detail" />
            <div className="mt-sp-32 flex justify-center">
              <SlideButtons light />
            </div>
          </div>

          <div className="hidden gap-sp-24 lg:flex">
            <FacilityCard
              facility={detailFacility}
              variant="detail"
              className="min-w-0 lg:flex-1"
            />

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-sp-24">
              <div className="flex gap-sp-24">
                {previewFacilities.map((facility) => (
                  <FacilityCard
                    key={facility.label}
                    facility={facility}
                    variant="preview"
                    className="min-w-0 flex-1"
                  />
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
