import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/* Figma: 390px mobile frame -> 374px content (8px gutter each side);
   1440px desktop frame -> 1408px content (16px gutter each side). */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-sp-8 lg:px-sp-16 ${className}`.trim()}>
      {children}
    </div>
  );
}
