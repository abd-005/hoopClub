import type { ReactNode } from "react";

export type SlidingTextDirection = "down" | "up";
export type SlidingTextTrigger = "hover" | "group";

type SlidingTextProps = {
  text?: string;
  children?: ReactNode;
  direction?: SlidingTextDirection;
  trigger?: SlidingTextTrigger;
  className?: string;
};

export function SlidingText({
  text,
  children,
  direction = "down",
  trigger = "group",
  className = "",
}: SlidingTextProps) {
  const content = text ?? children;
  const isDown = direction === "down";

  const outHover = isDown
    ? trigger === "group"
      ? "group-hover:translate-y-full group-hover/slide:translate-y-full"
      : "group-hover/slide:translate-y-full"
    : trigger === "group"
      ? "group-hover:-translate-y-full group-hover/slide:-translate-y-full"
      : "group-hover/slide:-translate-y-full";

  const inStart = isDown ? "-translate-y-full" : "translate-y-full";
  const inHover =
    trigger === "group"
      ? "group-hover:translate-y-0 group-hover/slide:translate-y-0"
      : "group-hover/slide:translate-y-0";

  const timing =
    "transition-transform duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

  return (
    <span
      className={`group/slide relative inline-grid overflow-hidden align-top ${className}`.trim()}
    >
      <span
        className={`col-start-1 row-start-1 inline-block ${timing} ${outHover} motion-reduce:translate-y-0!`}
      >
        {content}
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none col-start-1 row-start-1 inline-block select-none ${timing} ${inStart} ${inHover} motion-reduce:hidden`}
      >
        {content}
      </span>
    </span>
  );
}
