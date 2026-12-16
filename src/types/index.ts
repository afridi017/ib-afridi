import type { LucideIcon } from "lucide-react";

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "certifications"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
  icon: LucideIcon;
}

export type Tone = "cyan" | "violet" | "silver";

export interface SkillCategory {
  id: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  tone: Tone;
  items: string[];
}

export type ProjectId = "afridi-store" | "pentest-framework" | "recon-suite" | "portfolio-v1";
export type ProjectVisualKind = "marketplace" | "terminal" | "network" | "portfolio";
export type ProjectLayout = "feature" | "medium" | "compact";
export type StatusTone = "warning" | "ok" | "neutral";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "live";
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: ProjectId;
  index: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  purpose: string;
  technologies: string[];
  features: string[];
  status: { label: string; tone: StatusTone; note?: string };
  links: ProjectLink[];
  visual: ProjectVisualKind;
  layout: ProjectLayout;
  /** Drop a real screenshot here (see README) and it replaces the concept illustration. */
  screenshot?: ProjectScreenshot;
  /** Shows the authorized-use statement. */
  securityNotice?: boolean;
}

export interface EducationEntry {
  id: string;
  title: string;
  institution: string;
  period: string;
  current?: boolean;
  details?: string[];
  tags?: string[];
  highlight?: { label: string; value: string; href: string; linkLabel: string };
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  date: string;
  credentialId?: string;
  tone: Tone;
}

export interface Interest {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface LanguageEntry {
  name: string;
  level?: string;
}
