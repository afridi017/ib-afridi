import { AlertTriangle, CheckCircle2, CircleDot } from "lucide-react";
import { cn } from "@/utils/cn";
import type { StatusTone } from "@/types";

const tones: Record<StatusTone, { icon: typeof CircleDot; classes: string }> = {
  warning: { icon: AlertTriangle, classes: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300" },
  ok: { icon: CheckCircle2, classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  neutral: { icon: CircleDot, classes: "border-line bg-ink/5 text-muted" },
};

/** Status is conveyed by icon + text, never by colour alone. */
export function StatusBadge({ label, tone, className }: { label: string; tone: StatusTone; className?: string }) {
  const { icon: Icon, classes } = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[0.72rem] font-medium leading-tight",
        classes,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}
