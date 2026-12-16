import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { profile } from "@/data/profile";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  { word: "Build", text: "Python tools, websites and modern software applications." },
  { word: "Secure", text: "Networking, reconnaissance and application security concepts, always within authorized testing." },
  { word: "Innovate", text: "Exploring new technology and turning what I learn into practical projects." },
];

/** Identity card that tilts gently toward the pointer. Stands in for a portrait. */
function IdentityCard() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 20 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 20 });

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} onPointerMove={onMove} onPointerLeave={onLeave} ref={ref}>
      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <GlassPanel radius="xl" variant="strong" className="relative aspect-[4/4.4] overflow-hidden p-6">
          <svg viewBox="0 0 200 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <linearGradient id="about-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--accent-glow)" />
                <stop offset="1" stopColor="var(--accent-2-glow)" />
              </linearGradient>
            </defs>
            <g fill="none" stroke="url(#about-ring)" strokeOpacity="0.5">
              <circle cx="100" cy="100" r="46" />
              <circle cx="100" cy="100" r="68" strokeDasharray="2 6" />
              <circle cx="100" cy="100" r="90" strokeOpacity="0.25" />
              <ellipse cx="100" cy="100" rx="90" ry="26" transform="rotate(-24 100 100)" strokeOpacity="0.6" />
            </g>
            <g fill="var(--accent-glow)">
              <circle cx="190" cy="76" r="2.5" />
              <circle cx="22" cy="132" r="2.5" fill="var(--accent-2-glow)" />
              <circle cx="132" cy="22" r="2" />
            </g>
          </svg>
          <div className="relative flex h-full flex-col justify-between" style={{ transform: "translateZ(40px)" }}>
            <span className="eyebrow">Identity</span>
            <div className="text-center">
              <span className="font-display text-[7.5rem] font-bold leading-none tracking-tighter text-gradient drop-shadow-[0_8px_30px_var(--accent-2-glow)]">
                {profile.monogram}
              </span>
            </div>
            <div className="flex items-end justify-between font-mono text-xs text-muted">
              <span>{profile.aliasUpper}</span>
              <span>Peshawar · PK</span>
            </div>
          </div>
        </GlassPanel>
      </motion.div>
    </div>
  );
}

/** Decorative code fragment that summarises the profile (matches supplied facts only). */
function CodeFragment() {
  return (
    <GlassPanel radius="lg" variant="subtle" className="overflow-hidden p-5">
      <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">profile.ts</p>
      <pre className="overflow-x-auto font-mono text-[0.78rem] leading-relaxed text-ink" aria-label="Code-style summary of the profile">
        <code>
          <span className="text-accent2">const</span> ishaq = {"{"}
          {"\n  "}alias: <span className="text-accent">"IB Afridi"</span>,
          {"\n  "}base: <span className="text-accent">"Peshawar, Pakistan"</span>,
          {"\n  "}building: [<span className="text-accent">"Python tools"</span>, <span className="text-accent">"Web apps"</span>],
          {"\n  "}exploring: [<span className="text-accent">"Cybersecurity"</span>, <span className="text-accent">"Red/Blue Team"</span>],
          {"\n  "}studying: <span className="text-accent">"Web & App Development"</span>,
          {"\n  "}motto: <span className="text-accent">"Build. Secure. Innovate."</span>,
          {"\n"}
          {"}"};
        </code>
      </pre>
    </GlassPanel>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title={
            <>
              Building software, and understanding the <span className="text-gradient">systems behind it.</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <Reveal>
              <IdentityCard />
            </Reveal>
            <Reveal delay={0.1}>
              <CodeFragment />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-display text-xl leading-relaxed text-ink md:text-2xl">
                I'm a developer with an interest in both building software and understanding the systems behind it.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-6 space-y-5 text-base text-muted md:text-lg">
                <p>
                  My work combines practical Python development, modern web technologies, and an ongoing exploration of
                  cybersecurity. From building reconnaissance utilities to developing a multi-vendor marketplace, I enjoy
                  learning through practical implementation and solving technical problems.
                </p>
                <p>
                  I'm currently pursuing Web and App Development at Saylani Mass IT Training (SMIT), growing through
                  hands-on learning, personal projects and structured technical training. I'm particularly interested in
                  exploring both Red Team and Blue Team disciplines while continuing to strengthen my software engineering.
                </p>
              </div>
            </Reveal>

            <ol className="mt-12 divide-y divide-line border-y border-line">
              {pillars.map((pillar, i) => (
                <li key={pillar.word}>
                  <Reveal delay={i * 0.07} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 py-5 sm:grid-cols-[3rem_9rem_1fr]">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    <span className="font-display text-xl font-semibold uppercase tracking-wide sm:text-2xl">
                      {pillar.word}
                    </span>
                    <span className="col-span-2 col-start-2 text-sm text-muted sm:col-span-1 sm:col-start-3 sm:text-base">
                      {pillar.text}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {[
                  ["Based in", profile.location],
                  ["Focus", "Python tools · Web applications · Security"],
                  ["Currently", "Web and App Development, SMIT (Batch 6)"],
                  ["Languages", "Pashto, Urdu, English"],
                ].map(([term, detail]) => (
                  <div key={term}>
                    <dt className="eyebrow !text-muted">{term}</dt>
                    <dd className="mt-1 text-ink">{detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
