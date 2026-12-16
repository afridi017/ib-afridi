import { cn } from "@/utils/cn";
import type { Tone } from "@/types";

const toneClass: Record<Tone, string> = {
  cyan: "hover:border-glow/60 hover:shadow-[0_0_22px_-8px_var(--accent-glow)]",
  violet: "hover:border-glow2/60 hover:shadow-[0_0_22px_-8px_var(--accent-2-glow)]",
  silver: "hover:border-metal/70 hover:shadow-[0_0_22px_-10px_var(--metal)]",
};

/** Small technology badge. Always visible (no hover required to read it). */
export function TechChip({ label, tone = "cyan", className }: { label: string; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-ink/[0.04] px-3 py-1.5 font-mono text-[0.78rem] text-ink",
        "transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5",
        toneClass[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
