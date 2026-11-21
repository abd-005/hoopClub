import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { programTestimonialsSection } from "@/data/program-details";

function DesktopSlideButtons() {
  return (
    <div className="flex items-center gap-sp-12">
      <button
        type="button"
        aria-label="Previous testimonial"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <Icon name="chevron-left" size={16} />
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <Icon name="chevron-right" size={16} />
      </button>
    </div>
  );
}

function MobileSlideButtons() {
  return (
    <div className="flex items-center gap-sp-8">
      <button
        type="button"
        aria-label="Previous testimonial"
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <Icon name="chevron-left" size={12} />
      </button>
      <button
        type="button"
        aria-label="Next testimonial"
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
      >
        <Icon name="chevron-right" size={12} />
      </button>
    </div>
  );
}

function Rating() {
  const { testimonial } = programTestimonialsSection;
  return (
    <div className="flex flex-col gap-sp-12">
      <div className="flex items-center gap-sp-16">
        <span className="type-h4 text-jet-black lg:text-[40px] lg:leading-[1.3]">
          {testimonial.rating}
        </span>
        <div className="flex min-w-0 flex-col gap-sp-4">
          <div className="flex items-center gap-sp-6" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className="inline-block">
                <Icon name="star" size={12} className="text-jet-black lg:hidden" />
                <Icon name="star" size={16} className="hidden text-jet-black lg:inline-block" />
              </span>
            ))}
          </div>
          <p className="type-t5 text-carbon-gray lg:text-[14px]">{testimonial.ratingLabel}</p>
        </div>
      </div>
    </div>
  );
}

export function ProgramTestimonials() {
  const {
    label,
    title,
    description,
    leftImageSrc,
    featuredImageSrc,
    featuredMobileImageSrc,
    rightImageSrc,
    testimonial,
    highlights,
  } = programTestimonialsSection;

  return (
    <Container>
      <Section id="program-testimonials" className="py-sp-16 lg:py-sp-48">
        <div className="overflow-hidden rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:rounded-[var(--radius-l)] lg:p-sp-48">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[720px] text-steel-gray lg:text-[16px]">{description}</p>
          </div>

          <div className="mt-sp-32 hidden items-center gap-sp-40 lg:flex">
            <div className="flex w-[300px] shrink-0 flex-col justify-between gap-sp-24 self-stretch">
              <div className="relative h-[200px] w-full overflow-hidden rounded-[var(--radius-l)]">
                <Image src={leftImageSrc} alt="" fill sizes="300px" className="object-cover" aria-hidden />
              </div>
              <DesktopSlideButtons />
            </div>

            <div className="flex min-w-0 flex-1 items-center gap-sp-24">
              <div className="relative h-[350px] min-w-0 flex-1 overflow-hidden rounded-[var(--radius-l)]">
                <Image
                  src={featuredImageSrc}
                  alt={testimonial.name}
                  fill
                  sizes="(min-width: 1024px) 300px, 0px"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-sp-24 self-stretch py-sp-8">
                <div className="flex min-w-0 items-center gap-sp-24">
                  <div className="flex min-w-0 flex-col gap-sp-4">
                    <p className="type-t2 text-jet-black lg:text-[16px]">{testimonial.name}</p>
                    <p className="type-t3 text-carbon-gray lg:text-[14px]">{testimonial.role}</p>
                  </div>
                  <Icon name="quote" size={48} className="text-jet-black" />
                </div>
                <p className="type-t3 break-words text-steel-gray lg:text-[16px]">
                  {testimonial.quote}
                </p>
                <Rating />
              </div>
            </div>

            <div className="flex w-[300px] shrink-0 flex-col items-end justify-between gap-sp-24 self-stretch">
              <div className="flex flex-col items-end gap-sp-12">
                {highlights.map((highlight, index) => (
                  <span
                    key={highlight}
                    className="inline-flex items-center gap-sp-8 rounded-[var(--radius-xl)] bg-sky-blue py-sp-8 pl-sp-12 pr-sp-16 text-jet-black"
                  >
                    <Icon name={index === 0 ? "users" : "prize"} size={16} />
                    <span className="type-t3 whitespace-nowrap lg:text-[14px]">{highlight}</span>
                  </span>
                ))}
              </div>
              <div className="relative h-[200px] w-full overflow-hidden rounded-[var(--radius-l)]">
                <Image src={rightImageSrc} alt="" fill sizes="300px" className="object-cover" aria-hidden />
              </div>
            </div>
          </div>

          <div className="mt-sp-24 flex flex-col gap-sp-24 lg:hidden">
            <div className="flex min-w-0 items-start gap-sp-16">
              <div className="relative size-[64px] shrink-0 overflow-hidden rounded-[var(--radius-m)]">
                <Image
                  src={featuredMobileImageSrc}
                  alt={testimonial.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-sp-4">
                <p className="type-t2 text-jet-black">{testimonial.name}</p>
                <p className="type-t3 text-carbon-gray">{testimonial.role}</p>
              </div>
              <Icon name="quote" size={32} className="ml-auto text-jet-black" />
            </div>
            <p className="type-t3 break-words text-steel-gray">{testimonial.quote}</p>
            <Rating />
            <div className="relative h-[220px] w-full overflow-hidden rounded-[var(--radius-m)]">
              <Image
                src={featuredMobileImageSrc}
                alt=""
                fill
                sizes="342px"
                className="object-cover"
                aria-hidden
              />
            </div>
            <div className="flex justify-center">
              <MobileSlideButtons />
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
