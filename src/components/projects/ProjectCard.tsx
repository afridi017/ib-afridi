import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { Project } from "@/types";
import { securityStatement } from "@/data/profile";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FeatureList, ProjectLinks, TechList } from "./ProjectParts";
import { ProjectVisual } from "./ProjectPreviews";
import { cn } from "@/utils/cn";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

const tints: Record<string, string> = {
  "afridi-store": "bg-[radial-gradient(60%_50%_at_100%_0%,color-mix(in_srgb,var(--accent-2-glow)_16%,transparent),transparent)]",
  "pentest-framework": "bg-[radial-gradient(70%_45%_at_0%_0%,color-mix(in_srgb,var(--accent-glow)_16%,transparent),transparent)]",
  "recon-suite": "bg-[radial-gradient(70%_45%_at_100%_0%,color-mix(in_srgb,var(--accent-2-glow)_16%,transparent),transparent)]",
  "portfolio-v1": "",
};

function CaseStudyButton({ project, onOpen, primary }: ProjectCardProps & { primary?: boolean }) {
  return (
    <GlassButton
      variant={primary ? "primary" : "glass"}
      onClick={() => onOpen(project)}
      aria-haspopup="dialog"
      aria-label={`View case study: ${project.name}`}
      trailingIcon={<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />}
    >
      View Case Study
    </GlassButton>
  );
}

function Heading({ project, large }: { project: Project; large?: boolean }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm text-accent">{project.index}</span>
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <span className="eyebrow !text-muted">{project.category}</span>
      </div>
      <h3 className={cn("mt-4 font-display font-semibold tracking-tight", large ? "text-3xl md:text-4xl" : "text-2xl")}>
        {project.name}
      </h3>
      <p className={cn("mt-3 text-muted", large ? "text-base md:text-lg" : "text-[0.95rem]")}>{project.tagline}</p>
    </>
  );
}

/** Large feature layout (Afridi Store). */
function FeatureCard({ project, onOpen }: ProjectCardProps) {
  return (
    <GlassPanel as="article" radius="xl" className="relative overflow-hidden p-6 md:p-10">
      <div className={cn("pointer-events-none absolute inset-0 -z-10", tints[project.id])} />
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Heading project={project} large />
          <StatusBadge label={project.status.label} tone={project.status.tone} className="mt-5" />
          <div className="mt-6">
            <TechList project={project} />
          </div>
          <div className="mt-6">
            <FeatureList features={project.features} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <CaseStudyButton project={project} onOpen={onOpen} primary />
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <ProjectVisual project={project} />
        </div>
      </div>
    </GlassPanel>
  );
}

/** Medium layout: visual on top, details below (Python tools). */
function MediumCard({ project, onOpen }: ProjectCardProps) {
  return (
    <GlassPanel as="article" radius="xl" interactive className="relative flex h-full flex-col overflow-hidden p-6 md:p-8">
      <div className={cn("pointer-events-none absolute inset-0 -z-10", tints[project.id])} />
      <ProjectVisual project={project} />
      <div className="mt-8 flex flex-1 flex-col">
        <Heading project={project} />
        <StatusBadge label={project.status.label} tone={project.status.tone} className="mt-4 self-start" />
        <div className="mt-5">
          <TechList project={project} />
        </div>
        <div className="mt-5">
          <FeatureList features={project.features} />
        </div>
        {project.securityNotice && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-line bg-ink/[0.03] p-3 font-mono text-[0.7rem] leading-relaxed text-muted">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            {securityStatement}
          </p>
        )}
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          <CaseStudyButton project={project} onOpen={onOpen} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </GlassPanel>
  );
}

/** Compact horizontal layout for earlier work. */
function CompactCard({ project, onOpen }: ProjectCardProps) {
  return (
    <GlassPanel as="article" interactive className="grid items-center gap-6 p-5 md:grid-cols-[17rem_1fr] md:p-6">
      <ProjectVisual project={project} />
      <div>
        <Heading project={project} />
        <StatusBadge label={project.status.label} tone={project.status.tone} className="mt-4" />
        <div className="mt-4">
          <TechList project={project} />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <CaseStudyButton project={project} onOpen={onOpen} />
          <ProjectLinks project={project} />
        </div>
      </div>
    </GlassPanel>
  );
}

export function ProjectCard(props: ProjectCardProps) {
  switch (props.project.layout) {
    case "feature":
      return <FeatureCard {...props} />;
    case "medium":
      return <MediumCard {...props} />;
    default:
      return <CompactCard {...props} />;
  }
}
