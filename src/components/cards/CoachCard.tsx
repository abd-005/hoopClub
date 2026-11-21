import Image from "next/image";
import type { AboutCoach } from "@/data/about";

/* Figma Coach component 188:5813 — desktop 98:3328, mobile 183:3176. */
export function CoachCard({ coach, className = "" }: { coach: AboutCoach; className?: string }) {
  return (
    <article
      className={`relative flex h-[360px] w-full flex-col items-center justify-end overflow-hidden rounded-[var(--radius-m)] p-sp-12 lg:rounded-[var(--radius-l)] ${className}`.trim()}
    >
      <Image
        src={coach.imageSrc}
        alt={coach.name}
        fill
        sizes="(max-width: 1023px) 100vw, 310px"
        className="object-cover object-bottom lg:object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-60% to-black/25" />
      <div className="relative z-10 flex w-full flex-col gap-sp-6 rounded-[var(--radius-m)] p-sp-12 text-center text-ice-white">
        <p className="type-h6">{coach.name}</p>
        <p className="type-t3">{coach.role}</p>
      </div>
    </article>
  );
}
