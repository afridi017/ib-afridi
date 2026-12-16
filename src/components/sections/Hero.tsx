import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, ShieldCheck, Terminal, Globe } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroVisual } from "@/components/3d/HeroVisual";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 lg:pt-12"
    >
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Editorial text column — the primary message */}
          <div className="relative z-10 lg:col-span-7">
            <motion.div {...enter(0.05)} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="eyebrow">{profile.name}</span>
              <span className="h-px w-10 bg-gradient-to-r from-glow to-transparent" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.22em] text-muted">{profile.aliasUpper}</span>
            </motion.div>

            <h1
              id="hero-title"
              className="t-display mt-6 text-[clamp(2.2rem,11.5vw,4.6rem)] sm:text-[clamp(3.4rem,10vw,5.2rem)] lg:text-[clamp(3.1rem,5.9vw,5.9rem)]"
            >
              <span className="sr-only">{profile.name} ({profile.alias}): </span>
              <motion.span {...enter(0.12)} className="block">
                I BUILD.
              </motion.span>
              <motion.span {...enter(0.22)} className="text-gradient block">
                I SECURE.
              </motion.span>
              <motion.span {...enter(0.32)} className="text-metal block">
                I INNOVATE.
              </motion.span>
            </h1>

            <motion.p
              {...enter(0.42)}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.8rem] text-ink sm:text-sm"
            >
              {profile.roles.map((role, i) => (
                <span key={role} className="flex items-center gap-3">
                  {role}
                  {i < profile.roles.length - 1 && (
                    <span className="text-accent" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </motion.p>

            <motion.p {...enter(0.5)} className="mt-5 max-w-xl text-base text-muted sm:text-lg">
              I build Python-based security tools and modern web applications while exploring how digital systems work,
              communicate, and stay secure.
            </motion.p>

            <motion.div {...enter(0.58)} className="mt-9 flex flex-wrap items-center gap-3">
              <GlassButton href="#projects" variant="primary" size="lg" trailingIcon={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}>
                Explore My Work
              </GlassButton>
              <GlassButton href="#contact" variant="glass" size="lg" icon={<Mail className="h-4 w-4" aria-hidden="true" />}>
                Get in Touch
              </GlassButton>
              {profile.resumeUrl && (
                <GlassButton href={profile.resumeUrl} variant="ghost" size="lg" icon={<Download className="h-4 w-4" aria-hidden="true" />} download>
                  Download Resume
                </GlassButton>
              )}
            </motion.div>

            <motion.div {...enter(0.66)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="glass flex h-11 w-11 items-center justify-center !rounded-full hover:-translate-y-0.5"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="glass flex h-11 w-11 items-center justify-center !rounded-full hover:-translate-y-0.5"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <span className="ml-2 hidden items-center gap-2 font-mono text-xs text-muted sm:inline-flex">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glow opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-glow" />
                </span>
                Studying Web and App Development at SMIT
              </span>
            </motion.div>
          </div>

          {/* 3D liquid object + floating glass details */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="pointer-events-none relative mx-auto w-[min(84vw,26rem)] lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[128%] lg:max-w-[780px] lg:-translate-x-[48%] lg:-translate-y-1/2">
              <HeroVisual />

              <GlassPanel
                radius="md"
                variant="strong"
                className="animate-float absolute left-[2%] top-[16%] hidden items-center gap-2 px-3.5 py-2.5 sm:flex"
              >
                <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-mono text-xs">Python tooling</span>
              </GlassPanel>
              <GlassPanel
                radius="md"
                variant="strong"
                className="animate-float-slow absolute bottom-[20%] right-[3%] hidden items-center gap-2 px-3.5 py-2.5 sm:flex"
              >
                <Globe className="h-4 w-4 text-accent2" aria-hidden="true" />
                <span className="font-mono text-xs">Web applications</span>
              </GlassPanel>
              <GlassPanel
                radius="md"
                variant="strong"
                className="animate-float absolute bottom-[8%] left-[12%] hidden items-center gap-2 px-3.5 py-2.5 md:flex"
              >
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-mono text-xs">Authorized testing only</span>
              </GlassPanel>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
