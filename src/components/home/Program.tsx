import { ProgramShowcase, type ProgramSlide } from "@/components/home/ProgramShowcase";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { homeProgramSection } from "@/data/home";

export function Program() {
  const { label, title, description, featured, rating, cta } = homeProgramSection;

  const slides: ProgramSlide[] = [
    {
      id: "boys-competitive",
      title: featured.title,
      age: featured.age,
      description: featured.description,
      rating: rating.value,
      ratingLabel: rating.label,
      href: "/program-details/boys-competitive",
      image: featured.images.desktopMiddle,
      mobileImage: featured.images.mobile,
      initialSlotFit: "fill",
    },
    {
      id: "shooting-skills-lab",
      title: "Shooting & Skills Lab",
      age: "Youth Ages 12–16",
      description:
        "Specialized training focusing on shooting mechanics, ball control, offensive skills, and scoring techniques.",
      rating: "4.9",
      ratingLabel: rating.label,
      href: "/program-details/shooting-skills-lab",
      image: featured.images.desktopRightTop,
      initialSlotFit: "fill",
    },
    {
      id: "game-strategy",
      title: "Game Strategy & Scrimmage",
      age: "Competitive Ages 14–18",
      description:
        "Game-focused training sessions including scrimmages, tactical strategies, and team coordination drills in realistic scenarios.",
      rating: "4.8",
      ratingLabel: rating.label,
      href: "/program-details/game-strategy",
      image: featured.images.desktopRightBottom,
      initialSlotFit: "cover",
    },
    {
      id: "junior-skills",
      title: "Junior Skills Development",
      age: "Junior Ages 10–14",
      description:
        "Structured training sessions designed to strengthen core skills, court awareness, and basketball fundamentals for young athletes.",
      rating: "4.9",
      ratingLabel: rating.label,
      href: "/program-details/junior-skills",
      image: featured.images.desktopLeftTop,
      initialSlotFit: "cover",
    },
    {
      id: "girls-academy",
      title: "Girls Basketball Academy",
      age: "Youth Ages 11–17",
      description:
        "A dedicated training environment supporting female athletes in developing basketball skills, teamwork, and confidence.",
      rating: "5.0",
      ratingLabel: rating.label,
      href: "/program-details/girls-academy",
      image: featured.images.desktopLeftBottom,
      initialSlotFit: "fill",
    },
  ];

  const header = (
    <div className="flex flex-col items-center gap-sp-12 text-center">
      <div data-program-header-item="" className="flex">
        <Label>{label}</Label>
      </div>
      <h2 data-program-title="" className="type-h2 text-jet-black">
        {title}
      </h2>
      <p data-program-desc="" className="type-t3 max-w-[760px] text-steel-gray">
        {description}
      </p>
    </div>
  );

  return (
    <Container className="mt-sp-48 lg:mt-[80px]">
      <section id="program" data-section="program">
        <ProgramShowcase header={header} slides={slides} cta={cta} />
      </section>
    </Container>
  );
}
