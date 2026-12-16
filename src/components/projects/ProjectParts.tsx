import { ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { GlassButton } from "@/components/ui/GlassButton";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { TechChip } from "@/components/ui/TechChip";

export function TechList({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
      {project.technologies.map((tech) => (
        <li key={tech}>
          <TechChip label={tech} />
        </li>
      ))}
    </ul>
  );
}

/** Repository / live links. Every link is external and opens safely. */
export function ProjectLinks({ project, size = "md" }: { project: Project; size?: "sm" | "md" }) {
  return (
    <>
      {project.links.map((link) => (
        <GlassButton
          key={link.href}
          href={link.href}
          variant="glass"
          size={size}
          aria-label={`${link.label} for ${project.name} (opens in a new tab)`}
          icon={
            link.kind === "github" ? (
              <GithubIcon className="h-4 w-4" />
            ) : (
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            )
          }
        >
          {link.kind === "github" ? "GitHub" : "Live site"}
        </GlassButton>
      ))}
    </>
  );
}

export function FeatureList({ features, columns = 2 }: { features: string[]; columns?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-6 gap-y-1.5 text-sm text-muted ${columns === 2 ? "sm:grid-cols-2" : ""}`}>
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5">
          <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-glow" aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>
  );
}
