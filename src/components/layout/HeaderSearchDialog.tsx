"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SlidingText } from "@/components/ui/SlidingText";
import { programCards } from "@/data/programs";

type SearchEntry = {
  title: string;
  description: string;
  category: "Program" | "Page" | "Section";
  href: string;
};

const PAGE_ENTRIES: readonly SearchEntry[] = [
  {
    title: "Home",
    description: "HoopClub Basketball Academy homepage",
    category: "Page",
    href: "/",
  },
  {
    title: "About HoopClub",
    description: "Learn about our academy philosophy, coaches, and values",
    category: "Page",
    href: "/about",
  },
  {
    title: "All Programs",
    description: "Explore structured basketball training programs for every athlete",
    category: "Page",
    href: "/programs",
  },
  {
    title: "Contact & Registration",
    description: "Get in touch with HoopClub Basketball Academy or join a session",
    category: "Page",
    href: "/contact",
  },
  {
    title: "Weekly Training Schedule",
    description: "View weekly court sessions and training hours",
    category: "Section",
    href: "/#schedule",
  },
  {
    title: "Upcoming Events",
    description: "Tournaments, training camps, and academy scrimmages",
    category: "Section",
    href: "/#events",
  },
  {
    title: "Membership Plans",
    description: "Flexible training memberships for junior and senior athletes",
    category: "Section",
    href: "/#membership",
  },
  {
    title: "Training Articles",
    description: "Tips, coaching guides, and basketball development articles",
    category: "Section",
    href: "/#blog",
  },
];

const ALL_ENTRIES: readonly SearchEntry[] = [
  ...programCards.map((program) => ({
    title: program.title,
    description: program.description,
    category: "Program" as const,
    href: program.href,
  })),
  ...PAGE_ENTRIES,
];

type HeaderSearchDialogProps = {
  dialogRef: React.RefObject<HTMLDialogElement | null>;
};

export function HeaderSearchDialog({ dialogRef }: HeaderSearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Fallback click-outside dismissal for browsers without native dialog closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setQuery("");
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [dialogRef]);

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? ALL_ENTRIES.filter(
        (entry) =>
          entry.title.toLowerCase().includes(trimmed) ||
          entry.description.toLowerCase().includes(trimmed) ||
          entry.category.toLowerCase().includes(trimmed),
      )
    : ALL_ENTRIES;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="site-search-title"
      className="m-auto w-[min(92vw,600px)] max-h-[82vh] overflow-hidden rounded-[var(--radius-l)] bg-ice-white p-0 text-jet-black shadow-2xl overscroll-contain backdrop:overflow-hidden backdrop:bg-jet-black/45 backdrop:backdrop-blur-xs backdrop:overscroll-contain open:flex open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-sky-blue px-sp-24 py-sp-16">
        <h2 id="site-search-title" className="type-h6 text-jet-black">
          Search HoopClub
        </h2>
        <button
          type="button"
          aria-label="Close search"
          onClick={() => dialogRef.current?.close()}
          className="inline-flex size-[32px] cursor-pointer items-center justify-center rounded-[var(--radius-xl)] bg-sky-blue text-jet-black transition-[background-color,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[8px] hover:bg-champion-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
        >
          <span aria-hidden="true" className="text-[18px] leading-none">
            ×
          </span>
        </button>
      </div>

      <div className="px-sp-24 pt-sp-16">
        <label htmlFor="site-search-input" className="sr-only">
          Search programs and pages
        </label>
        <div className="flex items-center gap-sp-12 rounded-[var(--radius-xl)] border border-champion-blue bg-sky-blue px-sp-16 py-sp-12 focus-within:ring-2 focus-within:ring-jet-black">
          <Icon name="search" size={16} className="text-steel-gray" />
          <input
            ref={inputRef}
            id="site-search-input"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, pages, or sections..."
            className="type-t3 w-full bg-transparent text-jet-black placeholder:text-steel-gray focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-sp-24 py-sp-16">
        {results.length === 0 ? (
          <p className="type-t3 py-sp-24 text-center text-steel-gray">
            No matching programs or pages found for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul className="flex flex-col gap-sp-8">
            {results.map((item) => (
              <li key={`${item.category}-${item.href}-${item.title}`}>
                <Link
                  href={item.href}
                  onClick={() => dialogRef.current?.close()}
                  className="group flex items-center justify-between gap-sp-16 rounded-[var(--radius-m)] bg-sky-blue/60 px-sp-16 py-sp-12 transition-colors duration-200 hover:bg-champion-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-sp-8">
                      <SlidingText text={item.title} direction="down" className="type-t2 text-jet-black" />
                      <span className="rounded-[var(--radius-xl)] bg-ice-white px-sp-8 py-sp-4 text-[11px] font-medium text-carbon-gray">
                        {item.category}
                      </span>
                    </div>
                    <p className="type-t5 mt-sp-4 truncate text-steel-gray">
                      {item.description}
                    </p>
                  </div>
                  <Icon name="arrow-up-right" size={14} className="shrink-0 text-jet-black" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
