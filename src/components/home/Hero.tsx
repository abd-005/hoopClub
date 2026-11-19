import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

const ATHLETES = [
  { src: "/images/home/hero-avatar-1.png", alt: "HoopClub athlete" },
  { src: "/images/home/hero-avatar-2.png", alt: "HoopClub athlete" },
  { src: "/images/home/hero-avatar-3.png", alt: "HoopClub athlete" },
] as const;

function SocialProof({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex items-center justify-end rounded-[var(--radius-xl)] bg-ice-white text-jet-black ${
        compact ? "gap-sp-12 py-sp-4 pl-sp-4 pr-sp-12" : "gap-sp-16 py-sp-8 pl-sp-8 pr-sp-16"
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
            } rounded-[var(--radius-xl)] object-cover`}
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
      href="/program-details"
      className={`inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-ice-white text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black ${
        compact ? "gap-sp-8 py-sp-8 pl-sp-16 pr-sp-8" : "gap-sp-12 py-sp-8 pl-sp-24 pr-sp-8"
      }`}
    >
      <span className="type-t2 whitespace-nowrap">Start Training</span>
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-champion-blue ${
          compact ? "p-sp-6" : "p-sp-8"
        }`}
      >
        <Icon name="arrow-up-right" size={compact ? 8 : 16} />
      </span>
    </Link>
  );
}

function ScrollHint({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-sp-8 text-ice-white">
      <span className={`${compact ? "type-t3" : "type-h6"} whitespace-nowrap`}>Scroll Down</span>
      <Icon name="mouse" size={compact ? 16 : 22} />
    </div>
  );
}

export function Hero() {
  return (
    <main className="flex-1">
      <Container>
        <Section className="relative isolate h-[720px] overflow-hidden rounded-[8px] bg-champion-blue pt-sp-64 pb-sp-24 lg:h-[900px] lg:rounded-[var(--radius-l)] lg:pt-[128px] lg:pb-sp-48">
          <Image
            src="/images/home/hero-mobile.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 358px, 0px"
            className="object-cover object-bottom lg:hidden"
          />
          <Image
            src="/images/home/hero.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1312px, 0px"
            className="hidden object-cover object-bottom lg:block"
          />

          <Image
            src="/images/home/hero-overlay-mobile.svg"
            alt=""
            fill
            sizes="(max-width: 1023px) 600px, 0px"
            className="pointer-events-none object-fill opacity-70 lg:hidden"
          />
          <Image
            src="/images/home/hero-overlay-desktop.svg"
            alt=""
            fill
            sizes="(min-width: 1024px) 800px, 0px"
            className="pointer-events-none hidden object-fill opacity-70 lg:block"
          />

          <div className="pointer-events-none absolute left-1/2 top-[114px] h-[285px] w-[290px] -translate-x-1/2 lg:top-[134px] lg:h-[850px] lg:w-[861px]">
            <Image
              src="/images/home/hero-ball.png"
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 1023px) 290px, 861px"
              className="object-contain"
            />
          </div>

          <div className="relative z-10 flex h-full flex-col justify-between gap-sp-24">
            <div className="flex flex-1 items-start justify-between gap-sp-48">
              <h1 className="type-h1 max-w-full text-ice-white lg:w-[752px]">
                Hoop Building Athletes Beyond Basketball
              </h1>

              <div className="hidden w-[333px] shrink-0 pt-sp-24 lg:block">
                <div className="flex h-[226px] flex-col gap-sp-8 overflow-hidden rounded-[var(--radius-l)] bg-jet-black/20 p-sp-16 backdrop-blur-sm">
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
                        <Icon name="checked" size={16} className="text-ice-white" />
                        <span className="type-t5 whitespace-nowrap text-ice-white">Professional Coach</span>
                      </span>
                      <span className="flex items-center gap-sp-6">
                        <Icon name="prize" size={16} />
                        <span className="type-t5 whitespace-nowrap text-ice-white">Competition Ready</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex w-full flex-col gap-sp-24 lg:flex-row lg:items-end lg:justify-between">
              <div className="hidden pb-sp-64 lg:block">
                <ScrollHint />
              </div>

              <div className="flex w-full flex-col gap-sp-24 lg:w-[480px] lg:gap-sp-40">
                <div className="flex flex-col gap-sp-16 lg:gap-sp-24">
                  <div className="lg:hidden">
                    <SocialProof compact />
                  </div>
                  <div className="hidden lg:block">
                    <SocialProof />
                  </div>
                  <p className="type-t3 text-ice-white lg:text-[18px] lg:leading-[1.5]">
                    HoopClub Basketball Academy develops athletes through structured training, expert coaching,
                    and competitive opportunities from beginner to professional players.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-sp-16 lg:block">
                  <div className="lg:hidden">
                    <CtaLink compact />
                  </div>
                  <div className="hidden lg:block">
                    <CtaLink />
                  </div>
                  <div className="lg:hidden">
                    <ScrollHint compact />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </Container>
    </main>
  );
}
