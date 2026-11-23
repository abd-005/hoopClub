"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SlidingText } from "@/components/ui/SlidingText";

export function HeroFeatureCard() {
  return (
    <Link
      href="/program-details/shooting-skills-lab"
      className="group relative flex h-[226px] flex-col gap-sp-8 overflow-hidden rounded-[var(--radius-l)] bg-ice-white/[0.04] p-sp-16 ring-1 ring-inset ring-ice-white/25 backdrop-blur-md transition-[transform,background-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:rounded-[20px] hover:bg-ice-white/[0.11] hover:shadow-[0_20px_44px_rgba(0,0,0,0.22)] hover:ring-ice-white/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
    >
      {/* Subtle diagonal glass sheen sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-full -left-1/2 z-20 w-1/2 -rotate-25 bg-linear-to-r from-transparent via-ice-white/20 to-transparent opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:left-[125%] group-hover:opacity-100 motion-reduce:hidden"
      />

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[8px]">
        <Image
          src="/images/home/hero-card.png"
          alt="HoopClub training session"
          fill
          sizes="301px"
          className="object-cover object-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-jet-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-sp-8 right-sp-8 inline-flex translate-y-2 items-center gap-sp-4 rounded-[var(--radius-xl)] bg-ice-white/90 px-sp-12 py-sp-4 text-[11px] font-medium text-jet-black opacity-0 backdrop-blur-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
        >
          <span>Explore Lab</span>
          <Icon name="arrow-up-right" size={10} />
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-sp-6">
        <p className="type-t2 text-ice-white">
          <SlidingText text="Become A Skilled Hooper This Season" direction="down" />
        </p>
        <div className="flex items-center gap-sp-12 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] motion-reduce:group-hover:translate-x-0">
          <span className="flex items-center gap-sp-6">
            <Icon name="user" size={16} className="text-ice-white" />
            <span className="type-t5 whitespace-nowrap text-ice-white">Professional Coach</span>
          </span>
          <span className="flex items-center gap-sp-6">
            <Icon name="prize" size={16} className="brightness-0 invert" />
            <span className="type-t5 whitespace-nowrap text-ice-white">Competition Ready</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
