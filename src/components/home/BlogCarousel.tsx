"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import type { HomeBlogArticle } from "@/data/home";

gsap.registerPlugin(ScrollTrigger);

const AUTO_ADVANCE_MS = 5000;

function ChevronSvg({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-[12px] lg:size-[16px]"
    >
      <path
        d={direction === "left" ? "M10.5 13L5.5 8L10.5 3" : "M5.5 3L10.5 8L5.5 13"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArticleCard({ article }: { article: HomeBlogArticle }) {
  return (
    <article
      data-blog-card=""
      className="group flex w-full min-w-0 flex-col gap-sp-16"
    >
      <div className="relative h-[220px] w-full overflow-hidden rounded-[var(--radius-m)] p-sp-12 lg:h-[260px] lg:rounded-[var(--radius-l)] lg:p-sp-16">
        {article.mobileImageSrc && (
          <Image
            src={article.mobileImageSrc}
            alt=""
            aria-hidden
            fill
            sizes="(max-width: 1023px) 342px, 0px"
            className="object-cover object-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 lg:hidden"
          />
        )}
        <Image
          src={article.imageSrc}
          alt=""
          aria-hidden
          fill
          sizes={
            article.mobileImageSrc
              ? "(min-width: 1024px) 421px, 0px"
              : "(max-width: 1023px) 342px, 421px"
          }
          className={`object-cover object-bottom transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
            article.mobileImageSrc ? "hidden lg:block" : ""
          }`}
        />
        <span className="relative inline-flex items-center justify-center rounded-[var(--radius-xl)] bg-ice-white/[0.16] px-sp-12 py-sp-4 text-[12px] font-medium text-ice-white ring-1 ring-inset ring-ice-white/45 backdrop-blur-md lg:px-sp-16 lg:py-sp-6 lg:text-[14px]">
          {article.category}
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-sp-24">
        <h3 className="type-h5 text-jet-black transition-colors duration-200 group-hover:text-electric-orange">
          {article.title}
        </h3>
        <div className="flex min-w-0 items-center justify-between gap-sp-8">
          <div className="flex min-w-0 items-center gap-sp-8 lg:gap-sp-12">
            <Image
              src={article.authorImageSrc}
              alt=""
              aria-hidden
              width={24}
              height={24}
              className="size-[20px] shrink-0 rounded-[var(--radius-s)] object-cover lg:size-[24px]"
            />
            <span className="text-[14px] text-jet-black lg:text-[16px]">
              {article.author}
            </span>
          </div>
          <span className="shrink-0 text-[14px] text-steel-gray lg:text-[16px]">
            {article.date}
          </span>
        </div>
      </div>
    </article>
  );
}

export function BlogCarousel({
  header,
  articles,
  cta,
}: {
  header: ReactNode;
  articles: HomeBlogArticle[];
  cta: ReactNode;
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef<1 | -1>(1);
  const shouldAnimateSlideRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const count = articles.length;
  const visibleDesktopArticles = [0, 1, 2].map(
    (offset) => articles[(startIndex + offset) % count],
  );
  const activeMobileArticle = articles[startIndex % count];

  const stepBy = useCallback(
    (delta: 1 | -1, announce = true) => {
      directionRef.current = delta;
      shouldAnimateSlideRef.current = true;
      setStartIndex((current) => {
        const next = ((current + delta) % count + count) % count;
        if (announce) {
          setStatusMessage(`Article ${next + 1} of ${count}: ${articles[next].title}`);
          setInteractionTick((t) => t + 1);
        }
        return next;
      });
    },
    [articles, count],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1, true);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1, true);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsPaused(false);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    setIsPaused(false);
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepBy(dx < 0 ? 1 : -1, true);
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.2 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Auto-advance every 5s when visible (pauses on hover/focus/touch/hidden tab, static under reduced motion)
  useEffect(() => {
    if (isPaused || !isInView || count <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let timerId: number | undefined;

    const scheduleNext = () => {
      window.clearTimeout(timerId);
      if (document.hidden || motionQuery.matches) return;
      timerId = window.setTimeout(() => {
        directionRef.current = 1;
        shouldAnimateSlideRef.current = true;
        setStartIndex((current) => (current + 1) % count);
        scheduleNext();
      }, AUTO_ADVANCE_MS);
    };

    const onVisibilityChange = () => {
      if (document.hidden) window.clearTimeout(timerId);
      else scheduleNext();
    };

    const onMotionChange = () => {
      if (motionQuery.matches) window.clearTimeout(timerId);
      else scheduleNext();
    };

    scheduleNext();
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [count, isInView, isPaused, interactionTick]);

  // Consistent GSAP scroll-in entrance animation
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const labelEl = root.querySelector("[data-blog-label]");
      if (labelEl) {
        gsap.from(labelEl, {
          y: 14,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const titleEl = root.querySelector("[data-blog-title]");
      if (titleEl) {
        gsap.from(titleEl, {
          y: 22,
          opacity: 0,
          filter: "blur(6px)",
          clipPath: "inset(0 0 100% 0)",
          duration: 0.95,
          delay: 0.06,
          ease: "expo.out",
          clearProps: "transform,opacity,filter,clipPath",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const descEl = root.querySelector("[data-blog-desc]");
      if (descEl) {
        gsap.from(descEl, {
          y: 16,
          opacity: 0,
          filter: "blur(6px)",
          clipPath: "inset(0 0 100% 0)",
          duration: 1.0,
          delay: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity,filter,clipPath",
          scrollTrigger: { trigger: root, start: "top 86%", once: true },
        });
      }

      const cards = root.querySelectorAll("[data-blog-card]");
      if (cards.length) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          delay: 0.12,
          stagger: 0.09,
          ease: "expo.out",
          force3D: false,
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // Directional transition on slide change
  useEffect(() => {
    if (!shouldAnimateSlideRef.current) return;
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dir = directionRef.current;
    const cards = root.querySelectorAll("[data-blog-card]");
    if (!cards.length) return;

    const tween = gsap.fromTo(
      cards,
      { x: dir * 24, opacity: 0.45 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
    );

    return () => {
      tween.kill();
    };
  }, [startIndex]);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Basketball Learning Center articles"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={handleBlur}
      className="flex flex-col gap-sp-32 lg:gap-sp-64"
    >
      {header}

      <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
        {/* Mobile: 1 article at a time with swipe + arrows */}
        <div
          className="lg:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <ArticleCard article={activeMobileArticle} />
        </div>

        {/* Desktop: 3-column sliding window */}
        <div className="hidden gap-sp-24 lg:grid lg:grid-cols-3">
          {visibleDesktopArticles.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>

        <div className="flex items-center justify-between gap-sp-16">
          <div className="flex items-center gap-sp-8 lg:gap-sp-12">
            <button
              type="button"
              aria-label="Previous article"
              onClick={() => stepBy(-1, true)}
              className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-champion-blue active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none lg:size-[40px]"
            >
              <ChevronSvg direction="left" />
            </button>
            <button
              type="button"
              aria-label="Next article"
              onClick={() => stepBy(1, true)}
              className="inline-flex size-[32px] cursor-pointer touch-manipulation items-center justify-center rounded-[var(--radius-xl)] bg-champion-blue text-jet-black transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-electric-orange active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 motion-reduce:transition-none lg:size-[40px]"
            >
              <ChevronSvg direction="right" />
            </button>
          </div>
          {cta}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
