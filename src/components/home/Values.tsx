import Image from "next/image";
import { ValuesAnimator } from "@/components/home/ValuesAnimator";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { Section } from "@/components/ui/Section";
import { SplitTitle } from "@/components/ui/SplitTitle";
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
              <Reveal y={16} className="flex lg:pt-sp-8">
                <Label>CORE VALUES</Label>
              </Reveal>
              <RevealText
                trigger="scroll"
                delay={0.08}
                className="type-h4 max-w-[867px] text-jet-black lg:flex-1"
              >
                {valuesHeroCopy}
              </RevealText>
            </div>

            <ValuesAnimator className="flex flex-col gap-sp-16 lg:flex-row lg:gap-sp-24">
              {/* Left card */}
              <article
                data-value-card=""
                className="group flex h-[300px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] bg-ice-white p-sp-16 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(34,34,34,0.08)] lg:h-[450px] lg:flex-1 lg:rounded-[var(--radius-l)] lg:p-sp-24"
              >
                <div className="flex flex-col gap-sp-16 lg:gap-sp-24">
                  <div className="flex flex-col gap-sp-6 lg:gap-sp-8">
                    <SplitTitle
                      as="h3"
                      trigger="scroll"
                      text={valuesGrowthCard.title}
                      className="type-h6 text-jet-black lg:text-[24px] lg:leading-[1.4]"
                    />
                    <RevealText trigger="scroll" delay={0.14} className="type-t3 text-steel-gray">
                      {valuesGrowthCard.description}
                    </RevealText>
                  </div>

                  <div className="flex flex-col items-start">
                    <div className="hidden flex-col gap-sp-4 lg:flex">
                      <p data-growth-stat="" className="type-h6 text-jet-black">
                        {valuesGrowthCard.stat.value}
                      </p>
                      <p className="type-t5 text-steel-gray">{valuesGrowthCard.stat.label}</p>
                    </div>
                    <div
                      data-growth-wave=""
                      className="relative mt-0 h-[75px] w-full max-w-[310px] lg:mt-0 lg:h-[110px] lg:max-w-[373px]"
                    >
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
                      className="group/cat flex flex-1 flex-col items-center gap-sp-12"
                    >
                      <span className="inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue p-sp-6 transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cat:scale-110 group-hover/cat:bg-electric-orange/25 lg:p-sp-8">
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
              <article
                data-value-card=""
                className="group flex h-[300px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] bg-champion-blue p-sp-16 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(180,219,249,0.55)] lg:h-[450px] lg:flex-1 lg:rounded-[var(--radius-l)] lg:p-sp-24"
              >
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-sp-12 gap-y-sp-4 lg:gap-x-sp-16">
                    <p className="type-h4 text-jet-black">{valuesTeamCard.heading}</p>
                    <div className="flex items-center">
                      {valuesTeamCard.avatarsMobile.map((src, index) => (
                        <div
                          key={src}
                          className={`relative size-[24px] overflow-hidden rounded-[var(--radius-xl)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 lg:hidden ${
                            index < valuesTeamCard.avatarsMobile.length - 1 ? "-mr-sp-8" : ""
                          }`}
                        >
                          <Image src={src} alt="" fill sizes="24px" className="object-cover" />
                        </div>
                      ))}
                      {valuesTeamCard.avatars.map((src, index) => (
                        <div
                          key={`d-${src}`}
                          className={`relative hidden size-[32px] overflow-hidden rounded-[var(--radius-xl)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:scale-115 group-hover:scale-105 lg:block ${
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
                  <SplitTitle
                    as="h3"
                    trigger="scroll"
                    delay={0.08}
                    text={valuesTeamCard.title}
                    className="type-h5 text-[24px] text-jet-black"
                  />
                  <span className="inline-flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-12 group-hover:scale-110">
                    <Icon name="teamwork" size={32} />
                  </span>
                </div>
              </article>

              {/* Right card */}
              <article
                data-value-card=""
                className="group relative flex h-[300px] flex-col justify-between overflow-hidden rounded-[var(--radius-m)] p-sp-16 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(34,34,34,0.18)] lg:h-[450px] lg:flex-1 lg:rounded-[var(--radius-l)] lg:p-sp-24"
              >
                <Image
                  src={valuesCharacterCard.mobileImageSrc}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 100vw, 0px"
                  className="object-cover object-[center_15%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:hidden"
                  aria-hidden
                />
                <Image
                  src={valuesCharacterCard.imageSrc}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 422px, 0px"
                  className="hidden object-cover object-[center_14%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:block"
                  aria-hidden
                />
                <div className="relative z-10 flex items-center gap-sp-12">
                  <Image
                    src={valuesCharacterCard.titleIconSrc}
                    alt=""
                    width={20}
                    height={20}
                    className="size-[18px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90 lg:size-[20px]"
                    aria-hidden
                  />
                  <SplitTitle
                    as="h3"
                    trigger="scroll"
                    delay={0.14}
                    text={valuesCharacterCard.title}
                    className="type-h6 text-ice-white"
                  />
                </div>
                <ul className="relative z-10 flex flex-col gap-sp-12 overflow-hidden rounded-[var(--radius-m)] bg-ice-white/[0.08] p-sp-16 ring-1 ring-inset ring-ice-white/30 backdrop-blur-md transition-[background-color,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-ice-white/[0.14] group-hover:ring-ice-white/50">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-y-full -left-1/2 w-1/2 -rotate-25 bg-linear-to-r from-transparent via-ice-white/20 to-transparent opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-[125%] group-hover:opacity-100 motion-reduce:hidden"
                  />
                  {valuesCharacterCard.items.map((item) => (
                    <li
                      key={item.label}
                      className="relative flex items-center justify-between gap-sp-8 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1"
                    >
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
            </ValuesAnimator>
          </div>
        </Section>
      </div>
    </Container>
  );
}
