import { Mail, MapPin } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Monogram } from "@/components/ui/Monogram";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 pb-10 lg:pl-24">
      <div className="liquid-line h-px w-full opacity-70" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Monogram className="h-11 w-11 text-sm" />
              <div>
                <p className="font-display text-lg font-semibold leading-tight">{profile.alias}</p>
                <p className="font-mono text-xs text-muted">{profile.name}</p>
              </div>
            </div>
            <p className="mt-5 font-display text-xl tracking-tight">
              <span className="text-gradient">{profile.motto}</span>
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="eyebrow !text-muted mb-4">Navigate</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-muted transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow !text-muted mb-4">Elsewhere</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-ink">
                  <GithubIcon className="h-4 w-4" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-ink">
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2.5 break-all text-muted transition-colors hover:text-ink">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {profile.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-muted">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name} ({profile.alias}). All rights reserved.
          </p>
          <p>Security projects are for educational use and authorized testing only.</p>
        </div>
      </div>
    </footer>
  );
}
