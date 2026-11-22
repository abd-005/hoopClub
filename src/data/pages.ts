/* Figma Page CTA 141:2916 / 98:3401 — the same CTA component on Programs and About.
   It is smaller than the homepage registration CTA (home/CTA.tsx), which keeps its
   own form fields, so both pages share this lightweight PageCta instead. */
export const pageCta = {
  label: "JOIN HOOPCLUB ACADEMY",
  title: "Start Your Basketball Journey with HoopClub",
  description:
    "Have questions about our programs or training schedule? Contact our team and take the first step toward improving your game.",
  buttonLabel: "Contact Our Team",
  buttonHref: "/contact",
  email: "hello@hoopclubacademy.com",
  backgroundSrc: "/images/about/cta/court.webp",
};

export const programsPageCta = {
  ...pageCta,
  backgroundSrc: "/images/programs/cta/court.webp",
};
