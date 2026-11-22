import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { homeProgramSection } from "@/data/home";

function SlideButtons() {
  return (
    <div className="flex items-center gap-sp-8 lg:gap-sp-12">
      <button
        type="button"
        aria-label="Previous"
        disabled
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:size-[40px]"
      >
        <span className="inline-flex lg:hidden">
          <Icon name="chevron-left" size={12} />
        </span>
        <span className="hidden lg:inline-flex">
          <Icon name="chevron-left" size={16} />
        </span>
      </button>
      <button
        type="button"
        aria-label="Next"
        disabled
        className="inline-flex size-[32px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:size-[40px]"
      >
        <span className="inline-flex lg:hidden">
          <Icon name="chevron-right" size={12} />
        </span>
        <span className="hidden lg:inline-flex">
          <Icon name="chevron-right" size={16} />
        </span>
      </button>
    </div>
  );
}

export function Program() {
  const { label, title, description, featured, rating, cta } = homeProgramSection;

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <section id="program">
        <div className="flex flex-col gap-sp-32 overflow-hidden rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:gap-sp-64 lg:rounded-[var(--radius-l)] lg:px-sp-48 lg:pb-sp-48 lg:pt-[40px]">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[760px] text-steel-gray">{description}</p>
          </div>

          {/* Mobile */}
          <div className="flex flex-col gap-sp-16 lg:hidden">
            <div className="relative h-[340px] w-full overflow-hidden rounded-[var(--radius-m)]">
              <Image
                src={featured.images.mobile}
                alt={featured.title}
                fill
                sizes="(max-width: 1023px) 342px, 0px"
                className="object-cover object-bottom"
              />
            </div>
            <div className="flex flex-col gap-sp-8">
              <h3 className="type-h5 text-jet-black">{featured.title}</h3>
              <div className="flex items-center gap-sp-12">
                <Icon name="users" size={16} />
                <p className="type-t3 text-jet-black">{featured.age}</p>
              </div>
              <p className="type-t3 text-carbon-gray">{featured.description}</p>
            </div>
            <div className="mt-sp-16 flex items-center justify-between">
              <Link
                href={cta.href}
                className="inline-flex h-[36px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue px-sp-16 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
              >
                <span className="type-t2 whitespace-nowrap">{cta.label}</span>
              </Link>
              <SlideButtons />
            </div>
          </div>

          {/* Desktop */}
          <div className="hidden gap-sp-24 lg:flex">
            <div className="flex flex-1 flex-col justify-between gap-sp-24">
              <div className="flex gap-sp-24">
                <div className="relative h-[260px] flex-1 overflow-hidden rounded-[var(--radius-l)]">
                  <Image
                    src={featured.images.desktopLeftTop}
                    alt=""
                    fill
                    sizes="20vw"
                    className="object-cover"
                    aria-hidden
                  />
                </div>
                <div className="relative h-[260px] flex-1 overflow-hidden rounded-[var(--radius-l)]">
                  <Image
                    src={featured.images.desktopLeftBottom}
                    alt=""
                    fill
                    sizes="20vw"
                    className="object-cover object-bottom"
                    aria-hidden
                  />
                </div>
              </div>

              <div className="flex flex-col gap-sp-24">
                <div className="flex flex-col gap-sp-4">
                  <div className="flex items-center gap-sp-12">
                    <Icon name="star" size={24} />
                    <p className="type-h5 text-jet-black">{rating.value}</p>
                  </div>
                  <p className="type-t3 text-carbon-gray">{rating.label}</p>
                </div>
                <div className="flex items-center justify-between gap-sp-16">
                  <Link
                    href={cta.href}
                    className="inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue px-sp-24 py-sp-12 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
                  >
                    <span className="type-t2 whitespace-nowrap">{cta.label}</span>
                  </Link>
                  <SlideButtons />
                </div>
              </div>
            </div>

            <div className="relative h-[460px] flex-1 overflow-hidden rounded-[var(--radius-l)]">
              <Image
                src={featured.images.desktopMiddle}
                alt={featured.title}
                fill
                sizes="33vw"
                className="object-cover object-bottom"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-sp-24">
              <div className="flex flex-col gap-sp-12">
                <h3 className="type-h5 text-jet-black">{featured.title}</h3>
                <div className="flex items-center gap-sp-12">
                  <Icon name="users" size={20} />
                  <p className="type-t3 text-jet-black">{featured.age}</p>
                </div>
                <p className="type-t3 text-carbon-gray">{featured.description}</p>
              </div>
              <div className="flex gap-sp-24">
                <div className="relative h-[260px] flex-1 overflow-hidden rounded-[var(--radius-l)]">
                  <Image
                    src={featured.images.desktopRightTop}
                    alt=""
                    fill
                    sizes="20vw"
                    className="object-cover object-bottom"
                    aria-hidden
                  />
                </div>
                <div className="relative h-[260px] flex-1 overflow-hidden rounded-[var(--radius-l)]">
                  <Image
                    src={featured.images.desktopRightBottom}
                    alt=""
                    fill
                    sizes="20vw"
                    className="object-cover"
                    aria-hidden
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}
