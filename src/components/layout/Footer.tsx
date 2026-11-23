import Image from "next/image";
import Link from "next/link";
import { FooterAnimator } from "@/components/layout/FooterAnimator";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/#events" },
  { label: "Blog", href: "/#blog" },
  { label: "Membership", href: "/#membership" },
  { label: "Contact", href: "/contact" },
] as const;

const SOCIAL_LINKS = ["TikTok", "Facebook", "YouTube", "Twitter", "Instagram"] as const;

function ArrowUpRightSvg() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-[12px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:size-[14px]"
    >
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkList({
  title,
  items,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-sp-16">
      <h3 className="type-h6 text-jet-black lg:text-[20px]">{title}</h3>
      <div className="grid grid-cols-3 gap-x-sp-16 gap-y-sp-12 lg:gap-x-sp-16">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="group inline-flex items-center gap-sp-6 whitespace-nowrap text-jet-black underline-offset-4 transition-colors hover:text-electric-orange hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
          >
            <span className="type-t3 lg:text-[16px]">{item.label}</span>
            <ArrowUpRightSvg />
          </Link>
        ))}
      </div>
    </div>
  );
}

function SocialList() {
  return (
    <div className="flex flex-col gap-sp-16">
      <h3 className="type-h6 text-jet-black lg:text-[20px]">Social Media</h3>
      <div className="grid grid-cols-3 gap-x-sp-16 gap-y-sp-12 lg:gap-x-sp-16">
        {SOCIAL_LINKS.map((label) => (
          <span
            key={label}
            className="group inline-flex items-center gap-sp-6 whitespace-nowrap text-jet-black"
          >
            <span className="type-t3 lg:text-[16px]">{label}</span>
            <ArrowUpRightSvg />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-sp-48 pb-sp-8 lg:mt-[80px] lg:pb-sp-16">
      <Container>
        <div data-section="footer">
          <Section className="overflow-hidden rounded-[8px] bg-ice-white pb-sp-24 pt-sp-24 lg:rounded-[var(--radius-l)] lg:pb-sp-40 lg:pt-sp-48">
            <FooterAnimator className="flex flex-col gap-sp-32 lg:gap-sp-48">
              <div className="grid gap-sp-32 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-sp-48 xl:grid-cols-[minmax(0,850px)_320px]">
                {/* Left block: on mobile, image + tagline row on top, full-width newsletter below; on desktop, 300px image left + tagline & newsletter right */}
                <div
                  data-footer-reveal=""
                  className="grid grid-cols-[80px_1fr] gap-x-sp-12 gap-y-sp-24 lg:grid-cols-[300px_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-sp-40 lg:gap-y-0"
                >
                  <div className="group relative h-[108px] w-[80px] shrink-0 overflow-hidden rounded-[4px] lg:row-span-2 lg:h-[350px] lg:w-[300px] lg:rounded-[var(--radius-l)]">
                    <Image
                      src="/images/footer/footer-image.webp"
                      alt="HoopClub athletes"
                      fill
                      sizes="(max-width: 1023px) 80px, 300px"
                      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-sp-12 py-sp-4 lg:gap-sp-16 lg:py-sp-6">
                    <Link
                      href="/"
                      aria-label="HoopClub home"
                      className="flex shrink-0 items-center gap-sp-8 lg:gap-sp-12"
                    >
                      <Image
                        src="/images/footer/footer-logo-mark-mobile.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="block size-[16px] lg:hidden"
                      />
                      <Image
                        src="/images/footer/footer-logo-text-mobile.svg"
                        alt="HoopClub"
                        width={74}
                        height={16}
                        className="block h-[16px] w-[74px] lg:hidden"
                      />
                      <Image
                        src="/images/footer/footer-logo-mark-desktop.svg"
                        alt=""
                        width={24}
                        height={24}
                        className="hidden size-[24px] lg:block"
                      />
                      <Image
                        src="/images/footer/footer-logo-text-desktop.svg"
                        alt="HoopClub"
                        width={111}
                        height={24}
                        className="hidden h-[24px] w-[111px] lg:block"
                      />
                    </Link>
                    <p className="footer-tagline text-jet-black">
                      Building athletes through structured training and competitive development.
                    </p>
                  </div>

                  <div className="col-span-2 flex flex-col gap-sp-12 lg:col-span-1 lg:self-end lg:gap-sp-16 lg:pb-sp-6">
                    <NewsletterForm />
                    <p className="type-t5 text-steel-gray lg:text-[16px]">
                      Subscribe to receive training tips, event announcements, and HoopClub academy
                      updates.
                    </p>
                  </div>
                </div>

                {/* Right block: Quick Links + Social + Copyright */}
                <div
                  data-footer-reveal=""
                  className="flex flex-col gap-sp-24 py-sp-4 lg:justify-between"
                >
                  <div className="flex flex-col gap-sp-24">
                    <LinkList title="Quick Links" items={QUICK_LINKS} />
                    <SocialList />
                  </div>
                  <p className="type-t2 text-jet-black lg:text-[16px]">
                    © 2026 HoopClub Basketball Academy. All rights reserved.
                  </p>
                </div>
              </div>

              <div data-footer-wordmark="" className="relative flex flex-col gap-sp-16">
                <Image
                  src="/images/footer/footer-wordmark.svg"
                  alt="HoopClub"
                  width={1304}
                  height={282}
                  className="block h-auto w-full"
                />
                <div className="grid grid-cols-3 items-center gap-sp-8 text-jet-black lg:absolute lg:bottom-sp-24 lg:left-0 lg:right-0 lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-sp-48">
                  <span className="type-t5 text-left lg:flex-1 lg:text-[16px] lg:font-medium">
                    <span className="lg:hidden">hello@hoopclub academy.com</span>
                    <span className="hidden lg:inline">hello@hoopclubacademy.com</span>
                  </span>
                  <span className="type-t5 text-center lg:flex-1 lg:text-[16px] lg:font-medium">
                    +1 415 238 9420
                  </span>
                  <span className="type-t5 text-right lg:flex-1 lg:text-[16px] lg:font-medium">
                    128 Sports Arena Drive, San Diego, California
                  </span>
                </div>
              </div>
            </FooterAnimator>
          </Section>
        </div>
      </Container>
    </footer>
  );
}
