import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import type { SectionId } from "@/types";
import { Monogram } from "@/components/ui/Monogram";
import { cn } from "@/utils/cn";

/**
 * Desktop navigation: a floating, curved frosted-glass rail.
 * Collapsed = icon rail. Expanded (click / keyboard) = labels revealed.
 * It never expands on hover, so the layout stays predictable.
 */
export function FloatingSidebar({ active }: { active: SectionId }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
      style={{ perspective: "1200px" }}
    >
      <motion.nav
        aria-label="Primary"
        data-expanded={expanded}
        className="glass glass-strong sidebar-glass flex flex-col items-stretch gap-1.5 overflow-hidden p-2.5"
        initial={false}
        animate={{ width: expanded ? 200 : 64 }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && expanded) setExpanded(false);
        }}
      >
        <a
          href="#home"
          aria-label={`${profile.alias} — back to top`}
          className="mb-2 flex items-center gap-3 rounded-2xl p-0.5"
        >
          <Monogram className="h-10 w-10 shrink-0 text-sm" />
          <span
            className={cn(
              "whitespace-nowrap font-display text-sm font-semibold tracking-wide transition-opacity duration-200",
              expanded ? "opacity-100 delay-100" : "opacity-0",
            )}
          >
            {profile.aliasUpper}
          </span>
        </a>

        <ul className="flex flex-col gap-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  title={expanded ? undefined : label}
                  className={cn(
                    "group relative flex h-11 items-center gap-3 rounded-2xl px-[0.7rem] text-sm font-medium transition-colors duration-200",
                    isActive ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute inset-0 -z-0 rounded-2xl border border-glow/30 bg-[linear-gradient(120deg,color-mix(in_srgb,var(--accent-glow)_22%,transparent),color-mix(in_srgb,var(--accent-2-glow)_20%,transparent))] shadow-[0_0_24px_-6px_var(--accent-glow)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute inset-0 rounded-2xl bg-ink/0 transition-colors duration-200 group-hover:bg-ink/[0.06]" />
                  )}
                  <Icon
                    className={cn(
                      "relative h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110",
                      isActive && "text-accent",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "relative whitespace-nowrap transition-opacity duration-200",
                      expanded ? "opacity-100 delay-100" : "opacity-0",
                    )}
                  >
                    {label}
                  </span>
                  {isActive && (
                    <span
                      className="absolute -left-2.5 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-glow shadow-[0_0_12px_var(--accent-glow)]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse navigation labels" : "Expand navigation labels"}
          className="mt-2 flex h-10 items-center gap-3 rounded-2xl border border-line px-[0.7rem] text-xs text-muted transition-colors hover:text-ink"
        >
          {expanded ? (
            <ChevronsLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronsRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <span className={cn("whitespace-nowrap transition-opacity duration-200", expanded ? "opacity-100" : "opacity-0")}>
            Collapse
          </span>
        </button>
      </motion.nav>
    </div>
  );
}
