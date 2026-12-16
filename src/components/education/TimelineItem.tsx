import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import type { EducationEntry } from "@/types";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TechChip } from "@/components/ui/TechChip";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/cn";

/** One entry on the vertical learning timeline. The marker lights up as it scrolls into view. */
export function TimelineItem({ entry }: { entry: EducationEntry }) {
  return (
    <li className="relative pb-14 pl-12 last:pb-0 md:grid md:grid-cols-[9rem_1fr] md:gap-x-14 md:pl-0">
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0.6, opacity: 0.5 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ margin: "-35% 0px -45% 0px" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className={cn(
          "absolute left-0 top-0 z-10 flex h-7 w-7 items-center justify-center rounded-full border bg-canvas md:left-[calc(9rem+0.875rem)]",
          entry.current
            ? "border-glow shadow-[0_0_20px_var(--accent-glow)]"
            : "border-[color:var(--line-strong)]",
        )}
      >
        <span className={cn("h-2.5 w-2.5 rounded-full", entry.current ? "animate-pulse bg-glow" : "bg-muted")} />
      </motion.span>

      <div className="pt-0.5 md:text-right">
        <p className="font-mono text-sm text-accent">{entry.period}</p>
        {entry.current && (
          <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">In progress</p>
        )}
      </div>

      <Reveal className="mt-3 md:mt-0">
        <h3 className="t-h3">{entry.title}</h3>
        <p className="mt-1.5 flex items-center gap-2 text-muted">
          <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
          {entry.institution}
        </p>
        {entry.details && (
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {entry.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        {entry.tags && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Practical coursework">
            {entry.tags.map((tag) => (
              <li key={tag}>
                <TechChip label={tag} />
              </li>
            ))}
          </ul>
        )}
        {entry.highlight && (
          <GlassPanel radius="lg" interactive className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 p-5">
            <span className="font-display text-5xl font-bold leading-none text-gradient" aria-hidden="true">
              {entry.highlight.value}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">
                <span className="sr-only">{entry.highlight.value} </span>
                {entry.highlight.label}
              </p>
              <a
                href={entry.highlight.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm text-accent underline-offset-4 hover:underline"
              >
                {entry.highlight.linkLabel}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </GlassPanel>
        )}
      </Reveal>
    </li>
  );
}
