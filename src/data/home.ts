export type PartnerLogo = {
  name: string;
  src: string;
  mobileSrc?: string;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
};

export type HomeStat = {
  value: string;
  label: string;
};

export type HomeValueCategory = {
  label: string;
  iconSrc: string;
};

export type HomeValueCard = {
  title: string;
  description: string;
  stat: HomeStat;
  categories: HomeValueCategory[];
};

export type HomeFacilityPreview = {
  name: string;
  imageSrc: string;
};

export const partnerLogos: PartnerLogo[] = [
  {
    name: "Partner logos",
    src: "/images/home/partners/logos-desktop.svg",
    mobileSrc: "/images/home/partners/logos-mobile.svg",
    width: 1312,
    height: 32,
    mobileWidth: 1312,
    mobileHeight: 20,
  },
];

export const valuesHeroCopy =
  "HoopClub is built on principles that shape athletes both on and off the court, helping them develop character, resilience, leadership, and a winning mindset.";

export const valuesGrowthCard: HomeValueCard = {
  title: "Growth Mindset",
  description: "Athletes are encouraged to learn from mistakes and continuously improve.",
  stat: { value: "87%", label: "Growth Rate of Daily Improvement" },
  categories: [
    { label: "Beginners & Junior", iconSrc: "/images/home/values/icon-beginner.svg" },
    { label: "Competitive Youth", iconSrc: "/images/home/values/icon-competitive.svg" },
    { label: "Professional Level", iconSrc: "/icons/users.svg" },
  ],
};

export const valuesTeamCard = {
  heading: "Basketball teaches",
  headingTail: "trust,",
  description: "collaboration & communication among teammates.",
  title: "Team Chemistry",
  avatars: [
    "/images/home/values/avatar-1.png",
    "/images/home/values/avatar-2.png",
    "/images/home/values/avatar-3.png",
  ],
  avatarsMobile: [
    "/images/home/values/avatar-1-mobile.png",
    "/images/home/values/avatar-2-mobile.png",
    "/images/home/values/avatar-3-mobile.png",
  ],
};

export const valuesCharacterCard = {
  title: "Character Training",
  titleIconSrc: "/images/home/values/icon-character.svg",
  imageSrc: "/images/home/values/character-training.png",
  mobileImageSrc: "/images/home/values/character-training-mobile.png",
  items: [
    { label: "Respect Builds Character", iconSrc: "/images/home/values/icon-respect.svg" },
    { label: "Discipline Creates Excellence", iconSrc: "/images/home/values/icon-discipline.svg" },
    { label: "Confidence Drives Performance", iconSrc: "/images/home/values/icon-confidence.svg" },
  ],
};

export const homeProgramSection = {
  label: "PROGRAMS",
  title: "Training Programs for Every Level",
  description:
    "Structured basketball training programs tailored for beginners, developing players, and competitive athletes.",
  featured: {
    title: "Boys Competitive Program",
    age: "Senior Ages 15–18",
    description:
      "Advanced training focused on tactical play, conditioning, and competitive preparation for leagues and tournaments.",
    images: {
      desktopLeftTop: "/images/home/program/program-1.png",
      desktopLeftBottom: "/images/home/program/program-2.png",
      desktopMiddle: "/images/home/program/program-middle.png",
      desktopRightTop: "/images/home/program/program-3.png",
      desktopRightBottom: "/images/home/program/program-4.png",
      mobile: "/images/home/program/program-mobile.png",
    },
  },
  rating: { value: "4.9", label: "Player Satisfaction Rate Score" },
  cta: { label: "View All Programs", href: "/programs" },
};

export const homeFacilitiesSection = {
  label: "FACILITIES",
  title: "Professional Training Facilities",
  description:
    "High-quality facilities that support skill training, conditioning, recovery, and overall athlete development.",
  featured: {
    label: "Outdoor",
    title: "Outdoor Basketball Courts",
    description:
      "Professional full-size courts with high-quality flooring for training and competitive games.",
    imageSrc: "/images/home/facilities/facility-detail.png",
    mobileImageSrc: "/images/home/facilities/outdoor-mobile.png",
    iconSrc: "/icons/basketball-court.svg",
    points: [
      "All-Season Court Access",
      "Safe Surface For Development",
      "Professional Courts Experience",
    ],
  },
  previews: [
    { name: "Indoor", imageSrc: "/images/home/facilities/indoor.png" },
    { name: "Outdoor", imageSrc: "/images/home/facilities/outdoor-default.png" },
  ] satisfies HomeFacilityPreview[],
};
