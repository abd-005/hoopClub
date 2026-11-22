"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/programs") {
      return pathname === href || pathname.startsWith("/program-details/");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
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
                    className={`type-t1 whitespace-nowrap underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black ${
                      active
                        ? "rounded-[var(--radius-xl)] bg-ice-white px-sp-16 py-sp-6 text-jet-black"
                        : "text-ice-white"
                    }`}
                    style={active ? { fontSize: 16, fontWeight: 500 } : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link href="/" aria-label="HoopClub home" className="shrink-0">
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
              <div className="flex items-center gap-sp-24 rounded-[var(--radius-xl)] bg-ice-white/10 py-sp-8 pl-sp-24 pr-sp-8">
                <span className="type-t2 whitespace-nowrap">Search Here</span>
                <button
                  type="button"
                  aria-label="Search"
                  className="flex items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-8 text-jet-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                >
                  <Icon name="search" size={16} />
                </button>
              </div>
              <Link
                href="/contact"
                className="type-t2 whitespace-nowrap rounded-[var(--radius-xl)] bg-ice-white px-sp-24 py-sp-12 text-jet-black transition-colors hover:bg-champion-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-between lg:hidden">
            <Link href="/" aria-label="HoopClub home">
              <Image
                src="/logos/hoopclub-logo.svg"
                alt=""
                width={192}
                height={40}
                priority
                className="block h-[18px] w-[96px]"
              />
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex size-[20px] items-center justify-center text-ice-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice-white focus-visible:ring-offset-2 focus-visible:ring-offset-jet-black"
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

          <div
            id="mobile-menu"
            hidden={!menuOpen}
            className="mt-sp-16 rounded-[var(--radius-l)] bg-ice-white p-sp-16 text-jet-black shadow-xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-sp-12">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="type-t2 rounded-[4px] px-sp-8 py-sp-8 hover:bg-sky-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="type-t2 mt-sp-8 rounded-[var(--radius-xl)] bg-champion-blue px-sp-16 py-sp-12 text-center hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
              >
                Get In Touch
              </Link>
            </nav>
          </div>
        </Section>
      </Container>
    </header>
  );
}
