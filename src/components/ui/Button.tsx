import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { Icon } from "./Icon";
import { SlidingText } from "./SlidingText";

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
   Hover uses Electric Orange with smooth SlidingText + reduced border radius. */
export function Button({
  variant = "primary",
  size = "default",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const isPrimary = variant === "primary";

  const base =
    "group inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[background-color,color,border-radius,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[12px] hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2";
  const mode = isPrimary
    ? "gap-sp-8 py-sp-8 pl-sp-16 pr-sp-8 lg:gap-sp-12 lg:pl-sp-24 lg:pr-sp-8"
    : size === "compact"
      ? "h-9 px-sp-16 lg:h-auto lg:px-sp-16 lg:py-sp-8"
      : "h-9 px-sp-16 lg:h-auto lg:px-sp-24 lg:py-sp-12";
  const classes = `${base} ${mode} type-t2 ${className}`.trim();

  const content = (
    <>
      <SlidingText direction="down" className="whitespace-nowrap">
        {children}
      </SlidingText>
      {isPrimary && (
        <span
          aria-hidden="true"
          className="relative inline-flex shrink-0 items-center overflow-hidden rounded-[var(--radius-xl)] bg-ice-white p-sp-6 transition-[border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rounded-[8px] lg:p-sp-8"
        >
          <span className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0">
            <span className="inline-flex lg:hidden">
              <Icon name="arrow-up-right" size={8} />
            </span>
            <span className="hidden lg:inline-flex">
              <Icon name="arrow-up-right" size={16} />
            </span>
          </span>
          <span className="pointer-events-none absolute inset-0 inline-flex items-center justify-center -translate-x-[150%] translate-y-[150%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:hidden">
            <span className="inline-flex lg:hidden">
              <Icon name="arrow-up-right" size={8} />
            </span>
            <span className="hidden lg:inline-flex">
              <Icon name="arrow-up-right" size={16} />
            </span>
          </span>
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
