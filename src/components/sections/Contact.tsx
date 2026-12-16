import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/ui/Reveal";

const linkClass =
  "group flex items-center gap-4 rounded-2xl border border-transparent px-3 py-3 -mx-3 transition-colors hover:border-line hover:bg-ink/[0.04]";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="eyebrow">07</span>
                <span className="h-px w-12 bg-gradient-to-r from-glow to-transparent" aria-hidden="true" />
                <span className="eyebrow !text-muted">Contact</span>
              </div>
              <h2 id="contact-title" className="t-h2">
                Have a project, opportunity, or <span className="text-gradient">idea in mind?</span>
              </h2>
              <p className="mt-5 max-w-md text-base text-muted md:text-lg">
                I'm interested in meaningful projects, technical collaboration, and opportunities to continue learning and building.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <ul className="mt-10 space-y-1">
                <li>
                  <a href={`mailto:${profile.email}`} className={linkClass}>
                    <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="eyebrow !text-muted block">Email</span>
                      <span className="block break-all">{profile.email}</span>
                    </span>
                  </a>
                  <div className="mt-1 pl-9">
                    <CopyEmailButton />
                  </div>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <GithubIcon className="h-5 w-5 text-accent" />
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow !text-muted block">GitHub</span>
                      <span className="block break-all">github.com/afridi017</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <LinkedinIcon className="h-5 w-5 text-accent" />
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow !text-muted block">LinkedIn</span>
                      <span className="block break-all">linkedin.com/in/ishaqafridi017</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                <li className={`${linkClass} cursor-default hover:!border-transparent hover:!bg-transparent`}>
                  <MapPin className="h-5 w-5 text-accent" aria-hidden="true" />
                  <span>
                    <span className="eyebrow !text-muted block">Location</span>
                    <span className="block">{profile.location}</span>
                  </span>
                </li>
                {profile.phone && (
                  <li>
                    <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className={linkClass}>
                      <Phone className="h-5 w-5 text-accent" aria-hidden="true" />
                      <span>
                        <span className="eyebrow !text-muted block">Phone</span>
                        <span className="block">{profile.phone}</span>
                      </span>
                    </a>
                  </li>
                )}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <GlassPanel radius="xl" variant="strong" className="relative overflow-hidden p-6 md:p-10">
              <div
                className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-glow2/20 blur-3xl"
                aria-hidden="true"
              />
              <h3 className="t-h3 mb-6">Send a message</h3>
              <ContactForm />
            </GlassPanel>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
