import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import {
  homeMembershipSection,
  type HomeMembershipPlan,
} from "@/data/home";

function PlanCard({
  plan,
  desktopButtonLabel,
  mobileButtonLabel,
}: {
  plan: HomeMembershipPlan;
  desktopButtonLabel: string;
  mobileButtonLabel: string;
}) {
  const highlighted = Boolean(plan.highlighted);

  return (
    <article
      className={`flex min-w-0 flex-col gap-sp-24 rounded-[var(--radius-m)] p-sp-16 lg:flex-1 lg:gap-sp-24 lg:rounded-[var(--radius-l)] lg:p-sp-24 ${
        highlighted ? "bg-champion-blue" : "bg-sky-blue"
      }`}
    >
      <div className="flex flex-col gap-sp-12 lg:gap-sp-16">
        <div className="flex items-center justify-between gap-sp-8 lg:items-end">
          <h3 className="text-[20px] font-medium leading-[1.4] text-jet-black lg:text-[24px]">
            {plan.name}
          </h3>
          <span className="shrink-0 rounded-[var(--radius-xl)] bg-ice-white px-sp-16 py-sp-4 text-[12px] font-medium leading-[1.5] text-jet-black lg:py-sp-6 lg:text-[14px]">
            {plan.badge}
          </span>
        </div>
        <p
          className={`type-t3 lg:text-[16px] ${
            highlighted ? "text-carbon-gray" : "text-steel-gray"
          }`}
        >
          {plan.description}
        </p>
      </div>

      <ul className="flex flex-col gap-sp-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-sp-16 lg:items-center">
            <span
              className={`inline-flex size-[16px] shrink-0 items-center justify-center rounded-[var(--radius-xl)] lg:size-[18px] ${
                highlighted ? "bg-ice-white" : "bg-champion-blue"
              }`}
            >
              <Icon
                name="checked"
                size={8}
                className={`lg:hidden ${highlighted ? "text-ice-white" : "text-jet-black"}`}
              />
              <Icon
                name="checked"
                size={10}
                className={`hidden lg:block ${highlighted ? "text-ice-white" : "text-jet-black"}`}
              />
            </span>
            <span className="type-t3 text-jet-black lg:text-[16px]">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-sp-16 lg:gap-sp-16">
        <div className="flex items-end justify-between gap-sp-8 whitespace-nowrap">
          <div className="flex min-w-0 flex-col gap-[2px] lg:gap-0">
            <p className="flex items-baseline gap-[2px] font-medium text-jet-black">
              <span className="text-[32px] leading-[1.3] lg:text-[40px]">
                {plan.monthlyPrice}
              </span>
              <span className="text-[12px] leading-[1.5] lg:text-[14px]">/month</span>
            </p>
            <p
              className={`type-t5 lg:text-[14px] ${
                highlighted ? "text-carbon-gray" : "text-steel-gray"
              }`}
            >
              {plan.billingNote}
            </p>
          </div>
          <div className="flex min-w-0 flex-col items-end gap-[2px] lg:gap-0">
            <p className="flex items-baseline gap-[2px] font-medium text-jet-black">
              <span className="text-[18px] leading-[1.5] lg:text-[20px]">
                {plan.annualPrice}
              </span>
              <span className="text-[12px] leading-[1.5] lg:text-[14px]">/year</span>
            </p>
            <p
              className={`type-t5 lg:text-[14px] ${
                highlighted ? "text-carbon-gray" : "text-steel-gray"
              }`}
            >
              {plan.savings}
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          href="/contact"
          className={`w-full ${highlighted ? "bg-ice-white!" : ""}`}
        >
          <span className="lg:hidden">{mobileButtonLabel}</span>
          <span className="hidden lg:inline">{desktopButtonLabel}</span>
        </Button>
      </div>
    </article>
  );
}

export function Membership() {
  const {
    label,
    title,
    description,
    desktopButtonLabel,
    mobileButtonLabel,
    plans,
  } = homeMembershipSection;

  return (
    <Container>
      <div data-section="membership">
        <Section
          id="membership"
          className="rounded-[var(--radius-m)] bg-ice-white py-sp-16 lg:rounded-[var(--radius-l)] lg:py-sp-48"
        >
        <div className="flex flex-col gap-sp-32 lg:gap-sp-48">
          <div className="flex flex-col items-center gap-sp-12 text-center">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
            <p className="type-t3 max-w-[720px] text-steel-gray lg:text-[16px]">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-sp-16 lg:flex-row lg:gap-sp-24">
            {plans.map((plan) => (
              <PlanCard
                key={plan.name}
                plan={plan}
                desktopButtonLabel={desktopButtonLabel}
                mobileButtonLabel={mobileButtonLabel}
              />
            ))}
          </div>
        </div>
        </Section>
      </div>
    </Container>
  );
}
