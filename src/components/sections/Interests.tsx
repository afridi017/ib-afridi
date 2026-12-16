import { interests, languages } from "@/data/interests";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Interests() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="journey-title"
          index="06"
          eyebrow="Journey & interests"
          title={
            <>
              Software and security, <span className="text-gradient">explored side by side.</span>
            </>
          }
          description="I'm writing Python tooling, building web applications, and learning how Red Team and Blue Team thinking approach the same systems, while sharing the work through open-source development."
        />

        <ul className="grid border-t border-line md:grid-cols-2 lg:grid-cols-3">
          {interests.map(({ title, description, icon: Icon }, i) => (
            <li key={title} className="border-b border-line lg:[&:not(:nth-child(3n+1))]:border-l">
              <Reveal
                delay={(i % 3) * 0.06}
                className="group relative h-full p-6 transition-colors duration-300 hover:bg-ink/[0.03] md:p-8"
              >
                <span
                  className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-glow to-glow2 transition-all duration-500 group-hover:w-full"
                  aria-hidden="true"
                />
                <div className="mb-6 flex items-center justify-between">
                  <Icon className="h-6 w-6 text-accent transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug tracking-tight">{title}</h3>
                <p className="mt-2 text-sm text-muted md:text-[0.95rem]">{description}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-14">
          <GlassPanel radius="xl" variant="subtle" className="flex flex-wrap items-center gap-x-8 gap-y-4 px-6 py-5 md:px-8">
            <h3 className="eyebrow">Languages</h3>
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {languages.map((lang) => (
                <li key={lang.name} className="flex items-baseline gap-2">
                  <span className="font-display text-lg font-semibold">{lang.name}</span>
                  {lang.level && <span className="font-mono text-xs text-muted">— {lang.level}</span>}
                </li>
              ))}
            </ul>
          </GlassPanel>
        </Reveal>
      </div>
    </section>
  );
}
