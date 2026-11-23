"use client";

import { useState, type FormEvent } from "react";
import { SlidingText } from "@/components/ui/SlidingText";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClasses =
  "type-t3 min-w-0 flex-1 bg-transparent text-jet-black outline-none placeholder:text-steel-gray lg:text-[16px]";
const buttonClasses =
  "group type-t4 shrink-0 cursor-pointer rounded-[4px] bg-champion-blue px-sp-12 py-sp-6 text-jet-black transition-[background-color,transform] duration-200 hover:bg-electric-orange active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black disabled:opacity-60 lg:rounded-[8px] lg:px-sp-16 lg:py-sp-8 lg:text-[14px]";
const errorClass = "mt-sp-4 text-[12px] text-electric-orange lg:text-[14px]";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = email.trim();
    if (!value) {
      setError("Enter your email address.");
      return;
    }
    if (!emailPattern.test(value)) {
      setError("Enter a valid email address.");
      return;
    }

    setError(undefined);
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col gap-sp-8">
        <p role="status" className="type-t3 text-jet-black">
          This front-end demo does not send or store subscriptions.
        </p>
        <button
          type="button"
          onClick={() => {
            setEmail("");
            setError(undefined);
            setSubmitted(false);
          }}
          className="self-start text-jet-black underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jet-black"
        >
          Use another email
        </button>
      </div>
    );
  }

  return (
    <>
      <form
        noValidate
        aria-busy={submitting}
        onSubmit={handleSubmit}
        className="flex items-center justify-between rounded-[8px] bg-sky-blue py-sp-6 pl-sp-16 pr-sp-6 lg:py-sp-8 lg:pl-sp-24 lg:pr-sp-8"
      >
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-label="Email address"
          placeholder="Your Email Addres"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(undefined);
          }}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "newsletter-email-error" : undefined}
          className={inputClasses}
          suppressHydrationWarning
        />
        <button type="submit" disabled={submitting} className={buttonClasses}>
          <SlidingText direction="down" className="whitespace-nowrap">
            {submitting ? "Sending…" : "Subscribe"}
          </SlidingText>
        </button>
      </form>
      {error && (
        <p id="newsletter-email-error" role="alert" className={errorClass}>
          {error}
        </p>
      )}
    </>
  );
}
