import { cn } from "@/utils/cn";
import { profile } from "@/data/profile";

/** The IB monogram: used as logo, and as the identity visual in place of a portrait. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center justify-center rounded-2xl font-display font-bold tracking-tight",
        "bg-[linear-gradient(135deg,var(--btn-from),var(--btn-to))] text-[var(--btn-text)]",
        "shadow-[0_8px_24px_-8px_var(--accent-2-glow),inset_0_1px_0_rgba(255,255,255,0.5)]",
        className,
      )}
      aria-hidden="true"
    >
      {profile.monogram}
    </span>
  );
}
