import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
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
            className="inline-flex items-center gap-sp-6 whitespace-nowrap text-jet-black underline-offset-4 transition-colors hover:text-electric-orange hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
          >
            <span className="type-t3 lg:text-[16px]">{item.label}</span>
            <Icon name="arrow-up-right" size={14} className="lg:hidden" />
            <Icon name="arrow-up-right" size={16} className="hidden lg:inline-block" />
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
          <span key={label} className="inline-flex items-center gap-sp-6 whitespace-nowrap text-jet-black">
            <span className="type-t3 lg:text-[16px]">{label}</span>
            <Icon name="arrow-up-right" size={14} className="lg:hidden" />
            <Icon name="arrow-up-right" size={16} className="hidden lg:inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <Container>
        <Section className="-mx-sp-8 flex flex-col gap-sp-32 overflow-hidden rounded-[8px] bg-ice-white pb-sp-24 pt-sp-24 lg:-mx-sp-16 lg:gap-sp-48 lg:rounded-[var(--radius-l)] lg:pb-sp-40 lg:pt-sp-48">
          <div className="grid gap-sp-32 lg:grid-cols-[minmax(0,850px)_320px] lg:gap-sp-48">
            <div className="flex gap-sp-12 lg:gap-sp-40">
              <div className="relative w-[80px] shrink-0 self-stretch overflow-hidden rounded-[4px] lg:h-[350px] lg:w-[300px] lg:rounded-[var(--radius-l)]">
                <Image
                  src="/images/footer/footer-image.webp"
                  alt="HoopClub athletes"
                  fill
                  sizes="(max-width: 1023px) 80px, 300px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between py-sp-6">
                <div className="flex flex-col gap-sp-12 lg:gap-sp-16">
                  <Link href="/" aria-label="HoopClub home" className="flex shrink-0 items-center gap-sp-8 lg:gap-sp-12">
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

                <div className="mt-sp-16 flex flex-col gap-sp-16 lg:mt-0">
                  <div className="flex items-center justify-between rounded-[8px] bg-sky-blue py-sp-6 pl-sp-16 pr-sp-6 lg:py-sp-8 lg:pl-sp-24 lg:pr-sp-8">
                    <input
                      type="email"
                      aria-label="Email address"
                      placeholder="Your Email Addres"
                      className="type-t3 min-w-0 flex-1 bg-transparent text-jet-black outline-none placeholder:text-steel-gray lg:text-[16px]"
                      suppressHydrationWarning
                    />
                    <button
                      type="button"
                      className="type-t4 shrink-0 rounded-[4px] bg-champion-blue px-sp-12 py-sp-6 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black lg:rounded-[8px] lg:px-sp-16 lg:py-sp-8 lg:text-[14px]"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="type-t5 text-steel-gray lg:text-[16px]">
                    Subscribe to receive training tips, event announcements, and HoopClub academy updates.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-sp-24 py-sp-4 lg:justify-between">
              <div className="flex flex-col gap-sp-24">
                <LinkList title="Quick Links" items={QUICK_LINKS} />
                <SocialList />
              </div>
              <p className="type-t2 text-jet-black lg:text-[16px]">
                © 2026 HoopClub Basketball Academy. All rights reserved.
              </p>
            </div>
          </div>

          <div className="relative flex flex-col gap-sp-16">
            <Image
              src="/images/footer/footer-wordmark.svg"
              alt="HoopClub"
              width={1304}
              height={282}
              className="block h-auto w-full"
            />
            <div className="flex flex-col gap-sp-8 text-jet-black lg:absolute lg:bottom-sp-24 lg:left-0 lg:right-0 lg:flex-row lg:items-center lg:justify-between lg:gap-sp-48">
              <span className="type-t5 text-center lg:flex-1 lg:text-left lg:text-[16px] lg:font-medium">
                <span className="lg:hidden">hello@hoopclub academy.com</span>
                <span className="hidden lg:inline">hello@hoopclubacademy.com</span>
              </span>
              <span className="type-t5 text-center lg:flex-1 lg:text-[16px] lg:font-medium">
                +1 415 238 9420
              </span>
              <span className="type-t5 text-center lg:flex-1 lg:text-right lg:text-[16px] lg:font-medium">
                128 Sports Arena Drive, San Diego, California
              </span>
            </div>
          </div>
        </Section>
      </Container>
    </footer>
  );
}
