import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/education/TimelineItem";

export function Education() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 24, mass: 0.3 });

  return (
    <section id="education" aria-labelledby="education-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="education-title"
          index="04"
          eyebrow="Education"
          title={
            <>
              A learning path that is <span className="text-gradient">still in motion.</span>
            </>
          }
          description="Structured training alongside self-directed projects. The current programme is ongoing."
        />

        <div className="relative max-w-4xl">
          <ol ref={ref} className="relative">
            {/* Base rail + progress line that draws as the visitor scrolls */}
            <span aria-hidden="true" className="absolute bottom-0 left-[0.8125rem] top-0 w-px bg-line md:left-[calc(9rem+1.75rem-0.5px)]" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY }}
              className="absolute bottom-0 left-[0.8125rem] top-0 w-px origin-top bg-gradient-to-b from-glow to-glow2 shadow-[0_0_10px_var(--accent-glow)] md:left-[calc(9rem+1.75rem-0.5px)]"
            />
            {education.map((entry) => (
              <TimelineItem key={entry.id} entry={entry} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
