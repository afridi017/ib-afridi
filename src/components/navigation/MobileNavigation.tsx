import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import type { SectionId } from "@/types";
import { useDialog } from "@/hooks/useDialog";
import { Monogram } from "@/components/ui/Monogram";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/utils/cn";

/** Compact floating header + slide-in drawer for small screens. */
export function MobileNavigation({ active }: { active: SectionId }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useDialog(drawerRef, open, close);

  return (
    <div className="lg:hidden">
      <header className="glass glass-strong fixed inset-x-3 top-3 z-40 flex items-center justify-between !rounded-full py-2 pl-2.5 pr-2.5">
        <a href="#home" className="flex items-center gap-2.5 rounded-full" aria-label={`${profile.alias} — back to top`}>
          <Monogram className="h-9 w-9 text-xs" />
          <span className="font-display text-sm font-semibold tracking-wide">{profile.aliasUpper}</span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink/[0.04] active:scale-95"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 z-50 bg-canvas/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              tabIndex={-1}
              className="glass glass-strong fixed bottom-3 right-3 top-3 z-[60] flex w-[min(20rem,calc(100vw-1.5rem))] flex-col !rounded-[2rem] p-5 outline-none"
              initial={{ x: "110%" }}
              animate={{ x: 0 }}
              exit={{ x: "110%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="eyebrow">Navigate</span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink/[0.04] active:scale-95"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-1.5">
                  {navItems.map(({ id, label, icon: Icon }) => {
                    const isActive = active === id;
                    return (
                      <li key={id}>
                        <a
                          href={`#${id}`}
                          onClick={close}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex h-12 items-center gap-3 rounded-2xl border px-4 font-medium transition-colors",
                            isActive
                              ? "border-glow/40 bg-glow/10 text-ink"
                              : "border-transparent text-muted hover:bg-ink/[0.05] hover:text-ink",
                          )}
                        >
                          <Icon className={cn("h-5 w-5", isActive && "text-accent")} aria-hidden="true" />
                          {label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <p className="mt-auto pt-6 font-mono text-xs text-muted">{profile.motto}</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
