import type { Metadata } from "next";
import { Achievements } from "@/components/about/Achievements";
import { Coaches } from "@/components/about/Coaches";
import { Courts } from "@/components/about/Courts";
import { Story } from "@/components/about/Story";
import { VisionMission } from "@/components/about/VisionMission";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { aboutHero } from "@/data/about";

export const metadata: Metadata = {
  title: "About | HoopClub Basketball Academy",
  description:
    "Learn about HoopClub Basketball Academy — our vision, mission, story, coaching crew, achievements, and training courts.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col gap-sp-32 bg-sky-blue pb-sp-48 lg:gap-[80px] lg:pb-[80px]">
      <PageHero {...aboutHero} />
      <VisionMission />
      <Story />
      <PageCta />
      <Coaches />
      <Achievements />
      <Courts />
    </main>
  );
}
