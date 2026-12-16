import type { Project } from "@/types";
import { profile } from "./profile";

/**
 * Featured projects. To show a real screenshot, add a `screenshot` object, e.g.
 *   screenshot: { src: "/projects/afridi-store.webp", alt: "…", width: 1600, height: 1000 }
 * and place the file in /public/projects. The concept illustration is then replaced automatically.
 */
export const projects: Project[] = [
  {
    id: "afridi-store",
    index: "01",
    name: "Afridi Store",
    category: "Multi-Vendor Marketplace",
    tagline: "One marketplace, three interfaces: customers, vendors and administrators.",
    summary:
      "Afridi Store is a multi-vendor marketplace project with separate interfaces for customers, vendors and administrators.",
    purpose:
      "The project explores how a marketplace is structured when three kinds of users share one platform: a storefront for shopping, a dashboard for vendors to manage what they sell, and an admin dashboard to oversee the platform.",
    technologies: ["Next.js", "TypeScript", "Express.js", "Prisma", "PostgreSQL"],
    features: [
      "Customer interface",
      "Vendor dashboard",
      "Admin dashboard",
      "Product management",
      "Shopping cart",
      "Orders",
      "Product reviews",
      "Coupons",
      "Chat functionality",
    ],
    status: {
      label: "Frontend Demo Available — Backend Currently Offline",
      tone: "warning",
      note: "The backend is not running at the moment, so data-driven features cannot be used end-to-end in the live frontend. The feature list describes the project's scope, not a running production service.",
    },
    links: [],
    visual: "marketplace",
    layout: "feature",
  },
  {
    id: "pentest-framework",
    index: "02",
    name: "IB Afridi Pentest Framework",
    category: "Python Cybersecurity Tool",
    tagline: "A 13-module security testing toolkit for Kali Linux.",
    summary:
      "IB Afridi Pentest Framework is a 13-module security testing toolkit designed for Kali Linux.",
    purpose: "An educational security testing framework for authorized testing and learning.",
    technologies: ["Python"],
    features: [
      "Interactive menu interface",
      "Command-line operation",
      "Multi-threaded port scanning",
      "DNS lookup",
      "WHOIS lookup",
      "Subdomain checks",
      "HTTP security header auditing",
      "Optional Nmap backend integration",
    ],
    status: { label: "Source available on GitHub", tone: "ok" },
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/afridi017/IB-AFRIDI-PENTEST-FRAMEWORK",
        kind: "github",
      },
    ],
    visual: "terminal",
    layout: "medium",
    securityNotice: true,
  },
  {
    id: "recon-suite",
    index: "03",
    name: "IB Afridi Recon Suite",
    category: "Python Reconnaissance Toolkit",
    tagline: "A menu-driven toolkit for practical networking and security research.",
    summary:
      "A menu-driven reconnaissance toolkit built for practical networking and security research.",
    purpose:
      "Brings everyday networking lookups together in one menu-driven command-line tool, with scan logging so results can be reviewed later.",
    technologies: ["Python"],
    features: [
      "IP lookup",
      "IP geolocation lookup",
      "Port scanning",
      "DNS enumeration",
      "WHOIS lookup",
      "Banner grabbing",
      "Subnet calculation",
      "Scan logging",
    ],
    status: { label: "Source available on GitHub", tone: "ok" },
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/afridi017/ib-afridi-recon-suite",
        kind: "github",
      },
    ],
    visual: "network",
    layout: "medium",
    securityNotice: true,
  },
  {
    id: "portfolio-v1",
    index: "04",
    name: "Personal Portfolio (Earlier Version)",
    category: "Frontend Development",
    tagline: "My earlier portfolio, before this redesign.",
    summary:
      "My earlier personal portfolio: a responsive website with three visual themes, scroll animations and a project showcase.",
    purpose:
      "A first public home for my profile, skills and projects. The site you are viewing is its redesign.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    features: [
      "Responsive website",
      "Three visual themes",
      "Scroll animations",
      "Technical skill presentation",
      "Project showcase",
      "Professional profile",
    ],
    status: { label: "Earlier version, still online", tone: "neutral" },
    links: [{ label: "Visit earlier portfolio", href: profile.previousPortfolio, kind: "live" }],
    visual: "portfolio",
    layout: "compact",
  },
];
