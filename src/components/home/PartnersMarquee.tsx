"use client";

import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";

type PartnersMarqueeProps = {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
};

export function PartnersMarquee({ desktopSrc, mobileSrc, alt }: PartnersMarqueeProps) {
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tweens: gsap.core.Tween[] = [];

      const desktopTrack = desktopTrackRef.current;
      if (desktopTrack) {
        const tween = gsap.to(desktopTrack, {
          xPercent: -50,
          duration: 32,
          ease: "none",
          repeat: -1,
          force3D: true,
        });
        const onEnter = () => gsap.to(tween, { timeScale: 0.25, duration: 0.4 });
        const onLeave = () => gsap.to(tween, { timeScale: 1, duration: 0.4 });
        desktopTrack.addEventListener("mouseenter", onEnter);
        desktopTrack.addEventListener("mouseleave", onLeave);
        tweens.push(tween);
        return () => {
          desktopTrack.removeEventListener("mouseenter", onEnter);
          desktopTrack.removeEventListener("mouseleave", onLeave);
          tween.kill();
        };
      }
      return undefined;
    });

    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
      const mobileTrack = mobileTrackRef.current;
      if (!mobileTrack) return undefined;

      const tween = gsap.to(mobileTrack, {
        xPercent: -50,
        duration: 24,
        ease: "none",
        repeat: -1,
        force3D: true,
      });
      return () => tween.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      className="relative h-[20px] w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)] lg:h-[32px]"
      aria-label={alt}
    >
      {/* Mobile strip: logos-mobile.svg packs all 7 logos in x=0..575; offset -122px centers Logo 2..6 */}
      <div className="flex h-full items-center lg:hidden">
        <div
          ref={mobileTrackRef}
          className="flex shrink-0 items-center will-change-transform"
          style={{ marginLeft: "-122px" }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="relative h-[20px] w-[620px] shrink-0 overflow-hidden"
            >
              <Image
                src={mobileSrc}
                alt={copy === 0 ? alt : ""}
                width={1312}
                height={20}
                unoptimized
                className="h-[20px] w-[1312px] max-w-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop strip: logos-desktop.svg fills 1312px seamlessly */}
      <div className="hidden h-full items-center lg:flex">
        <div
          ref={desktopTrackRef}
          className="flex shrink-0 items-center will-change-transform"
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center pr-[88px]"
            >
              <Image
                src={desktopSrc}
                alt={copy === 0 ? alt : ""}
                width={1312}
                height={32}
                unoptimized
                className="block h-[32px] w-[1312px] max-w-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
