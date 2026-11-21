import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Page Not Found | HoopClub Basketball Academy",
  description: "The HoopClub page you requested could not be found.",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-jet-black py-sp-64 text-ice-white">
      <Container>
        <Section className="flex flex-col items-start gap-sp-24">
          <Label className="text-ice-white">404</Label>
          <h1 className="type-h1 max-w-[900px] text-ice-white">Page not found</h1>
          <p className="type-t1 max-w-[560px] text-sky-blue">
            The page you are looking for is not available. Head back to the HoopClub home page to keep exploring.
          </p>
          <Button href="/" variant="primary">
            Back to home
          </Button>
        </Section>
      </Container>
    </main>
  );
}
