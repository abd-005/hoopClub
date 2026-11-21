import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { pageCta } from "@/data/pages";

/* Figma CTA 141:2916 / 98:3401 — shared by Programs and About.
   The card is 650px tall on desktop (98:3401) with a single 800px content card. */
export function PageCta({ backgroundSrc = pageCta.backgroundSrc }: { backgroundSrc?: string }) {
  const { label, title, description, buttonLabel, buttonHref, email } = pageCta;

  return (
    <Container>
      <div className="relative isolate flex min-h-[440px] items-center justify-center overflow-hidden rounded-[var(--radius-l)] bg-champion-blue p-sp-16 lg:min-h-[650px] lg:p-sp-48">
        <div
          className="pointer-events-none absolute"
          style={{
            width: "176.4%",
            height: "254.31%",
            left: "-28.83%",
            top: "-78.62%",
          }}
          aria-hidden
        >
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="(max-width: 1023px) 604px, 2314px"
            className="object-fill"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[800px] flex-col items-center gap-sp-24 rounded-[var(--radius-l)] bg-ice-white p-sp-24 lg:gap-sp-32 lg:p-sp-48">
          <div className="flex flex-col items-center gap-sp-16 text-center">
            <Label className="text-jet-black">{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[500px] text-steel-gray">{description}</p>
          </div>

          <div className="flex flex-col items-center gap-sp-16 lg:flex-row lg:justify-center lg:gap-sp-32">
            <Link
              href={buttonHref}
              className="inline-flex items-center gap-sp-12 rounded-[var(--radius-xl)] bg-champion-blue py-sp-8 pl-sp-24 pr-sp-8 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <span className="type-t2 whitespace-nowrap">{buttonLabel}</span>
              <span className="inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-8">
                <Icon name="arrow-up-right" size={16} />
              </span>
            </Link>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-sp-12 text-jet-black transition-colors hover:text-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2"
            >
              <Icon name="envelope" size={24} />
              <span className="type-t2 whitespace-nowrap">{email}</span>
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
}
