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
      href="/program-details/shooting-skills-lab"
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
    <div className={`flex items-center text-ice-white ${compact ? "gap-sp-6" : "gap-sp-8"}`}>
      <span className={`${compact ? "type-t3" : "type-h6"} whitespace-nowrap`}>Scroll Down</span>
      <Icon name="mouse" size={compact ? 16 : 22} />
    </div>
  );
}

export function Hero() {
  return (
    <main className="flex-1">
      <Container className="pt-sp-8 lg:pt-sp-16">
        <div className="relative isolate h-[700px] overflow-hidden rounded-[8px] bg-champion-blue lg:h-[900px] lg:rounded-[var(--radius-l)]">
          <Image
            src="/images/home/hero-mobile.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1023px) 374px, 0px"
            className="object-cover object-bottom lg:hidden"
          />
          <Image
            src="/images/home/hero.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1408px, 0px"
            className="hidden object-cover object-bottom lg:block"
          />

          <Section className="relative z-10 flex h-full flex-col gap-sp-24 pb-sp-24 pt-[60px] lg:gap-sp-48 lg:pb-sp-48 lg:pt-[128px]">
            <div className="relative flex flex-1 flex-col justify-between gap-sp-24">
              <div className="pointer-events-none absolute left-1/2 top-[114px] z-[1] h-[285px] w-[290px] -translate-x-1/2 lg:top-[134px] lg:h-[850px] lg:w-[861.596px]">
                <Image
                  src="/images/home/hero-ball.webp"
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 1023px) 290px, 862px"
                  className="object-contain"
                />
              </div>

              <div className="flex items-start justify-between gap-sp-48">
                <h1 className="type-h1 text-ice-white lg:w-[752px]">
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

              <div className="relative z-[2] flex w-full flex-col gap-sp-24 lg:flex-row lg:items-center lg:justify-between">
                <div className="hidden pb-sp-64 lg:block">
                  <ScrollHint />
                </div>

                <div className="relative flex w-full flex-col gap-sp-24 lg:w-[480px] lg:gap-sp-40">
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

                  <div className="relative z-10 flex items-center justify-between gap-sp-16 lg:block">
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
        </div>
      </Container>
    </main>
  );
}
