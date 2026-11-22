export type ProgramCoach = {
  src: string;
  alt: string;
};

export type ProgramCardData = {
  id: string;
  slug: string;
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

const coachSet = (indexes: number[]): ProgramCoach[] =>
  indexes.map((index) => ({ src: `/images/home/program/coach-${index}.webp`, alt: "Coach" }));

/* Figma Programs page 109:3981. Card order follows the design's top row
   (Rookie, Shooting & Skills, Junior) then bottom row (Girls, Game Strategy, Boys). */
export const programCards: ProgramCardData[] = [
  {
    id: "rookie-hoopers",
    slug: "rookie-hoopers",
    title: "Rookie Hoopers Program",
    description:
      "An introductory program focused on basketball basics including dribbling, passing, shooting, coordination, and teamwork.",
    imageSrc: "/images/programs/cards/card-rookie-hoopers.png",
    mobileImageSrc: "/images/programs/cards/card-rookie-hoopers.png",
    coaches: coachSet([1, 2, 3]),
    tags: ["Basketball Fundamental", "Teamwork Building Skills"],
    href: "/program-details/rookie-hoopers",
  },
  {
    id: "shooting-skills-lab",
    slug: "shooting-skills-lab",
    title: "Shooting & Skills Lab",
    description:
      "Specialized training focusing on shooting mechanics, ball control, offensive skills, and scoring techniques.",
    imageSrc: "/images/programs/cards/card-shooting-skills.png",
    mobileImageSrc: "/images/programs/cards/card-shooting-skills.png",
    coaches: coachSet([4, 5, 1]),
    tags: ["Strengthen Awareness", "Enhance Ball Handling"],
    href: "/program-details/shooting-skills-lab",
  },
  {
    id: "junior-skills",
    slug: "junior-skills",
    title: "Junior Skills Development",
    description:
      "Structured training sessions designed to strengthen core skills, court awareness, and basketball fundamentals for developing young athletes.",
    imageSrc: "/images/programs/cards/card-junior-skills.png",
    mobileImageSrc: "/images/programs/cards/card-junior-skills.png",
    coaches: coachSet([2, 3, 4]),
    tags: ["Core Skill Development", "Improved Court Awareness"],
    href: "/program-details/junior-skills",
  },
  {
    id: "girls-academy",
    slug: "girls-academy",
    title: "Girls Basketball Academy",
    description:
      "A dedicated training environment supporting female athletes in developing basketball skills, teamwork, and confidence.",
    imageSrc: "/images/programs/cards/card-girls-academy.png",
    mobileImageSrc: "/images/programs/cards/card-girls-academy.png",
    coaches: coachSet([5, 1, 2]),
    tags: ["Team Leadership", "Competitive Mindset Development"],
    href: "/program-details/girls-academy",
  },
  {
    id: "game-strategy",
    slug: "game-strategy",
    title: "Game Strategy & Scrimmage",
    description:
      "Game-focused training sessions including scrimmages, tactical strategies, and team coordination drills in realistic scenarios.",
    imageSrc: "/images/programs/cards/card-game-strategy.webp",
    mobileImageSrc: "/images/programs/cards/card-game-strategy.webp",
    coaches: coachSet([3, 4, 5]),
    tags: ["Team Coordination", "Tactical Decision Making"],
    href: "/program-details/game-strategy",
  },
  {
    id: "boys-competitive",
    slug: "boys-competitive",
    title: "Boys Competitive Program",
    description:
      "Advanced training program designed for competitive athletes preparing for tournaments and league competitions.",
    imageSrc: "/images/programs/cards/card-boys-competitive.png",
    mobileImageSrc: "/images/programs/cards/card-boys-competitive.png",
    coaches: coachSet([1, 3, 5]),
    tags: ["Game Performance", "Competitive Readiness"],
    href: "/program-details/boys-competitive",
  },
];

export const programsPage = {
  hero: {
    title: "Basketball\nSkills Programs",
    label: "HOOPCLUB PROGRAM",
    description:
      "Explore HoopClub programs designed to build basketball skills, confidence, and experience.",
    imageSrc: "/images/programs/hero/hero.png",
  },
  section: {
    label: "ALL PROGRAMS",
    title: "Programs for Every Athlete",
    description:
      "Our training programs support athletes at different stages, from fundamentals to competitive basketball.",
  },
};
