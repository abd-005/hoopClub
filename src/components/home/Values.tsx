import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import {
  valuesCharacterCard,
  valuesGrowthCard,
  valuesHeroCopy,
  valuesTeamCard,
} from "@/data/home";

export function Values() {
  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <div data-section="values">
        <Section id="values" className="bg-sky-blue lg:bg-transparent">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col gap-sp-12 lg:flex-row lg:items-start lg:justify-between lg:gap-sp-24">
            <div className="flex lg:pt-sp-8">
              <Label>CORE VALUES</Label>
            </div>
            <p className="type-h4 max-w-[867px] text-jet-black lg:flex-1">{valuesHeroCopy}</p>
          </div>

          <div className="flex flex-col gap-sp-16 lg:flex-row lg:gap-sp-24">
            {/* Left card */}
            <article className="flex h-[300px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:h-[450px] lg:flex-1 lg:rounded-[var(--radius-l)] lg:p-sp-24">
              <div className="flex flex-col gap-sp-16 lg:gap-sp-24">
                <div className="flex flex-col gap-sp-6 lg:gap-sp-8">
                  <h3 className="type-h6 text-jet-black lg:text-[24px] lg:leading-[1.4]">
                    {valuesGrowthCard.title}
                  </h3>
                  <p className="type-t3 text-steel-gray">{valuesGrowthCard.description}</p>
                </div>

                <div className="flex flex-col items-start">
                  <div className="hidden flex-col gap-sp-4 lg:flex">
                    <p className="type-h6 text-jet-black">{valuesGrowthCard.stat.value}</p>
                    <p className="type-t5 text-steel-gray">{valuesGrowthCard.stat.label}</p>
                  </div>
                  <div className="relative mt-0 h-[75px] w-full max-w-[310px] lg:mt-0 lg:h-[110px] lg:max-w-[373px]">
                    <Image
                      src="/images/home/values/growth-vector-mobile.svg"
                      alt=""
                      fill
                      className="object-contain object-left lg:hidden"
                      aria-hidden
                    />
                    <Image
                      src="/images/home/values/growth-vector.svg"
                      alt=""
                      fill
                      className="hidden object-contain object-left lg:block"
                      aria-hidden
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-sp-16 lg:gap-0">
                {valuesGrowthCard.categories.map((category) => (
                  <div
                    key={category.label}
                    className="flex flex-1 flex-col items-center gap-sp-12"
                  >
                    <span className="inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue p-sp-6 lg:p-sp-8">
                      <Image
                        src={category.iconSrc}
                        alt=""
                        width={16}
                        height={16}
                        className="size-[12px] lg:size-[16px]"
                        aria-hidden
                      />
                    </span>
                    <p className="type-t5 text-center text-jet-black">{category.label}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* Middle card */}
            <article className="flex h-[300px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] bg-champion-blue p-sp-16 lg:h-[450px] lg:flex-1 lg:rounded-[var(--radius-l)] lg:p-sp-24">
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-x-sp-12 gap-y-sp-4 lg:gap-x-sp-16">
                  <p className="type-h4 text-jet-black">{valuesTeamCard.heading}</p>
                  <div className="flex items-center">
                    {valuesTeamCard.avatarsMobile.map((src, index) => (
                      <div
                        key={src}
                        className={`relative size-[24px] overflow-hidden rounded-[var(--radius-xl)] lg:hidden ${
                          index < valuesTeamCard.avatarsMobile.length - 1 ? "-mr-sp-8" : ""
                        }`}
                      >
                        <Image src={src} alt="" fill sizes="24px" className="object-cover" />
                      </div>
                    ))}
                    {valuesTeamCard.avatars.map((src, index) => (
                      <div
                        key={`d-${src}`}
                        className={`relative hidden size-[32px] overflow-hidden rounded-[var(--radius-xl)] lg:block ${
                          index < valuesTeamCard.avatars.length - 1 ? "-mr-sp-8" : ""
                        }`}
                      >
                        <Image src={src} alt="" fill sizes="32px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <p className="type-h4 text-jet-black lg:hidden">{valuesTeamCard.headingTail}</p>
                </div>
                <p className="type-h4 text-jet-black">
                  <span className="hidden lg:inline">{valuesTeamCard.headingTail} </span>
                  {valuesTeamCard.description}
                </p>
              </div>

              <div className="flex items-start justify-between">
                <p className="type-h5 text-[24px] text-jet-black">{valuesTeamCard.title}</p>
                <Icon name="teamwork" size={32} />
              </div>
            </article>

            {/* Right card */}
            <article className="relative flex h-[300px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 lg:h-[450px] lg:flex-1 lg:rounded-[var(--radius-l)] lg:p-sp-24">
              <Image
                src={valuesCharacterCard.mobileImageSrc}
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 0px"
                className="object-cover object-bottom lg:hidden"
                aria-hidden
              />
              <Image
                src={valuesCharacterCard.imageSrc}
                alt=""
                fill
                sizes="(min-width: 1024px) 422px, 0px"
                className="hidden object-cover object-bottom lg:block"
                aria-hidden
              />
              <div className="relative z-10 flex items-center gap-sp-12">
                <Image
                  src={valuesCharacterCard.titleIconSrc}
                  alt=""
                  width={20}
                  height={20}
                  className="size-[18px] lg:size-[20px]"
                  aria-hidden
                />
                <p className="type-h6 text-ice-white">{valuesCharacterCard.title}</p>
              </div>
              <ul className="relative z-10 flex flex-col gap-sp-12 rounded-[var(--radius-m)] p-sp-16">
                {valuesCharacterCard.items.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-sp-8">
                    <span className="type-t3 text-ice-white lg:text-[16px]">{item.label}</span>
                    <Image
                      src={item.iconSrc}
                      alt=""
                      width={20}
                      height={20}
                      className="size-[16px] lg:size-[20px]"
                      aria-hidden
                    />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
        </Section>
      </div>
    </Container>
  );
}
