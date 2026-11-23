import { type FacilityCardData } from "@/components/cards/FacilityCard";
import { FacilitiesSlider } from "@/components/home/FacilitiesSlider";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeFacilitiesSection } from "@/data/home";

export function Facilities() {
  const { label, title, description, featured, previews } = homeFacilitiesSection;

  const indoorPreview = previews.find((p) => p.name === "Indoor") ?? previews[0];
  const outdoorPreview = previews.find((p) => p.name === "Outdoor") ?? previews[1];

  const detailFacilities: FacilityCardData[] = [
    {
      label: featured.label,
      title: featured.title,
      description: featured.description,
      imageSrc: featured.imageSrc,
      detailImageSrc: featured.imageSrc,
      mobileImageSrc: featured.mobileImageSrc,
      imageClassName: "object-fill",
      iconSrc: featured.iconSrc,
      points: featured.points,
    },
    {
      label: indoorPreview.name,
      title: indoorPreview.title,
      description: indoorPreview.description,
      imageSrc: indoorPreview.imageSrc,
      detailImageSrc: indoorPreview.imageSrc,
      mobileImageSrc: indoorPreview.imageSrc,
      imageClassName: "object-cover object-[60%_100%]",
      iconSrc: featured.iconSrc,
      points: [
        "Climate-Controlled Arena",
        "Pro Hardwood Court Flooring",
        "Year-Round Skill Sessions",
      ],
    },
    {
      label: outdoorPreview.name,
      title: "Championship Outdoor Courts",
      description: outdoorPreview.description,
      imageSrc: outdoorPreview.imageSrc,
      detailImageSrc: outdoorPreview.imageSrc,
      mobileImageSrc: outdoorPreview.imageSrc,
      imageClassName: "object-cover object-center",
      iconSrc: featured.iconSrc,
      points: [
        "Full-Size Regulation Courts",
        "High-Grip All-Weather Surface",
        "Floodlit Evening Sessions",
      ],
    },
  ];

  const previewBindings = previews.map((preview) => ({
    facility: {
      label: preview.name,
      title: preview.title,
      description: preview.description,
      imageSrc: preview.imageSrc,
      imageClassName:
        preview.name === "Indoor" ? "object-cover object-[60%_100%]" : "object-fill",
      points: [],
    } satisfies FacilityCardData,
    targetSlideIndex: preview.name === "Indoor" ? 1 : 2,
  }));

  const header = (
    <div className="flex flex-col gap-sp-12">
      <div data-facilities-label="" className="flex">
        <Label>{label}</Label>
      </div>
      <h2 data-facilities-title="" className="type-h2 text-jet-black">
        {title}
      </h2>
    </div>
  );

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="facilities">
        <Section id="facilities">
          <FacilitiesSlider
            header={header}
            detailFacilities={detailFacilities}
            previewBindings={previewBindings}
            description={description}
          />
        </Section>
      </div>
    </Container>
  );
}
