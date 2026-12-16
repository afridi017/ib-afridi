import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/hooks/useTheme";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navItems } from "@/data/nav";
import { Background } from "@/components/effects/Background";
import { ScrollControls } from "@/components/effects/ScrollControls";
import { Footer } from "@/components/layout/Footer";
import { FloatingSidebar } from "@/components/navigation/FloatingSidebar";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Interests } from "@/components/sections/Interests";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import type { SectionId } from "@/types";

const sectionIds: SectionId[] = navItems.map((item) => item.id);

function Shell() {
  const active = useActiveSection(sectionIds);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-canvas-2 px-4 py-2 text-sm font-medium text-ink shadow-lg focus:translate-y-0"
      >
        Skip to content
      </a>
      <Background />
      <FloatingSidebar active={active} />
      <MobileNavigation active={active} />
      <div className="fixed right-6 top-5 z-40 hidden lg:block">
        <ThemeToggle />
      </div>
      <ScrollControls />

      <main id="main" className="lg:pl-24">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    // reducedMotion="user" disables transform/layout animation for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <Shell />
      </ThemeProvider>
    </MotionConfig>
  );
}
