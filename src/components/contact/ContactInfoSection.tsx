import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { contactInfo } from "@/data/contact";

const contactCards = [
  {
    key: "email",
    icon: "envelope" as const,
    value: contactInfo.email.value,
    description: contactInfo.email.description,
    href: `mailto:${contactInfo.email.value}`,
  },
  {
    key: "phone",
    icon: "phone" as const,
    value: contactInfo.phone.value,
    description: contactInfo.phone.description,
    href: `tel:${contactInfo.phone.href}`,
  },
  {
    key: "location",
    icon: "basketball-court" as const,
    value: contactInfo.location.value,
    description: contactInfo.location.description,
  },
];

export function ContactInfoSection() {
  return (
    <Container>
      <Section id="contact-info" className="bg-ice-white py-sp-32 lg:py-sp-48">
        <div className="flex flex-col gap-sp-32 overflow-hidden rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:gap-sp-48 lg:rounded-[var(--radius-l)] lg:px-sp-48 lg:pb-sp-48 lg:pt-sp-40">
          <div className="flex flex-col gap-sp-12 text-center">
            <Label className="justify-center">{contactInfo.label}</Label>
            <h2 className="type-h2 text-jet-black">{contactInfo.title}</h2>
            <p className="type-t3 mx-auto max-w-[720px] text-steel-gray lg:text-[16px]">
              {contactInfo.description}
            </p>
          </div>

          <div className="flex flex-col gap-sp-32 lg:gap-sp-24">
            <div className="relative h-[160px] overflow-hidden rounded-[var(--radius-m)] bg-sky-blue lg:h-[360px] lg:rounded-[var(--radius-l)]">
              <Image
                src={contactInfo.mapMobileSrc}
                alt={contactInfo.mapAlt}
                fill
                sizes="(max-width: 1023px) 342px, 0px"
                className="object-cover lg:hidden"
              />
              <Image
                src={contactInfo.mapSrc}
                alt={contactInfo.mapAlt}
                fill
                sizes="(min-width: 1024px) 1312px, 0px"
                className="hidden object-cover lg:block"
              />
            </div>

            <div className="grid gap-sp-12 lg:grid-cols-3 lg:gap-sp-24">
              {contactCards.map((card) => {
                const content = (
                  <>
                    <span className="inline-flex rounded-[var(--radius-xl)] bg-champion-blue p-sp-12">
                      <Icon name={card.icon} size={24} className="text-jet-black" />
                    </span>
                    <span className="flex flex-col gap-sp-8">
                      <span className="type-h5 text-jet-black">{card.value}</span>
                      <span className="type-t3 text-carbon-gray lg:text-[16px]">{card.description}</span>
                    </span>
                  </>
                );

                return (
                  <div
                    key={card.key}
                    className="flex flex-col items-center gap-sp-16 rounded-[var(--radius-m)] bg-sky-blue p-sp-16 text-center lg:gap-sp-24 lg:rounded-[var(--radius-l)] lg:p-sp-32"
                  >
                    {"href" in card && card.href ? (
                      <a
                        href={card.href}
                        className="flex flex-col items-center gap-sp-16 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:gap-sp-24"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
