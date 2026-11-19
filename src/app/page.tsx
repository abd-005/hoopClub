import { Facilities } from "@/components/home/Facilities";
import { Hero } from "@/components/home/Hero";
import { Partners } from "@/components/home/Partners";
import { Program } from "@/components/home/Program";
import { Values } from "@/components/home/Values";

export default function Home() {
  return (
    <>
      <Hero />
      <Partners />
      <Values />
      <Program />
      <Facilities />
    </>
  );
}
