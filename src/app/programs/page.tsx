import type { Metadata } from "next";
import { ProgramsSection } from "@/components/programs/ProgramsSection";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { programsPage } from "@/data/programs";
import { programsPageCta } from "@/data/pages";

export const metadata: Metadata = {
  title: "Programs | HoopClub Basketball Academy",
  description:
    "Explore HoopClub basketball training programs for beginners, developing players, and competitive athletes.",
};

export default function ProgramsPage() {
  return (
    <main className="flex flex-1 flex-col gap-sp-32 bg-sky-blue pb-sp-48 lg:gap-[80px] lg:pb-[80px]">
      <PageHero {...programsPage.hero} />
      <ProgramsSection />
      <PageCta backgroundSrc={programsPageCta.backgroundSrc} />
    </main>
  );
}
