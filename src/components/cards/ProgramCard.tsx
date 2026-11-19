import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { ProgramCardData, ProgramCoach } from "@/data/programs";

type ProgramCardProps = {
  program: ProgramCardData;
  className?: string;
};

function Coaches({ coaches, size, overlap }: { coaches: ProgramCoach[]; size: number; overlap: number }) {
  return (
    <div className="flex shrink-0 items-center">
      {coaches.map((coach, index) => (
        <div
          key={`${coach.src}-${index}`}
          className="relative overflow-hidden rounded-[var(--radius-xl)]"
          style={{
            width: size,
            height: size,
            marginRight: index < coaches.length - 1 ? -overlap : 0,
          }}
        >
          <Image src={coach.src} alt={coach.alt} fill sizes={`${size}px`} className="object-cover" />
        </div>
      ))}
    </div>
  );
}

function Tags({ tags, mobile }: { tags: [string, string]; mobile?: boolean }) {
  return (
    <div className={`flex w-full items-center ${mobile ? "gap-sp-8" : "gap-sp-12"}`}>
      <p className={`${mobile ? "type-t3" : "type-t1"} whitespace-nowrap text-jet-black`}>{tags[0]}</p>
      <span aria-hidden="true" className="inline-block size-[6px] shrink-0 rounded-full bg-champion-blue" />
      <p className={`${mobile ? "type-t3" : "type-t1"} whitespace-nowrap text-jet-black`}>{tags[1]}</p>
    </div>
  );
}

export function ProgramCard({ program, className = "" }: ProgramCardProps) {
  const {
    title,
    description,
    imageSrc,
    mobileImageSrc,
    hoverImageSrc,
    hoverTitle,
    hoverDescription,
    coaches,
    tags,
    href,
  } = program;

  const hoverCoaches: ProgramCoach[] = [
    { src: "/images/home/program/coach-4.png", alt: "Coach" },
    { src: "/images/home/program/coach-5.png", alt: "Coach" },
    { src: "/images/home/program/coach-1.png", alt: "Coach" },
  ];

  return (
    <article className={`group relative ${className}`.trim()}>
      {/* Mobile */}
      <div className="flex w-full flex-col gap-sp-12 lg:hidden">
        <div className="relative h-[200px] w-full overflow-hidden rounded-[var(--radius-m)]">
          <Image
            src={mobileImageSrc ?? imageSrc}
            alt={title}
            fill
            sizes="(max-width: 1023px) 100vw, 0px"
            className="object-cover"
          />
        </div>
        <div className="flex w-full flex-col gap-sp-6">
          <div className="flex w-full items-center justify-between gap-sp-8">
            <h3 className="type-h5 text-jet-black">{title}</h3>
            <Coaches coaches={coaches} size={20} overlap={2} />
          </div>
          <p className="type-t3 text-steel-gray">{description}</p>
        </div>
        <Tags tags={tags} mobile />
      </div>

      {/* Desktop */}
      <div className="hidden w-full lg:block">
        <div className="flex w-full flex-col gap-sp-16 transition-colors duration-200 group-hover:rounded-[var(--radius-l)] group-hover:bg-champion-blue group-hover:p-sp-16">
          <div className="relative h-[260px] w-full overflow-hidden rounded-[var(--radius-l)]">
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(min-width: 1024px) 33vw, 0px"
              className="object-cover transition-opacity duration-200 group-hover:opacity-0"
            />
            {hoverImageSrc && (
              <Image
                src={hoverImageSrc}
                alt={hoverTitle ?? title}
                fill
                sizes="(min-width: 1024px) 33vw, 0px"
                className="object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            )}
          </div>

          <div className="flex w-full flex-col gap-sp-8">
            <div className="flex w-full items-center justify-between gap-sp-8">
              <h3 className="type-h5 text-jet-black">
                <span className="group-hover:hidden">{title}</span>
                <span className="hidden group-hover:inline">{hoverTitle ?? title}</span>
              </h3>
              <div className="group-hover:hidden">
                <Coaches coaches={coaches} size={24} overlap={4} />
              </div>
              <div className="hidden group-hover:block">
                <Coaches coaches={hoverCoaches} size={24} overlap={4} />
              </div>
            </div>
            <p className="type-t1 text-steel-gray group-hover:text-carbon-gray">
              <span className="group-hover:hidden">{description}</span>
              <span className="hidden group-hover:inline">{hoverDescription ?? description}</span>
            </p>
          </div>

          <div className="group-hover:hidden">
            <Tags tags={tags} />
          </div>

          <Link
            href={href}
            className="hidden w-full items-center justify-between rounded-[var(--radius-xl)] bg-ice-white py-sp-6 pl-sp-16 pr-sp-6 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 group-hover:flex"
          >
            <span className="type-t2 whitespace-nowrap">View Program Details</span>
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-champion-blue p-sp-8"
            >
              <Icon name="arrow-up-right" size={16} />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
