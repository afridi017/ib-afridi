# IB Afridi — Personal Developer Portfolio

A personal portfolio website showcasing my development work, cybersecurity projects, technical skills, education, and professional journey.

Built with React, TypeScript, and Tailwind CSS, the portfolio combines a modern liquid-glass interface with interactive 3D elements, responsive layouts, and smooth animations.

**Live Demo:** [View Portfolio](ib-afridi.vercel.app)

---

## About This Project

I developed this portfolio as part of my Full-Stack Web Development Internship practical work with Datheon.

The goal was to create a professional online presence where I could present my projects, demonstrate my frontend development skills, and make my technical work accessible to recruiters, developers, and potential collaborators.

Rather than using a standard portfolio template, I designed the interface around a futuristic liquid-glass visual style with custom interactions and a focus on usability.

## Features

- **Modern UI/UX:** Custom liquid-glass design with translucent surfaces, gradients, and subtle visual effects.
- **Interactive 3D Hero:** A custom WebGL-based liquid orb with lighting, movement, and pointer interaction.
- **Responsive Design:** Layouts optimized for mobile phones, tablets, and desktop screens.
- **Light & Dark Themes:** Animated theme switch with saved user preferences.
- **Interactive Navigation:** Floating glass sidebar for desktop and responsive navigation for mobile.
- **Project Showcase:** Dedicated project presentations with detailed information, technologies, and repository links.
- **Smooth Animations:** Motion effects and section transitions using Framer Motion.
- **Skills & Technologies:** Technical skills organized into relevant categories.
- **Education & Certifications:** Dedicated sections highlighting my learning journey and certifications.
- **Contact Form:** Form validation, email integration fallback, and copy-email functionality.
- **Accessibility:** Keyboard navigation, focus states, and reduced-motion support.

## Featured Projects

### 1. Afridi Store
**Multi-Vendor E-Commerce Marketplace**

A marketplace project featuring separate interfaces for customers, vendors, and administrators.

**Technologies:** Next.js, TypeScript, Express.js, Prisma, PostgreSQL.

**Features include:**
- Product management
- Shopping cart and orders
- Vendor and admin dashboards
- Reviews and coupons
- Chat functionality

**Status:** Frontend demo available. Backend currently offline.

### 2. IB Afridi Pentest Framework
**Python-Based Security Testing Toolkit**

A 13-module security testing toolkit developed for Kali Linux.

**Features include:**
- Multi-threaded port scanning
- DNS and WHOIS lookup
- Subdomain checks
- HTTP security header auditing
- Interactive menu and CLI operation
- Optional Nmap integration

[View Repository](https://github.com/afridi017/IB-AFRIDI-PENTEST-FRAMEWORK)

### 3. IB Afridi Recon Suite
**Python Reconnaissance Toolkit**

A menu-driven tool for networking and reconnaissance tasks.

**Features include:**
- IP and geolocation lookup
- Port scanning
- DNS enumeration
- WHOIS lookup
- Banner grabbing
- Subnet calculation
- Scan logging

[View Repository](https://github.com/afridi017/ib-afridi-recon-suite)

### 4. Personal Portfolio

An earlier portfolio project built to practice and demonstrate frontend development.

**Technologies:** React, TypeScript, Vite, Tailwind CSS.

**Features:** Responsive layouts, multiple visual themes, and scroll animations.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4, CSS |
| Animations | Framer Motion |
| 3D Graphics | Three.js, React Three Fiber, GLSL |
| Icons | Lucide React |
| Deployment | Netlify, Vercel |

## Getting Started

To run this project locally, follow these steps.

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/afridi017/ib-afridi.git
```

Navigate into the project directory:

```bash
cd ib-afridi
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

To check TypeScript separately:

```bash
npx tsc --noEmit
```

Preview the production build:

```bash
npm run preview
```

## Environment Configuration

Create a `.env.local` file in the project root if you need to configure optional features.

```env
VITE_CONTACT_PHONE=
VITE_RESUME_URL=
VITE_FORM_ENDPOINT=
```

| Variable | Description |
|---|---|
| `VITE_CONTACT_PHONE` | Optional phone number displayed in the contact section |
| `VITE_RESUME_URL` | Resume PDF location |
| `VITE_FORM_ENDPOINT` | Optional form submission service endpoint |

These variables are optional. Never store private API keys or secrets in frontend environment variables.

## Project Structure

```text
src/
├── components/
│   ├── 3d/
│   ├── certifications/
│   ├── contact/
│   ├── education/
│   ├── effects/
│   ├── layout/
│   ├── navigation/
│   ├── projects/
│   ├── sections/
│   └── ui/
├── data/
├── hooks/
├── lib/
├── types/
└── App.tsx

public/
├── images/
├── favicon.svg
├── og-image.jpg
├── robots.txt
├── sitemap.xml
└── _headers
```

Portfolio content and project information are maintained separately from the UI components to make future updates easier.

## Deployment

The project can be deployed as a static website using either Netlify or Vercel.

**Netlify**
- Build command: `npm run build`
- Publish directory: `dist`

**Vercel**
- Import the GitHub repository.
- Select the Vite framework preset.
- Use `npm run build` as the build command.
- Set `dist` as the output directory.

Configure any required environment variables in the deployment platform before building.

## What I Learned

Working on this project gave me practical experience with:

- Building component-based interfaces using React.
- Working with TypeScript in a real project.
- Creating responsive layouts with Tailwind CSS.
- Implementing light and dark themes.
- Adding animations and interactive UI elements.
- Integrating 3D graphics into a web interface.
- Organizing a frontend application into reusable components.
- Preparing and deploying a production-ready website.

## About Me

I'm Muhammad Ishaq, also known as IB Afridi, a Cybersecurity Enthusiast, Python Tool Developer, and Web Developer based in Peshawar, Pakistan.

I enjoy building software, exploring cybersecurity, and learning how modern applications work.

**Build. Secure. Innovate.**

## Connect With Me

- **GitHub:** [@afridi017](https://github.com/afridi017)
- **LinkedIn:** [Muhammad Ishaq](https://www.linkedin.com/in/ishaqafridi017/)
- **Email:** [ib.afridi.cs@gmail.com](mailto:ib.afridi.cs@gmail.com)

---

Developed by **Muhammad Ishaq (IB Afridi)** as part of my Full-Stack Web Development Internship practical work.

