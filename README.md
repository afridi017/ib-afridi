# Muhammad Ishaq (IB Afridi) — Developer Portfolio

A premium, responsive personal portfolio for **Muhammad Ishaq (IB Afridi)** — Cybersecurity Enthusiast, Python Tool Developer and Web Developer.
Motto: **Build. Secure. Innovate.**

The design language is *liquid glass*: frosted translucent surfaces, a procedural 3D liquid orb in the hero, a curved floating glass sidebar and an animated light/dark switch. Cybersecurity details (fine grid, terminal and network illustrations) are kept deliberately restrained.

## Tech stack

- React 19 + TypeScript (strict) + Vite
- Tailwind CSS v4 with CSS-variable design tokens (separately authored light and dark themes)
- Framer Motion for interface motion (honours `prefers-reduced-motion`)
- Three.js + React Three Fiber for the hero orb (custom GLSL, no external models or textures)
- Lucide React for icons

> `@react-three/drei` was intentionally not installed: the orb needs no helpers, and skipping it keeps the bundle smaller.

## Key features

- **Liquid-glass design system** — `GlassPanel`, `GlassButton`, tokens in `src/index.css`.
- **3D hero orb** — noise-displaced glass shell, glowing core, orbit ring with nodes. Reacts gently to the pointer; pauses when off-screen or when the tab is hidden; capped pixel ratio; lighter mesh on small/low-power devices; renders a single frame for reduced-motion users.
- **Graceful fallback** — a CSS orb is shown instantly and stays if WebGL is unavailable, fails, or the device is very constrained.
- **Curved glass sidebar** (desktop) with click/keyboard expansion, plus an accessible slide-in drawer (mobile) with focus trap and scroll lock while open.
- **Theme toggle** — follows system preference until you choose; the choice is saved in `localStorage`; an inline script in `index.html` prevents a flash of the wrong theme.
- **Projects with case studies** — a slide-over dialog per project, with status, features, technologies, links and the authorized-use statement for security tools.
- **Contact form** — client-side validation, honeypot, loading/success/error states, `mailto:` fallback or optional form service, copy-email button.
- SEO: title, description, Open Graph/Twitter tags, JSON-LD `Person`, favicon, `robots.txt`, `sitemap.xml`.

## Honesty notes

- Afridi Store is shown as **"Frontend Demo Available — Backend Currently Offline"**.
- Project previews are **concept illustrations**, labelled as such — not screenshots.
- No skill percentages, statistics, testimonials or invented experience.
- The certificate ID is only revealed inside the OPSWAT card's "Certificate details" panel; no verification links or badges are implied.

## Project structure

```
src/
  components/
    3d/            HeroVisual (loader + fallback), LiquidOrbCanvas, GLSL shaders
    certifications/ CertificationCard
    contact/       ContactForm, CopyEmailButton
    education/     TimelineItem
    effects/       Background, ScrollControls (progress + back to top)
    layout/        Footer
    navigation/    FloatingSidebar, MobileNavigation
    projects/      ProjectCard, ProjectDetail, ProjectPreviews, ProjectParts
    sections/      Hero, About, Skills, Projects, Education, Certifications, Interests, Contact
    skills/        SkillGroup
    ui/            GlassPanel, GlassButton, Reveal, SectionHeading, TechChip, StatusBadge, BrowserFrame, Monogram, ...
  data/            profile, skills, projects, education (+ certifications), interests, nav
  hooks/           useTheme, useActiveSection, useDialog, useInView, usePointerGlow
  lib/             webgl capability checks, form validation
  types/           shared TypeScript types
public/            favicon, og-image, robots.txt, sitemap.xml, _headers
```

All content lives in `src/data/`, separate from layout components.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-aware production build into dist/
npm run preview   # serve the production build locally
```

## Environment variables (all optional)

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_PHONE` | Shows the phone number in the Contact section. Hidden when empty (default). |
| `VITE_RESUME_URL` | Shows the "Download Resume" hero button. Hidden when empty (default). |
| `VITE_FORM_ENDPOINT` | Formspree-compatible endpoint. When empty, the form opens the visitor's email app. |

`VITE_*` values are bundled into the public site — never put secrets there.

## Replacing assets

- **Project screenshots** — place images in `public/projects/` (WebP recommended) and add a `screenshot` field to the project in `src/data/projects.ts`:
  ```ts
  screenshot: { src: "/projects/afridi-store.webp", alt: "Afridi Store storefront", width: 1600, height: 1000 }
  ```
  The concept illustration is replaced automatically.
- **Afridi Store live link** — add `{ label: "Live frontend", href: "https://…", kind: "live" }` to its `links`.
- **Social preview** — replace `public/og-image.jpg` (1200×630).
- **Favicon** — replace `public/favicon.svg`.
- **Portrait** — the About section uses the IB monogram. To add a real photo, swap the content of `IdentityCard` in `src/components/sections/About.tsx`.
- **Resume** — put `resume.pdf` in `public/` and set `VITE_RESUME_URL=/resume.pdf`.

## Contact configuration

By default the form uses a `mailto:` handoff (nothing is claimed as sent). For real delivery, create a form at [Formspree](https://formspree.io) (or a compatible service) and set `VITE_FORM_ENDPOINT`.

## SEO and domain

The production domain has not been confirmed, so no canonical URL is set and `og:image` is a relative path. `public/sitemap.xml` and `public/robots.txt` reference `https://ib-afridi.netlify.app` (the existing portfolio). Once the final domain is decided:

1. Update the host in `public/sitemap.xml` and `public/robots.txt`.
2. Add `<link rel="canonical" href="…">` and `og:url` to `index.html`, and make `og:image` / `twitter:image` absolute URLs.

## Deployment

The site is a static single-page build with no client-side routing, so no redirects are required.

**Netlify** — build command `npm run build`, publish directory `dist`. `public/_headers` adds basic security headers.

**Vercel** — import the repository; the Vite preset (`npm run build`, output `dist`) works as is.

Set any `VITE_*` variables in the host's environment settings before building.

## Accessibility and performance notes

- Semantic landmarks, skip link, visible focus states, labelled form fields, `aria-current` navigation, `role="switch"` theme control.
- Reduced motion: floating/aurora animations stop, transform animations are removed, the 3D scene renders a single static frame.
- 3D is created only after idle time, never blocks the hero text, and pauses while off-screen.
- The build uses `vite-plugin-singlefile`, so `dist/index.html` is self-contained (fonts load from Google Fonts with system fallbacks).
