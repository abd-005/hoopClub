export const aboutHero = {
  title: "Developing the\nNext Athletes",
  label: "ABOUT HOOPCLUB",
  description:
    "Helping junior and senior athletes grow their skills, passion, and basketball performance.",
  imageSrc: "/images/about/hero/hero.png",
};

export type HomeStat = {
  value: string;
  label: string;
};

export const visionMission = {
  label: "VISION MISSION",
  title: "Shaping Athletes With Purpose",
  description:
    "We are committed to shaping young athletes through discipline, teamwork, and growth on and off the court.",
  vision: {
    title: "Future Athlete Vision",
    before: "To become a leading",
    after: "basketball academy developing skilled athletes for competitive success.",
    imageSrc: "/images/about/vision/vision-inline.png",
    ballSrc: "/images/about/vision/ball.png",
  },
  growth: {
    imageSrc: "/images/about/vision/vision-bg.png",
    chartSrc: "/images/about/vision/growth-chart.svg",
    title: "Basketball Growth Index",
    stats: [
      { value: "90%", label: "Academy Expansion" },
      { value: "96%", label: "Performance Growth" },
    ] as HomeStat[],
  },
  mission: {
    title: "Performance Driven Mission",
    points: [
      "Promote teamwork, discipline, sportsmanship in every athlete.",
      "Provide structured training programs for junior and senior athletes.",
      "Develop strong basketball fundamentals and advanced competitive skills.",
      "Create opportunities for athletes to compete and grow through tournaments and leagues.",
    ],
  },
};

export const aboutStory = {
  label: "HOOP STORY",
  paragraph:
    "HoopClub creates a supportive space for young athletes to develop basketball skills and learn teamwork, discipline, and leadership on and off the court.",
  stats: [
    { value: "25+", label: "Professional Coaches" },
    { value: "500+", label: "Active Athletes Squad" },
    { value: "12+", label: "Training Programs & Events Each Year" },
    { value: "15+", label: "Tournament Participations Achievements" },
  ] as HomeStat[],
  description:
    "Starting as a local training initiative, HoopClub has grown into a recognized academy offering structured programs for junior and senior athletes. With experienced coaches, modern facilities, and competitive training opportunities, we continue to help players reach their full potential.",
  buttonLabel: "Explore Our Programs",
  buttonHref: "/programs",
  sideImageSrc: "/images/about/story/side.webp",
  mainImageSrc: "/images/about/story/main.webp",
};

export type AboutCoach = {
  name: string;
  role: string;
  imageSrc: string;
};

/* Figma exposes four coach portraits in the 98:3141 frame (labelled Coaches (6));
   the remaining slots sit off-canvas behind the carousel controls. */
export const aboutCoaches = {
  label: "COACHES",
  title: "Hoop Court Coaching Crew",
  description:
    "Our experienced coaches are dedicated to helping athletes develop skills, discipline, and confidence on the basketball court.",
  items: [
    { name: "Daniel Brooks", role: "Junior Team Coach", imageSrc: "/images/about/coaches/daniel-brooks.png" },
    {
      name: "Olivia Martinez",
      role: "Girls Basketball Program Coach",
      imageSrc: "/images/about/coaches/olivia-martinez.png",
    },
    { name: "Marcus Reid", role: "Player Development Coach", imageSrc: "/images/about/coaches/marcus-reid.png" },
    {
      name: "Aaron Collins",
      role: "Game Strategy & Tactical Coach",
      imageSrc: "/images/about/coaches/aaron-collins.png",
    },
  ] as AboutCoach[],
};

export const aboutAchievements = {
  label: "ACHIEVEMENTS",
  title: "Hoop Winning Legacy",
  description:
    "Over the years, HoopClub athletes and teams have earned recognition through competitions, tournaments, and development programs.",
  years: ["2030", "2029", "2028", "2027", "2026", "2025"],
  activeYear: "2030",
  achievement: {
    title: "1st Place - Regional Youth Championship Victory",
    description:
      "HoopClub junior team secured first place after an undefeated run in the regional youth tournament.",
  },
  mainImageSrc: "/images/about/achievements/main.webp",
  sideImageSrc: "/images/about/achievements/side.png",
};

export type AboutCourt = {
  id: string;
  name: string;
  imageSrc: string;
};

export const aboutCourts = {
  label: "COURTS",
  title: "Our Training Courts",
  description: "Our coaches help athletes develop skills, discipline, and confidence on the basketball court.",
  featured: {
    name: "Central City Basketball Court",
    email: "courts@centralcitybasketball.com",
    programs: ["Junior Skills Development", "Shooting & Skills Lab"],
    address: "245 City Sports Avenue, Los Angeles, California, United States",
    imageSrc: "/images/about/courts/central-city.png",
    mapSrc: "/images/about/courts/map.png",
  },
  courts: [
    { id: "downtown-arena", name: "Downtown Arena", imageSrc: "/images/about/courts/downtown-arena.png" },
    { id: "hoopclub-arena", name: "HoopClub Arena", imageSrc: "/images/about/courts/hoopclub-arena.png" },
    { id: "eastside-court", name: "Eastside Court", imageSrc: "/images/about/courts/eastside-court.png" },
  ] as AboutCourt[],
};
