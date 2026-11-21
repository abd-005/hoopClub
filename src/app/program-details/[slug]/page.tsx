import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CTA } from "@/components/home/CTA";
import { HowItWorks } from "@/components/program-details/HowItWorks";
import { OtherPrograms } from "@/components/program-details/OtherPrograms";
import { ProgramGallery } from "@/components/program-details/ProgramGallery";
import { ProgramOverview } from "@/components/program-details/ProgramOverview";
import { ProgramSchedule } from "@/components/program-details/ProgramSchedule";
import { ProgramTestimonials } from "@/components/program-details/ProgramTestimonials";
import { PageHero } from "@/components/sections/PageHero";
import {
  getProgramDetail,
  programCta,
  programDetails,
} from "@/data/program-details";

type ProgramDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programDetails.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: ProgramDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramDetail(slug);

  if (!program) return {};

  return {
    title: `${program.heroTitle} | HoopClub Basketball Academy`,
    description: program.tagline,
  };
}

export default async function ProgramDetailsPage({ params }: ProgramDetailsPageProps) {
  const { slug } = await params;
  const program = getProgramDetail(slug);

  if (!program) notFound();

  return (
    <main className="flex flex-1 flex-col gap-sp-32 bg-ice-white pb-sp-48 lg:gap-[80px] lg:pb-[80px]">
      <PageHero
        title={program.heroTitle}
        label="PROGRAM DETAILS"
        description={program.tagline}
        imageSrc={program.heroImageSrc}
        mobileImageSrc={program.heroImageMobileSrc}
      />
      <ProgramOverview program={program} />
      <ProgramSchedule />
      <HowItWorks />
      <ProgramTestimonials />
      <CTA
        backgroundSrc={programCta.backgroundSrc}
        mobileBackgroundSrc={programCta.mobileBackgroundSrc}
      />
      <OtherPrograms currentSlug={program.slug} />
      <ProgramGallery />
    </main>
  );
}
