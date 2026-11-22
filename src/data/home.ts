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
  title: string;
  description: string;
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
    "/images/home/values/avatar-1.webp",
    "/images/home/values/avatar-2.webp",
    "/images/home/values/avatar-3.webp",
  ],
  avatarsMobile: [
    "/images/home/values/avatar-1-mobile.webp",
    "/images/home/values/avatar-2-mobile.webp",
    "/images/home/values/avatar-3-mobile.webp",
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
      desktopLeftBottom: "/images/home/program/program-2.webp",
      desktopMiddle: "/images/home/program/program-middle.webp",
      desktopRightTop: "/images/home/program/program-3.webp",
      desktopRightBottom: "/images/home/program/program-4.jpg",
      mobile: "/images/home/program/program-mobile.webp",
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
    imageSrc: "/images/home/facilities/facility-detail.webp",
    mobileImageSrc: "/images/home/facilities/outdoor-mobile.webp",
    iconSrc: "/icons/basketball-court.svg",
    points: [
      "All-Season Court Access",
      "Safe Surface For Development",
      "Professional Courts Experience",
    ],
  },
  previews: [
    {
      name: "Indoor",
      title: "Indoor Training Courts",
      description: "Climate-controlled courts for focused year-round skill development.",
      imageSrc: "/images/home/facilities/indoor.webp",
    },
    {
      name: "Outdoor",
      title: "Outdoor Basketball Courts",
      description: "Professional full-size courts for training and competitive games.",
      imageSrc: "/images/home/facilities/outdoor-default.png",
    },
  ] satisfies HomeFacilityPreview[],
};

export type HomeScheduleSession = {
  title: string;
  time: string;
};

export type HomeScheduleDay = {
  day: string;
  location: string;
  sessions: HomeScheduleSession[];
  imageSrc: string;
  mobileImageSrc: string;
  highlighted?: boolean;
};

export type HomeScheduleSection = {
  label: string;
  title: string;
  description: string;
  buttonLabel: string;
  days: HomeScheduleDay[];
};

export const homeScheduleSection: HomeScheduleSection = {
  label: "SCHEDULE",
  title: "Weekly Training Schedule",
  description:
    "Plan your training week with structured sessions designed for different athlete levels and programs.",
  buttonLabel: "View Location",
  days: [
    {
      day: "Monday",
      location: "City Court",
      sessions: [
        { title: "Performance Training", time: "16:00 – 17:30" },
        { title: "Player Development Training", time: "17:45 – 19:15" },
      ],
      imageSrc: "/images/home/schedule/schedule-hover-desktop.png",
      mobileImageSrc: "/images/home/schedule/schedule-hover-mobile.png",
    },
    {
      day: "Tuesday",
      location: "Sport Center",
      sessions: [
        { title: "Rookie Hoopers Program", time: "16:00 – 17:30" },
        { title: "Shooting & Skills Lab", time: "17:45 – 19:15" },
      ],
      imageSrc: "/images/home/schedule/schedule-hover-desktop.png",
      mobileImageSrc: "/images/home/schedule/schedule-hover-mobile.png",
      highlighted: true,
    },
    {
      day: "Friday",
      location: "HoopClub Arena",
      sessions: [
        { title: "Girls Basketball Academy", time: "16:00 – 17:30" },
        { title: "Boys Competitive Program", time: "18:00 – 19:30" },
      ],
      imageSrc: "/images/home/schedule/schedule-hover-desktop.png",
      mobileImageSrc: "/images/home/schedule/schedule-hover-mobile.png",
    },
    {
      day: "Saturday",
      location: "City Court",
      sessions: [
        { title: "Performance Training", time: "17:00 – 18:30" },
        { title: "Game Strategy & Scrimmage", time: "18:45 – 20:15" },
      ],
      imageSrc: "/images/home/schedule/schedule-hover-desktop.png",
      mobileImageSrc: "/images/home/schedule/schedule-hover-mobile.png",
    },
    {
      day: "Sunday",
      location: "HoopClub Arena",
      sessions: [
        { title: "Shooting & Skills Lab", time: "08:30 – 10:00" },
        { title: "Girls Basketball Academy", time: "10:15 – 11:45" },
        { title: "Game Strategy & Scrimmage", time: "13:00 – 15:00" },
      ],
      imageSrc: "/images/home/schedule/schedule-hover-desktop.png",
      mobileImageSrc: "/images/home/schedule/schedule-hover-mobile.png",
    },
  ],
};

export type HomeEvent = {
  title: string;
  description?: string;
  date?: string;
  time?: string;
  location?: string;
  imageSrc?: string;
  mobileImageSrc?: string;
  expanded?: boolean;
};

export type HomeEventsSection = {
  label: string;
  title: string;
  description: string;
  buttonLabel: string;
  featuredImageSrc: string;
  featuredMobileImageSrc: string;
  events: HomeEvent[];
};

export const homeEventsSection: HomeEventsSection = {
  label: "UPCOMING EVENTS",
  title: "Upcoming Tournaments and Basketball Events",
  description:
    "Stay updated with tournaments, training camps & competitive matches hosted by HoopClub.",
  buttonLabel: "Join the Tournament",
  featuredImageSrc: "/images/home/events/featured-desktop.png",
  featuredMobileImageSrc: "/images/home/events/featured-mobile.png",
  events: [
    { title: "City Sports Center" },
    {
      title: "HoopClub Youth Tournament",
      description: "Junior competition promoting teamwork, growth, and sportsmanship.",
      date: "Saturday, July 13, 2030",
      time: "09:00 AM",
      location: "HoopClub Academy Tournament",
      imageSrc: "/images/home/events/hover-desktop.png",
      mobileImageSrc: "/images/home/events/hover-mobile.png",
      expanded: true,
    },
    { title: "Elite Skills Training Camp" },
    { title: "City League Showcase Match" },
  ],
};

export type HomeCtaField = {
  id: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel" | "number" | "select";
  options?: string[];
};

export type HomeCtaSection = {
  label: string;
  title: string;
  description: string;
  buttonLabel: string;
  backgroundSrc: string;
  mobileBackgroundSrc: string;
  fields: HomeCtaField[];
};

export const homeCtaSection: HomeCtaSection = {
  label: "JOIN HOOPCLUB ACADEMY",
  title: "Start Your Basketball Journey",
  description:
    "Join HoopClub and train with experienced coaches dedicated to developing confident and skilled athletes.",
  buttonLabel: "Register Now",
  backgroundSrc: "/images/home/cta/background-desktop.png",
  mobileBackgroundSrc: "/images/home/cta/background-mobile.png",
  fields: [
    { id: "full-name", label: "Full Name", placeholder: "Your full name", type: "text" },
    { id: "email", label: "Email Address", placeholder: "Your email address", type: "email" },
    { id: "phone", label: "Phone Number", placeholder: "Your phone number", type: "tel" },
    { id: "age", label: "Player Age", placeholder: "Your player age", type: "number" },
    {
      id: "skill-level",
      label: "Skill Level",
      placeholder: "Select skill level",
      type: "select",
      options: ["Beginner", "Intermediate", "Advanced"],
    },
    {
      id: "program",
      label: "Preferred Training Program",
      placeholder: "Choose a program",
      type: "select",
      options: [
        "Rookie Hoopers Program",
        "Junior Skills Development",
        "Boys Competitive Program",
      ],
    },
  ],
};

export type HomeMembershipPlan = {
  name: string;
  badge: string;
  description: string;
  features: string[];
  monthlyPrice: string;
  annualPrice: string;
  savings: string;
  billingNote: string;
  highlighted?: boolean;
};

export type HomeMembershipSection = {
  label: string;
  title: string;
  description: string;
  desktopButtonLabel: string;
  mobileButtonLabel: string;
  plans: HomeMembershipPlan[];
};

export const homeMembershipSection: HomeMembershipSection = {
  label: "MEMBERSHIP",
  title: "Membership Plan Packages",
  description:
    "Flexible training plans designed for beginners, developing athletes, and competitive players.",
  desktopButtonLabel: "Choose Your Plan",
  mobileButtonLabel: "Send Program Inquiry",
  plans: [
    {
      name: "Rookie Plan",
      badge: "Beginner",
      description: "The perfect starting point for building fundamental basketball skills.",
      features: [
        "Club Training T-Shirt",
        "Basic Skill Development",
        "Court Access for Practice",
        "2 Training Sessions per Week",
      ],
      monthlyPrice: "$39",
      annualPrice: "$420",
      savings: "Save $48 annually",
      billingNote: "Flexible billing options",
    },
    {
      name: "Youth Players",
      badge: "Most Popular",
      description: "Take your game further with competitive training and faster development.",
      features: [
        "Club Training T-Shirt",
        "Weekly Scrimmage Games",
        "Strength & Conditioning Training",
        "3 Training Sessions per Week",
      ],
      monthlyPrice: "$69",
      annualPrice: "$720",
      savings: "Save $108 annually",
      billingNote: "Flexible billing options",
      highlighted: true,
    },
    {
      name: "Elite Athlete Plan",
      badge: "Professional",
      description: "Reach your full potential through advanced coaching and elite-level training.",
      features: [
        "Exclusive Training Camps",
        "Advanced Tactical Coaching",
        "Performance Analysis Sessions",
        "4 Training Sessions per Week",
      ],
      monthlyPrice: "$99",
      annualPrice: "$1.020",
      savings: "Save $168 annually",
      billingNote: "Flexible billing options",
    },
  ],
};

export type HomeTestimonial = {
  name: string;
  role: string;
  imageSrc: string;
  quote: string;
};

export type HomeTestimonialHighlight = {
  label: string;
  icon: "user" | "handshake" | "statuette" | "prize";
};

export type HomeTestimonialsSection = {
  label: string;
  title: string;
  imageSrc: string;
  logoSrc: string;
  imageLabel: string;
  established: string;
  highlights: HomeTestimonialHighlight[];
  satisfaction: string;
  rating: string;
  ratingLabel: string;
  testimonials: HomeTestimonial[];
};

export const homeTestimonialsSection: HomeTestimonialsSection = {
  label: "TESTIMONIALS",
  title: "The Voices Behind the Journey",
  imageSrc: "/images/home/testimonials/camp-photo.png",
  logoSrc: "/images/home/testimonials/logo-vector.svg",
  imageLabel: "Basketball Camp",
  established: "Established 2025",
  highlights: [
    { label: "Professional Coach", icon: "user" },
    { label: "Strong Community", icon: "handshake" },
    { label: "Competitive Edge", icon: "statuette" },
    { label: "95% Satisfaction Rate", icon: "prize" },
  ],
  satisfaction: "95% Satisfaction Rate",
  rating: "4.9",
  ratingLabel: "Highly Rated Basketball Academy",
  testimonials: [
    {
      name: "Jordan Mitchell",
      role: "U20 Athlete",
      imageSrc: "/images/home/testimonials/avatar-jordan.png",
      quote:
        "Training at HoopClub helped me improve my shooting and confidence during games. The coaches push us to work hard while still making every practice session competitive and fun.",
    },
    {
      name: "Sophia Martinez",
      role: "U19 Athlete",
      imageSrc: "/images/home/testimonials/avatar-sophia.png",
      quote:
        "The coaching team helped me sharpen my decision-making and trust my teammates. Every session is challenging, supportive, and focused on helping us grow as players.",
    },
    {
      name: "Andrea Carter",
      role: "U18 Athlete",
      imageSrc: "/images/home/testimonials/avatar-andrea.png",
      quote:
        "HoopClub gave me the confidence to compete at a higher level. The training is intense, the community is welcoming, and I can see real progress in every game.",
    },
  ],
};

export type HomeBlogArticle = {
  category: string;
  title: string;
  author: string;
  date: string;
  imageSrc: string;
  mobileImageSrc?: string;
  authorImageSrc: string;
};

export type HomeBlogSection = {
  label: string;
  title: string;
  description: string;
  buttonLabel: string;
  articles: HomeBlogArticle[];
};

export const homeBlogSection: HomeBlogSection = {
  label: "ARTICLE",
  title: "Basketball Learning Center",
  description:
    "Explore player development insights, training advice, and updates from HoopClub training sessions and events.",
  buttonLabel: "View All Articles",
  articles: [
    {
      category: "Training Tips",
      title: "5 Essential Basketball Drills for Young Players",
      author: "Daniel Brooks",
      date: "May 10, 2030",
      imageSrc: "/images/home/blog/article-1.webp",
      mobileImageSrc: "/images/home/blog/article-1-mobile.png",
      authorImageSrc: "/images/home/blog/author-daniel.png",
    },
    {
      category: "Player Development",
      title: "Why Team Chemistry Matters in Competitive Basketball",
      author: "Olivia Martinez",
      date: "May 5, 2030",
      imageSrc: "/images/home/blog/article-2.png",
      authorImageSrc: "/images/home/blog/author-olivia.png",
    },
    {
      category: "Skill Development",
      title: "How to Improve Shooting Accuracy Under Pressure",
      author: "Marcus Reid",
      date: "April 28, 2030",
      imageSrc: "/images/home/blog/article-3.png",
      authorImageSrc: "/images/home/blog/author-marcus.png",
    },
  ],
};

export type HomeFaqItem = {
  number: string;
  question: string;
  answer: string;
};

export type HomeFaqSection = {
  label: string;
  title: string;
  items: HomeFaqItem[];
  cta: {
    stat: string;
    statLabel: string;
    title: string;
    description: string;
    buttonLabel: string;
    href: string;
    imageSrc: string;
    mobileImageSrc: string;
  };
};

export const homeFaqSection: HomeFaqSection = {
  label: "FAQ",
  title: "Helpful Information and Resources",
  items: [
    {
      number: "01",
      question: "Can athletes join multiple programs?",
      answer:
        "Yes. Athletes can train in more than one program when their schedule and skill level are a good fit. Our coaching team can recommend the best combination during registration.",
    },
    {
      number: "02",
      question: "Which program should beginners join?",
      answer:
        "Beginners should start with the Rookie Hoopers Program. It focuses on fundamental skills, confidence, and court awareness in a supportive training environment.",
    },
    {
      number: "03",
      question: "How many training sessions are held each week?",
      answer:
        "Most programs include two to four training sessions each week, depending on the athlete's age group and chosen membership plan.",
    },
    {
      number: "04",
      question: "How do athletes register for HoopClub programs?",
      answer:
        "Complete the inquiry form on our Contact page. A member of our team will follow up with available sessions, program details, and next steps.",
    },
    {
      number: "05",
      question: "What age groups can join HoopClub training programs?",
      answer:
        "HoopClub welcomes athletes from around age 7 through youth and competitive levels depending on program requirements.",
    },
  ],
  cta: {
    stat: "500+",
    statLabel: "Athletes Trained",
    title: "Let's Talk Basketball",
    description: "Connect with our team and explore opportunities to grow your game.",
    buttonLabel: "Contact Our Team",
    href: "/contact",
    imageSrc: "/images/home/faq/contact-card.png",
    mobileImageSrc: "/images/home/faq/contact-card-mobile.png",
  },
};
