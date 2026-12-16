/**
 * Central profile configuration.
 * Optional values are read from environment variables so private details
 * (phone number, resume link, form endpoint) are never hard-coded.
 */
const env = import.meta.env;
const clean = (value: string | undefined) => (value && value.trim() ? value.trim() : undefined);

export const profile = {
  name: "Muhammad Ishaq",
  alias: "IB Afridi",
  aliasUpper: "IB AFRIDI",
  monogram: "IB",
  headline: "Cybersecurity Enthusiast | Python Tool Developer | Web Developer",
  roles: ["Cybersecurity Enthusiast", "Python Tool Developer", "Web Developer"],
  motto: "Build. Secure. Innovate.",
  location: "Peshawar, Pakistan",
  email: "ib.afridi.cs@gmail.com",
  github: "https://github.com/afridi017",
  linkedin: "https://linkedin.com/in/ishaqafridi017",
  previousPortfolio: "https://ib-afridi.netlify.app",
  assignmentsRepo: "https://github.com/afridi017/Assignments",

  /** Hidden by default. Set VITE_CONTACT_PHONE in your environment to show it. */
  phone: clean(env.VITE_CONTACT_PHONE),
  /** The resume button only renders when a real PDF URL is configured. */
  resumeUrl: clean(env.VITE_RESUME_URL),
  /** Optional Formspree-compatible endpoint. Without it, the form opens the visitor's email app. */
  formEndpoint: clean(env.VITE_FORM_ENDPOINT),
} as const;

export const securityStatement =
  "Security-related projects are intended for educational purposes and authorized testing only.";
