"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeFaqSection, type HomeFaqItem } from "@/data/home";

export function FaqRow({
  item,
  index,
  open,
  onToggle,
  idPrefix = "faq",
}: {
  item: HomeFaqItem;
  index: number;
  open: boolean;
  onToggle: () => void;
  idPrefix?: string;
}) {
  const panelId = `${idPrefix}-panel-${index}`;

  return (
    <div className="rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:p-sp-24">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start gap-sp-12 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:items-center lg:gap-sp-16"
        >
          <span className="w-[20px] shrink-0 text-[14px] font-medium text-jet-black lg:w-[32px] lg:text-[20px]">
            {item.number}
          </span>
          <span className="min-w-0 flex-1 text-[14px] font-medium text-jet-black lg:text-[20px]">
            {item.question}
          </span>
          <span
            className={`inline-flex shrink-0 items-center justify-center ${
              open
                ? "size-[28px] rounded-[var(--radius-l)] bg-champion-blue lg:size-[36px]"
                : "pt-sp-6 lg:pt-0"
            }`}
          >
            <Icon
              name={open ? "minus" : "arrow-up-right"}
              size={open ? 14 : 12}
              className={open ? "text-jet-black" : "text-jet-black lg:hidden"}
            />
            {!open && (
              <Icon name="arrow-up-right" size={20} className="hidden text-jet-black lg:inline-block" />
            )}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        hidden={!open}
        className="pt-sp-12 lg:pl-[48px] lg:pr-[40px] lg:pt-sp-12"
      >
        <p className="type-t3 text-carbon-gray">{item.answer}</p>
      </div>
    </div>
  );
}

export function FAQ() {
  const { label, title, items, cta } = homeFaqSection;
  const [openIndex, setOpenIndex] = useState<number | null>(items.length - 1);

  return (
    <Container>
      <div data-section="faq">
        <Section id="faq" className="bg-sky-blue py-sp-32 lg:bg-ice-white lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 max-w-[900px] text-jet-black">{title}</h2>
          </div>

          <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-stretch lg:gap-sp-40">
            <div className="flex min-w-0 flex-col gap-sp-12 lg:w-[820px] lg:max-w-[62%]">
              {items.map((item, index) => (
                <FaqRow
                  key={item.number}
                  item={item}
                  index={index}
                  open={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>

            <div className="relative flex h-[340px] min-w-0 flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 lg:h-auto lg:rounded-[var(--radius-l)] lg:p-sp-24">
              <Image
                src={cta.mobileImageSrc}
                alt=""
                aria-hidden
                fill
                sizes="(max-width: 1023px) 342px, 0px"
                className="object-cover lg:hidden"
              />
              <Image
                src={cta.imageSrc}
                alt=""
                aria-hidden
                fill
                sizes="(min-width: 1024px) 452px, 0px"
                className="object-cover"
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
                  className="flex w-full items-center justify-between rounded-[var(--radius-xl)] bg-ice-white py-sp-8 pl-sp-16 pr-sp-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 lg:pl-sp-24"
                >
                  <span className="type-t2 whitespace-nowrap text-jet-black">
                    {cta.buttonLabel}
                  </span>
                  <span className="inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-champion-blue p-sp-6 lg:p-sp-8">
                    <Icon name="arrow-up-right" size={8} className="lg:hidden" />
                    <Icon name="arrow-up-right" size={16} className="hidden lg:inline-block" />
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
