import type { Metadata } from "next";
import { ContactFaqSection } from "@/components/contact/ContactFaqSection";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactInfoSection } from "@/components/contact/ContactInfoSection";
import { PageHero } from "@/components/sections/PageHero";
import { contactHero } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact | HoopClub Basketball Academy",
  description:
    "Contact HoopClub Basketball Academy for program inquiries, registration assistance, partnership opportunities, and training information.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col gap-sp-32 bg-sky-blue pb-sp-48 lg:gap-[80px] lg:pb-[80px]">
      <PageHero {...contactHero} sectionClassName="!min-h-[500px]" />
      <ContactFormSection />
      <ContactInfoSection />
      <ContactFaqSection />
    </main>
  );
}
