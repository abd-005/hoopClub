export type ContactFaqCategory = "training" | "academy" | "registration";

export type ContactFaqItem = {
  number: string;
  question: string;
  answer: string;
  category: ContactFaqCategory;
};

export const contactHero = {
  title: "Ready to Train at HoopClub?",
  label: "GET IN TOUCH",
  description:
    "Contact our team to learn about programs, schedules, and how to join the HoopClub training community.",
  imageSrc: "/images/contact/hero/hero-desktop.jpg",
  mobileImageSrc: "/images/contact/hero/hero-mobile.png",
};

export const contactFormCopy = {
  label: "SEND A MESSAGE",
  title: "Take Your Game Further",
  description:
    "Reach out to HoopClub for program inquiries, registration assistance, or partnership opportunities.",
  fields: {
    name: { label: "Full Name", placeholder: "Your full name" },
    email: { label: "Email Address", placeholder: "Your email address" },
    age: { label: "Athlete Age", placeholder: "Your player age" },
    program: { label: "Program of Interest", placeholder: "Choose a program" },
    message: { label: "Message", placeholder: "Write your message here" },
  },
  note: "Our team will review your submission and contact you soon with details you need.",
  submitLabel: "Send Program Inquiry",
  image: {
    src: "/images/contact/form/form-desktop.webp",
    mobileSrc: "/images/contact/form/form-mobile.png",
    established: "Established 2025",
    brand: "Basketball Academy",
    points: ["Professional Coach", "Skill Advancement", "Building Confidence Through Basketball Development"],
  },
};

export const contactInfo = {
  label: "CONTACT INFO",
  title: "Reach Out To HoopClub",
  description:
    "Reach out to HoopClub for program inquiries, registration assistance, or partnership opportunities.",
  mapSrc: "/images/contact/contact-info/map-desktop.webp",
  mapMobileSrc: "/images/contact/contact-info/map-mobile.png",
  mapAlt: "Map showing the HoopClub academy location",
  email: {
    value: "info@hoopclubacademy.com",
    description: "Email us for program information and registration inquiries.",
  },
  phone: {
    value: "+1 (323) 845-2190",
    href: "+13238452190",
    description: "Call our team for support, schedules, and enrollment questions.",
  },
  location: {
    value: "245 Sports Ave, Los Angeles, CA",
    description: "Visit our academy at the location shown on the map above.",
  },
};

export const contactFaqCategories = [
  { id: "training", label: "Training Programs" },
  { id: "academy", label: "Academy Details" },
  { id: "registration", label: "Player Registration" },
] as const satisfies readonly { id: ContactFaqCategory; label: string }[];

export const contactFaqSection = {
  label: "FAQ",
  title: "Training & Program Guide",
  description:
    "Quick answers to common questions about HoopClub programs, registration, and training sessions.",
  items: [
    {
      number: "01",
      question: "What age groups can join the academy?",
      answer:
        "HoopClub welcomes athletes from around age 7 through youth and competitive levels, depending on the requirements of each program.",
      category: "registration",
    },
    {
      number: "02",
      question: "Can athletes join multiple training programs?",
      answer:
        "Yes. Athletes can train in more than one program when their schedule and skill level are a good fit. Our coaching team can recommend the best combination during registration.",
      category: "training",
    },
    {
      number: "03",
      question: "Do I need prior basketball experience to join?",
      answer:
        "No. Beginners are welcome, and our introductory sessions focus on fundamentals, confidence, and court awareness in a supportive environment.",
      category: "training",
    },
    {
      number: "04",
      question: "Are there programs specifically for boys or girls?",
      answer:
        "Yes. HoopClub offers a dedicated Girls Basketball Academy and a Boys Competitive Program, alongside programs open to developing athletes of all backgrounds.",
      category: "training",
    },
    {
      number: "05",
      question: "What essential items should athletes bring to training sessions?",
      answer:
        "Athletes should bring basketball shoes, sportswear, and a water bottle for every training session to stay comfortable, prepared, and focused during practice.",
      category: "academy",
    },
  ] satisfies ContactFaqItem[],
  cta: {
    title: "Ready To Take The Next Step?",
    buttonLabel: "Explore Our Programs",
    href: "/programs",
    imageSrc: "/images/contact/faq/cta-desktop.png",
    mobileImageSrc: "/images/contact/faq/cta-mobile.png",
    avatars: [
      "/images/contact/faq/avatar-1.png",
      "/images/contact/faq/avatar-2.png",
      "/images/contact/faq/avatar-3.png",
    ],
    mobileAvatars: [
      "/images/contact/faq/avatar-1-mobile.png",
      "/images/contact/faq/avatar-2-mobile.png",
      "/images/contact/faq/avatar-3-mobile.png",
    ],
  },
};
