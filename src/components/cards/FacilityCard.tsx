import Image from "next/image";
import { Icon } from "@/components/ui/Icon";

export type FacilityCardData = {
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  detailImageSrc?: string;
  mobileImageSrc?: string;
  imageClassName?: string;
  iconName?: Parameters<typeof Icon>[0]["name"];
  iconSrc?: string;
  points: string[];
};

type FacilityCardProps = {
  facility: FacilityCardData;
  className?: string;
  variant?: "preview" | "detail";
};

export function FacilityCard({ facility, className = "", variant = "preview" }: FacilityCardProps) {
  const {
    label,
    title,
    description,
    imageSrc,
    detailImageSrc,
    mobileImageSrc,
    imageClassName = "object-cover object-bottom",
    iconName = "basketball-court",
    iconSrc,
    points,
  } = facility;

  if (variant === "detail") {
    return (
      <article className={`grid w-full grid-cols-[auto_1fr] items-center gap-x-sp-16 rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:flex lg:h-[400px] lg:flex-row lg:items-center lg:gap-sp-24 lg:rounded-[var(--radius-l)] lg:p-sp-24 ${className}`.trim()}>
        {/* Mobile order (Figma 184:6523): icon + title row, description, image, points.
            Wrappers use `contents` below lg so one grid orders the items. */}
        <div className="relative order-4 col-span-2 mt-sp-16 h-[240px] w-full overflow-hidden rounded-[var(--radius-m)] lg:order-none lg:mt-0 lg:h-full lg:min-h-[352px] lg:flex-1">
          <Image
            src={mobileImageSrc ?? detailImageSrc ?? imageSrc}
            alt={title}
            fill
            sizes="(max-width: 1023px) 342px, 40vw"
            className={`${imageClassName} lg:hidden`}
          />
          <Image
            src={detailImageSrc ?? imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 0px"
            className={`hidden ${imageClassName} lg:block`}
            aria-hidden
          />
        </div>
        <div className="contents lg:flex lg:h-full lg:flex-1 lg:flex-col lg:justify-between lg:gap-sp-16">
          <div className="contents lg:flex lg:flex-col lg:gap-sp-16">
            <div className="order-1 inline-flex size-[28px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue lg:order-none lg:size-[36px]">
              {iconSrc ? (
                <Image src={iconSrc} alt="" width={20} height={20} className="size-[16px] lg:size-[20px]" />
              ) : (
                <>
                  <span className="inline-flex lg:hidden">
                    <Icon name={iconName} size={16} />
                  </span>
                  <span className="hidden lg:inline-flex">
                    <Icon name={iconName} size={20} />
                  </span>
                </>
              )}
            </div>
            <div className="contents lg:flex lg:flex-col lg:gap-sp-8">
              <h3 className="type-h6 order-2 text-jet-black lg:order-none lg:text-[20px]">{title}</h3>
              <p className="type-t3 order-3 col-span-2 mt-sp-12 text-carbon-gray lg:order-none lg:mt-0 lg:text-[16px]">{description}</p>
            </div>
          </div>
          <ul className="order-5 col-span-2 mt-sp-16 flex flex-col gap-sp-8 lg:order-none lg:mt-0">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-sp-16 lg:items-center">
                <span className="mt-sp-4 inline-flex size-[16px] shrink-0 items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue lg:mt-0 lg:size-[18px]">
                  <span className="inline-flex text-jet-black lg:hidden">
                    <Icon name="checked" size={8} />
                  </span>
                  <span className="hidden text-jet-black lg:inline-flex">
                    <Icon name="checked" size={10} />
                  </span>
                </span>
                <span className="type-t3 text-jet-black lg:text-[16px]">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  }

  return (
    <article className={`group relative h-[260px] w-full overflow-hidden rounded-[var(--radius-l)] ${className}`.trim()}>
      <Image
        src={imageSrc}
        alt={label}
        fill
        sizes="(max-width: 1023px) 50vw, 20vw"
        className={imageClassName}
      />
      <div className="absolute inset-0 bg-black/0 transition-colors duration-200 lg:group-hover:bg-black/10" />
      <div className="absolute left-sp-16 top-sp-16">
        <span className="inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-black/20 px-sp-16 py-sp-4 text-[14px] font-medium leading-[1.5] text-ice-white backdrop-blur-[2px]">
          {label}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 p-sp-16 opacity-0 transition-all duration-200 lg:block lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
        <div className="rounded-[var(--radius-m)] bg-ice-white/95 p-sp-16">
          <p className="type-t2 text-jet-black">{title}</p>
          <p className="type-t5 mt-sp-4 text-carbon-gray">{description}</p>
        </div>
      </div>
    </article>
  );
}
