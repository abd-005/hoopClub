"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HeaderSearchDialog } from "@/components/layout/HeaderSearchDialog";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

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
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);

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

  return (
    <MotionConfig reducedMotion="user">
      <header className="absolute inset-x-0 top-0 z-50 pt-sp-24 text-ice-white lg:pt-sp-48">
        <Container>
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
                      className={`type-t1 whitespace-nowrap underline-offset-4 transition-opacity duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black ${
                        active
                          ? "rounded-[var(--radius-xl)] bg-ice-white px-sp-16 py-sp-6 text-jet-black"
                          : "text-ice-white hover:opacity-85"
                      }`}
                      style={active ? { fontSize: 16, fontWeight: 500 } : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <Link
                href="/"
                aria-label="HoopClub home"
                className="shrink-0 rounded-[4px] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
              >
                <Image
                  src="/logos/hoopclub-logo.svg"
                  alt=""
                  width={192}
                  height={40}
                  priority
                  className="block h-[40px] w-[192px]"
                />
              </Link>

              <div className="flex flex-1 items-center justify-end gap-sp-16">
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Search HoopClub"
                  className="group flex cursor-pointer items-center gap-sp-24 rounded-[var(--radius-xl)] bg-ice-white/10 py-sp-8 pl-sp-24 pr-sp-8 text-ice-white ring-1 ring-inset ring-ice-white/40 transition-colors duration-200 hover:bg-ice-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
                >
                  <span className="type-t2 whitespace-nowrap">Search Here</span>
                  <span
                    aria-hidden="true"
                    className="flex items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-8 text-jet-black transition-transform duration-200 group-hover:scale-105"
                  >
                    <Icon name="search" size={16} />
                  </span>
                </button>
                <Link
                  href="/contact"
                  className="type-t2 whitespace-nowrap rounded-[var(--radius-xl)] bg-ice-white px-sp-24 py-sp-12 text-jet-black transition-colors duration-200 hover:bg-champion-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
                >
                  Get In Touch
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between lg:hidden">
              <Link
                href="/"
                aria-label="HoopClub home"
                className="rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
              >
                <Image
                  src="/logos/hoopclub-logo.svg"
                  alt=""
                  width={192}
                  height={40}
                  priority
                  className="block h-[20px] w-[96px]"
                />
              </Link>
              <button
                ref={toggleBtnRef}
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
                className="flex size-[20px] cursor-pointer items-center justify-center rounded-[4px] text-ice-white transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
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
                        className="type-t2 rounded-[4px] px-sp-8 py-sp-8 transition-colors duration-200 hover:bg-sky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={openSearch}
                      className="type-t2 flex cursor-pointer items-center justify-between rounded-[4px] px-sp-8 py-sp-8 text-left transition-colors duration-200 hover:bg-sky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                    >
                      <span>Search Here</span>
                      <Icon name="search" size={14} className="text-jet-black" />
                    </button>
                    <Link
                      href="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="type-t2 mt-sp-8 rounded-[var(--radius-xl)] bg-champion-blue px-sp-16 py-sp-12 text-center transition-colors duration-200 hover:bg-electric-orange hover:text-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                    >
                      Get In Touch
                    </Link>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </Section>
        </Container>

        <HeaderSearchDialog dialogRef={searchDialogRef} />
      </header>
    </MotionConfig>
  );
}
