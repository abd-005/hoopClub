import type { ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  className?: string;
};

/* Figma Label 156:4544. Desktop: 8px dot + 12px gap + 16px Satoshi Medium.
   Mobile: 6px dot + 8px gap + 14px Satoshi Medium. */
export function Label({ children, className = "" }: LabelProps) {
  return (
    <div className={`inline-flex items-center gap-sp-8 type-t2 lg:gap-sp-12 ${className}`.trim()}>
      <span
        aria-hidden="true"
        className="inline-block size-[6px] shrink-0 rounded-full bg-champion-blue lg:size-[8px]"
      />
      <span className="whitespace-nowrap">{children}</span>
    </div>
  );
}
