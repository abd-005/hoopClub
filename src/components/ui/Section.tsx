import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

/* Figma: section content starts 16px inside a 374px mobile frame (342px usable)
   and 48px inside a 1408px desktop frame (1312px usable). */
export function Section({ children, id, className = "" }: SectionProps) {
  return (
    <section id={id} className={`px-sp-16 lg:px-sp-48 ${className}`.trim()}>
      {children}
    </section>
  );
}
