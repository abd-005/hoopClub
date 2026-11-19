import type { ButtonHTMLAttributes } from "react";
import { Icon } from "./Icon";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  size?: "default" | "compact";
};

/* Figma Button 80:493. Mobile styles are the default; desktop applies >=1024px.
   The Figma component set has no hover variant, so hover uses Electric Orange
   from the palette with the same Jet Black label. */
export function Button({
  variant = "primary",
  size = "default",
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const isPrimary = variant === "primary";

  const base =
    "inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2";
  const mode = isPrimary
    ? "gap-sp-8 py-sp-8 pl-sp-16 pr-sp-8 lg:gap-sp-12 lg:pl-sp-24 lg:pr-sp-8"
    : size === "compact"
      ? "h-9 px-sp-16 lg:h-auto lg:px-sp-16 lg:py-sp-8"
      : "h-9 px-sp-16 lg:h-auto lg:px-sp-24 lg:py-sp-12";

  return (
    <button type={type} className={`${base} ${mode} type-t2 ${className}`.trim()} {...props}>
      <span className="whitespace-nowrap">{children}</span>
      {isPrimary && (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-6 lg:p-sp-8"
        >
          <Icon name="arrow-up-right" size={8} className="lg:hidden" />
          <Icon name="arrow-up-right" size={16} className="hidden lg:inline-block" />
        </span>
      )}
    </button>
  );
}
