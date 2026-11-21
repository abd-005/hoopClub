import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { visionMission } from "@/data/about";

/* Figma Vision Mission 98:3139. */
export function VisionMission() {
  const { label, title, description, vision, growth, mission } = visionMission;

  return (
    <Container>
      <Section className="py-sp-0">
        <div className="flex flex-col gap-sp-32 lg:gap-sp-64">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[760px] text-steel-gray">{description}</p>
          </div>

          <div className="grid grid-cols-1 gap-sp-24 lg:grid-cols-3 lg:items-stretch">
            {/* Vision */}
            <div className="flex flex-col justify-between gap-sp-24 rounded-[var(--radius-l)] bg-champion-blue p-sp-24">
              <p className="type-h4 text-jet-black lg:text-[32px]">
                {vision.before}{" "}
                <span className="inline-flex items-center align-middle">
                  <Image
                    src={vision.imageSrc}
                    alt=""
                    width={84}
                    height={32}
                    className="h-[32px] w-[84px] rounded-[var(--radius-xl)] object-cover"
                    aria-hidden
                  />
                  <Image
                    src={vision.ballSrc}
                    alt=""
                    width={36}
                    height={36}
                    className="-ml-sp-12 size-[36px] shrink-0 object-contain"
                    aria-hidden
                  />
                </span>{" "}
                {vision.after}
              </p>
              <div className="flex items-center justify-between gap-sp-16">
                <p className="type-h5 text-jet-black lg:text-[24px]">{vision.title}</p>
                <Icon name="teamwork" size={32} />
              </div>
            </div>

            {/* Growth image + statistic card */}
            <div className="relative min-h-[420px] overflow-hidden rounded-[var(--radius-l)] lg:min-h-[500px]">
              <Image
                src={growth.imageSrc}
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 421px"
                className="object-cover scale-110"
                aria-hidden
              />
              <div className="absolute inset-0 flex items-center justify-center p-sp-24">
                <div className="flex h-[230px] w-full max-w-[320px] flex-col items-start justify-between rounded-[var(--radius-l)] bg-ice-white p-sp-16">
                  <p className="type-t2 w-full text-center text-jet-black">{growth.title}</p>
                  <Image
                    src={growth.chartSrc}
                    alt=""
                    width={288}
                    height={72}
                    unoptimized
                    className="h-[72px] w-full"
                    aria-hidden
                  />
                  <div className="flex w-full gap-sp-16 text-center">
                    {growth.stats.map((stat) => (
                      <div key={stat.label} className="flex flex-1 flex-col gap-sp-4">
                        <p className="type-h5 text-jet-black lg:text-[20px]">{stat.value}</p>
                        <p className="type-t5 text-steel-gray">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Mission */}
            <div className="flex flex-col justify-between gap-sp-24 rounded-[var(--radius-l)] bg-champion-blue p-sp-24">
              <div className="flex items-center justify-between gap-sp-16">
                <Icon name="basket-ball" size={24} />
                <p className="type-h5 text-jet-black lg:text-[24px]">{mission.title}</p>
              </div>
              <ul className="flex flex-col gap-sp-12">
                {mission.points.map((point) => (
                  <li key={point} className="flex items-start gap-sp-12">
                    <span className="flex shrink-0 items-center pt-sp-4">
                      <Icon name="plus" size={17} />
                    </span>
                    <span className="type-t3 text-jet-black">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </Container>
  );
}
