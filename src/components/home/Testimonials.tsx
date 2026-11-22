"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeTestimonialsSection } from "@/data/home";

function HighlightPill({
  label,
  icon,
}: {
  label: string;
  icon: "user" | "handshake" | "statuette" | "prize";
}) {
  return (
    <span className="inline-flex min-w-0 items-center justify-center gap-sp-4 rounded-[var(--radius-xl)] py-sp-6 pl-sp-4 pr-sp-6 text-[11px] font-medium text-ice-white lg:gap-sp-8 lg:pl-sp-8 lg:pr-sp-12 lg:text-[14px]">
      <Icon name={icon} size={12} className="shrink-0 lg:hidden" />
      <Icon name={icon} size={16} className="hidden shrink-0 lg:inline-block" />
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}

export function Testimonials() {
  const {
    label,
    title,
    imageSrc,
    logoSrc,
    imageLabel,
    established,
    highlights,
    satisfaction,
    rating,
    ratingLabel,
    testimonials,
  } = homeTestimonialsSection;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <Container>
      <div data-section="testimonials">
        <Section id="testimonials" className="bg-sky-blue py-sp-32 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 max-w-[900px] text-jet-black">{title}</h2>
          </div>

          <div className="flex flex-col gap-sp-32 lg:flex-row lg:items-center lg:gap-sp-48">
            <div className="relative flex h-[320px] w-full flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 lg:h-[420px] lg:w-[420px] lg:shrink-0 lg:rounded-[var(--radius-l)] lg:p-sp-24">
              <Image
                src={imageSrc}
                alt="HoopClub basketball camp"
                fill
                sizes="(max-width: 1023px) 342px, 420px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-b from-transparent to-black/40"
              />

              <div className="relative flex w-full items-center gap-sp-24 text-[14px] font-medium text-ice-white lg:text-[16px]">
                <span className="min-w-0 flex-1">{imageLabel}</span>
                <Image
                  src={logoSrc}
                  alt=""
                  aria-hidden
                  width={16}
                  height={16}
                  unoptimized
                  className="h-[13px] w-[14px] shrink-0 lg:size-[16px]"
                />
                <span className="min-w-0 flex-1 text-right">{established}</span>
              </div>

              <div className="relative flex w-full flex-col gap-sp-8">
                <div className="flex w-full items-center gap-sp-8">
                  <HighlightPill {...highlights[0]} />
                  <HighlightPill {...highlights[1]} />
                </div>
                <div className="flex w-full items-center gap-sp-8">
                  <HighlightPill {...highlights[2]} />
                  <span className="inline-flex shrink-0 items-center justify-center gap-sp-4 rounded-[var(--radius-xl)] py-sp-6 pl-sp-4 pr-sp-6 text-[11px] font-medium text-ice-white lg:gap-sp-8 lg:pl-sp-8 lg:pr-sp-12 lg:text-[14px]">
                    <Icon name="prize" size={12} className="shrink-0 lg:hidden" />
                    <Icon name="prize" size={16} className="hidden shrink-0 lg:inline-block" />
                    <span className="whitespace-nowrap">{satisfaction}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-sp-16 lg:self-stretch lg:justify-between lg:gap-sp-24">
              <div className="flex items-start justify-between gap-sp-16">
                <div className="flex min-w-0 items-center gap-sp-16 lg:gap-sp-24">
                  <span className="type-h2 text-jet-black">{rating}</span>
                  <div className="flex min-w-0 flex-col gap-sp-4 lg:gap-sp-6">
                    <div className="flex items-center gap-sp-6 text-electric-orange">
                      {Array.from({ length: 5 }, (_, index) => (
                        <span key={index} className="lg:hidden">
                          <Icon name="star" size={16} />
                        </span>
                      ))}
                      {Array.from({ length: 5 }, (_, index) => (
                        <span key={index} className="hidden lg:inline-block">
                          <Icon name="star" size={20} />
                        </span>
                      ))}
                    </div>
                    <span className="whitespace-nowrap text-[12px] text-carbon-gray lg:text-[16px]">
                      {ratingLabel}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-champion-blue">
                  <Icon name="quote" size={32} className="lg:hidden" />
                  <Icon name="quote" size={60} className="hidden lg:inline-block" />
                </div>
              </div>

              <blockquote
                className="type-t1 text-jet-black lg:text-[32px] lg:leading-[1.4]"
                aria-live="polite"
              >
                {active.quote}
              </blockquote>

              <div className="grid gap-sp-12 lg:grid-cols-1 xl:grid-cols-3 xl:gap-0">
                {testimonials.map((testimonial, index) => (
                  <button
                    key={testimonial.name}
                    type="button"
                    aria-pressed={index === activeIndex}
                    onClick={() => setActiveIndex(index)}
                    className={`hidden items-center gap-sp-16 border-t-2 border-dashed pt-sp-24 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:flex ${
                      index === activeIndex
                        ? "border-champion-blue"
                        : "border-jet-black/10"
                    } ${index === 1 ? "lg:px-sp-12 xl:px-sp-12" : ""} ${
                      index === 2 ? "lg:pl-sp-12 xl:pl-sp-12" : ""
                    }`}
                  >
                    <Image
                      src={testimonial.imageSrc}
                      alt=""
                      aria-hidden
                      width={60}
                      height={60}
                      className="size-[60px] shrink-0 rounded-[var(--radius-s)] object-cover"
                    />
                    <span className="flex min-w-0 flex-col gap-sp-6">
                      <span className="type-h6 text-jet-black">{testimonial.name}</span>
                      <span className="type-t1 text-carbon-gray">{testimonial.role}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-sp-16 border-t border-dashed border-champion-blue pt-sp-16 lg:hidden">
                <Image
                  src={active.imageSrc}
                  alt=""
                  aria-hidden
                  width={50}
                  height={50}
                  className="size-[50px] shrink-0 rounded-[var(--radius-s)] object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-sp-4">
                  <span className="type-h6 text-jet-black">{active.name}</span>
                  <span className="text-[12px] text-carbon-gray">{active.role}</span>
                </div>
                <div className="flex shrink-0 items-center gap-sp-8">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={showPrevious}
                    className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                  >
                    <Icon name="chevron-left" size={12} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={showNext}
                    className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                  >
                    <Icon name="chevron-right" size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Section>
      </div>
    </Container>
  );
}
