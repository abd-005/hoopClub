import Image from "next/image";
import Link from "next/link";
import { HeroAnimator } from "@/components/home/HeroAnimator";
import { ScrollDownButton } from "@/components/home/ScrollDownButton";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SlidingText } from "@/components/ui/SlidingText";
import { SplitTitle } from "@/components/ui/SplitTitle";

const ATHLETES = [
  { src: "/images/home/hero-avatar-1.png", alt: "HoopClub athlete" },
  { src: "/images/home/hero-avatar-2.png", alt: "HoopClub athlete" },
  { src: "/images/home/hero-avatar-3.png", alt: "HoopClub athlete" },
] as const;

function SocialProof({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex items-center justify-end rounded-[var(--radius-xl)] bg-ice-white text-jet-black ${
        compact ? "gap-sp-12 py-sp-4 pl-sp-4 pr-sp-12" : "gap-sp-24 py-sp-8 pl-sp-8 pr-sp-16"
      }`}
    >
      <div className="flex items-center">
        {ATHLETES.map((athlete, index) => (
          <Image
            key={athlete.src}
            src={athlete.src}
            alt={athlete.alt}
            width={compact ? 24 : 32}
            height={compact ? 24 : 32}
            className={`${compact ? "h-[24px] w-[24px]" : "h-[32px] w-[32px]"} ${
              index < ATHLETES.length - 1 ? (compact ? "-mr-sp-6" : "-mr-sp-8") : ""
            } rounded-[var(--radius-xl)] object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:scale-110`}
          />
        ))}
      </div>
      <span className={`${compact ? "type-t2" : "type-h6"} whitespace-nowrap`}>
        500+ Basketball Academy Athletes
      </span>
    </div>
  );
}

function CtaLink({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/program-details/shooting-skills-lab"
      className={`group inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-ice-white text-jet-black transition-[background-color,color,border-radius,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[12px] hover:bg-electric-orange hover:text-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black ${
        compact ? "gap-sp-8 py-sp-8 pl-sp-16 pr-sp-8" : "gap-sp-12 py-sp-8 pl-sp-24 pr-sp-8"
      }`}
    >
      <SlidingText
        text="Start Training"
        direction="down"
        className="type-t2 whitespace-nowrap"
      />
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center overflow-hidden rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rounded-[8px] ${
          compact ? "p-sp-6" : "p-sp-8"
        }`}
      >
        <span className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
          <Icon name="arrow-up-right" size={compact ? 8 : 16} />
        </span>
        <span className="pointer-events-none absolute inset-0 inline-flex items-center justify-center -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden">
          <Icon name="arrow-up-right" size={compact ? 8 : 16} />
        </span>
      </span>
    </Link>
  );
}

export function Hero() {
  return (
    <main className="flex-1">
      <Container className="pt-sp-8 lg:pt-sp-16">
        <HeroAnimator className="relative isolate h-[700px] overflow-hidden rounded-[8px] bg-champion-blue lg:h-[900px] lg:rounded-[var(--radius-l)]">
          <Image
            src="/images/home/hero-mobile.png"
            alt=""
            fill
            priority
            data-hero-bg=""
            sizes="(max-width: 1023px) 374px, 0px"
            className="object-cover object-[center_62%] lg:hidden"
          />
          <Image
            src="/images/home/hero.webp"
            alt=""
            fill
            priority
            data-hero-bg=""
            sizes="(min-width: 1024px) 1408px, 0px"
            className="hidden object-cover object-bottom lg:block"
          />

          <Section className="relative z-10 flex h-full flex-col gap-sp-24 pb-sp-24 pt-[60px] lg:gap-sp-48 lg:pb-sp-48 lg:pt-[128px]">
            <div className="relative flex flex-1 flex-col justify-between gap-sp-24">
              <div
                data-hero-ball=""
                className="pointer-events-none absolute left-[calc(50%+5px)] top-[63px] z-[1] h-[390px] w-[360px] -translate-x-1/2 lg:left-[calc(50%+15px)] lg:top-[-18px] lg:h-[1164px] lg:w-[1074px]"
              >
                <div data-hero-ball-inner="" className="relative size-full">
                  <Image
                    src="/images/home/hero-ball.webp"
                    alt=""
                    fill
                    loading="eager"
                    sizes="(max-width: 1023px) 360px, 1074px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex items-start justify-between gap-sp-48">
                <SplitTitle
                  as="h1"
                  trigger="mount"
                  delay={0.12}
                  text="Hoop Building Athletes Beyond Basketball"
                  className="type-h1 text-ice-white lg:w-[752px]"
                />

                <div
                  data-hero-card=""
                  className="hidden w-[333px] shrink-0 pt-sp-24 lg:block"
                >
                  <div className="flex h-[226px] flex-col gap-sp-8 overflow-hidden rounded-[var(--radius-l)] bg-ice-white/[0.04] p-sp-16 ring-1 ring-inset ring-ice-white/25 backdrop-blur-md transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:ring-ice-white/45">
                    <div className="relative min-h-0 flex-1 overflow-hidden rounded-[8px]">
                      <Image
                        src="/images/home/hero-card.png"
                        alt="HoopClub training session"
                        fill
                        sizes="301px"
                        className="object-cover object-bottom"
                      />
                    </div>
                    <div className="flex flex-col gap-sp-6">
                      <p className="type-t2 text-ice-white">Become A Skilled Hooper This Season</p>
                      <div className="flex items-center gap-sp-12">
                        <span className="flex items-center gap-sp-6">
                          <Icon name="user" size={16} className="text-ice-white" />
                          <span className="type-t5 whitespace-nowrap text-ice-white">Professional Coach</span>
                        </span>
                        <span className="flex items-center gap-sp-6">
                          <Icon name="prize" size={16} className="brightness-0 invert" />
                          <span className="type-t5 whitespace-nowrap text-ice-white">Competition Ready</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-[2] flex w-full flex-col gap-sp-24 lg:flex-row lg:items-center lg:justify-between">
                <div data-hero-scroll="" className="hidden pb-sp-64 lg:block">
                  <ScrollDownButton />
                </div>

                <div
                  data-hero-copy=""
                  className="relative flex w-full flex-col gap-sp-24 lg:w-[480px] lg:gap-sp-40"
                >
                  <div className="pointer-events-none absolute left-1/2 top-[calc(50%-0.5px)] z-0 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 lg:hidden">
                    <Image
                      src="/images/home/hero-overlay-mobile.svg"
                      alt=""
                      width={680}
                      height={480}
                      className="absolute -left-sp-40 -top-sp-40 max-w-none"
                    />
                  </div>
                  <div className="pointer-events-none absolute right-[-112px] top-[calc(50%-3.5px)] z-0 hidden h-[500px] w-[800px] -translate-y-1/2 lg:block">
                    <Image
                      src="/images/home/hero-overlay-desktop.svg"
                      alt=""
                      width={880}
                      height={580}
                      className="absolute -left-sp-40 -top-sp-40 max-w-none"
                    />
                  </div>

                  <div className="relative z-10 flex flex-col gap-sp-16 lg:gap-sp-24">
                    <div className="flex lg:hidden">
                      <SocialProof compact />
                    </div>
                    <div className="hidden lg:flex">
                      <SocialProof />
                    </div>
                    <p className="type-t3 text-ice-white lg:text-[18px] lg:leading-[1.5]">
                      HoopClub Basketball Academy develops athletes through structured training, expert coaching,
                      and competitive opportunities from beginner to professional players.
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-sp-16 lg:block">
                    <div className="lg:hidden">
                      <CtaLink compact />
                    </div>
                    <div className="hidden lg:block">
                      <CtaLink />
                    </div>
                    <div className="lg:hidden">
                      <ScrollDownButton compact />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>
        </HeroAnimator>
      </Container>
    </main>
  );
}
