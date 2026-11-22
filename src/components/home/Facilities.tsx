import { FacilityCard, type FacilityCardData } from "@/components/cards/FacilityCard";
import { FacilitiesSlider } from "@/components/home/FacilitiesSlider";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeFacilitiesSection } from "@/data/home";

export function Facilities() {
  const { label, title, description, featured, previews } = homeFacilitiesSection;

  const detailFacility: FacilityCardData = {
    label: featured.label,
    title: featured.title,
    description: featured.description,
    imageSrc: featured.imageSrc,
    detailImageSrc: featured.imageSrc,
    mobileImageSrc: featured.mobileImageSrc,
    imageClassName: "object-fill",
    iconSrc: featured.iconSrc,
    points: featured.points,
  };

  const additionalDetailFacilities: FacilityCardData[] = previews
    .filter((preview) => preview.name !== featured.label)
    .map((preview) => ({
      label: preview.name,
      title: preview.title,
      description: preview.description,
      imageSrc: preview.imageSrc,
      detailImageSrc: preview.imageSrc,
      mobileImageSrc: preview.imageSrc,
      imageClassName: "object-cover object-[60%_100%]",
      iconSrc: featured.iconSrc,
      points: [],
    }));

  const detailFacilities: FacilityCardData[] = [detailFacility, ...additionalDetailFacilities];

  const previewFacilities: FacilityCardData[] = previews.map((preview) => ({
    label: preview.name,
    title: preview.title,
    description: preview.description,
    imageSrc: preview.imageSrc,
    imageClassName:
      preview.name === "Indoor" ? "object-cover object-[60%_100%]" : "object-fill",
    points: [],
  }));

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="facilities">
        <Section id="facilities">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
          </div>

          <FacilitiesSlider
            slideTitles={detailFacilities.map((facility) => facility.title)}
            description={description}
            mobileSlides={detailFacilities.map((facility) => (
              <FacilityCard key={facility.label} facility={facility} variant="detail" />
            ))}
            desktopSlides={detailFacilities.map((facility) => (
              <FacilityCard
                key={facility.label}
                facility={facility}
                variant="detail"
                className="min-w-0 lg:flex-1"
              />
            ))}
            previews={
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
            }
          />
        </div>
        </Section>
      </div>
    </Container>
  );
}
