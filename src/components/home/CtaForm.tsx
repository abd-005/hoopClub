"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import type { HomeCtaField } from "@/data/home";

type FieldName =
  | "full-name"
  | "email"
  | "phone"
  | "age"
  | "skill-level"
  | "program";

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  "full-name": "",
  email: "",
  phone: "",
  age: "",
  "skill-level": "",
  program: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s().-]+$/;
const errorClass = "mt-sp-4 text-[12px] text-electric-orange lg:text-[14px]";

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values["full-name"].trim()) {
    errors["full-name"] = "Enter your full name.";
  } else if (values["full-name"].trim().length < 2) {
    errors["full-name"] = "Use at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");
  if (phone && (!phonePattern.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15)) {
    errors.phone = "Enter a valid phone number.";
  }

  const age = Number(values.age);
  if (!values.age.trim()) {
    errors.age = "Enter the player's age.";
  } else if (!Number.isInteger(age) || age < 7 || age > 18) {
    errors.age = "Enter an age between 7 and 18.";
  }

  if (!values["skill-level"]) {
    errors["skill-level"] = "Choose a skill level.";
  }

  if (!values.program) {
    errors.program = "Choose a training program.";
  }

  return errors;
}

export function CtaForm({
  fields,
  description,
  buttonLabel,
}: {
  fields: HomeCtaField[];
  description: string;
  buttonLabel: string;
}) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div role="status" className="flex flex-col gap-sp-16">
        <Label>REGISTRATION READY</Label>
        <h3 className="type-h3 text-jet-black">Your details look good.</h3>
        <p className="type-t5 max-w-[448px] text-steel-gray lg:text-[16px]">
          This front-end demo does not send or store your details.
        </p>
        <Button type="button" variant="secondary" onClick={reset} className="w-full lg:w-auto">
          Register another athlete
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      aria-busy={submitting}
      onSubmit={handleSubmit}
      className="flex flex-col gap-sp-32 lg:gap-sp-48"
    >
      <div className="grid grid-cols-2 gap-x-sp-16 gap-y-sp-16 lg:gap-x-sp-24 lg:gap-y-sp-24">
        {fields.map((field) => {
          const name = field.id as FieldName;
          const error = errors[name];
          const inputId = `cta-${field.id}`;
          const errorId = `${inputId}-error`;
          const isSelect = field.type === "select";
          const isRequired = name !== "phone";
          const inputClasses =
            "w-full appearance-none rounded-[var(--radius-s)] bg-sky-blue px-sp-12 py-sp-8 pr-sp-32 text-[12px] leading-[1.5] text-jet-black outline-none placeholder:text-steel-gray focus-visible:ring-2 focus-visible:ring-jet-black lg:h-12 lg:rounded-[var(--radius-m)] lg:px-sp-16 lg:py-0 lg:pr-sp-40 lg:text-[16px]";

          return (
            <div key={field.id} className="flex min-w-0 flex-col gap-sp-8 lg:gap-sp-12">
              <label htmlFor={inputId} className="type-t4 text-jet-black lg:text-[16px]">
                {field.label}
              </label>
              <div className="relative min-w-0">
                {isSelect ? (
                  <>
                    <select
                      id={inputId}
                      name={field.id}
                      value={values[name]}
                      onChange={(event) => updateField(name, event.target.value)}
                      required={isRequired}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? errorId : undefined}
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
                    value={values[name]}
                    onChange={(event) => updateField(name, event.target.value)}
                    placeholder={field.placeholder}
                    required={isRequired}
                    {...(name === "age" ? { min: 7, max: 18, step: 1, inputMode: "numeric" as const } : {})}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className={inputClasses}
                    suppressHydrationWarning
                  />
                )}
              </div>
              {error && (
                <p id={errorId} role="alert" className={errorClass}>
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-sp-24 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-sp-4">
          <p className="type-t5 text-steel-gray lg:w-[448px] lg:text-[16px]">{description}</p>
          <p className="type-t5 text-steel-gray">Demo form — submissions are not sent or stored.</p>
        </div>
        <Button type="submit" disabled={submitting} className="w-full lg:w-auto disabled:opacity-60">
          {submitting ? "Submitting…" : buttonLabel}
        </Button>
      </div>
    </form>
  );
}
