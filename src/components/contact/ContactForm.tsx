"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Label } from "@/components/ui/Label";
import { contactFormCopy } from "@/data/contact";
import { programCards } from "@/data/programs";

type FieldName = "name" | "email" | "age" | "program" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  age: "",
  program: "",
  message: "",
};

const labelClass = "block text-[14px] font-medium text-jet-black lg:text-[16px]";
const controlClass =
  "w-full rounded-[var(--radius-m)] bg-ice-white px-sp-16 py-sp-12 text-[14px] text-jet-black outline-none placeholder:text-steel-gray focus-visible:ring-2 focus-visible:ring-jet-black lg:text-[16px]";
const errorClass = "mt-sp-4 text-[12px] text-electric-orange lg:text-[14px]";

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your full name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Use at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  const age = Number(values.age);
  if (!values.age.trim()) {
    errors.age = "Enter the athlete's age.";
  } else if (!Number.isInteger(age) || age < 7 || age > 18) {
    errors.age = "Enter an age between 7 and 18.";
  }

  if (!values.program) {
    errors.program = "Choose a program.";
  }

  if (!values.message.trim()) {
    errors.message = "Enter a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Use at least 10 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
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
      <div
        role="status"
        className="flex min-h-[320px] flex-col items-start justify-center gap-sp-16 rounded-[var(--radius-l)] bg-ice-white p-sp-24"
      >
        <Label>INQUIRY READY</Label>
        <h3 className="type-h3 text-jet-black">Your details look good.</h3>
        <p className="type-t3 max-w-[480px] text-carbon-gray">
          This front-end demo does not send or store submissions.
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setSubmitted(false);
          }}
        >
          Start another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form noValidate aria-busy={submitting} onSubmit={handleSubmit} className="flex flex-col gap-sp-24">
      <div className="grid gap-sp-12 lg:grid-cols-2 lg:gap-sp-24">
        <div className="flex flex-col">
          <label className={labelClass} htmlFor="contact-name">
            {contactFormCopy.fields.name.label}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder={contactFormCopy.fields.name.placeholder}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${controlClass} mt-sp-8`}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className={errorClass}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col">
          <label className={labelClass} htmlFor="contact-email">
            {contactFormCopy.fields.email.label}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder={contactFormCopy.fields.email.placeholder}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${controlClass} mt-sp-8`}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className={errorClass}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-sp-12 lg:grid-cols-2 lg:gap-sp-24">
        <div className="flex flex-col">
          <label className={labelClass} htmlFor="contact-age">
            {contactFormCopy.fields.age.label}
          </label>
          <input
            id="contact-age"
            name="age"
            type="number"
            inputMode="numeric"
            min={7}
            max={18}
            step={1}
            required
            value={values.age}
            onChange={(event) => updateField("age", event.target.value)}
            placeholder={contactFormCopy.fields.age.placeholder}
            aria-invalid={errors.age ? true : undefined}
            aria-describedby={errors.age ? "contact-age-error" : undefined}
            className={`${controlClass} mt-sp-8`}
          />
          {errors.age && (
            <p id="contact-age-error" role="alert" className={errorClass}>
              {errors.age}
            </p>
          )}
        </div>

        <div className="flex flex-col">
          <label className={labelClass} htmlFor="contact-program">
            {contactFormCopy.fields.program.label}
          </label>
          <div className="relative mt-sp-8">
            <select
              id="contact-program"
              name="program"
              required
              value={values.program}
              onChange={(event) => updateField("program", event.target.value)}
              aria-invalid={errors.program ? true : undefined}
              aria-describedby={errors.program ? "contact-program-error" : undefined}
              className={`${controlClass} appearance-none pr-sp-40`}
            >
              <option value="" disabled>
                {contactFormCopy.fields.program.placeholder}
              </option>
              {programCards.map((program) => (
                <option key={program.slug} value={program.title}>
                  {program.title}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-down"
              size={12}
              className="pointer-events-none absolute right-sp-16 top-1/2 -translate-y-1/2 text-jet-black"
            />
          </div>
          {errors.program && (
            <p id="contact-program-error" role="alert" className={errorClass}>
              {errors.program}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col">
        <label className={labelClass} htmlFor="contact-message">
          {contactFormCopy.fields.message.label}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder={contactFormCopy.fields.message.placeholder}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${controlClass} mt-sp-8 min-h-[100px] resize-y`}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className={errorClass}>
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-sp-16 lg:flex-row lg:items-center lg:justify-between lg:gap-sp-24">
        <div className="flex flex-col gap-sp-4">
          <p className="type-t3 max-w-[350px] text-steel-gray lg:text-[16px]">{contactFormCopy.note}</p>
          <p className="type-t5 text-steel-gray">Demo form — submissions are not sent or stored.</p>
        </div>
        <Button type="submit" disabled={submitting} className="w-full lg:w-auto disabled:opacity-60">
          {submitting ? "Submitting…" : contactFormCopy.submitLabel}
        </Button>
      </div>
    </form>
  );
}
