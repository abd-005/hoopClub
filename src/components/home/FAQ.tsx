"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { SlidingText } from "@/components/ui/SlidingText";
import { homeFaqSection, type HomeFaqItem } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

function FaqChevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`size-[14px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:size-[16px] ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="M3.5 6L8 10.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRightSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FaqRow({
  item,
  index,
  open,
  onToggle,
  idPrefix = "faq",
  desktopOnlyDefault = false,
}: {
  item: HomeFaqItem;
  index: number;
  open: boolean;
  onToggle: () => void;
  idPrefix?: string;
  desktopOnlyDefault?: boolean;
}) {
  const panelId = `${idPrefix}-panel-${index}`;

  return (
    <div
      data-faq-row=""
      className="rounded-[var(--radius-m)] bg-ice-white p-sp-16 transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(34,34,34,0.06)] lg:p-sp-24"
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-start gap-sp-12 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:items-center lg:gap-sp-16"
        >
          <span className="w-[20px] shrink-0 text-[14px] font-medium text-jet-black lg:w-[32px] lg:text-[20px]">
            {item.number}
          </span>
          <span className="min-w-0 flex-1 text-[14px] font-medium text-jet-black lg:text-[20px]">
            {item.question}
          </span>
          <span
            className={`inline-flex shrink-0 items-center justify-center rounded-[var(--radius-xl)] text-jet-black transition-colors duration-200 ${
              open
                ? desktopOnlyDefault
                  ? "size-[24px] lg:size-[36px] lg:bg-champion-blue"
                  : "size-[28px] bg-champion-blue lg:size-[36px]"
                : "size-[24px] lg:size-[36px]"
            }`}
          >
            <span className={open && desktopOnlyDefault ? "inline-flex lg:hidden" : "hidden"}>
              <FaqChevron open={false} />
            </span>
            <span className={open && desktopOnlyDefault ? "hidden lg:inline-flex" : "inline-flex"}>
              <FaqChevron open={open} />
            </span>
          </span>
        </button>
      </h3>
      {open && (
        <div
          id={panelId}
          className={`pt-sp-12 lg:pl-[48px] lg:pr-[40px] lg:pt-sp-12 ${
            desktopOnlyDefault ? "hidden lg:block" : "block"
          }`}
        >
          <p className="type-t3 text-carbon-gray">{item.answer}</p>
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  const { label, title, items, cta } = homeFaqSection;
  const [openIndex, setOpenIndex] = useState<number | null>(items.length - 1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const labelEl = root.querySelector("[data-faq-label]");
      if (labelEl) {
        gsap.from(labelEl, {
          y: 14,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const titleEl = root.querySelector("[data-faq-title]");
      if (titleEl) {
        gsap.from(titleEl, {
          y: 22,
          opacity: 0,
          filter: "blur(6px)",
          clipPath: "inset(0 0 100% 0)",
          duration: 0.95,
          delay: 0.06,
          ease: "expo.out",
          clearProps: "transform,opacity,filter,clipPath",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const rows = root.querySelectorAll("[data-faq-row]");
      if (rows.length) {
        gsap.from(rows, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          delay: 0.1,
          stagger: 0.06,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }

      const ctaCard = root.querySelector("[data-faq-cta]");
      if (ctaCard) {
        gsap.from(ctaCard, {
          y: 28,
          opacity: 0,
          duration: 0.95,
          delay: 0.16,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }
    });

    return () => mm.revert();
  }, []);

  const handleToggle = (index: number) => {
    setHasInteracted(true);
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div ref={rootRef} data-section="faq">
        <Section id="faq" className="bg-transparent">
          <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
            <div className="flex flex-col gap-sp-12">
              <div data-faq-label="" className="flex">
                <Label>{label}</Label>
              </div>
              <h2 data-faq-title="" className="type-h2 max-w-[900px] text-jet-black">
                {title}
              </h2>
            </div>

            <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-stretch lg:gap-sp-40">
              <div className="flex min-w-0 flex-col gap-sp-12 lg:w-[820px] lg:max-w-[62%]">
                {items.map((item, index) => (
                  <FaqRow
                    key={item.number}
                    item={item}
                    index={index}
                    open={openIndex === index}
                    desktopOnlyDefault={!hasInteracted && index === items.length - 1}
                    onToggle={() => handleToggle(index)}
                  />
                ))}
              </div>

              <div
                data-faq-cta=""
                className="group relative flex h-[340px] min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 lg:h-auto lg:rounded-[var(--radius-l)] lg:p-sp-24"
              >
                <Image
                  src={cta.mobileImageSrc}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(max-width: 1023px) 342px, 0px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:hidden"
                />
                <Image
                  src={cta.imageSrc}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(min-width: 1024px) 452px, 0px"
                  className="hidden object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:block"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-transparent to-black/50"
                />

                <div className="relative flex flex-col gap-sp-4 text-ice-white">
                  <span className="text-[20px] font-medium lg:text-[24px]">{cta.stat}</span>
                  <span className="text-[14px] lg:text-[16px]">{cta.statLabel}</span>
                </div>

                <div className="relative flex flex-col gap-sp-16 lg:gap-sp-24">
                  <div className="flex flex-col gap-sp-8">
                    <h3 className="text-[32px] font-medium leading-[1.3] text-ice-white lg:text-[40px]">
                      {cta.title}
                    </h3>
                    <p className="text-[14px] text-sky-blue lg:text-[16px]">{cta.description}</p>
                  </div>
                  <Link
                    href={cta.href}
                    className="group/btn flex w-full items-center justify-between rounded-[var(--radius-xl)] bg-ice-white py-sp-8 pl-sp-16 pr-sp-8 text-jet-black transition-[background-color,color,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[12px] hover:bg-electric-orange hover:text-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 lg:pl-sp-24"
                  >
                    <SlidingText
                      text={cta.buttonLabel}
                      direction="down"
                      trigger="hover"
                      className="type-t2 whitespace-nowrap"
                    />
                    <span className="relative inline-flex shrink-0 items-center overflow-hidden rounded-[var(--radius-xl)] bg-champion-blue p-sp-6 text-jet-black transition-[border-radius] duration-300 group-hover/btn:rounded-[8px] lg:p-sp-8">
                      <span className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-[150%] group-hover/btn:-translate-y-[150%] motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0 motion-reduce:group-hover/btn:translate-y-0">
                        <ArrowUpRightSvg className="size-[10px] lg:size-[16px]" />
                      </span>
                      <span className="pointer-events-none absolute inset-0 inline-flex items-center justify-center -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0 motion-reduce:hidden">
                        <ArrowUpRightSvg className="size-[10px] lg:size-[16px]" />
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </div>
    </Container>
  );
}
