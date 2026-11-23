"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HeaderSearchDialog } from "@/components/layout/HeaderSearchDialog";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SlidingText } from "@/components/ui/SlidingText";

const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/#events" },
  { label: "Article", href: "/#blog" },
] as const;

export function HeaderShell() {
  const pathname = usePathname();
  /* Remount on navigation so the mobile menu always closes on a route change. */
  return <Header key={pathname} />;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const lastScrollY = useRef(0);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = lastScrollY.current;
    const delta = latest - prev;
    lastScrollY.current = latest;

    if (latest <= 40) {
      setScrolled(false);
      setPastHero(false);
      setHidden(false);
      return;
    }

    setScrolled(true);

    const heroEl = document.querySelector('[data-section="hero"]');
    const heroThreshold = heroEl
      ? heroEl.getBoundingClientRect().height - 72
      : 680;
    setPastHero(latest >= heroThreshold);

    if (menuOpen) {
      setHidden(false);
      return;
    }

    if (delta > 6 && latest > 90) {
      setHidden(true);
    } else if (delta < -6) {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (!menuOpen) return;

    const frame = requestAnimationFrame(() => {
      firstMenuLinkRef.current?.focus();
    });

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const openSearch = () => {
    setMenuOpen(false);
    const dialog = searchDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/programs") {
      return pathname === href || pathname.startsWith("/program-details/");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const darkInk = scrolled && pastHero;

  const focusRing = darkInk
    ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
    : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black";

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-[padding,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? `pt-sp-8 lg:pt-sp-12 ${darkInk ? "text-jet-black" : "text-ice-white"}`
            : "pt-sp-24 text-ice-white lg:pt-sp-48"
        }`}
      >
        <Container>
          <motion.div
            initial={false}
            animate={{
              y: hidden ? "-140%" : "0%",
            }}
            transition={{
              duration: 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`pointer-events-auto transition-[background-color,box-shadow,border-radius,padding] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled
                ? darkInk
                  ? "rounded-[var(--radius-l)] bg-ice-white/[0.08] py-sp-12 shadow-[0_8px_32px_rgba(34,34,34,0.06)] ring-1 ring-inset ring-jet-black/10 backdrop-blur-xl lg:py-sp-16"
                  : "rounded-[var(--radius-l)] bg-ice-white/[0.04] py-sp-12 ring-1 ring-inset ring-ice-white/25 backdrop-blur-xl lg:py-sp-16"
                : "bg-transparent"
            }`}
          >
            <Section>
              <div className="hidden items-center gap-sp-24 lg:flex">
                <nav aria-label="Primary" className="flex flex-1 items-center gap-sp-24">
                  {NAV_ITEMS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`group type-t1 whitespace-nowrap transition-[background-color,color,border-radius,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${focusRing} ${
                          active
                            ? darkInk
                              ? "rounded-[var(--radius-xl)] bg-champion-blue px-sp-16 py-sp-6 text-jet-black hover:rounded-[10px]"
                              : "rounded-[var(--radius-xl)] bg-ice-white px-sp-16 py-sp-6 text-jet-black hover:rounded-[10px]"
                            : darkInk
                              ? "text-jet-black hover:text-electric-orange"
                              : "text-ice-white hover:opacity-90"
                        }`}
                        style={active ? { fontSize: 16, fontWeight: 500 } : undefined}
                      >
                        <SlidingText text={item.label} direction="down" />
                      </Link>
                    );
                  })}
                </nav>

                <Link
                  href="/"
                  aria-label="HoopClub home"
                  className={`shrink-0 rounded-[4px] transition-opacity duration-300 hover:opacity-90 ${focusRing}`}
                >
                  {darkInk ? (
                    <span className="flex h-[40px] w-[192px] items-center justify-center gap-sp-12">
                      <Image
                        src="/images/footer/footer-logo-mark-desktop.svg"
                        alt=""
                        width={28}
                        height={28}
                        className="block size-[28px]"
                      />
                      <Image
                        src="/images/footer/footer-logo-text-desktop.svg"
                        alt="HoopClub"
                        width={128}
                        height={28}
                        className="block h-[28px] w-[128px]"
                      />
                    </span>
                  ) : (
                    <Image
                      src="/logos/hoopclub-logo.svg"
                      alt=""
                      width={192}
                      height={40}
                      priority
                      className="block h-[40px] w-[192px]"
                    />
                  )}
                </Link>

                <div className="flex flex-1 items-center justify-end gap-sp-16">
                  <button
                    type="button"
                    onClick={openSearch}
                    aria-label="Search HoopClub"
                    className={`group flex cursor-pointer items-center gap-sp-24 rounded-[var(--radius-xl)] py-sp-8 pl-sp-24 pr-sp-8 transition-[background-color,color,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[12px] ${focusRing} ${
                      darkInk
                        ? "bg-ice-white/25 text-jet-black ring-1 ring-inset ring-jet-black/15 backdrop-blur-md hover:bg-ice-white/45"
                        : "bg-ice-white/10 text-ice-white ring-1 ring-inset ring-ice-white/40 hover:bg-ice-white/20"
                    }`}
                  >
                    <SlidingText
                      text="Search Here"
                      direction="down"
                      className="type-t2 whitespace-nowrap"
                    />
                    <span
                      aria-hidden="true"
                      className="flex items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-8 text-jet-black transition-[border-radius,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rounded-[8px]"
                    >
                      <Icon name="search" size={16} />
                    </span>
                  </button>
                  <Link
                    href="/contact"
                    className={`group type-t2 whitespace-nowrap rounded-[var(--radius-xl)] px-sp-24 py-sp-12 transition-[background-color,color,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[12px] ${focusRing} ${
                      darkInk
                        ? "bg-champion-blue text-jet-black hover:bg-electric-orange hover:text-ice-white"
                        : "bg-ice-white text-jet-black hover:bg-champion-blue"
                    }`}
                  >
                    <SlidingText text="Get In Touch" direction="down" />
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-between lg:hidden">
                <Link
                  href="/"
                  aria-label="HoopClub home"
                  className={`rounded-[4px] ${focusRing}`}
                >
                  {darkInk ? (
                    <span className="flex h-[20px] items-center gap-sp-6">
                      <Image
                        src="/images/footer/footer-logo-mark-mobile.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="block size-[16px]"
                      />
                      <Image
                        src="/images/footer/footer-logo-text-mobile.svg"
                        alt="HoopClub"
                        width={74}
                        height={16}
                        className="block h-[16px] w-[74px]"
                      />
                    </span>
                  ) : (
                    <Image
                      src="/logos/hoopclub-logo.svg"
                      alt=""
                      width={192}
                      height={40}
                      priority
                      className="block h-[20px] w-[96px]"
                    />
                  )}
                </Link>
                <button
                  ref={toggleBtnRef}
                  type="button"
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMenuOpen((open) => !open)}
                  className={`flex size-[20px] cursor-pointer items-center justify-center rounded-[4px] transition-opacity duration-200 hover:opacity-80 ${focusRing} ${
                    darkInk ? "text-jet-black" : "text-ice-white"
                  }`}
                >
                  {menuOpen ? (
                    <span aria-hidden="true" className="text-[20px] leading-none">
                      ×
                    </span>
                  ) : (
                    <Icon name="menu" size={20} />
                  )}
                </button>
              </div>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    id="mobile-menu"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-sp-16 rounded-[var(--radius-l)] bg-ice-white p-sp-16 text-jet-black shadow-xl lg:hidden"
                  >
                    <nav aria-label="Mobile" className="flex flex-col gap-sp-12">
                      {NAV_ITEMS.map((item, idx) => (
                        <Link
                          key={item.label}
                          ref={idx === 0 ? firstMenuLinkRef : undefined}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={isActive(item.href) ? "page" : undefined}
                          className="group type-t2 rounded-[4px] px-sp-8 py-sp-8 transition-colors duration-200 hover:bg-sky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                        >
                          <SlidingText text={item.label} direction="down" />
                        </Link>
                      ))}
                      <button
                        type="button"
                        onClick={openSearch}
                        className="group type-t2 flex cursor-pointer items-center justify-between rounded-[4px] px-sp-8 py-sp-8 text-left transition-colors duration-200 hover:bg-sky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                      >
                        <SlidingText text="Search Here" direction="down" />
                        <Icon name="search" size={14} className="text-jet-black" />
                      </button>
                      <Link
                        href="/contact"
                        onClick={() => setMenuOpen(false)}
                        className="group type-t2 mt-sp-8 rounded-[var(--radius-xl)] bg-champion-blue px-sp-16 py-sp-12 text-center transition-[background-color,color,border-radius] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rounded-[12px] hover:bg-electric-orange hover:text-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                      >
                        <SlidingText text="Get In Touch" direction="down" />
                      </Link>
                    </nav>
                  </motion.div>
                )}
              </AnimatePresence>
            </Section>
          </motion.div>
        </Container>

        <HeaderSearchDialog dialogRef={searchDialogRef} />
      </header>
    </MotionConfig>
  );
}
