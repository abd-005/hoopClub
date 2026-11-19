export type ProgramCoach = {
  src: string;
  alt: string;
};

export type ProgramCardData = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  mobileImageSrc?: string;
  hoverImageSrc?: string;
  hoverTitle?: string;
  hoverDescription?: string;
  coaches: ProgramCoach[];
  tags: [string, string];
  href: string;
};

export const programCards: ProgramCardData[] = [
  {
    id: "rookie-hoopers",
    title: "Rookie Hoopers Program",
    description:
      "An introductory program focused on basketball basics including dribbling, passing, shooting, coordination, and teamwork.",
    imageSrc: "/images/home/program/card-default.png",
    mobileImageSrc: "/images/home/program/card-mobile.png",
    hoverImageSrc: "/images/home/program/card-hover.png",
    hoverTitle: "Shooting & Skills Lab",
    hoverDescription:
      "Specialized training focusing on shooting mechanics, ball control, offensive skills, and scoring techniques.",
    coaches: [
      { src: "/images/home/program/coach-1.png", alt: "Coach" },
      { src: "/images/home/program/coach-2.png", alt: "Coach" },
      { src: "/images/home/program/coach-3.png", alt: "Coach" },
    ],
    tags: ["Basketball Fundamental", "Teamwork Building Skills"],
    href: "/program-details",
  },
  {
    id: "junior-skills",
    title: "Junior Skills Development",
    description:
      "Structured training sessions designed to strengthen core skills, court awareness, and basketball fundamentals for developing young athletes.",
    imageSrc: "/images/home/program/card-mobile.png",
    mobileImageSrc: "/images/home/program/card-mobile.png",
    hoverImageSrc: "/images/home/program/card-hover.png",
    hoverTitle: "Shooting & Skills Lab",
    hoverDescription:
      "Specialized training focusing on shooting mechanics, ball control, offensive skills, and scoring techniques.",
    coaches: [
      { src: "/images/home/program/coach-1.png", alt: "Coach" },
      { src: "/images/home/program/coach-2.png", alt: "Coach" },
      { src: "/images/home/program/coach-3.png", alt: "Coach" },
    ],
    tags: ["Core Skill Development", "Improved Court Awareness"],
    href: "/program-details",
  },
];
