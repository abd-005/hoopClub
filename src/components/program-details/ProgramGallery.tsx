import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { programGallerySection } from "@/data/program-details";

export function ProgramGallery() {
  const { label, title, description, images } = programGallerySection;

  return (
    <Container>
      <Section id="program-gallery" className="py-sp-16 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 rounded-[var(--radius-m)] bg-ice-white lg:gap-sp-48 lg:rounded-[var(--radius-l)]">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[720px] text-steel-gray lg:text-[16px]">{description}</p>
          </div>

          <div className="grid grid-cols-2 gap-sp-12 lg:grid-cols-3 lg:gap-sp-24">
            {images.map((image, index) => (
              <div
                key={image.src}
                className={`relative min-w-0 overflow-hidden rounded-[var(--radius-m)] bg-sky-blue lg:rounded-[var(--radius-l)] ${
                  index === 0 ? "aspect-[4/3] lg:col-span-2 lg:aspect-[21/9]" : "aspect-square"
                }`}
              >
                {image.mobileSrc && (
                  <Image
                    src={image.mobileSrc}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1023px) 163px, 0px"
                    className="object-cover lg:hidden"
                  />
                )}
                <Image
                  src={image.src}
                  alt={image.mobileSrc ? "" : image.alt}
                  fill
                  sizes={image.mobileSrc ? "(min-width: 1024px) 421px, 0px" : "(max-width: 1023px) 163px, 421px"}
                  className={`object-cover ${image.mobileSrc ? "hidden lg:block" : ""}`}
                  aria-hidden={image.mobileSrc ? true : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </Section>
    </Container>
  );
}
