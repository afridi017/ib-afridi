import { skillCategories } from "@/data/skills";
import { SkillGroup } from "@/components/skills/SkillGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Bento layout: column spans (12-col grid on large screens) and display order.
const layout: Record<string, string> = {
  languages: "lg:col-span-7",
  frontend: "lg:col-span-5",
  backend: "lg:col-span-4",
  database: "lg:col-span-4",
  tools: "lg:col-span-4",
  security: "lg:col-span-12",
};
const order = ["languages", "frontend", "backend", "database", "tools", "security"];

export function Skills() {
  const categories = order.map((id) => skillCategories.find((c) => c.id === id)!).filter(Boolean);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Technical range"
          title={
            <>
              The tools I work with, <span className="text-gradient">grouped by purpose.</span>
            </>
          }
          description="A map of the technologies I use across web development, backend work and security learning. It shows range, not a ranking of mastery."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {categories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 0.06} className={layout[category.id]}>
              <SkillGroup category={category} wide={category.id === "security"} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
