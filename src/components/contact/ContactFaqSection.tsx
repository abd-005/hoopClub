"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaqRow } from "@/components/home/FAQ";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import {
  contactFaqCategories,
  contactFaqSection,
  type ContactFaqCategory,
} from "@/data/contact";

export function ContactFaqSection() {
  const { label, title, description, items, cta } = contactFaqSection;
  const [activeCategory, setActiveCategory] = useState<ContactFaqCategory>("training");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleItems = items.filter((item) => item.category === activeCategory);

  const selectCategory = (category: ContactFaqCategory) => {
    setActiveCategory(category);
    setOpenIndex(null);
  };

  return (
    <Container>
      <Section id="faq" className="bg-sky-blue py-sp-32 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 max-w-[900px] text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[760px] text-steel-gray lg:text-[16px]">{description}</p>
          </div>

          <div className="flex flex-col gap-sp-24 lg:grid lg:grid-cols-[minmax(0,850px)_minmax(280px,1fr)] lg:items-start lg:gap-sp-48">
            <div
              role="group"
              aria-label="FAQ categories"
              className="order-1 flex flex-wrap gap-sp-12 lg:order-none lg:col-start-2 lg:row-start-1"
            >
              {contactFaqCategories.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectCategory(category.id)}
                    className={`type-t2 rounded-[var(--radius-xl)] px-sp-16 py-sp-8 lg:px-sp-24 lg:py-sp-12 ${
                      active
                        ? "bg-champion-blue text-jet-black"
                        : "bg-ice-white text-jet-black hover:bg-champion-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="order-2 flex min-w-0 flex-col gap-sp-12 lg:order-none lg:col-start-1 lg:row-span-2 lg:row-start-1">
              {visibleItems.map((item, index) => (
                <FaqRow
                  key={item.number}
                  item={item}
                  index={index}
                  idPrefix="contact-faq"
                  open={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </div>

            <Link
              href={cta.href}
              className="group relative isolate order-3 flex h-[200px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 text-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:order-none lg:col-start-2 lg:row-start-2 lg:h-[220px] lg:rounded-[var(--radius-l)]"
            >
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
                sizes="(min-width: 1024px) 414px, 0px"
                className="hidden object-cover lg:block"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/25 to-black/65" />

              <span className="relative flex flex-col gap-sp-8">
                <span className="flex items-center rounded-[var(--radius-xl)] bg-black/25 px-sp-8 py-sp-4">
                  {cta.mobileAvatars.map((src) => (
                    <Image
                      key={`mobile-${src}`}
                      src={src}
                      alt=""
                      aria-hidden
                      width={20}
                      height={20}
                      className="-mr-sp-4 size-[20px] rounded-full object-cover last:mr-0 lg:hidden"
                    />
                  ))}
                  {cta.avatars.map((src) => (
                    <Image
                      key={`desktop-${src}`}
                      src={src}
                      alt=""
                      aria-hidden
                      width={20}
                      height={20}
                      className="-mr-sp-4 hidden size-[20px] rounded-full object-cover last:mr-0 lg:block"
                    />
                  ))}
                </span>
                <span className="text-[20px] font-medium leading-[1.4] lg:text-[24px]">{cta.title}</span>
              </span>

              <span className="relative flex items-center justify-center rounded-[var(--radius-xl)] bg-ice-white px-sp-16 py-sp-8 text-[14px] font-medium text-jet-black transition-colors group-hover:bg-champion-blue">
                {cta.buttonLabel}
                <Icon name="arrow-up-right" size={12} className="ml-sp-8" />
              </span>
            </Link>
          </div>
        </div>
      </Section>
    </Container>
  );
}
