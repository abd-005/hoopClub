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
  onSelect?: () => void;
};

export function FacilityCard({
  facility,
  className = "",
  variant = "preview",
  onSelect,
}: FacilityCardProps) {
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
      <article
        className={`group grid w-full grid-cols-[auto_1fr] items-center gap-x-sp-16 rounded-[var(--radius-m)] bg-ice-white p-sp-16 lg:flex lg:h-[400px] lg:flex-row lg:items-center lg:gap-sp-24 lg:rounded-[var(--radius-l)] lg:p-sp-24 ${className}`.trim()}
      >
        {/* Mobile order (Figma 184:6523): icon + title row, description, image, points.
            Wrappers use `contents` below lg so one grid orders the items. */}
        <div
          data-facility-media=""
          className="relative order-4 col-span-2 mt-sp-16 h-[240px] w-full overflow-hidden rounded-[var(--radius-m)] lg:order-none lg:mt-0 lg:h-full lg:min-h-[352px] lg:flex-1"
        >
          <Image
            src={mobileImageSrc ?? detailImageSrc ?? imageSrc}
            alt={title}
            fill
            sizes="(max-width: 1023px) 342px, 40vw"
            className={`${imageClassName} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:hidden`}
          />
          <Image
            src={detailImageSrc ?? imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 0px"
            className={`hidden ${imageClassName} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:block`}
            aria-hidden
          />
        </div>
        <div className="contents lg:flex lg:h-full lg:flex-1 lg:flex-col lg:justify-between lg:gap-sp-16">
          <div className="contents lg:flex lg:flex-col lg:gap-sp-16">
            <div
              data-facility-meta=""
              className="order-1 inline-flex size-[28px] items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue lg:order-none lg:size-[36px]"
            >
              {iconSrc ? (
                <Image
                  src={iconSrc}
                  alt=""
                  width={20}
                  height={20}
                  className="size-[16px] lg:size-[20px]"
                />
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
              <h3
                data-facility-meta=""
                className="type-h6 order-2 text-jet-black lg:order-none lg:text-[20px]"
              >
                {title}
              </h3>
              <p
                data-facility-meta=""
                className="type-t3 order-3 col-span-2 mt-sp-12 text-carbon-gray lg:order-none lg:mt-0 lg:text-[16px]"
              >
                {description}
              </p>
            </div>
          </div>
          <ul
            data-facility-meta=""
            className="order-5 col-span-2 mt-sp-16 flex flex-col gap-sp-8 lg:order-none lg:mt-0"
          >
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

  const previewContent = (
    <>
      <Image
        src={imageSrc}
        alt={label}
        fill
        sizes="(max-width: 1023px) 50vw, 22vw"
        className={`${imageClassName} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
      />
      <div className="absolute inset-0 bg-black/0 transition-colors duration-300 lg:group-hover:bg-black/15" />
      <div className="absolute left-sp-16 top-sp-16">
        <span className="inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-ice-white/[0.14] px-sp-16 py-sp-4 text-[14px] font-medium leading-[1.5] text-ice-white ring-1 ring-inset ring-ice-white/45 backdrop-blur-md transition-colors duration-300 group-hover:bg-ice-white/[0.24]">
          {label}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 p-sp-16 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
        <div className="rounded-[var(--radius-m)] bg-ice-white/95 p-sp-16 backdrop-blur-sm">
          <p className="type-t2 text-jet-black">{title}</p>
          <p className="type-t5 mt-sp-4 text-carbon-gray">{description}</p>
        </div>
      </div>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-label={`View ${title}`}
        className={`group relative block h-[260px] w-full cursor-pointer overflow-hidden rounded-[var(--radius-l)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 ${className}`.trim()}
      >
        {previewContent}
      </button>
    );
  }

  return (
    <article
      className={`group relative h-[260px] w-full overflow-hidden rounded-[var(--radius-l)] ${className}`.trim()}
    >
      {previewContent}
    </article>
  );
}
