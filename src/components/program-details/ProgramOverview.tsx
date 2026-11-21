import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import type { ProgramCoach } from "@/data/programs";
import {
  programOverview,
  type ProgramDetail,
} from "@/data/program-details";

const DETAIL_ICONS: readonly IconName[] = [
  "basket-ball",
  "users",
  "user",
  "clock",
  "star",
  "prize",
];

function JoinButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href={programOverview.buttonHref}
      className={`inline-flex items-center justify-center gap-sp-8 rounded-[var(--radius-xl)] bg-champion-blue py-sp-8 pl-sp-16 pr-sp-8 text-jet-black transition-colors hover:bg-electric-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black focus-visible:ring-offset-2 ${className}`.trim()}
    >
      <span className="type-t2 whitespace-nowrap">{programOverview.buttonLabel}</span>
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center rounded-[var(--radius-xl)] bg-ice-white p-sp-6 lg:p-sp-8"
      >
        <Icon name="arrow-up-right" size={8} className="lg:hidden" />
        <Icon name="arrow-up-right" size={16} className="hidden lg:inline-block" />
      </span>
    </Link>
  );
}

function Coaches({ coaches, mobile = false }: { coaches: ProgramCoach[]; mobile?: boolean }) {
  return (
    <div className="flex flex-col gap-sp-4">
      <p className="type-t4 text-steel-gray lg:text-[16px]">{programOverview.coachLabel}</p>
      <div className="flex flex-col gap-sp-8 lg:flex-row lg:gap-sp-24">
        {coaches.map((coach) => (
          <div key={coach.src} className="flex min-w-0 items-center gap-sp-8">
            <div
              className={`relative shrink-0 overflow-hidden rounded-[var(--radius-xl)] ${
                mobile ? "size-[16px] lg:hidden" : "hidden size-[22px] lg:block"
              }`}
            >
              <Image src={coach.src} alt="" fill sizes="22px" className="object-cover" aria-hidden />
            </div>
            <span className={`whitespace-nowrap text-jet-black ${mobile ? "type-t5 lg:hidden" : "hidden type-t3 lg:inline lg:text-[16px]"}`}>
              {coach.alt}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: IconName;
}) {
  return (
    <div className="flex min-w-0 items-start gap-sp-8">
      <span className="mt-sp-4 inline-flex size-[12px] shrink-0 items-center justify-center text-jet-black lg:size-[18px]">
        <Icon name={icon} size={12} className="lg:hidden" />
        <Icon name={icon} size={18} className="hidden lg:inline-block" />
      </span>
      <div className="flex min-w-0 flex-col gap-sp-4">
        <p className="type-t5 text-steel-gray lg:text-[16px]">{label}</p>
        <p className="type-t4 break-words text-jet-black lg:text-[16px]">{value}</p>
      </div>
    </div>
  );
}

export function ProgramOverview({ program }: { program: ProgramDetail }) {
  const items = [
    { label: "Level", value: program.details.level },
    { label: "Group", value: program.details.group },
    { label: "Ages", value: program.details.ages },
    { label: "Duration Per Week", value: program.details.duration },
    { label: "Training Goal", value: program.details.goal },
    { label: "Competition Prep", value: program.details.competitionPrep },
  ];

  return (
    <Container>
      <Section className="py-sp-16 lg:py-sp-48">
        <div className="grid gap-sp-32 lg:grid-cols-[minmax(0,1.26fr)_minmax(0,1fr)] lg:gap-sp-48">
          <div className="flex min-w-0 flex-col gap-sp-32">
            <div className="flex flex-col gap-sp-12 lg:gap-sp-16">
              <Label>{programOverview.aboutLabel}</Label>
              <h2 className="type-h2 text-jet-black">{programOverview.aboutTitle}</h2>
              <div className="flex flex-col gap-sp-8 lg:gap-sp-16">
                {program.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph} className="type-t3 break-words text-steel-gray">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-sp-12 lg:gap-sp-16">
              <Label>{programOverview.trainingLabel}</Label>
              <h2 className="type-h2 text-jet-black">{programOverview.trainingTitle}</h2>
              <ul className="flex flex-col gap-sp-8 lg:gap-sp-12">
                {programOverview.trainingFocus.map((point) => (
                  <li key={point} className="flex min-w-0 items-start gap-sp-12">
                    <span className="mt-sp-4 inline-flex size-[16px] shrink-0 items-center justify-center rounded-full bg-champion-blue lg:size-[18px]">
                      <Icon name="checked" size={8} className="lg:hidden" />
                      <Icon name="checked" size={10} className="hidden lg:inline-block" />
                    </span>
                    <span className="type-t3 break-words text-jet-black lg:text-[16px]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-sp-24 rounded-[var(--radius-m)] bg-sky-blue p-sp-16 lg:gap-sp-32 lg:rounded-[var(--radius-l)] lg:p-sp-24">
            <div className="flex flex-col gap-sp-8 lg:gap-sp-12">
              <h3 className="type-h5 text-jet-black lg:text-[32px] lg:leading-[1.4]">
                {programOverview.detailsTitle}
              </h3>
              <p className="type-t3 max-w-[480px] break-words text-steel-gray lg:type-t2">
                {programOverview.detailsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-sp-16 gap-y-sp-16 lg:gap-y-sp-24">
              {items.map((item, index) => (
                <DetailItem
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  icon={DETAIL_ICONS[index]}
                />
              ))}
            </div>

            <div className="flex flex-col gap-sp-16 lg:gap-sp-24">
              <div className="lg:hidden">
                <Coaches coaches={programOverview.mobileCoaches} mobile />
              </div>
              <div className="hidden lg:block">
                <Coaches coaches={program.coaches} />
              </div>
              <JoinButton className="hidden lg:inline-flex" />
            </div>
          </div>

          <div className="lg:hidden">
            <JoinButton className="w-full" />
          </div>
        </div>
      </Section>
    </Container>
  );
}
