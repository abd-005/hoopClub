import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { contactFormCopy } from "@/data/contact";

const pointIcons = ["user", "muscle", "star"] as const;

export function ContactFormSection() {
  const { image, label, title, description } = contactFormCopy;

  return (
    <Container>
      <Section id="message" className="bg-sky-blue py-sp-32 lg:py-sp-48">
        <div className="grid gap-sp-32 lg:grid-cols-2 lg:gap-sp-64">
          <div className="relative isolate order-1 h-[360px] overflow-hidden rounded-[var(--radius-m)] p-sp-12 lg:order-none lg:h-auto lg:min-h-[654px] lg:rounded-[var(--radius-l)] lg:p-sp-24">
            <Image
              src={image.mobileSrc}
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 1023px) 342px, 0px"
              className="object-cover object-bottom lg:hidden"
            />
            <Image
              src={image.src}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 624px, 0px"
              className="hidden object-cover object-bottom lg:block"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/55"
            />
            <div className="relative flex h-full flex-col justify-between text-ice-white">
              <div className="flex items-center justify-between gap-sp-8 text-[14px] font-medium lg:text-[20px]">
                <span>{image.established}</span>
                <span className="text-right">{image.brand}</span>
              </div>
              <div className="flex flex-col gap-sp-8">
                {image.points.map((point, index) => (
                  <div
                    key={point}
                    className="flex w-fit items-center gap-sp-12 rounded-[var(--radius-xl)] bg-black/20 px-sp-12 py-sp-8"
                  >
                    <Icon name={pointIcons[index]} size={14} className="shrink-0" />
                    <span className="text-[12px] leading-[1.35] lg:text-[18px]">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="order-2 flex flex-col gap-sp-32 lg:order-none lg:gap-sp-48">
            <div className="flex flex-col gap-sp-12">
              <Label>{label}</Label>
              <h2 className="type-h2 text-jet-black">{title}</h2>
              <p className="type-t3 max-w-[560px] text-steel-gray lg:text-[16px]">{description}</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </Section>
    </Container>
  );
}
