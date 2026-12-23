import type {
  Certification,
  Education,
  Role,
  StackTier,
} from "../types/content";

export const stack = {
  label: "STACK",
  kicker: "Six languages. One deployment habit.",
  note: "Ordered by use: CORE first, FAMILIAR last.",
};

export const stackTiers: StackTier[] = [
  {
    tier: "CORE",
    skills: [
      "Go",
      "Nuxt.js",
      "Docker",
      "Tailwind CSS",
      "Laravel",
      "Agent Harness",
      "CI/CD",
    ],
  },
  {
    tier: "WORKING",
    skills: [
      "Java Spring Boot",
      "React",
      "jQuery",
      "Bootstrap",
      "Git",
      "Linux server administration",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    tier: "FAMILIAR",
    skills: [
      "TypeScript",
      "Next.js",
      "Express.js",
      "NestJS",
      "Inertia",
      "Strapi",
      "Minio",
      "Redis",
      "Kubernetes",
      "Jenkins",
      "Nomad",
      "Grafana",
    ],
  },
];

export const experience = {
  label: "THE RECORD",
  kicker: "Roles, newest first.",
  earlier:
    "Earlier: curriculum content developer at Politeknik Negeri Semarang, writing WordPress and WooCommerce course modules (Oct – Dec 2024).",
};

export const roles: Role[] = [
  {
    role: "Hybrid Fullstack Engineer & IT Lead",
    org: "ID Career",
    dates: "Aug 2026 – Dec 2026",
    line: "Sole developer of a national competition platform: 90% delivered in week one; reworked an inherited legacy codebase for 85% better performance. Led IT delivery from week two, aligning teams and vendor integrations through launch.",
    stack: ["Laravel", "Inertia", "React", "NestJS", "Next.js", "Jenkins", "Git"],
  },
  {
    role: "Hybrid Fullstack Engineer",
    org: "Azura Labs",
    dates: "Sept 2025 – Dec 2026",
    line: "Five responsibilities: a national competition platform in Go and Nuxt, a ministry trademark system in Spring Boot, SatuSehat in Laravel, production maintenance, and a Singapore-to-Indonesia remittance platform under NDA, with DevOps and incident response.",
    stack: [
      "Go",
      "Nuxt.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
      "Java Spring Boot",
      "jQuery",
      "Bootstrap",
      "Laravel",
      "Git",
      "Next.js",
      "MySQL",
      "Redis",
      "Nomad",
      "Grafana",
    ],
  },
  {
    role: "Remote Mobile Developer",
    org: "PT. Muri Digital Grup Internasional",
    dates: "Apr – Jun 2025",
    line: "Cross-platform mobile delivery in a remote Agile team: sprint planning, daily stand-ups, and a shared API contract with the backend.",
    stack: ["React Native", "Expo", "Redux", "Git"],
  },
];

export const credentials = {
  label: "PAPER TRAIL",
  kicker: "Education, GPA, five certifications.",
};

export const education: Education = {
  award: "D4, Computer Engineering Technology",
  school: "Politeknik Negeri Semarang",
  years: "2022–2026",
  gpa: "GPA 3.88 / 4.00",
};

export const certifications: Certification[] = [
  { name: "TOEIC 815/990", issuer: "ETS", date: "2026" },
  { name: "Frontend Developer (React)", issuer: "HackerRank", date: "Jun 2025" },
  { name: "Problem Solving (Basic)", issuer: "HackerRank", date: "Jun 2025" },
  {
    name: "Oracle Database Programming SQL",
    issuer: "Oracle Academy",
    date: "Jul 2023",
  },
  { name: "Oracle Database Design", issuer: "Oracle Academy", date: "May 2023" },
];
