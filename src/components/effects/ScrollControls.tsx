import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

/** Thin reading-progress line plus a back-to-top button that appears after the hero. */
export function ScrollControls() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[linear-gradient(90deg,var(--accent-glow),var(--accent-2-glow))]"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <a
        href="#home"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`glass glass-strong fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center !rounded-full transition-all duration-300 hover:-translate-y-1 ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </a>
    </>
  );
}
