import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { projects } from "@/data/projects";
import { securityStatement } from "@/data/profile";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const feature = projects.filter((p) => p.layout === "feature");
  const medium = projects.filter((p) => p.layout === "medium");
  const compact = projects.filter((p) => p.layout === "compact");

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Featured projects"
          title={
            <>
              Things I've built to <span className="text-gradient">learn how they work.</span>
            </>
          }
          description="A marketplace platform and two Python security toolkits. Each opens into a case study with status, features and links."
        />

        <div className="space-y-6 md:space-y-8">
          {feature.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} onOpen={setSelected} />
            </Reveal>
          ))}

          <div className="grid gap-6 md:gap-8 lg:grid-cols-2">
            {medium.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.08} className="h-full">
                <ProjectCard project={project} onOpen={setSelected} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-8 flex items-start gap-3 font-mono text-xs text-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p>{securityStatement}</p>
        </Reveal>

        <div className="mt-20">
          <Reveal className="mb-6 flex items-center gap-4">
            <h3 className="eyebrow !text-muted">Earlier work</h3>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </Reveal>
          {compact.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} onOpen={setSelected} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{selected && <ProjectDetail key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
