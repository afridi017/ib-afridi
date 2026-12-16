import { Braces, Database, GitBranch, Globe, Server, ShieldCheck } from "lucide-react";
import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "Python for security tooling and scripting, JavaScript and TypeScript for the web, Bash for the command line.",
    icon: Braces,
    tone: "cyan",
    items: ["Python", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bash"],
  },
  {
    id: "frontend",
    title: "Frontend & Web Development",
    blurb: "Responsive interfaces built with React and Next.js and styled with Tailwind CSS and Bootstrap.",
    icon: Globe,
    tone: "violet",
    items: ["React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "backend",
    title: "Backend Technologies",
    blurb: "Server-side development with Node.js and Express.js, used in the Afridi Store marketplace.",
    icon: Server,
    tone: "silver",
    items: ["Node.js", "Express.js"],
  },
  {
    id: "database",
    title: "Database & ORM",
    blurb: "Relational data modelling with PostgreSQL, accessed through Prisma ORM.",
    icon: Database,
    tone: "cyan",
    items: ["PostgreSQL", "Prisma ORM"],
  },
  {
    id: "security",
    title: "Cybersecurity & Networking",
    blurb: "Tools I use to study networks, traffic and web applications, for learning and authorized testing.",
    icon: ShieldCheck,
    tone: "violet",
    items: ["Kali Linux", "Nmap", "Wireshark", "Burp Suite"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    blurb: "Version control, code hosting and deployment platforms for shipping projects.",
    icon: GitBranch,
    tone: "silver",
    items: ["Git", "GitHub", "Netlify", "Vercel"],
  },
];
