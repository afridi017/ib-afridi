import type { SkillCategory, Tone } from "@/types";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { TechChip } from "@/components/ui/TechChip";
import { cn } from "@/utils/cn";

const iconTone: Record<Tone, string> = {
  cyan: "bg-glow/15 text-accent border-glow/30",
  violet: "bg-glow2/15 text-accent2 border-glow2/30",
  silver: "bg-metal/25 text-ink border-metal/50",
};

interface SkillGroupProps {
  category: SkillCategory;
  /** Wide layout places the chips beside the description (used for the security group). */
  wide?: boolean;
}

/** One categorised group of technologies. All information is visible without hover. */
export function SkillGroup({ category, wide = false }: SkillGroupProps) {
  const { icon: Icon, title, blurb, items, tone } = category;
  return (
    <GlassPanel
      as="article"
      interactive
      className={cn("group/skill relative h-full overflow-hidden p-6 md:p-7", wide && "md:flex md:items-center md:gap-10")}
    >
      {wide && (
        <svg
          className="pointer-events-none absolute -right-6 -top-6 h-48 w-72 text-glow2 opacity-25"
          viewBox="0 0 280 180"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path d="M10 150 L80 90 L150 120 L220 40 L270 70 M80 90 L110 20 L220 40 M150 120 L200 170" />
          {[
            [10, 150],
            [80, 90],
            [150, 120],
            [220, 40],
            [270, 70],
            [110, 20],
            [200, 170],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="currentColor" />
          ))}
        </svg>
      )}
      <div className={cn("relative", wide && "md:max-w-md md:shrink-0")}>
        <span
          className={cn(
            "mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover/skill:-rotate-6 group-hover/skill:scale-105",
            iconTone[tone],
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="t-h3 !text-[1.3rem]">{title}</h3>
        <p className="mt-2 text-sm text-muted md:text-[0.95rem]">{blurb}</p>
      </div>
      <ul className={cn("relative mt-6 flex flex-wrap gap-2", wide && "md:mt-0")} aria-label={`${title} technologies`}>
        {items.map((item) => (
          <li key={item}>
            <TechChip label={item} tone={tone} />
          </li>
        ))}
      </ul>
    </GlassPanel>
  );
}
