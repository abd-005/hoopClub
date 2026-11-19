import Image from "next/image";
import type { CSSProperties } from "react";

export type IconName =
  | "arrow-up-right"
  | "basket-ball"
  | "basketball-court"
  | "basketball-pinch"
  | "checked"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "clock"
  | "envelope"
  | "fire"
  | "handshake"
  | "leaf"
  | "menu"
  | "minus"
  | "mouse"
  | "muscle"
  | "phone"
  | "plus"
  | "prize"
  | "quote"
  | "search"
  | "star"
  | "statuette"
  | "teamwork"
  | "user"
  | "users";

/* These four exports contain white / #D9D9D9 accents, so flattening them to
   currentColor would destroy detail. They are rendered as static SVGs instead. */
const MULTICOLOR_ICONS: ReadonlySet<IconName> = new Set<IconName>([
  "basketball-court",
  "prize",
  "teamwork",
  "users",
]);

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

export function Icon({ name, size = 32, className = "" }: IconProps) {
  const src = `/icons/${name}.svg`;

  if (MULTICOLOR_ICONS.has(name)) {
    return (
      <Image
        src={src}
        alt=""
        aria-hidden
        width={size}
        height={size}
        unoptimized
        className={`inline-block shrink-0 ${className}`.trim()}
      />
    );
  }

  /* Monochrome SVGs are used as masks so they inherit the parent text color.
     The original SVG files stay untouched, including their root width/height. */
  const maskStyle: CSSProperties = {
    width: size,
    height: size,
    WebkitMaskImage: `url("${src}")`,
    maskImage: `url("${src}")`,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    WebkitMaskSize: "contain",
    maskSize: "contain",
  };

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`.trim()}
      style={maskStyle}
    />
  );
}
