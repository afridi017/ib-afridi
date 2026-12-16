import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { useInView } from "@/hooks/useInView";
import { isLowPowerDevice, shouldSkipWebGL, supportsWebGL } from "@/lib/webgl";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { cn } from "@/utils/cn";

// The three.js scene is a separate lazily-evaluated module so hero text paints first.
const LiquidOrbCanvas = lazy(() => import("./LiquidOrbCanvas"));

/** CSS orb: instant placeholder, and the permanent fallback when WebGL is unavailable. */
function CssOrb() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="orb-css" />
      <div className="orb-css-ring" />
    </div>
  );
}

/**
 * Hero 3D slot. Shows the CSS orb immediately, then cross-fades to the WebGL orb
 * once it is ready. The canvas only renders while on-screen and the tab is visible.
 */
export function HeroVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion() ?? false;
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const capable = useMemo(() => supportsWebGL() && !shouldSkipWebGL(), []);
  const lowPower = useMemo(() => isLowPowerDevice(), []);

  // Defer scene creation until the browser is idle so text and layout render first.
  useEffect(() => {
    if (!capable) return;
    const start = () => setMounted(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 400);
    return () => window.clearTimeout(id);
  }, [capable]);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div ref={ref} className={cn("relative aspect-square w-full", className)} role="img" aria-label="Decorative liquid-glass orb with an orbiting ring">
      <div className={cn("absolute inset-0 transition-opacity duration-1000", ready && !failed ? "opacity-0" : "opacity-100")}>
        <CssOrb />
      </div>
      {mounted && !failed && (
        <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
          <ErrorBoundary onError={() => setFailed(true)}>
            <Suspense fallback={null}>
              <LiquidOrbCanvas
                active={inView && tabVisible}
                dark={theme === "dark"}
                lowPower={lowPower}
                reducedMotion={reducedMotion}
                onReady={() => setReady(true)}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      )}
    </div>
  );
}
