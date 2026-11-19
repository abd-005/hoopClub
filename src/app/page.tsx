import { Blog } from "@/components/home/Blog";
import { CTA } from "@/components/home/CTA";
import { Events } from "@/components/home/Events";
import { FAQ } from "@/components/home/FAQ";
import { Facilities } from "@/components/home/Facilities";
import { Hero } from "@/components/home/Hero";
import { Membership } from "@/components/home/Membership";
import { Partners } from "@/components/home/Partners";
import { Program } from "@/components/home/Program";
import { Schedule } from "@/components/home/Schedule";
import { Testimonials } from "@/components/home/Testimonials";
import { Values } from "@/components/home/Values";

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <Values />
      <Program />
      <Facilities />
      <Schedule />
      <Events />
      <CTA />
      <Membership />
      <Testimonials />
      <Blog />
      <FAQ />
    </>
  );
}
