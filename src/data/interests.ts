import { Binary, Code2, GitFork, Globe2, ShieldAlert, Swords } from "lucide-react";
import type { Interest, LanguageEntry } from "@/types";

export const interests: Interest[] = [
  {
    title: "Ethical Hacking and Penetration Testing",
    description: "Learning the methodology behind authorized security assessments.",
    icon: ShieldAlert,
  },
  {
    title: "Red Team and Blue Team Security",
    description: "Looking at systems from both the offensive and the defensive side.",
    icon: Swords,
  },
  {
    title: "Python Security Tool Development",
    description: "Turning networking concepts into command-line toolkits.",
    icon: Binary,
  },
  {
    title: "Full-Stack Web Development",
    description: "From React and Next.js interfaces to Express and PostgreSQL back ends.",
    icon: Code2,
  },
  {
    title: "Web Application Security",
    description: "Understanding how web applications communicate and where they can be hardened.",
    icon: Globe2,
  },
  {
    title: "Open-Source Software Development",
    description: "Publishing projects and coursework on GitHub and learning in the open.",
    icon: GitFork,
  },
];

export const languages: LanguageEntry[] = [
  { name: "Pashto", level: "Native" },
  { name: "Urdu", level: "Native" },
  { name: "English" },
];
