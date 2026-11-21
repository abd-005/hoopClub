import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { aboutCourts } from "@/data/about";

function SlideButtons() {
  return (
    <div className="flex items-center gap-sp-12">
      <button
        type="button"
        aria-label="Previous court"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-ice-white text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
      >
        <Icon name="chevron-left" size={16} />
      </button>
      <button
        type="button"
        aria-label="Next court"
        className="inline-flex size-[40px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
      >
        <Icon name="chevron-right" size={16} />
      </button>
    </div>
  );
}

function FeaturedCourt() {
  const { featured } = aboutCourts;

  return (
    <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-stretch">
      {/* Featured court photo */}
      <div className="relative min-h-[320px] w-full overflow-hidden rounded-[var(--radius-l)] lg:h-[550px] lg:w-[550px] lg:shrink-0">
        <Image
          src={featured.imageSrc}
          alt={featured.name}
          fill
          sizes="(max-width: 1023px) 100vw, 550px"
          className="object-cover object-bottom"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-sp-16 lg:p-sp-24">
          <span className="inline-flex items-center rounded-[var(--radius-xl)] border border-white/30 bg-white/20 px-sp-16 py-sp-8 backdrop-blur-sm lg:pr-sp-24">
            <span className="type-t3 text-ice-white">{featured.name}</span>
          </span>
        </div>
      </div>

      {/* Details + map */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-sp-24">
        <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-start">
          <div className="flex flex-1 flex-col gap-sp-24">
            <div className="flex flex-col gap-sp-16">
              <h3 className="type-h5 text-jet-black lg:text-[24px]">{featured.name}</h3>

              <ul className="flex flex-col gap-sp-12">
                <li className="flex items-center gap-sp-12">
                  <Icon name="envelope" size={24} />
                  <a
                    href={`mailto:${featured.email}`}
                    className="type-t3 break-all text-jet-black transition-colors hover:text-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
                  >
                    {featured.email}
                  </a>
                </li>

                <li className="flex flex-wrap items-center gap-sp-12">
                  <Icon name="users" size={24} />
                  {featured.programs.map((program, index) => (
                    <span key={program} className="flex items-center gap-sp-12">
                      {index > 0 ? (
                        <span aria-hidden="true" className="inline-block size-[6px] rounded-full bg-champion-blue" />
                      ) : null}
                      <span className="type-t3 text-jet-black">{program}</span>
                    </span>
                  ))}
                </li>

                <li className="flex items-start gap-sp-12">
                  <Icon name="basketball-court" size={24} />
                  <span className="type-t3 text-jet-black">{featured.address}</span>
                </li>
              </ul>
            </div>

            <SlideButtons />
          </div>

          <div className="relative h-[200px] w-full shrink-0 overflow-hidden rounded-[var(--radius-l)] lg:size-[230px]">
            <Image
              src={featured.mapSrc}
              alt="Map showing the location of Central City Basketball Court"
              fill
              sizes="(max-width: 1023px) 100vw, 230px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Additional courts */}
        <div className="grid grid-cols-1 gap-sp-16 sm:grid-cols-3 lg:gap-sp-24">
          {aboutCourts.courts.map((court) => (
            <div
              key={court.id}
              className="relative h-[200px] overflow-hidden rounded-[var(--radius-l)] lg:h-[230px]"
            >
              <Image
                src={court.imageSrc}
                alt={court.name}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 33vw, 300px"
                className="object-cover object-bottom"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-sp-12">
                <span className="inline-flex items-center rounded-[var(--radius-xl)] border border-white/30 bg-white/20 px-sp-12 py-sp-6 backdrop-blur-sm">
                  <span className="type-t4 text-ice-white">{court.name}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Figma Courts (4) 109:3569. */
export function Courts() {
  const { label, title, description } = aboutCourts;

  return (
    <div className="bg-sky-blue">
      <Container>
        <Section className="py-sp-0">
          <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
            <div className="flex flex-col items-center gap-sp-12 text-center">
              <Label>{label}</Label>
              <h2 className="type-h2 text-jet-black">{title}</h2>
              <p className="type-t3 max-w-[760px] text-steel-gray">{description}</p>
            </div>

            <FeaturedCourt />
          </div>
        </Section>
      </Container>
    </div>
  );
}
