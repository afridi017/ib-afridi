import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/utils/cn";

/**
 * Animated liquid-glass light/dark switch: frosted pill, glowing orb that slides
 * between a sun and a moon, announced to assistive tech as a switch.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dark mode"
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggleTheme}
      className={cn(
        "glass group relative h-10 w-[88px] shrink-0 !rounded-full p-0 transition-transform active:scale-95",
        className,
      )}
    >
      {/* Track atmosphere: pale sky for light, midnight stars for dark */}
      <span className="absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
        <span
          className={cn(
            "absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.7),rgba(186,230,253,0.55))] transition-opacity duration-500",
            isDark ? "opacity-0" : "opacity-100",
          )}
        />
        <span
          className={cn(
            "absolute inset-0 bg-[linear-gradient(120deg,rgba(8,11,18,0.75),rgba(79,60,170,0.55))] transition-opacity duration-500",
            isDark ? "opacity-100" : "opacity-0",
          )}
        />
        <span
          className={cn(
            "absolute left-3 top-2 h-[3px] w-[3px] rounded-full bg-white/80 transition-opacity duration-500",
            isDark ? "opacity-100" : "opacity-0",
          )}
        />
        <span
          className={cn(
            "absolute left-6 top-6 h-0.5 w-0.5 rounded-full bg-white/70 transition-opacity duration-500",
            isDark ? "opacity-100" : "opacity-0",
          )}
        />
        <span
          className={cn(
            "absolute bottom-2 right-4 h-3 w-6 rounded-full bg-white/80 blur-[2px] transition-opacity duration-500",
            isDark ? "opacity-0" : "opacity-100",
          )}
        />
      </span>

      <Sun className="absolute left-[11px] top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60" aria-hidden="true" />
      <Moon className="absolute right-[11px] top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60" aria-hidden="true" />

      {/* Glowing orb */}
      <motion.span
        className="absolute left-[3px] top-[3px] flex h-8 w-8 items-center justify-center rounded-full"
        initial={false}
        animate={{ x: isDark ? 48 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30 }}
        style={{
          background: isDark
            ? "radial-gradient(circle at 32% 28%, #ffffff 0%, #b9adff 42%, #73e5ff 100%)"
            : "radial-gradient(circle at 32% 28%, #ffffff 0%, #ffe7a3 45%, #ffb347 100%)",
          boxShadow: isDark
            ? "0 0 18px 2px rgba(115,229,255,0.55), inset 0 -3px 6px rgba(80,60,200,0.35)"
            : "0 0 18px 2px rgba(255,190,80,0.55), inset 0 -3px 6px rgba(220,120,20,0.3)",
          transition: "background 0.4s ease, box-shadow 0.4s ease",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -70, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 70, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18 }}
            className="flex text-[#1b1f3a]"
          >
            {isDark ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <span className="sr-only" aria-live="polite">
        {isDark ? "Dark theme active" : "Light theme active"}
      </span>
    </button>
  );
}
