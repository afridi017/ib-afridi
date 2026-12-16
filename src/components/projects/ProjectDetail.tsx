import { useRef } from "react";
import { motion } from "framer-motion";
import { Info, ShieldCheck, X } from "lucide-react";
import type { Project } from "@/types";
import { securityStatement } from "@/data/profile";
import { useDialog } from "@/hooks/useDialog";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FeatureList, ProjectLinks, TechList } from "./ProjectParts";
import { ProjectVisual } from "./ProjectPreviews";

/**
 * Case-study slide-over. Chosen over a route so the visitor keeps their place on the page,
 * and it needs no SPA redirect configuration. Fully keyboard accessible (see useDialog).
 */
export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLElement>(null);
  useDialog(ref, true, onClose);

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[80] bg-canvas/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.aside
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        tabIndex={-1}
        className="glass glass-strong fixed inset-y-3 right-3 z-[90] w-[min(48rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain !rounded-[2rem] outline-none"
        initial={{ x: "108%" }}
        animate={{ x: 0 }}
        exit={{ x: "108%" }}
        transition={{ type: "spring", stiffness: 300, damping: 36 }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-canvas-2/70 px-6 py-4 backdrop-blur-xl md:px-10">
          <p className="eyebrow">
            Case study · {project.index}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink/[0.04] transition-transform active:scale-95"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-10 px-6 pb-12 pt-8 md:px-10">
          <header>
            <p className="eyebrow !text-muted">{project.category}</p>
            <h2 id="case-study-title" className="t-h2 mt-3 !text-[clamp(1.9rem,4vw,2.8rem)]">
              {project.name}
            </h2>
            <p className="mt-4 text-muted md:text-lg">{project.tagline}</p>
            <StatusBadge label={project.status.label} tone={project.status.tone} className="mt-5" />
            {project.status.note && (
              <p className="mt-3 flex items-start gap-2 text-sm text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {project.status.note}
              </p>
            )}
          </header>

          <ProjectVisual project={project} />

          <section aria-labelledby="cs-overview">
            <h3 id="cs-overview" className="eyebrow mb-3">Overview</h3>
            <p className="text-ink/90">{project.summary}</p>
          </section>

          <section aria-labelledby="cs-purpose">
            <h3 id="cs-purpose" className="eyebrow mb-3">Purpose</h3>
            <p className="text-ink/90">{project.purpose}</p>
          </section>

          <section aria-labelledby="cs-features">
            <h3 id="cs-features" className="eyebrow mb-4">Key features</h3>
            <FeatureList features={project.features} />
          </section>

          <section aria-labelledby="cs-tech">
            <h3 id="cs-tech" className="eyebrow mb-4">Technologies</h3>
            <TechList project={project} />
          </section>

          {project.securityNotice && (
            <p className="flex items-start gap-3 rounded-2xl border border-glow/30 bg-glow/[0.07] p-4 text-sm">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Authorized use only. </strong>
                {securityStatement}
              </span>
            </p>
          )}

          <section aria-labelledby="cs-links">
            <h3 id="cs-links" className="eyebrow mb-4">Links</h3>
            {project.links.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                <ProjectLinks project={project} />
              </div>
            ) : (
              <p className="text-sm text-muted">No public repository or demo link is listed for this project yet.</p>
            )}
          </section>
        </div>
      </motion.aside>
    </>
  );
}
