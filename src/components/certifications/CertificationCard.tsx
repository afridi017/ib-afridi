import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CalendarDays, ChevronDown, Database, ShieldCheck } from "lucide-react";
import type { Certification, Tone } from "@/types";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { cn } from "@/utils/cn";

const icons: Record<string, typeof Award> = { ocfa: Award, "cisco-cyber": ShieldCheck, "cisco-data": Database };
const toneClass: Record<Tone, string> = {
  cyan: "bg-glow/15 text-accent border-glow/30",
  violet: "bg-glow2/15 text-accent2 border-glow2/30",
  silver: "bg-metal/25 text-ink border-metal/50",
};

/**
 * Icon-based certification card. No certificate artwork or verification badge is shown,
 * because none has been supplied. The credential ID is tucked into an optional detail view.
 */
export function CertificationCard({ cert, featured = false }: { cert: Certification; featured?: boolean }) {
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const Icon = icons[cert.id] ?? Award;

  return (
    <GlassPanel
      as="article"
      radius="xl"
      interactive
      className={cn("relative flex h-full flex-col overflow-hidden p-6 md:p-8", featured && "md:p-10")}
    >
      {/* Decorative concentric rings, not certificate artwork */}
      <svg
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 text-glow opacity-20"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        {[30, 50, 70, 90].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} strokeDasharray={r % 20 === 0 ? "2 5" : undefined} />
        ))}
      </svg>

      <span className={cn("relative mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border", toneClass[cert.tone])}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>

      <p className="eyebrow !text-muted">{cert.issuer}</p>
      <h3 className={cn("mt-2 font-display font-semibold tracking-tight", featured ? "text-2xl md:text-3xl" : "text-xl")}>
        {cert.title}
      </h3>

      <p className="mt-5 flex items-center gap-2 font-mono text-sm text-muted">
        <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {cert.dateLabel}: <span className="text-ink">{cert.date}</span>
        </span>
      </p>

      {cert.credentialId && (
        <div className="mt-auto pt-6">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={detailId}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Certificate details
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={detailId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <dl className="mt-4 grid gap-3 rounded-2xl border border-line bg-ink/[0.03] p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="eyebrow !text-muted">Issuer</dt>
                    <dd className="mt-1">{cert.issuer}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow !text-muted">Certificate ID</dt>
                    <dd className="mt-1 break-all font-mono">{cert.credentialId}</dd>
                  </div>
                </dl>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </GlassPanel>
  );
}
