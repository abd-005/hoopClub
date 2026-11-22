import type { ProgramCoach } from "./programs";

export type ProgramDetail = {
  slug: string;
  heroTitle: string;
  tagline: string;
  ageGroup: string;
  heroImageSrc: string;
  heroImageMobileSrc: string;
  aboutParagraphs: readonly [string, string];
  details: {
    level: string;
    group: string;
    ages: string;
    duration: string;
    goal: string;
    competitionPrep: string;
  };
  coaches: ProgramCoach[];
};

const detailCoaches: ProgramCoach[] = [
  { src: "/images/program-details/details/coach-lucas-grant.png", alt: "Lucas Grant" },
  { src: "/images/program-details/details/coach-ryan-mitchell.png", alt: "Ryan Mitchell" },
  { src: "/images/program-details/details/coach-jordan-hayes.png", alt: "Jordan Hayes" },
];

const mobileDetailCoaches: ProgramCoach[] = [
  { src: "/images/program-details/details/coach-lucas-grant-mobile.png", alt: "Lucas Grant" },
  { src: "/images/program-details/details/coach-ryan-mitchell-mobile.png", alt: "Ryan Mitchell" },
  { src: "/images/program-details/details/coach-jordan-hayes-mobile.png", alt: "Jordan Hayes" },
];

/* Figma Program Details desktop 114:1055 / mobile 163:5033.
   Only the hero and About/Details copy change by slug; shared sections live below. */
export const programDetails: ProgramDetail[] = [
  {
    slug: "rookie-hoopers",
    heroTitle: "Rookie Hoopers Program",
    tagline:
      "An introductory program focused on basketball basics including dribbling, passing, shooting, coordination, and teamwork.",
    ageGroup: "Ages 7–12",
    heroImageSrc: "/images/programs/cards/card-rookie-hoopers.png",
    heroImageMobileSrc: "/images/programs/cards/card-rookie-hoopers.png",
    aboutParagraphs: [
      "The Rookie Hoopers Program introduces young athletes to basketball through fun, structured sessions focused on dribbling, passing, shooting, coordination, and teamwork.",
      "Players build confidence and court awareness in a supportive environment while developing the fundamental habits needed for the next stage of training.",
    ],
    details: {
      level: "Junior",
      group: "Boys & Girls",
      ages: "Ages 7–12",
      duration: "2 Sessions",
      goal: "Fundamental Skills",
      competitionPrep: "Not Included",
    },
    coaches: detailCoaches,
  },
  {
    slug: "shooting-skills-lab",
    heroTitle: "Shooting and Skills Lab",
    tagline:
      "Specialized training sessions designed to improve shooting, ball handling, and offensive skills for athletes.",
    ageGroup: "Ages 10–18",
    heroImageSrc: "/images/program-details/top-section/hero.webp",
    heroImageMobileSrc: "/images/program-details/top-section/hero-mobile.png",
    aboutParagraphs: [
      "The Shooting & Skills Lab program focuses on developing essential offensive basketball skills through structured drills and guided coaching. Athletes work on shooting mechanics, ball control, footwork, and scoring techniques in a focused training environment.",
      "Designed for both junior and senior players, the program helps athletes improve their confidence, decision-making, and consistency on the court through repetition and real-game simulations.",
    ],
    details: {
      level: "Junior and senior",
      group: "Boys & Girls",
      ages: "Ages 10–18",
      duration: "2 Sessions",
      goal: "Skill Improvement",
      competitionPrep: "Included",
    },
    coaches: detailCoaches,
  },
  {
    slug: "junior-skills",
    heroTitle: "Junior Skills Development",
    tagline:
      "Structured training sessions designed to strengthen core skills, court awareness, and basketball fundamentals for developing young athletes.",
    ageGroup: "Ages 10–14",
    heroImageSrc: "/images/programs/cards/card-junior-skills.png",
    heroImageMobileSrc: "/images/programs/cards/card-junior-skills.png",
    aboutParagraphs: [
      "Junior Skills Development helps growing players strengthen the core fundamentals of basketball through focused drills, controlled practices, and coached feedback.",
      "Sessions emphasize court awareness, ball control, passing, and confidence so athletes can make better decisions as the game speeds up.",
    ],
    details: {
      level: "Junior",
      group: "Boys & Girls",
      ages: "Ages 10–14",
      duration: "2 Sessions",
      goal: "Core Skill Development",
      competitionPrep: "Optional",
    },
    coaches: detailCoaches,
  },
  {
    slug: "girls-academy",
    heroTitle: "Girls Basketball Academy",
    tagline:
      "A dedicated training environment supporting female athletes in developing basketball skills, teamwork, and confidence.",
    ageGroup: "Ages 10–18",
    heroImageSrc: "/images/programs/cards/card-girls-academy.png",
    heroImageMobileSrc: "/images/programs/cards/card-girls-academy.png",
    aboutParagraphs: [
      "Girls Basketball Academy provides a focused and supportive training environment where athletes can develop basketball skills, teamwork, and competitive confidence.",
      "Coaches guide players through technical drills, team concepts, and game situations that help them trust their abilities and enjoy the game.",
    ],
    details: {
      level: "Junior and senior",
      group: "Girls",
      ages: "Ages 10–18",
      duration: "2 Sessions",
      goal: "Skill & Confidence",
      competitionPrep: "Optional",
    },
    coaches: detailCoaches,
  },
  {
    slug: "game-strategy",
    heroTitle: "Game Strategy & Scrimmage",
    tagline:
      "Game-focused training sessions including scrimmages, tactical strategies, and team coordination drills in realistic scenarios.",
    ageGroup: "Ages 13–18",
    heroImageSrc: "/images/programs/cards/card-game-strategy.webp",
    heroImageMobileSrc: "/images/programs/cards/card-game-strategy.webp",
    aboutParagraphs: [
      "Game Strategy & Scrimmage connects skill work to live game situations through tactical instruction, team coordination drills, and controlled scrimmages.",
      "Athletes learn to read defenses, make quicker decisions, and apply their training under game-like pressure with feedback from the coaching staff.",
    ],
    details: {
      level: "Senior",
      group: "Boys & Girls",
      ages: "Ages 13–18",
      duration: "1 Session",
      goal: "Tactical Readiness",
      competitionPrep: "Included",
    },
    coaches: detailCoaches,
  },
  {
    slug: "boys-competitive",
    heroTitle: "Boys Competitive Program",
    tagline:
      "Advanced training program designed for competitive athletes preparing for tournaments and league competitions.",
    ageGroup: "Ages 15–18",
    heroImageSrc: "/images/programs/cards/card-boys-competitive.png",
    heroImageMobileSrc: "/images/programs/cards/card-boys-competitive.png",
    aboutParagraphs: [
      "The Boys Competitive Program is built for athletes preparing for tournaments and league play, with advanced skill work, conditioning, and tactical preparation.",
      "Training sessions emphasize game performance, competitive habits, and decision-making so players can perform consistently when the stakes are higher.",
    ],
    details: {
      level: "Senior",
      group: "Boys",
      ages: "Ages 15–18",
      duration: "3 Sessions",
      goal: "Competitive Readiness",
      competitionPrep: "Included",
    },
    coaches: detailCoaches,
  },
];

export function getProgramDetail(slug: string): ProgramDetail | undefined {
  return programDetails.find((program) => program.slug === slug);
}

export const programOverview = {
  aboutLabel: "ABOUT",
  aboutTitle: "Learn About This Program",
  trainingLabel: "TRAINING FOCUS",
  trainingTitle: "What Skills Will Be Trained",
  detailsTitle: "Inside The Program",
  detailsSubtitle:
    "A quick overview of training levels, athlete groups, weekly sessions, and professional coaches.",
  coachLabel: "Coach",
  buttonLabel: "Join This Program",
  buttonHref: "/contact",
  mobileCoaches: mobileDetailCoaches,
  trainingFocus: [
    "Finishing techniques near the basket using various angles and moves.",
    "Footwork and body positioning for offensive plays against active defenders.",
    "Ball handling and dribbling control under pressure during competitive game situations.",
    "Shooting mechanics and accuracy from different court positions and game situations.",
  ],
};

export type ProgramScheduleDay = {
  day: string;
  number: string;
  time: string;
  location: string;
  groups: readonly [string, string];
  imageSrc: string;
  mobileImageSrc: string;
};

export const programScheduleSection = {
  label: "SCHEDULE",
  title: "Weekly Training Schedule",
  description:
    "Weekly sessions designed to help athletes consistently improve shooting and offensive skills.",
  days: [
    {
      day: "Tuesday",
      number: "01",
      time: "18:00 – 19:30",
      location: "Central City Basketball Court",
      groups: ["Skills Group A", "Skills Group A"],
      imageSrc: "/images/program-details/schedule/session-default.png",
      mobileImageSrc: "/images/program-details/schedule/session-mobile.png",
    },
    {
      day: "Saturday",
      number: "02",
      time: "08:30 – 10:00",
      location: "HoopClub Arena Court",
      groups: ["Skills Group A", "Skills Group C"],
      imageSrc: "/images/program-details/schedule/session-hover.png",
      mobileImageSrc: "/images/program-details/schedule/session-mobile.png",
      highlighted: true,
    },
    {
      day: "Sunday",
      number: "03",
      time: "10:00 – 11:30",
      location: "Eastside Community Court",
      groups: ["Skills Group B", "Skills Group C"],
      imageSrc: "/images/program-details/schedule/session-sunday.png",
      mobileImageSrc: "/images/program-details/schedule/session-mobile.png",
    },
  ] satisfies (ProgramScheduleDay & { highlighted?: boolean })[],
};

export const howItWorksSection = {
  label: "APPROACHES",
  title: "How We Build Athletes",
  imageSrc: "/images/program-details/how-it-works/main.webp",
  mobileImageSrc: "/images/program-details/how-it-works/main-mobile.png",
  steps: [
    {
      number: "01",
      title: "Fundamental Skill Drills",
      description:
        "Athletes practice structured drills to develop shooting mechanics, ball control, and offensive fundamentals.",
    },
    {
      number: "02",
      title: "Progressive Training Sessions",
      description:
        "Training gradually increases in intensity and complexity as athletes improve their skills and confidence.",
    },
    {
      number: "03",
      title: "Game Situation Simulation",
      description:
        "Players work through real-game scenarios to strengthen decision-making, awareness, and scoring ability.",
    },
    {
      number: "04",
      title: "Personalized Coaching Feedback",
      description:
        "Coaches provide individual guidance to refine techniques, correct mistakes, and maximize player development.",
    },
    {
      number: "05",
      title: "Team Scrimmage Practice",
      description: "Athletes apply their skills through controlled scrimmages and competitive drills.",
    },
  ],
};

export const programTestimonialsSection = {
  label: "TESTIMONIALS",
  title: "Athlete Training Experiences",
  description:
    "Our athletes share their training experiences and development journey at HoopClub.",
  leftImageSrc: "/images/program-details/testimonials/left.png",
  featuredImageSrc: "/images/program-details/testimonials/featured.png",
  featuredMobileImageSrc: "/images/program-details/testimonials/featured-mobile.png",
  rightImageSrc: "/images/program-details/testimonials/right.png",
  testimonial: {
    name: "Blake Johnson",
    role: "Senior Athlete",
    quote:
      "Training at HoopClub helped improve my shooting consistency and ball control. The drills are challenging and structured, and the coaches always provide helpful feedback that improves my performance during games.",
    rating: "4.9",
    ratingLabel: "Highly Recommended Program",
  },
  highlights: ["500+ Happy Athletes", "95% Satisfaction Rate"],
};

export type GalleryImage = {
  src: string;
  mobileSrc?: string;
  alt: string;
};

export const programGallerySection = {
  label: "GALLERY",
  title: "Training Highlight Moments",
  description:
    "Explore moments from training sessions, drills, and athlete development across our programs.",
  images: [
    {
      src: "/images/program-details/gallery/gallery-1.webp",
      mobileSrc: "/images/program-details/gallery/gallery-mobile-1.png",
      alt: "Athletes training together on the basketball court",
    },
    {
      src: "/images/program-details/gallery/gallery-2.png",
      mobileSrc: "/images/program-details/gallery/gallery-mobile-2.png",
      alt: "Coach demonstrating a basketball drill",
    },
    {
      src: "/images/program-details/gallery/gallery-3.png",
      mobileSrc: "/images/program-details/gallery/gallery-mobile-3.png",
      alt: "Players practising shooting at the basket",
    },
    {
      src: "/images/program-details/gallery/gallery-4.png",
      alt: "Athlete portrait during a HoopClub training session",
    },
    {
      src: "/images/program-details/gallery/gallery-5.png",
      alt: "Team listening to coach feedback courtside",
    },
    {
      src: "/images/program-details/gallery/gallery-6.webp",
      alt: "Players competing in a practice scrimmage",
    },
  ] satisfies GalleryImage[],
};

export const otherProgramsSection = {
  label: "OTHER PROGRAMS",
  title: "Additional Programs For Every Athlete",
  description:
    "Discover additional HoopClub training programs designed for athletes at different stages.",
  buttonLabel: "View All Programs",
  buttonHref: "/programs",
};

export const programCta = {
  backgroundSrc: "/images/program-details/cta/background.png",
  mobileBackgroundSrc: "/images/program-details/cta/background-mobile.png",
};
