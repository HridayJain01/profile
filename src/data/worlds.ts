export type WorldId =
  | "home"
  | "journey"
  | "projects"
  | "skills"
  | "education"
  | "experience"
  | "leadership"
  | "achievements"
  | "contact";

export type PlanetVariant =
  | "home"
  | "path"
  | "ringed"
  | "crystal"
  | "campus"
  | "station"
  | "beacon"
  | "trophy"
  | "dish";

export interface World {
  id: WorldId;
  name: string;
  designation: string; // system codename shown in HUD
  tagline: string;
  position: [number, number, number];
  radius: number;
  color: string; // planet surface tint
  glow: string; // emissive / atmosphere
  variant: PlanetVariant;
}

// Worlds arranged in a loose spiral around the central core.
export const WORLDS: World[] = [
  {
    id: "home",
    name: "HRIDAY-01",
    designation: "HOME WORLD",
    tagline: "Software engineer. Builder. AI enthusiast.",
    position: [-3.2, 0.3, 8.5],
    radius: 1.5,
    color: "#3a3a3a",
    glow: "#FFD100",
    variant: "home",
  },
  {
    id: "journey",
    name: "CHRONOS",
    designation: "THE JOURNEY",
    tagline: "A timeline written in light.",
    position: [-10.5, 1.6, 4.5],
    radius: 1.15,
    color: "#2e2e34",
    glow: "#9a86ff",
    variant: "path",
  },
  {
    id: "projects",
    name: "FORGE",
    designation: "PROJECTS",
    tagline: "Five worlds built from scratch.",
    position: [11, -0.8, 3.5],
    radius: 1.6,
    color: "#33302a",
    glow: "#FFD100",
    variant: "ringed",
  },
  {
    id: "skills",
    name: "NEXUS",
    designation: "SKILLS",
    tagline: "The technologies powering this universe.",
    position: [-12.5, -1.4, -4.5],
    radius: 1.2,
    color: "#26282e",
    glow: "#66e0ff",
    variant: "crystal",
  },
  {
    id: "education",
    name: "ACADEMIA",
    designation: "EDUCATION",
    tagline: "Where the foundations were forged.",
    position: [6.5, 2.1, -9],
    radius: 1.1,
    color: "#2c2c31",
    glow: "#7dffb8",
    variant: "campus",
  },
  {
    id: "experience",
    name: "VECTOR",
    designation: "EXPERIENCE",
    tagline: "Shipping in the real world.",
    position: [13.5, 1.2, -7.5],
    radius: 1.05,
    color: "#302d33",
    glow: "#ff9df5",
    variant: "station",
  },
  {
    id: "leadership",
    name: "ATLAS",
    designation: "LEADERSHIP",
    tagline: "Carrying teams, not titles.",
    position: [-5.5, -2, -11.5],
    radius: 1.25,
    color: "#333029",
    glow: "#ffb648",
    variant: "beacon",
  },
  {
    id: "achievements",
    name: "HALO",
    designation: "HALL OF FAME",
    tagline: "Moments worth orbiting.",
    position: [-1.5, 2.8, -15],
    radius: 1.0,
    color: "#3a352a",
    glow: "#FFEE32",
    variant: "trophy",
  },
  {
    id: "contact",
    name: "SIGNAL",
    designation: "COMM STATION",
    tagline: "Open a channel across space.",
    position: [3.5, -2.6, 13.5],
    radius: 0.85,
    color: "#2a2e33",
    glow: "#7ddcff",
    variant: "dish",
  },
];

export const WORLD_MAP: Record<WorldId, World> = Object.fromEntries(
  WORLDS.map((w) => [w.id, w])
) as Record<WorldId, World>;

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

export interface Project {
  id: string;
  name: string;
  codename: string;
  environment: string; // the "world" metaphor for this project
  summary: string;
  stack: string[];
  highlights: string[];
  github?: string;
  live?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "finsecai",
    name: "FinSecAI",
    codename: "COMMAND CENTER",
    environment: "An AI security command center for finance.",
    summary:
      "AI-powered financial security platform — anomaly detection, fraud signals and risk intelligence surfaced through an operations-grade dashboard.",
    stack: ["Python", "LLMs", "React", "Node.js", "MongoDB"],
    highlights: [
      "Real-time transaction anomaly detection",
      "LLM-driven risk summaries for analysts",
      "Alert triage pipeline with explainable signals",
    ],
    github: "https://github.com/",
  },
  {
    id: "self-healing-pipeline",
    name: "Self Healing Data Pipeline",
    codename: "DATA FACTORY",
    environment: "A digital factory that repairs itself.",
    summary:
      "A resilient data pipeline that detects failures, diagnoses root causes and repairs itself — retries, schema drift handling and automated recovery, without a human in the loop.",
    stack: ["Python", "SQL", "MCP", "Cloud"],
    highlights: [
      "Automatic failure detection and classification",
      "Self-repair strategies: retry, reroute, regenerate",
      "Observability layer for every healing decision",
    ],
    github: "https://github.com/",
  },
  {
    id: "safespaces",
    name: "SafeSpaces",
    codename: "SMART CITY",
    environment: "A futuristic smart city that protects its citizens.",
    summary:
      "A safety-first platform mapping and scoring public spaces — community signals and data combine to help people navigate cities with confidence.",
    stack: ["React", "Node.js", "MongoDB", "AI"],
    highlights: [
      "Location safety scoring engine",
      "Community-sourced incident signals",
      "Route planning weighted by safety",
    ],
    github: "https://github.com/",
  },
  {
    id: "engiverse",
    name: "EngiVerse",
    codename: "ORBITAL CAMPUS",
    environment: "An orbital campus for engineering students.",
    summary:
      "A universe for engineering students — resources, collaboration and community in one connected platform built for how students actually work.",
    stack: ["Next.js", "TypeScript", "TailwindCSS", "MySQL"],
    highlights: [
      "Student collaboration and resource hub",
      "Community-driven content system",
      "Built and scaled with student teams",
    ],
    github: "https://github.com/",
  },
  {
    id: "arte-jewels",
    name: "Arte Jewels",
    codename: "DESIGN ATELIER",
    environment: "A luxury atelier floating in space.",
    summary:
      "A premium e-commerce experience for a jewellery brand — craftsmanship-first design, elegant catalogue and a buying flow that feels like a boutique.",
    stack: ["React", "Node.js", "MongoDB", "UI/UX"],
    highlights: [
      "Luxury-grade visual design language",
      "Catalogue, cart and order pipeline",
      "Performance-tuned product imagery",
    ],
    github: "https://github.com/",
  },
];

export interface SkillSystem {
  system: string; // what it powers in the universe
  skills: string[];
  color: string;
}

export const SKILL_SYSTEMS: SkillSystem[] = [
  {
    system: "HOLOGRAM ENGINE",
    skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Three.js"],
    color: "#66e0ff",
  },
  {
    system: "AI CORE",
    skills: ["Python", "AI", "LLMs", "MCP"],
    color: "#FFD100",
  },
  {
    system: "DATA REACTOR",
    skills: ["SQL", "MySQL", "MongoDB", "Node.js", "Java"],
    color: "#7dffb8",
  },
  {
    system: "ORBITAL INFRA",
    skills: ["Cloud", "Git", "GitHub"],
    color: "#ff9df5",
  },
  {
    system: "MISSION CONTROL",
    skills: ["Leadership", "UI/UX"],
    color: "#ffb648",
  },
];

export interface TimelineNode {
  era: string;
  title: string;
  detail: string;
}

export const TIMELINE: TimelineNode[] = [
  {
    era: "ORIGIN",
    title: "School",
    detail: "Curiosity ignites — first lines of code, first machines taken apart.",
  },
  {
    era: "LAUNCH",
    title: "Engineering at TSEC",
    detail:
      "B.Tech Information Technology at Thadomal Shahani Engineering College, Mumbai. The universe expands.",
  },
  {
    era: "ASCENT",
    title: "Leadership",
    detail:
      "General Secretary. Marketing Head. Magazine Team. CodeCell. Learning to move people, not just pixels.",
  },
  {
    era: "FORGE",
    title: "Building",
    detail:
      "FinSecAI, SafeSpaces, Self Healing Pipeline, EngiVerse, Arte Jewels — five worlds shipped from scratch.",
  },
  {
    era: "VELOCITY",
    title: "Hackathons & Internships",
    detail: "Shipping under pressure. Real users, real deadlines, real impact.",
  },
  {
    era: "TRAJECTORY",
    title: "What's next",
    detail:
      "World-class engineering. Impactful AI products. Top fintech. Eventually — startups of my own.",
  },
];

export interface LeadershipRole {
  role: string;
  org: string;
  impact: string;
  stats: string;
}

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    role: "General Secretary",
    org: "Student Council",
    impact:
      "Led the student body — bridging students, faculty and administration while running flagship events end-to-end.",
    stats: "COUNCIL LEAD",
  },
  {
    role: "Marketing Head",
    org: "College Fest",
    impact:
      "Owned outreach and brand — campaigns, sponsors and the story that filled the venue.",
    stats: "GROWTH",
  },
  {
    role: "Magazine Team",
    org: "College Magazine",
    impact:
      "Shaped the college's voice in print — editorial direction, design and production.",
    stats: "EDITORIAL",
  },
  {
    role: "Member",
    org: "CodeCell",
    impact:
      "Built the builder community — workshops, hackathons and getting more students to ship.",
    stats: "COMMUNITY",
  },
];

export const ACHIEVEMENTS: { title: string; detail: string }[] = [
  {
    title: "Hackathon Finalist",
    detail: "Built and demoed working products under 24–36 hour constraints.",
  },
  {
    title: "Five Shipped Projects",
    detail: "From AI security to luxury e-commerce — conceived, built, deployed.",
  },
  {
    title: "Council Leadership",
    detail: "Elected General Secretary — trusted to lead the student body.",
  },
  {
    title: "Multi-domain Builder",
    detail: "Engineering, design, marketing and leadership — one operator.",
  },
];

export const EDUCATION = {
  degree: "B.Tech — Information Technology",
  college: "Thadomal Shahani Engineering College",
  location: "Mumbai, India",
  focus: ["Data Structures & Algorithms", "AI / ML", "Databases", "Web Engineering", "Software Design"],
};

export const IDENTITY = {
  name: "Hriday Jain",
  roles: ["Software Engineer", "Builder", "AI Enthusiast", "Designer", "Leader"],
  email: "hridaymjain@gmail.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  mission:
    "I build software that feels inevitable — AI products, fintech systems and experiences people remember.",
};
