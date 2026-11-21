import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";
import { homeCtaSection, type HomeCtaField } from "@/data/home";

function Field({ field }: { field: HomeCtaField }) {
  const inputId = `cta-${field.id}`;
  const isSelect = field.type === "select";
  const inputClasses =
    "w-full appearance-none rounded-[var(--radius-s)] bg-sky-blue px-sp-12 py-sp-8 pr-sp-32 text-[12px] leading-[1.5] text-jet-black outline-none placeholder:text-steel-gray focus-visible:ring-2 focus-visible:ring-jet-black lg:h-12 lg:rounded-[var(--radius-m)] lg:px-sp-16 lg:py-0 lg:pr-sp-40 lg:text-[16px]";

  return (
    <div className="flex min-w-0 flex-col gap-sp-8 lg:gap-sp-12">
      <label htmlFor={inputId} className="type-t4 text-jet-black lg:text-[16px]">
        {field.label}
      </label>
      <div className="relative min-w-0">
        {isSelect ? (
          <>
            <select
              id={inputId}
              name={field.id}
              defaultValue=""
              className={`${inputClasses} cursor-pointer`}
              suppressHydrationWarning
            >
              <option value="" disabled>
                {field.placeholder}
              </option>
              {field.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              size={12}
              className="pointer-events-none absolute right-sp-12 top-1/2 -translate-y-1/2 text-jet-black lg:right-sp-16 lg:size-[16px]"
            />
          </>
        ) : (
          <input
            id={inputId}
            name={field.id}
            type={field.type ?? "text"}
            placeholder={field.placeholder}
            className={inputClasses}
            suppressHydrationWarning
          />
        )}
      </div>
    </div>
  );
}

type CTAProps = {
  backgroundSrc?: string;
  mobileBackgroundSrc?: string;
};

export function CTA({
  backgroundSrc = homeCtaSection.backgroundSrc,
  mobileBackgroundSrc = homeCtaSection.mobileBackgroundSrc,
}: CTAProps) {
  const { label, title, description, buttonLabel, fields } = homeCtaSection;

  return (
    <Container>
      <Section
        id="cta"
        className="relative isolate overflow-hidden rounded-[var(--radius-m)] bg-sky-blue py-sp-16 lg:rounded-[var(--radius-l)] lg:py-sp-48"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src={mobileBackgroundSrc}
            alt=""
            fill
            sizes="(max-width: 1023px) 374px, 0px"
            className="object-cover object-bottom lg:hidden"
            aria-hidden
          />
          <Image
            src={backgroundSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 1408px, 0px"
            className="hidden object-cover object-bottom lg:block"
            aria-hidden
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[1000px] flex-col gap-sp-32 rounded-[var(--radius-m)] bg-ice-white p-sp-12 lg:gap-sp-48 lg:rounded-[var(--radius-l)] lg:p-sp-40">
          <div className="flex flex-col gap-sp-12">
            <Label>{label}</Label>
            <h2 className="type-h2 text-jet-black">{title}</h2>
          </div>

          <div className="grid grid-cols-2 gap-x-sp-16 gap-y-sp-16 lg:gap-x-sp-24 lg:gap-y-sp-24">
            {fields.map((field) => (
              <Field key={field.id} field={field} />
            ))}
          </div>

          <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-center lg:justify-between">
            <p className="type-t5 text-steel-gray lg:w-[448px] lg:text-[16px]">{description}</p>
            <Button className="w-full lg:w-auto">{buttonLabel}</Button>
          </div>
        </div>
      </Section>
    </Container>
  );
}
