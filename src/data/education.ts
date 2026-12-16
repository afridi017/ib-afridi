import type { Certification, EducationEntry } from "@/types";
import { profile } from "./profile";

export const education: EducationEntry[] = [
  {
    id: "smit",
    title: "Web and App Development",
    institution: "Saylani Mass IT Training (SMIT)",
    period: "2025 – Present",
    current: true,
    details: ["Batch 6", "Ongoing, hands-on technical training."],
    tags: ["HTML", "CSS", "JavaScript", "DOM"],
    highlight: {
      label: "Coursework assignments completed",
      value: "26",
      href: profile.assignmentsRepo,
      linkLabel: "View assignments on GitHub",
    },
  },
  {
    id: "fsc",
    title: "FSc — General Science (Computer Science)",
    institution: "Intermediate",
    period: "2026",
  },
  {
    id: "matric",
    title: "Matriculation",
    institution: "Muslim Children Academy, Peshawar",
    period: "Secondary education",
  },
];

export const certifications: Certification[] = [
  {
    id: "ocfa",
    title: "OPSWAT Cybersecurity Fundamentals Associate (OCFA)",
    issuer: "OPSWAT Academy",
    dateLabel: "Valid",
    date: "September 2026 – September 2027",
    credentialId: "DlScVRJSnA",
    tone: "cyan",
  },
  {
    id: "cisco-cyber",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    dateLabel: "Issued",
    date: "December 2026",
    tone: "violet",
  },
  {
    id: "cisco-data",
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    dateLabel: "Issued",
    date: "December 2026",
    tone: "silver",
  },
];
