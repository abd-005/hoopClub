import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { Icon } from "./Icon";

type SharedButtonProps = {
  variant?: "primary" | "secondary";
  size?: "default" | "compact";
  className?: string;
  children?: ReactNode;
};

type NativeButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type LinkButtonProps = SharedButtonProps &
  Omit<ComponentProps<typeof Link>, "className" | "children"> & {
    href: string;
  };

type ButtonProps = NativeButtonProps | LinkButtonProps;

/* Figma Button 80:493. Mobile styles are the default; desktop applies >=1024px.
   The Figma component set has no hover variant, so hover uses Electric Orange
   from the palette with the same Jet Black label. `href` renders a next/link. */
export function Button({
  variant = "primary",
  size = "default",
  className = "",
  children,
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
  const classes = `${base} ${mode} type-t2 ${className}`.trim();

  const content = (
    <>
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
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props as NativeButtonProps;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
